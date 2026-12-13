///|
/// Preserve method receivers and variadic argument lists for event handlers.
pub fn wrap_method(handler : (V, V) -> V) -> V {
  create("Proxy", [
    v(() => ()),
    obj([
      ("apply", v((_ : V, receiver : V, args : V) => handler(receiver, args))),
    ]),
  ])
}

///|
