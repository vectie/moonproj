// Generated from browser/portfolio_execution_test by moon run scripts/build_platform.mbtx
import * as dependency_0 from "node:test";
import * as dependency_1 from "node:assert/strict";
import * as dependency_2 from "node:crypto";
import * as dependency_3 from "./portfolio_execution.mjs";
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
function $oob() {
  throw new Error("Index out of bounds");
}
var _M0FP46vectie8moonproj7browser26portfolio__execution__test10plan__text = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
var _M0FP46vectie8moonproj7browser26portfolio__execution__test11make__value = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser26portfolio__execution__test11requirement = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser26portfolio__execution__test3job = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
function _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x) {
  return new _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, index) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, index);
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
function _M0FP46vectie8moonproj7browser4host6lookup(target, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(key) ? _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key) : _M0FP46vectie8moonproj7browser4host4prop(target, _M0FP46vectie8moonproj7browser4host6string(key));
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
function _M0FP46vectie8moonproj7browser26portfolio__execution__test10initialize(bindings) {
  _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, bindings]);
  const _p = "MOONPROJ-N01";
  const _tmp = { _0: "Requirement ID", _1: _p };
  const _p$2 = "Deliver a working feature";
  const _tmp$2 = { _0: "Requirement statement", _1: _p$2 };
  const _p$3 = "A focused native test passes";
  _M0FP46vectie8moonproj7browser26portfolio__execution__test11requirement.val = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, { _0: "Acceptance criteria", _1: _p$3 }], 3));
  const _p$4 = "0123456789abcdef0123";
  const _tmp$3 = { _0: "runId", _1: _p$4 };
  const _p$5 = "moonproj";
  const _tmp$4 = { _0: "productId", _1: _p$5 };
  const _p$6 = "MOONPROJ-N01";
  const _tmp$5 = { _0: "requirementId", _1: _p$6 };
  const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_2"), "createHash");
  const _p$7 = "sha256";
  const _tmp$7 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$6, [_p$7]), "update", [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [_M0FP46vectie8moonproj7browser26portfolio__execution__test11requirement.val])]);
  const _p$8 = "hex";
  const _p$9 = `sha256:${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$7, "digest", [_p$8]))}`;
  const _tmp$8 = { _0: "sourceDigest", _1: _p$9 };
  const _p$10 = "produced";
  const _tmp$9 = { _0: "status", _1: _p$10 };
  const _p$11 = ".moonsuite/products/moonproj/adapter-attempts/one/plan.json";
  _M0FP46vectie8moonproj7browser26portfolio__execution__test3job.val = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$8, _tmp$9, { _0: "artifactRef", _1: _p$11 }], 6));
  const _tmp$10 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
  const _p$12 = "moonproj.project-plan-artifact.v1";
  const _tmp$11 = { _0: "contract_id", _1: _p$12 };
  const _p$13 = "pending_review";
  const _tmp$12 = { _0: "workflow", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$13 }], 1)) };
  const _p$14 = "work-moonproj-n01";
  _M0FP46vectie8moonproj7browser26portfolio__execution__test10plan__text.val = _M0FP46vectie8moonproj7browser4host4call(_tmp$10, "stringify", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, _tmp$12, { _0: "tasks", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "task_id", _1: _p$14 }], 1))]) }], 3))]);
  const _p$15 = () => {
    const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_3"), "createExecutionHandoff");
    const _tmp$14 = { _0: "job", _1: _M0FP46vectie8moonproj7browser26portfolio__execution__test3job.val };
    const _tmp$15 = { _0: "planText", _1: _M0FP46vectie8moonproj7browser26portfolio__execution__test10plan__text.val };
    const _tmp$16 = { _0: "requirement", _1: _M0FP46vectie8moonproj7browser26portfolio__execution__test11requirement.val };
    const _p$16 = "/tmp/disposable-moonproj";
    const _tmp$17 = { _0: "workspaceRoot", _1: _p$16 };
    const _p$17 = "moongate/kimi-k3";
    const _tmp$18 = { _0: "modelSelector", _1: _p$17 };
    const _p$18 = "2026-10-01T00:00:00Z";
    return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$13, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$15, _tmp$16, _tmp$17, _tmp$18, { _0: "recordedAt", _1: _p$18 }], 6))]);
  };
  _M0FP46vectie8moonproj7browser26portfolio__execution__test11make__value.val = _p$15;
  const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_0"), "default");
  const _p$16 = "exact MoonClaw operation is bound into a MoonFlow work graph without default provider execution";
  const _p$17 = () => {
    const handoff = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26portfolio__execution__test11make__value.val, []);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "graph"), "source_digest"), _M0FP46vectie8moonproj7browser4host4prop(handoff, "planDigest")]);
    const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_1"), "default");
    const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "graph"), "items"), 0), "operation");
    const _p$18 = "moonclaw/agent.goal.execute@0.1.5";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "equal", [_tmp$15, _p$18]);
    const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_1"), "default");
    const _tmp$17 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "request"), "profile"), "model");
    const _p$19 = "moongate/kimi-k3";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$16, "equal", [_tmp$17, _p$19]);
    const _tmp$18 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_1"), "default");
    const _tmp$19 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "graph"), "items"), 0), "acceptance_criteria");
    const _p$20 = "A focused native test passes";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$18, "deepEqual", [_tmp$19, _M0FP46vectie8moonproj7browser4host8sequence([_p$20])]);
    const _tmp$20 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_1"), "default");
    const _p$21 = () => {
      const _tmp$21 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_3"), "createExecutionHandoff");
      const _tmp$22 = { _0: "job", _1: _M0FP46vectie8moonproj7browser26portfolio__execution__test3job.val };
      const _tmp$23 = { _0: "planText", _1: _M0FP46vectie8moonproj7browser26portfolio__execution__test10plan__text.val };
      const _tmp$24 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      const _tmp$25 = _M0FP46vectie8moonproj7browser26portfolio__execution__test11requirement.val;
      const _p$22 = "changed";
      const _tmp$26 = { _0: "requirement", _1: _M0FP46vectie8moonproj7browser4host5merge([_tmp$24, _tmp$25, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Acceptance criteria", _1: _p$22 }], 1))]) };
      const _p$23 = "/tmp/copy";
      const _tmp$27 = { _0: "workspaceRoot", _1: _p$23 };
      const _p$24 = "moongate/kimi-k3";
      const _tmp$28 = { _0: "modelSelector", _1: _p$24 };
      const _p$25 = "2026-10-01T00:00:00Z";
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$21, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$22, _tmp$23, _tmp$26, _tmp$27, _tmp$28, { _0: "recordedAt", _1: _p$25 }], 6))]);
    };
    const _tmp$21 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$22 = "source changed";
    const _p$23 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$20, "throws", [_p$21, _M0FP46vectie8moonproj7browser4host4make(_tmp$21, [_p$22, _p$23])]);
    const _tmp$22 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_1"), "default");
    const _p$24 = () => {
      const _tmp$23 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_3"), "createExecutionHandoff");
      const _tmp$24 = { _0: "job", _1: _M0FP46vectie8moonproj7browser26portfolio__execution__test3job.val };
      const _tmp$25 = { _0: "planText", _1: _M0FP46vectie8moonproj7browser26portfolio__execution__test10plan__text.val };
      const _tmp$26 = { _0: "requirement", _1: _M0FP46vectie8moonproj7browser26portfolio__execution__test11requirement.val };
      const _p$25 = "/tmp/copy";
      const _tmp$27 = { _0: "workspaceRoot", _1: _p$25 };
      const _p$26 = "codex/gpt-5.6-sol";
      const _tmp$28 = { _0: "modelSelector", _1: _p$26 };
      const _p$27 = "2026-10-01T00:00:00Z";
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$23, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$24, _tmp$25, _tmp$26, _tmp$27, _tmp$28, { _0: "recordedAt", _1: _p$27 }], 6))]);
    };
    const _tmp$23 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$25 = "MoonGate model";
    const _p$26 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$22, "throws", [_p$24, _M0FP46vectie8moonproj7browser4host4make(_tmp$23, [_p$25, _p$26])]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$13, [_p$16, _p$17]);
  const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_0"), "default");
  const _p$18 = "named plan review binds the exact artifact and source before handoff";
  const _p$19 = () => {
    const handoff = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26portfolio__execution__test11make__value.val, []);
    const _p$20 = "moonproj.portfolio-plan-review.v1";
    const _tmp$15 = { _0: "contract_id", _1: _p$20 };
    const _p$21 = "approved";
    const _tmp$16 = { _0: "decision", _1: _p$21 };
    const _tmp$17 = { _0: "run_id", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test3job.val, "runId") };
    const _tmp$18 = { _0: "plan_digest", _1: _M0FP46vectie8moonproj7browser4host4prop(handoff, "planDigest") };
    const _tmp$19 = { _0: "source_digest", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test3job.val, "sourceDigest") };
    const _p$22 = "founder";
    const _tmp$20 = { _0: "reviewer_id", _1: _p$22 };
    const _p$23 = "2026-10-01T00:01:00Z";
    const review = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$16, _tmp$17, _tmp$18, _tmp$19, _tmp$20, { _0: "reviewed_at", _1: _p$23 }], 7));
    const _tmp$21 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_1"), "default");
    const _tmp$22 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_3"), "verifyPlanReview"), [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "review", _1: review }, { _0: "handoff", _1: handoff }, { _0: "job", _1: _M0FP46vectie8moonproj7browser26portfolio__execution__test3job.val }], 3))]), "reviewerId");
    const _p$24 = "founder";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$21, "equal", [_tmp$22, _p$24]);
    const _tmp$23 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_1"), "default");
    const _p$25 = () => {
      const _tmp$24 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_3"), "verifyPlanReview");
      const _tmp$25 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      const _p$26 = "0";
      const _p$27 = `sha256:${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_p$26, "repeat", [64]))}`;
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$24, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "review", _1: _M0FP46vectie8moonproj7browser4host5merge([_tmp$25, review, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "plan_digest", _1: _p$27 }], 1))]) }, { _0: "handoff", _1: handoff }, { _0: "job", _1: _M0FP46vectie8moonproj7browser26portfolio__execution__test3job.val }], 3))]);
    };
    const _tmp$24 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$26 = "exact plan";
    const _p$27 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$23, "throws", [_p$25, _M0FP46vectie8moonproj7browser4host4make(_tmp$24, [_p$26, _p$27])]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$14, [_p$18, _p$19]);
  const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_0"), "default");
  const _p$20 = "prepared attempt identity is required and provider calls remain forbidden by default";
  const _p$21 = () => {
    const handoff = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26portfolio__execution__test11make__value.val, []);
    const _tmp$16 = { _0: "run_id", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "identity"), "runId") };
    const _tmp$17 = { _0: "work_item_id", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "identity"), "workItemId") };
    const _tmp$18 = { _0: "declaration_id", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "identity"), "declarationId") };
    const _tmp$19 = { _0: "operation", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "graph"), "items"), 0), "operation") };
    const _p$22 = "moonclaw";
    const _tmp$20 = { _0: "product_id", _1: _p$22 };
    const _tmp$21 = { _0: "input_contracts", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "graph"), "items"), 0), "input_contracts") };
    const _tmp$22 = { _0: "output_contracts", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "graph"), "items"), 0), "output_contracts") };
    const _p$23 = "attempt-1";
    const _tmp$23 = { _0: "attempt_id", _1: _p$23 };
    const _p$24 = "key-1";
    const _tmp$24 = { _0: "idempotency_key", _1: _p$24 };
    const _p$25 = "0";
    const _p$26 = `sha256:${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_p$25, "repeat", [64]))}`;
    const prepared_request = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, _tmp$17, _tmp$18, _tmp$19, _tmp$20, _tmp$21, _tmp$22, _tmp$23, _tmp$24, { _0: "input_digest", _1: _p$26 }], 10));
    const _tmp$25 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_3"), "createCapabilityInvocation");
    const _tmp$26 = { _0: "handoff", _1: handoff };
    const _tmp$27 = { _0: "preparedRequest", _1: prepared_request };
    const _p$27 = "moonclaw-agent-goal-v1";
    const _tmp$28 = { _0: "adapterId", _1: _p$27 };
    const _p$28 = "2026-10-01T00:02:00Z";
    const invocation = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$25, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, _tmp$27, _tmp$28, { _0: "recordedAt", _1: _p$28 }], 4))]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(invocation, "config"), "provider_calls_forbidden"), true]);
    const _tmp$29 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_1"), "default");
    const _tmp$30 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(invocation, "request"), "idempotency_key");
    const _p$29 = "key-1";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$29, "equal", [_tmp$30, _p$29]);
    const _tmp$31 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_1"), "default");
    const _p$30 = () => {
      const _tmp$32 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_3"), "createCapabilityInvocation");
      const _tmp$33 = { _0: "handoff", _1: handoff };
      const _tmp$34 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      const _p$31 = "other";
      const _tmp$35 = { _0: "preparedRequest", _1: _M0FP46vectie8moonproj7browser4host5merge([_tmp$34, prepared_request, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "run_id", _1: _p$31 }], 1))]) };
      const _p$32 = "moonclaw-agent-goal-v1";
      const _tmp$36 = { _0: "adapterId", _1: _p$32 };
      const _p$33 = "2026-10-01T00:02:00Z";
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$32, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$33, _tmp$35, _tmp$36, { _0: "recordedAt", _1: _p$33 }], 4))]);
    };
    const _tmp$32 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$31 = "does not match";
    const _p$32 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$31, "throws", [_p$30, _M0FP46vectie8moonproj7browser4host4make(_tmp$32, [_p$31, _p$32])]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$15, [_p$20, _p$21]);
  const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_0"), "default");
  const _p$22 = "actual MoonFlow result and independent review correlate only to original plan";
  const _p$23 = () => {
    const handoff = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26portfolio__execution__test11make__value.val, []);
    const _tmp$17 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$18 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "graph"), "items"), 0);
    const _p$24 = "accepted";
    const _tmp$19 = { _0: "status", _1: _p$24 };
    const _p$25 = "succeeded";
    const _tmp$20 = { _0: "attempt_status", _1: _p$25 };
    const _p$26 = "attempt-1";
    const _tmp$21 = { _0: "active_attempt_id", _1: _p$26 };
    const _p$27 = "request-1";
    const _tmp$22 = { _0: "request_id", _1: _p$27 };
    const _p$28 = "result-1";
    const _tmp$23 = { _0: "result_id", _1: _p$28 };
    const _p$29 = "2";
    const _p$30 = `sha256:${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_p$29, "repeat", [64]))}`;
    const _tmp$24 = { _0: "output_digest", _1: _p$30 };
    const _p$31 = "results/receipt.json";
    const _tmp$25 = { _0: "artifacts", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$31]) };
    const _p$32 = "review-1";
    const _tmp$26 = { _0: "acceptance_review_id", _1: _p$32 };
    const _p$33 = "reviews/result.json";
    const _tmp$27 = { _0: "acceptance_review_artifact", _1: _p$33 };
    const _p$34 = "founder";
    const item = _M0FP46vectie8moonproj7browser4host5merge([_tmp$17, _tmp$18, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$19, _tmp$20, _tmp$21, _tmp$22, _tmp$23, _tmp$24, _tmp$25, _tmp$26, _tmp$27, { _0: "acceptance_reviewer_id", _1: _p$34 }], 10))]);
    const _p$35 = "moonflow.run-projection.v3";
    const _tmp$28 = { _0: "protocol", _1: _p$35 };
    const _tmp$29 = { _0: "run_id", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "identity"), "runId") };
    const _p$36 = "moonproj-portfolio";
    const projection = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$28, _tmp$29, { _0: "book_id", _1: _p$36 }, { _0: "source_digest", _1: _M0FP46vectie8moonproj7browser4host4prop(handoff, "planDigest") }, { _0: "items", _1: _M0FP46vectie8moonproj7browser4host8sequence([item]) }], 5));
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_3"), "projectExecution"), [handoff, projection]), "accepted"), true]);
    const _tmp$30 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_1"), "default");
    const _tmp$31 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_3"), "projectExecution");
    const _tmp$32 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$33 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _p$37 = "review";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$30, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$31, [handoff, _M0FP46vectie8moonproj7browser4host5merge([_tmp$32, projection, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "items", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host5merge([_tmp$33, item, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$37 }], 1))])]) }], 1))])]), "accepted"), false]);
    const _tmp$34 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_1"), "default");
    const _p$38 = () => {
      const _tmp$35 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26portfolio__execution__test13api__bindings, "dependency_3"), "projectExecution");
      const _tmp$36 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      const _p$39 = "3";
      const _p$40 = `sha256:${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_p$39, "repeat", [64]))}`;
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$35, [handoff, _M0FP46vectie8moonproj7browser4host5merge([_tmp$36, projection, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "source_digest", _1: _p$40 }], 1))])]);
    };
    const _tmp$35 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$39 = "exact plan";
    const _p$40 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$34, "throws", [_p$38, _M0FP46vectie8moonproj7browser4host4make(_tmp$35, [_p$39, _p$40])]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$16, [_p$22, _p$23]);
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}
_M0FP46vectie8moonproj7browser26portfolio__execution__test10initialize({meta:import.meta,dependency_0,dependency_1,dependency_2,dependency_3});
