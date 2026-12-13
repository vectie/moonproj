///|
/// Use distinct element prototypes for Rabbita's HTML/SVG checks. State
/// stays private to each element and properties set by the app are enumerable.
priv struct TestElement {
  tag : String
  ns : String
  attrs : Map[String, String]
  styles : Map[String, String]
  mut inner : String
}

///|
fn test_node(kind : Int32, tag : String, ns~ : String = "") -> @js.Value {
  let node = if kind == 1 {
    @web.construct(if ns.contains("svg") { "Set" } else { "Map" }, [])
  } else {
    @web.object()
  }
  let fields : TestElement = {
    tag,
    ns,
    attrs: Map([]),
    styles: Map([]),
    inner: "",
  }
  let children = @web.json([])
  let nil = @web.json(Json::null())
  node.set_with_string("__mock", fields)
  node.set_with_string("nodeType", kind)
  node.set_with_string("childNodes", children)
  node.set_with_string("parentNode", nil)
  node.set_with_string("isSameNode", (other : @js.Value) => {
    @web.same(node, other)
  })
  node.set_with_string("addEventListener", () => ())
  node.set_with_string("removeEventListener", () => ())
  fn getter(key : String, read : () -> @js.Value) {
    let descriptor = @web.object()
    descriptor.set_with_string("get", read)
    host_define(node, key, descriptor)
  }
  fn sibling(delta : Int32) -> @js.Value {
    let parent = @web.get(node, "parentNode")
    if @web.absent(parent) {
      return nil
    }
    let list = @web.get(parent, "childNodes")
    let i : Int32 = @web.call(list, "indexOf", [node]).cast()
    let n : Int32 = list.get_with_string("length")
    if i >= 0 && i + delta >= 0 && i + delta < n {
      list.get_with_index(i + delta)
    } else {
      nil
    }
  }
  getter("previousSibling", () => sibling(-1))
  getter("nextSibling", () => sibling(1))
  node.set_with_string("removeChild", (child : @js.Value) => {
    let i : Int32 = @web.call(children, "indexOf", [child]).cast()
    if i >= 0 {
      @web.run(children, "splice", [@web.val(i), @web.val(1)])
      child.set_with_string("parentNode", nil)
    }
    child
  })
  fn insert(child : @js.Value, before : @js.Value) -> @js.Value {
    if @web.text(child, "nodeType") == "11" {
      let moved = @web.call(@web.get(child, "childNodes"), "slice", [])
      let n : Int32 = moved.get_with_string("length")
      for i in 0..<n {
        ignore(insert(moved.get_with_index(i), before))
      }
      return child
    }
    let parent = @web.get(child, "parentNode")
    if !@web.absent(parent) {
      @web.run(parent, "removeChild", [child])
    }
    child.set_with_string("parentNode", node)
    let i : Int32 = @web.call(children, "indexOf", [before]).cast()
    if i >= 0 {
      @web.run(children, "splice", [@web.val(i), @web.val(0), child])
    } else {
      @web.run(children, "push", [child])
    }
    child
  }
  node.set_with_string("insertBefore", insert)
  node.set_with_string("appendChild", (child : @js.Value) => insert(child, nil))
  if kind != 1 {
    return node
  }
  let style = @web.object()
  style.set_with_string("setProperty", (k : String, v : @js.Value) => {
    fields.styles[k] = @web.string(v)
  })
  style.set_with_string("removeProperty", (k : String) => {
    fields.styles.remove(k)
  })
  style.set_with_string("getPropertyValue", (k : String) => {
    fields.styles.get(k).unwrap_or("")
  })
  node.set_with_string("style", style)
  let html = @web.object()
  html.set_with_string("get", () => fields.inner)
  html.set_with_string("set", (v : String) => {
    fields.inner = v
    children.set_with_string("length", 0)
  })
  host_define(node, "innerHTML", html)
  node.set_with_string("textContent", "")
  node.set_with_string("setAttribute", (k : String, v : @js.Value) => {
    fields.attrs[k] = @web.string(v)
  })
  node.set_with_string("getAttribute", (k : String) => {
    match fields.attrs.get(k) {
      Some(v) => @web.val(v)
      None => nil
    }
  })
  node.set_with_string("hasAttribute", (k : String) => fields.attrs.contains(k))
  node.set_with_string("removeAttribute", (k : String) => fields.attrs.remove(k))
  node
}

///|
fn test_render_text(s : String, raw : Bool) -> String {
  if raw {
    return s
  }
  s
  .replace_all(old="&", new="&amp;")
  .replace_all(old="<", new="&lt;")
  .replace_all(old=">", new="&gt;")
}

///|
fn test_render_attr(s : String) -> String {
  test_render_text(s, false)
  .replace_all(old="\"", new="&quot;")
  .replace_all(old="'", new="&#39;")
}

///|
fn test_render_children(
  node : @js.Value,
  raw : Bool,
  out : StringBuilder,
) -> Unit {
  let children = @web.get(node, "childNodes")
  let count : Int32 = children.get_with_string("length")
  for i in 0..<count {
    test_serialize_node(children.get_with_index(i), raw, out)
  }
}

///|
fn test_serialize_node(
  node : @js.Value,
  raw : Bool,
  out : StringBuilder,
) -> Unit {
  let fields : TestElement = node.get_with_string("__mock")
  let tag = fields.tag
  match @web.text(node, "nodeType") {
    "3" => return out.write_string(test_render_text(tag, raw))
    "8" => {
      if tag != "[" && tag != "]" {
        out.write_string("<!--" + tag + "-->")
      }
      return
    }
    "11" => return test_render_children(node, raw, out)
    "1" => ()
    _ => return
  }
  let attrs = fields.attrs
  let styles = fields.styles
  let raw_child = [
    "script", "style", "xmp", "iframe", "noembed", "noframes", "plaintext",
  ].contains(tag)
  out.write_string("<" + tag)
  fn attr(key : String, v : String) {
    out.write_string(" " + key + "=\"" + test_render_attr(v) + "\"")
  }
  if fields.ns != "" && tag == "svg" && !attrs.contains("xmlns") {
    attr("xmlns", fields.ns)
  }
  for k, v in attrs {
    if k != "innerHTML" && k != "style" {
      attr(k, v)
    }
  }
  if attrs.contains("style") || !styles.is_empty() {
    let mut style = attrs.get("style").unwrap_or("")
    for k, v in styles {
      if style != "" && !style.has_suffix(";") {
        style += ";"
      }
      style += k + ":" + v
    }
    attr("style", style)
  }
  let keys = @web.call(@web.global("Object"), "keys", [node])
  let count : Int32 = keys.get_with_string("length")
  for i in 0..<count {
    let prop : String = keys.get_with_index(i)
    if [
        "nodeType", "textContent", "innerHTML", "style", "__mock", "childNodes",
        "parentNode",
      ].contains(prop) ||
      (tag == "textarea" && prop == "value") {
      continue
    }
    let name = if prop == "className" { "class" } else { prop.to_lower() }
    if attrs.contains(name) {
      continue
    }
    let v = @web.get(node, prop)
    if v.is_bool() {
      if @web.same(v, @web.val(true)) {
        out.write_string(" " + name)
      }
    } else if v.is_string() || v.is_number() {
      attr(name, @web.string(v))
    }
  }
  out.write_string(">")
  if [
      "area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta",
      "param", "source", "track", "wbr",
    ].contains(tag) {
    return
  }
  out.write_string(fields.inner)
  out.write_string(test_render_text(@web.text(node, "textContent"), raw_child))
  if tag == "textarea" && @web.get(node, "value").is_string() {
    out.write_string(test_render_text(@web.text(node, "value"), false))
  } else {
    test_render_children(node, raw_child, out)
  }
  out.write_string("</" + tag + ">")
}
