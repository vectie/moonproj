// Generated from browser/company_workspace_test by moon run scripts/build_platform.mbtx
import * as dependency_0 from "node:test";
import * as dependency_1 from "node:assert/strict";
import * as dependency_2 from "node:fs";
import * as dependency_3 from "./company_workspace.js";
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined = () => undefined;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
function $oob() {
  throw new Error("Index out of bounds");
}
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi(self, key, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValuebE(self, key, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi(self, key, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js8Optional9undefinedGRP319moonbit_2dcommunity7rabbita2js5ValueE() {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined();
}
function _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
}
function _M0FP46vectie8moonproj7browser4host4prop(target, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key);
}
function _M0FP46vectie8moonproj7browser4host13global__value(key) {
  return _M0FP46vectie8moonproj7browser4host4prop(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, key);
}
function _M0FP46vectie8moonproj7browser4host5undef() {
  const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Optional9undefinedGRP319moonbit_2dcommunity7rabbita2js5ValueE();
  return _p;
}
function _M0FP46vectie8moonproj7browser4host6exists(item) {
  return !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(item) && !_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item);
}
function _M0FP46vectie8moonproj7browser4host4call(target, key, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key, args);
}
function _M0FP46vectie8moonproj7browser4host6invoke(target, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, args);
}
function _M0FP46vectie8moonproj7browser4host4make(target, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, args);
}
function _M0FP46vectie8moonproj7browser4host3put(target, key, item) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key, item);
  return item;
}
function _M0FP46vectie8moonproj7browser4host6string(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP46vectie8moonproj7browser4host13global__value("String"), [item]);
}
function _M0FP46vectie8moonproj7browser4host10call__void(target, key, args) {
  _M0FP46vectie8moonproj7browser4host4call(target, key, args);
}
function _M0FP46vectie8moonproj7browser4host3obj(fields) {
  const result = _M0MP319moonbit_2dcommunity7rabbita2js6Object3new();
  const _bind = fields.len;
  const _bind$2 = fields.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const _foreach_element = _bind$2[_];
      const _key = _foreach_element._0;
      const _value = _foreach_element._1;
      if (_key === "__proto__") {
        _M0FP46vectie8moonproj7browser4host10own__field(result, _key, _value);
      } else {
        _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(result, _key, _value);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function _M0FP46vectie8moonproj7browser4host10own__field(target, key, item) {
  const descriptor = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "value", _1: item }, { _0: "enumerable", _1: true }, { _0: "configurable", _1: true }, { _0: "writable", _1: true }], 4));
  _M0FP46vectie8moonproj7browser4host10call__void(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "defineProperty", [target, key, descriptor]);
}
function _M0FP46vectie8moonproj7browser4host7entries(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [item]) ? item : _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "from", [item]);
}
function _M0FP46vectie8moonproj7browser4host5merge(items) {
  const dest = 0 >>> 0 < items.length ? items[0] : $oob();
  const _bind = items.length;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      _L: {
        const source = i >>> 0 < items.length ? items[i] : $oob();
        if (!_M0FP46vectie8moonproj7browser4host6exists(source)) {
          break _L;
        }
        const keys = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "keys", [source]);
        const _bind$2 = _M0FP46vectie8moonproj7browser4host7entries(keys);
        const _bind$3 = _bind$2.length;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$3) {
            const key = _bind$2[_];
            const name = _M0FP46vectie8moonproj7browser4host6string(key);
            if (name === "__proto__") {
              _M0FP46vectie8moonproj7browser4host10own__field(dest, name, _M0FP46vectie8moonproj7browser4host4prop(source, name));
            } else {
              _M0FP46vectie8moonproj7browser4host3put(dest, name, _M0FP46vectie8moonproj7browser4host4prop(source, name));
            }
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break _L;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return dest;
}
function _M0FP46vectie8moonproj7browser4host8sequence(items) {
  return items;
}
function _M0FP46vectie8moonproj7browser24company__workspace__test10initialize(bindings) {
  _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, bindings]);
  const _tmp = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_0"), "default");
  const _p = "desktop opens in an ordinary resizable window, not a screen-sized surface";
  const _p$2 = () => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_2"), "readFileSync");
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("URL");
    const _p$3 = "../../lepusa.json";
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host4make(_tmp$4, [_p$3, _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "meta"), "url")]);
    const _p$4 = "utf8";
    const group_279 = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "parse", [_M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_tmp$5, _p$4])]);
    const window = _M0FP46vectie8moonproj7browser4host4prop(group_279, "window");
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default");
    const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(window, "titleBar");
    const _p$5 = "native";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "equal", [_tmp$7, _p$5]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(window, "resizable"), true]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(window, "width"), 1040]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(window, "height"), 680]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default"), "notEqual", [_M0FP46vectie8moonproj7browser4host4prop(window, "fullscreen"), true]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default"), "notEqual", [_M0FP46vectie8moonproj7browser4host4prop(window, "maximized"), true]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp, [_p, _p$2]);
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_0"), "default");
  const _p$3 = "job apps keep exact Book/path and follow the local shell hostname";
  const _p$4 = () => {
    const _p$5 = "http://127.0.0.1:4201/?activity=wiki&workspace=book-research&path=wiki%2Fproposal.md";
    const reference = _p$5;
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("URL");
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_3"), "jobAppURL");
    const _p$6 = "http://localhost:4283/?page=workspace&task=T";
    const url = _M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [reference, _p$6])]);
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default");
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(url, "origin");
    const _p$7 = "http://localhost:4201";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "equal", [_tmp$6, _p$7]);
    const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default");
    const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(url, "searchParams");
    const _p$8 = "workspace";
    const _tmp$9 = _M0FP46vectie8moonproj7browser4host4call(_tmp$8, "get", [_p$8]);
    const _p$9 = "book-research";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "equal", [_tmp$9, _p$9]);
    const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default");
    const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(url, "searchParams");
    const _p$10 = "path";
    const _tmp$12 = _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "get", [_p$10]);
    const _p$11 = "wiki/proposal.md";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$10, "equal", [_tmp$12, _p$11]);
    const _tmp$13 = _M0FP46vectie8moonproj7browser4host13global__value("URL");
    const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_3"), "jobAppURL");
    const _p$12 = "http://127.0.0.1:4199/?activity=wiki&workspace=book-research&path=wiki%2Findex.md";
    const _p$13 = "http://localhost:4283/?page=workspace";
    const dev_url = _M0FP46vectie8moonproj7browser4host4make(_tmp$13, [_M0FP46vectie8moonproj7browser4host6invoke(_tmp$14, [_p$12, _p$13])]);
    const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default");
    const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(dev_url, "origin");
    const _p$14 = "http://localhost:4199";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "equal", [_tmp$16, _p$14]);
    const _p$15 = "javascript:alert(1)";
    const _p$16 = "https://example.com/?workspace=book-a&path=x&activity=wiki";
    const _p$17 = "http://127.0.0.1:4201/";
    const _p$18 = "http://user:secret@127.0.0.1:4201/?workspace=book-a&path=x&activity=wiki";
    const _p$19 = "http://127.0.0.1:8888/?workspace=book-a&path=x&activity=wiki";
    const _bind = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$15, _p$16, _p$17, _p$18, _p$19]));
    const _bind$2 = _bind.length;
    let _tmp$17 = 0;
    while (true) {
      const _ = _tmp$17;
      if (_ < _bind$2) {
        const value = _bind[_];
        const _tmp$18 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default");
        const _tmp$19 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_3"), "jobAppURL");
        const _p$20 = "http://localhost:4283";
        const _tmp$20 = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$19, [value, _p$20]);
        const _p$21 = "";
        _M0FP46vectie8moonproj7browser4host4call(_tmp$18, "equal", [_tmp$20, _p$21]);
        _tmp$17 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [_p$3, _p$4]);
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_0"), "default");
  const _p$5 = "animated transfers require a newly observed exact contribution receipt";
  const _p$6 = () => {
    const _p$7 = "A";
    const _tmp$4 = { _0: "id", _1: _p$7 };
    const _p$8 = "G";
    const _tmp$5 = { _0: "parent", _1: _p$8 };
    const _p$9 = "R1";
    const next = _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "receipt", _1: _p$9 }], 3))]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default"), "deepEqual", [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_3"), "newDeliveryReceipts"), [_M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Map"), []), next]), _M0FP46vectie8moonproj7browser4host8sequence([])]);
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default");
    const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_3"), "newDeliveryReceipts");
    const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("Map");
    const _p$10 = "A";
    const _p$11 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "deepEqual", [_M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [_M0FP46vectie8moonproj7browser4host4make(_tmp$8, [_M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host8sequence([_p$10, _p$11])])]), next]), next]);
    const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default");
    const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_3"), "newDeliveryReceipts");
    const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("Map");
    const _p$12 = "A";
    const _p$13 = "R1";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "deepEqual", [_M0FP46vectie8moonproj7browser4host6invoke(_tmp$10, [_M0FP46vectie8moonproj7browser4host4make(_tmp$11, [_M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host8sequence([_p$12, _p$13])])]), next]), _M0FP46vectie8moonproj7browser4host8sequence([])]);
    const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default");
    const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_3"), "newDeliveryReceipts");
    const _tmp$14 = _M0FP46vectie8moonproj7browser4host13global__value("Map");
    const _p$14 = "A";
    const _p$15 = "";
    const _tmp$15 = _M0FP46vectie8moonproj7browser4host4make(_tmp$14, [_M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host8sequence([_p$14, _p$15])])]);
    const _p$16 = "A";
    const _tmp$16 = { _0: "id", _1: _p$16 };
    const _p$17 = "";
    const _tmp$17 = { _0: "parent", _1: _p$17 };
    const _p$18 = "R1";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "deepEqual", [_M0FP46vectie8moonproj7browser4host6invoke(_tmp$13, [_tmp$15, _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, _tmp$17, { _0: "receipt", _1: _p$18 }], 3))])]), _M0FP46vectie8moonproj7browser4host8sequence([])]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$5, _p$6]);
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_0"), "default");
  const _p$7 = "reduced motion and manual pause retain readable static relationships";
  const _p$8 = () => {
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_2"), "readFileSync");
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("URL");
    const _p$9 = "./company_workspace.css";
    const _tmp$7 = _M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_p$9, _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "meta"), "url")]);
    const _p$10 = "utf8";
    const css = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_tmp$7, _p$10]);
    const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_2"), "readFileSync");
    const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("URL");
    const _p$11 = "./workspace_motion.css";
    const _tmp$10 = _M0FP46vectie8moonproj7browser4host4make(_tmp$9, [_p$11, _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "meta"), "url")]);
    const _p$12 = "utf8";
    const motion_css = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$8, [_tmp$10, _p$12]);
    const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default");
    const _tmp$12 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$13 = "prefers-reduced-motion: reduce";
    const _p$14 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "match", [css, _M0FP46vectie8moonproj7browser4host4make(_tmp$12, [_p$13, _p$14])]);
    const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default");
    const _tmp$14 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$15 = "data-motion=\"paused\"";
    const _p$16 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$13, "match", [css, _M0FP46vectie8moonproj7browser4host4make(_tmp$14, [_p$15, _p$16])]);
    const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default");
    const _tmp$16 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$17 = "grid-template-rows: 48px minmax\\(0,1fr\\) 100px";
    const _p$18 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "match", [css, _M0FP46vectie8moonproj7browser4host4make(_tmp$16, [_p$17, _p$18])]);
    const _tmp$17 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default");
    const _tmp$18 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$19 = "prefers-reduced-motion: reduce";
    const _p$20 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$17, "match", [motion_css, _M0FP46vectie8moonproj7browser4host4make(_tmp$18, [_p$19, _p$20])]);
    const _tmp$19 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser24company__workspace__test13api__bindings, "dependency_1"), "default");
    const _tmp$20 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$21 = "data-motion=\"paused\"";
    const _p$22 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$19, "match", [motion_css, _M0FP46vectie8moonproj7browser4host4make(_tmp$20, [_p$21, _p$22])]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$7, _p$8]);
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}
_M0FP46vectie8moonproj7browser24company__workspace__test10initialize({meta:import.meta,dependency_0,dependency_1,dependency_2,dependency_3});
