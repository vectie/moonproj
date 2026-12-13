// Generated from browser/deliverable_dependencies_test by moon run scripts/build_platform.mbtx
import * as dependency_0 from "node:test";
import * as dependency_1 from "node:assert/strict";
import * as dependency_2 from "node:fs/promises";
import * as dependency_3 from "node:os";
import * as dependency_4 from "node:path";
import * as dependency_5 from "./deliverable_workflow.mjs";
import * as dependency_6 from "./delegation_brief.mjs";
import * as dependency_7 from "./deliverable_host.mjs";
import * as dependency_8 from "../frontend/opc_public/deliverable_panel.js";
import * as dependency_9 from "./deliverable_panel_harness.mjs";
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPC35async8internal9coroutine9Scheduler(param0, param1, param2, param3) {
  this.coro_id = param0;
  this.curr_coro = param1;
  this.run_later = param2;
  this.all_coros = param3;
}
function _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
function _M0TPB6Hasher(param0) {
  this.acc = param0;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
var _M0MPC16double6Double8mod__ffi = (a, b) => (a % b);
function _M0TPC15deque5DequeGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2) {
  this.buf = param0;
  this.len = param1;
  this.head = param2;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPC13set3SetGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPC13set5EntryGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
}
function _M0TPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
}
function _M0TPB8MutLocalGORPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP411moonbitlang5async8internal9coroutine5State4Done() {}
_M0DTP411moonbitlang5async8internal9coroutine5State4Done.prototype.$tag = 0;
var _M0DTP411moonbitlang5async8internal9coroutine5State4Done__ = new _M0DTP411moonbitlang5async8internal9coroutine5State4Done();
function _M0DTP411moonbitlang5async8internal9coroutine5State4Fail(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine5State4Fail.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled() {}
_M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled.prototype.$tag = 2;
var _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled__ = new _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled();
function _M0DTP411moonbitlang5async8internal9coroutine5State7Running() {}
_M0DTP411moonbitlang5async8internal9coroutine5State7Running.prototype.$tag = 3;
var _M0DTP411moonbitlang5async8internal9coroutine5State7Running__ = new _M0DTP411moonbitlang5async8internal9coroutine5State7Running();
function _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine5State7Suspend.prototype.$tag = 4;
function _M0DTPC16result6ResultGOuRPB9CancelledE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPB9CancelledE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPB9CancelledE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error64vectie_2fmoonproj_2fbrowser_2fhost_2eBrowserError_2eBrowserError(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error64vectie_2fmoonproj_2fbrowser_2fhost_2eBrowserError_2eBrowserError.prototype.$tag = 3;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled() {}
_M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled.prototype.$tag = 2;
var _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled__ = new _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled();
function _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__.prototype.$tag = 1;
function _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2.prototype.$tag = 2;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101.prototype.$tag = 3;
function _M0TP411moonbitlang5async8internal9coroutine9Coroutine(param0, param1, param2, param3, param4, param5, param6) {
  this.coro_id = param0;
  this.state = param1;
  this.shielded = param2;
  this.cancelled = param3;
  this.ready = param4;
  this.downstream = param5;
  this.loc = param6;
}
function _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2.prototype.$tag = 2;
function _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None();
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1.prototype.$tag = 1;
var _M0FP411moonbitlang5async8internal11event__loop12set__timeout = (duration, f) => setTimeout(f, duration);
var _M0MP311moonbitlang5async9js__async15AbortController5abort = (controller) => controller.abort();
var _M0MP311moonbitlang5async9js__async7JsValue4then = (p, resolve, reject) => p.then(resolve, reject);
function _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f94(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f94.prototype.$tag = 0;
function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE8State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE8State__1.prototype.$tag = 1;
function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f95(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f95.prototype.$tag = 2;
function _M0TP311moonbitlang5async9js__async13PromiseWaiterGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1, param2) {
  this.coro = param0;
  this.ret = param1;
  this.err = param2;
}
var _M0MP311moonbitlang5async9js__async11AbortSignal7aborted = (signal) => signal.aborted;
var _M0MP311moonbitlang5async9js__async11AbortSignal9on__abort = (signal, f) => signal.addEventListener('abort', f, { once: true });
var _M0MP311moonbitlang5async9js__async11AbortSignal23remove__abort__listener = (signal, f) => signal.removeEventListener('abort', f);
var _M0MP311moonbitlang5async9js__async7JsValue12abort__error = () => {
   const err = new Error()
   err.name = 'AbortError'
   return err
 };
var _M0MP311moonbitlang5async9js__async7JsValue12new__promise = (f) => new Promise(f);
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE19_2adefer__try_2f148(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE19_2adefer__try_2f148.prototype.$tag = 0;
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1.prototype.$tag = 1;
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153.prototype.$tag = 2;
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3.prototype.$tag = 3;
var _M0MP311moonbitlang5async9js__async7JsValue10to__string = (v) => v.toString();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10to__string = (self) => self.toString();
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value4null = () => null;
var _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi = (op, on_ok, on_error) => { try { on_ok(op()); } catch (e) { on_error(e); } };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined = () => undefined;
function _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(param0) {
  this.val = param0;
}
function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
var _M0MP319moonbit_2dcommunity7rabbita2js7Error__10cause__ffi = (self) => self.cause;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124.prototype.$tag = 0;
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None() {}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__ = new _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None();
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4Some.prototype.$tag = 1;
function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok.prototype.$tag = 1;
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None() {}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None__ = new _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None();
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4Some.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP46vectie8moonproj7browser4host12BrowserErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP46vectie8moonproj7browser4host12BrowserErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP46vectie8moonproj7browser4host12BrowserErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP46vectie8moonproj7browser4host12BrowserErrorE2Ok.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2618State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2618State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2618State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2618State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2618State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2618State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2418State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2418State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2418State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2418State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2418State__2(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2418State__2.prototype.$tag = 2;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__5(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__6(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__7(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__7.prototype.$tag = 7;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429_2afor__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429_2afor__8.prototype.$tag = 8;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__9.prototype.$tag = 9;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__10(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__10.prototype.$tag = 10;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__11(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__11.prototype.$tag = 11;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__12(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__12.prototype.$tag = 12;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__13(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__13.prototype.$tag = 13;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__14(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__14.prototype.$tag = 14;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__15(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__15.prototype.$tag = 15;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__16(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__16.prototype.$tag = 16;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__17(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__17.prototype.$tag = 17;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__18(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__18.prototype.$tag = 18;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__19(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__19.prototype.$tag = 19;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS6708State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS6708State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS6709_2afor__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS6709_2afor__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS6708State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS6708State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS6708State__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS6708State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS6708State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS6708State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__5(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__6(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__7(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__7.prototype.$tag = 7;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__8(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__8.prototype.$tag = 8;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__9(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__9.prototype.$tag = 9;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__5(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__7.prototype.$tag = 7;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__8.prototype.$tag = 8;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__9(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__9.prototype.$tag = 9;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__3(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__4(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__5(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__6(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__7(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__7.prototype.$tag = 7;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__8(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__8.prototype.$tag = 8;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12158State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12158State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12158State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12158State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12158State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12158State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12158State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12158State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12098State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12098State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12098State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12098State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12098State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12098State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13138State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13138State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13138State__1(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13138State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13138State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13138State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__5(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14498State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14498State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14498State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14498State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__5(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__5.prototype.$tag = 5;
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10418State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10418State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10338State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10338State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10718State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10718State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13098State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13098State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14458State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14458State__0.prototype.$tag = 0;
var _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGsE, method_1: _M0IPC16string6StringPB4Show10to__string };
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
function _M0FP15Error22_2ato__string__default(_e) {
  return _M0FP15Error10_2amethods[_e.$tag]._0;
}
function _M0FP15Error10to__string(_e) {
  const _f = _M0FP15Error10_2amethods[_e.$tag]._1;
  return _f(_e);
}
var _M0FP15Error13_2amethods__0 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRP311moonbitlang5async9js__async7JsErrorE };
var _M0FP15Error13_2amethods__1 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRP319moonbit_2dcommunity7rabbita2js7Error__E };
var _M0FP15Error13_2amethods__2 = { _0: "moonbitlang/core/builtin.Cancelled.Cancelled", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error13_2amethods__3 = { _0: "vectie/moonproj/browser/host.BrowserError.BrowserError", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error10_2amethods = [_M0FP15Error13_2amethods__0, _M0FP15Error13_2amethods__1, _M0FP15Error13_2amethods__2, _M0FP15Error13_2amethods__3];
var _M0MPB4Iter4nextN6constrS107GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0MPB4Iter4nextN6constrS108GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0MPB4Iter4IterN6constrS117GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP46vectie8moonproj7browser4host11fallthrough = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7options = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser31deliverable__dependencies__test12local__fetch = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser31deliverable__dependencies__test3ids = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser31deliverable__dependencies__test4fill = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser31deliverable__dependencies__test13select__value = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser31deliverable__dependencies__test4turn = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser31deliverable__dependencies__test4plan = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP46vectie8moonproj7browser4host6absent = _p;
var _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7propose = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser31deliverable__dependencies__test5input = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS414 = 1;
var _M0FP46vectie8moonproj7browser31deliverable__dependencies__test3now = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser31deliverable__dependencies__test4body = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser31deliverable__dependencies__test13source__bytes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
function _M0FPB13consume4__acc(acc, input) {
  const _p$2 = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p$2 << 17 | (_p$2 >>> 15 | 0), 668265263) | 0;
}
function _M0MPB6Hasher8consume4(self, input) {
  self.acc = _M0FPB13consume4__acc(self.acc, input);
}
function _M0MPB6Hasher13combine__uint(self, value) {
  self.acc = (self.acc >>> 0) + (4 >>> 0) | 0;
  _M0MPB6Hasher8consume4(self, value);
}
function _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, start, end) {
  const len = self.length;
  const lo = start < 0 ? 0 : start > len ? len : start;
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _end = _Some;
    hi = _end < 0 ? 0 : _end > len ? len : _end;
  }
  const hi$2 = hi > lo ? hi : lo;
  return new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, lo, hi$2);
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP411moonbitlang5async8internal9coroutine9CoroutineEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < len) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp$2 = len - 1 | 0;
    let _tmp$3 = len > 0;
    while (true) {
      const i = _tmp$2;
      const _more = _tmp$3;
      if (_more) {
        const _tmp$4 = dst_offset + i | 0;
        const _tmp$5 = src_offset + i | 0;
        if (_tmp$4 >>> 0 < dst.length) {
          dst[_tmp$4] = _tmp$5 >>> 0 < src.length ? src[_tmp$5] : $oob();
        } else {
          $oob();
        }
        _tmp$2 = i - 1 | 0;
        _tmp$3 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP411moonbitlang5async8internal9coroutine9CoroutineEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp$2;
  if (allocate_len >= 0) {
    let _tmp$3;
    if (len >= 0) {
      let _tmp$4;
      const _p$2 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$2 - len | 0)) {
        _tmp$4 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$4 = false;
      }
      _tmp$3 = _tmp$4;
    } else {
      _tmp$3 = false;
    }
    _tmp$2 = _tmp$3;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$2 = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$3 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$4 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$5 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$6 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0MPB6Hasher12combine__int(self, value) {
  _M0MPB6Hasher13combine__uint(self, value);
}
function _M0MPB6Hasher7combineGRPC35async8internal9coroutine9CoroutineE(self, value) {
  _M0IPC35async8internal9coroutine9CoroutinePB4Hash13hash__combine(value, self);
}
function _M0MPB6Hasher7combineGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, value) {
  _M0IP411moonbitlang5async8internal9coroutine9CoroutinePB4Hash13hash__combine(value, self);
}
function _M0MPB6Hasher14Hasher_2einner(seed) {
  return new _M0TPB6Hasher((seed >>> 0) + (374761393 >>> 0) | 0);
}
function _M0MPB6Hasher6Hasher(seed$46$opt) {
  let seed;
  if (seed$46$opt === undefined) {
    seed = _M0FPB4seed;
  } else {
    const _Some = seed$46$opt;
    seed = _Some;
  }
  return _M0MPB6Hasher14Hasher_2einner(seed);
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0MPB6Hasher8finalize(self) {
  return _M0FPB13finalize__acc(self.acc);
}
function _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGRPC35async8internal9coroutine9CoroutineE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGRP411moonbitlang5async8internal9coroutine9CoroutineE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp$2;
      const _p$2 = self.charCodeAt(start);
      if (_p$2 >= 56320 && _p$2 <= 57343) {
        const _p$3 = self.charCodeAt(start - 1 | 0);
        _tmp$2 = _p$3 >= 55296 && _p$3 <= 56319;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp$2;
        const _p$2 = self.charCodeAt(_e);
        if (_p$2 >= 56320 && _p$2 <= 57343) {
          const _p$3 = self.charCodeAt(_e - 1 | 0);
          _tmp$2 = _p$3 >= 55296 && _p$3 <= 56319;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show10to__stringGRP311moonbitlang5async9js__async7JsErrorE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IP311moonbitlang5async9js__async7JsErrorPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0IP016_24default__implPB4Show10to__stringGRP319moonbit_2dcommunity7rabbita2js7Error__E(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IP319moonbit_2dcommunity7rabbita2js7Error__PB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0MPB6Logger13write__objectGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, obj) {
  _M0IP319moonbit_2dcommunity7rabbita2js5ValuePB4Show6output(obj, self);
}
function _M0MPB4Iter4nextGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const _func = self.f;
  const result = _func();
  const _bind$3 = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS108GRP411moonbitlang5async8internal9coroutine9CoroutineE;
  } else {
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS107GRP411moonbitlang5async8internal9coroutine9CoroutineE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS117GRP411moonbitlang5async8internal9coroutine9CoroutineE;
  }
  return new _M0TPB4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0IPC16string6StringPB4Show10to__string(self) {
  return self;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0IPC13int3IntPB4Hash13hash__combine(self, hasher) {
  _M0MPB6Hasher12combine__int(hasher, self);
}
function _M0IPC16double6DoublePB3Mod3mod(self, other) {
  return _M0MPC16double6Double8mod__ffi(self, other);
}
function _M0MPC15deque5Deque9as__viewsGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  if (self.len !== 0) {
    const _buf = self.buf;
    const _head = self.head;
    const _len = self.len;
    const cap = _buf.length;
    const head_len = cap - _head | 0;
    if (head_len >= _len) {
      const _tmp$2 = _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, _head, _head + _len | 0);
      const _bind$3 = [];
      return { _0: _tmp$2, _1: new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, 0, 0) };
    } else {
      return { _0: _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, _head, cap), _1: _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, 0, _len - head_len | 0) };
    }
  } else {
    const _bind$3 = [];
    const _tmp$2 = new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, 0, 0);
    const _bind$4 = [];
    return { _0: _tmp$2, _1: new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$4, 0, 0) };
  }
}
function _M0MPC15deque5Deque27unsafe__make__and__blit__toGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, allocate_len, dst_offset) {
  if (self.len !== 0) {
    const _bind$3 = _M0MPC15deque5Deque9as__viewsGRP411moonbitlang5async8internal9coroutine9CoroutineE(self);
    const _front = _bind$3._0;
    const _back = _bind$3._1;
    const dst = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(self.buf, allocate_len, _front.end - _front.start | 0, _front.start, dst_offset);
    _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset + (_front.end - _front.start | 0) | 0, self.buf, _back.start, _back.end - _back.start | 0);
    return dst;
  } else {
    return new Array(allocate_len);
  }
}
function _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(arr, capacity) {
  const len = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = len;
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? (_capacity > len ? _capacity : len) : $panic("capacity must be non-negative");
  }
  const buf = new Array(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$3) {
      const x = arr.buf[arr.start + i | 0];
      if (i >>> 0 < buf.length) {
        buf[i] = x;
      } else {
        $oob();
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TPC15deque5DequeGRPC35async8internal9coroutine9CoroutineE(buf, len, 0);
}
function _M0MPC15deque5Deque7reallocGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const _p$2 = self.buf;
  const old_cap = _p$2.length;
  const new_cap = old_cap === 0 ? 8 : Math.imul(old_cap, 2) | 0;
  const new_buf = _M0MPC15deque5Deque27unsafe__make__and__blit__toGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, new_cap, 0);
  self.head = 0;
  self.buf = new_buf;
}
function _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, value) {
  const _tmp$2 = self.len;
  const _p$2 = self.buf;
  if (_tmp$2 === _p$2.length) {
    _M0MPC15deque5Deque7reallocGRP411moonbitlang5async8internal9coroutine9CoroutineE(self);
  }
  const _p$3 = self.buf;
  const cap = _p$3.length;
  const _p$4 = self.head + self.len | 0;
  const write_idx = _p$4 >= cap ? _p$4 - cap | 0 : _p$4;
  const _tmp$3 = self.buf;
  if (write_idx >>> 0 < _tmp$3.length) {
    _tmp$3[write_idx] = value;
  } else {
    $oob();
  }
  self.len = self.len + 1 | 0;
}
function _M0MPC15deque5Deque10pop__frontGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  if (self.len > 0) {
    const _tmp$2 = self.buf;
    const _tmp$3 = self.head;
    const value = _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob();
    const _p$2 = self.head + 1 | 0;
    const _p$3 = self.buf;
    const _p$4 = _p$3.length;
    self.head = _p$2 >= _p$4 ? _p$2 - _p$4 | 0 : _p$2;
    self.len = self.len - 1 | 0;
    return value;
  } else {
    return undefined;
  }
}
function _M0FPC13set21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind$3 = capacity$2 - 1 | 0;
  const _bind$4 = _M0FPC13set21calc__grow__threshold(capacity$2);
  const _bind$5 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$6 = undefined;
  return new _M0TPC13set3SetGRPC35async8internal9coroutine9CoroutineE(_bind$5, 0, capacity$2, _bind$3, _bind$4, _bind$6, -1);
}
function _M0FPC13set21capacity__for__length(length) {
  if (length <= _M0FPC13set21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPC13set21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Set capacity overflow");
  }
}
function _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry) {
  const _bind$3 = self.tail;
  if (_bind$3 === -1) {
    self.head = entry;
  } else {
    const _tmp$2 = self.entries;
    const _p$2 = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p$2 === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$3 = _p$2;
      _tmp$3 = _p$3;
    }
    _tmp$3.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry, new_idx) {
  const _bind$3 = entry.next;
  if (_bind$3 === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind$3;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx, entry) {
  let _tmp$2 = entry.psl + 1 | 0;
  let _tmp$3 = idx + 1 & self.capacity_mask;
  let _tmp$4 = entry;
  while (true) {
    const psl = _tmp$2;
    const idx$2 = _tmp$3;
    const entry$2 = _tmp$4;
    const _bind$3 = self.entries[idx$2];
    if (_bind$3 === undefined) {
      entry$2.psl = psl;
      _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind$3;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry$2, idx$2);
        _tmp$2 = _curr_entry.psl + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        _tmp$4 = _curr_entry;
        continue;
      } else {
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPC13set3Set20rehash__place__entryGRPC35async8internal9coroutine9CoroutineE(self, outer) {
  const hash = outer.hash;
  let _tmp$2 = 0;
  let _tmp$3 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$2;
    const idx = _tmp$3;
    const _bind$3 = self.entries[idx];
    if (_bind$3 === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind$3;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, outer);
        return undefined;
      } else {
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPC13set21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp$2 = old_head;
  while (true) {
    const x = _tmp$2;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPC13set3Set20rehash__place__entryGRPC35async8internal9coroutine9CoroutineE(self, _e);
      _tmp$2 = next_in_chain;
      continue;
    }
  }
}
function _M0MPC13set3Set15add__with__hashGRPC35async8internal9coroutine9CoroutineE(self, key, hash) {
  let idx;
  let psl;
  _L: {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl$2 = _tmp$2;
      const idx$2 = _tmp$3;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        idx = idx$2;
        psl = psl$2;
        break _L;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        let _tmp$4;
        if (_curr_entry.hash === hash) {
          const _p$2 = _curr_entry.key;
          _tmp$4 = _p$2.coro_id === key.coro_id;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          return undefined;
        }
        if (psl$2 > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx$2, _curr_entry);
          idx = idx$2;
          psl = psl$2;
          break _L;
        }
        _tmp$2 = psl$2 + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  const _bind$3 = self.tail;
  const _bind$4 = undefined;
  const entry = new _M0TPC13set5EntryGRPC35async8internal9coroutine9CoroutineE(_bind$3, _bind$4, psl, hash, key);
  _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry);
}
function _M0MPC13set3Set15add__with__hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key, hash) {
  let idx;
  let psl;
  _L: {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl$2 = _tmp$2;
      const idx$2 = _tmp$3;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        idx = idx$2;
        psl = psl$2;
        break _L;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        let _tmp$4;
        if (_curr_entry.hash === hash) {
          const _p$2 = _curr_entry.key;
          _tmp$4 = _p$2.coro_id === key.coro_id;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          return undefined;
        }
        if (psl$2 > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx$2, _curr_entry);
          idx = idx$2;
          psl = psl$2;
          break _L;
        }
        _tmp$2 = psl$2 + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  const _bind$3 = self.tail;
  const _bind$4 = undefined;
  const entry = new _M0TPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, _bind$4, psl, hash, key);
  _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry);
}
function _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(self, key) {
  _M0MPC13set3Set15add__with__hashGRPC35async8internal9coroutine9CoroutineE(self, key, _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(key));
}
function _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key) {
  _M0MPC13set3Set15add__with__hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key, _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(key));
}
function _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPC13set21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPC13set21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(m, e);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPC13set3Set3SetGRP411moonbitlang5async8internal9coroutine9CoroutineE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPC13set21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPC13set21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(m, e);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPC13set3Set13remove__entryGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, entry) {
  const _bind$3 = entry.prev;
  if (_bind$3 === -1) {
    self.head = entry.next;
  } else {
    const _tmp$2 = self.entries;
    const _p$2 = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p$2 === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$3 = _p$2;
      _tmp$3 = _p$3;
    }
    _tmp$3.next = entry.next;
  }
  const _bind$4 = entry.next;
  if (_bind$4 === undefined) {
    self.tail = entry.prev;
    return;
  } else {
    const _Some = _bind$4;
    const _next = _Some;
    _next.prev = entry.prev;
    return;
  }
}
function _M0MPC13set3Set11shift__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, idx) {
  let _tmp$2 = idx;
  while (true) {
    const cur = _tmp$2;
    const next = cur + 1 & self.capacity_mask;
    _L: {
      const _bind$3 = self.entries[next];
      if (_bind$3 === undefined) {
        break _L;
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        const _x$2 = _x.psl;
        if (_x$2 === 0) {
          break _L;
        } else {
          _x.psl = _x.psl - 1 | 0;
          _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, _x, cur);
          _tmp$2 = next;
          continue;
        }
      }
    }
    self.entries[cur] = undefined;
    return;
  }
}
function _M0MPC13set3Set6removeGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(key);
  let _tmp$2 = 0;
  let _tmp$3 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp$2;
    const idx = _tmp$3;
    const _bind$3 = self.entries[idx];
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _entry = _Some;
      let _tmp$4;
      if (_entry.hash === hash) {
        const _p$2 = _entry.key;
        _tmp$4 = _p$2.coro_id === key.coro_id;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        _M0MPC13set3Set13remove__entryGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, _entry);
        _M0MPC13set3Set11shift__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, idx);
        self.size = self.size - 1 | 0;
        return;
      }
      if (i > _entry.psl) {
        return;
      }
      _tmp$2 = i + 1 | 0;
      _tmp$3 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPC13set3Set4iterGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind$3 = curr_entry.val;
        if (_bind$3 === undefined) {
          break _L;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          const _key = _x.key;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return _key;
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0IPC35async8internal9coroutine9CoroutinePB4Hash13hash__combine(self, hasher) {
  _M0IPC13int3IntPB4Hash13hash__combine(self.coro_id, hasher);
}
function _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x) {
  return new _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x);
}
function _M0FP411moonbitlang5async8internal9coroutine18current__coroutine() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_p$2 === undefined) {
    return $panic();
  } else {
    const _p$3 = _p$2;
    return _p$3;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine29has__immediately__ready__task() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
  return !(_p$2.len === 0);
}
function _M0FP411moonbitlang5async8internal9coroutine10reschedule() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
  const n = _p$2.len;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < n) {
      const _bind$3 = _M0MPC15deque5Deque10pop__frontGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later);
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _coro = _Some;
        _coro.ready = false;
        const _bind$4 = _coro.state;
        if (_bind$4.$tag === 4) {
          const _Suspend = _bind$4;
          const _cont = _Suspend._0;
          _coro.state = _M0DTP411moonbitlang5async8internal9coroutine5State7Running__;
          const last_coro = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
          _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro = _coro;
          if (_coro.cancelled && !_coro.shielded) {
            _cont(1);
          } else {
            _cont(0);
          }
          _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro = last_coro;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0IP411moonbitlang5async8internal9coroutine9CoroutinePB4Hash13hash__combine(self, hasher) {
  _M0IPC13int3IntPB4Hash13hash__combine(self.coro_id, hasher);
}
function _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(self) {
  if (!self.ready) {
    const _bind$3 = self.state;
    if (_bind$3.$tag === 4) {
      self.ready = true;
      _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, self);
      return;
    } else {
      return;
    }
  } else {
    return;
  }
}
function _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(self) {
  self.cancelled = true;
  if (!self.shielded) {
    _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(self);
    return;
  } else {
    return;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancel(_cont) {
  const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_bind$3 === undefined) {
    return $panic();
  } else {
    const _Some = _bind$3;
    const _coro = _Some;
    if (_coro.cancelled && !_coro.shielded) {
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS414;
    }
    const _bind$4 = _coro.state;
    if (_bind$4.$tag === 3) {
      _coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(_cont);
    } else {
      $panic();
    }
    return undefined;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS420(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  if (_cont_param === 0) {
    return new _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(undefined);
  } else {
    return new _M0DTPC16result6ResultGOuRPB9CancelledE3Err(_M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled__);
  }
}
function _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont, _err_cont) {
  const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancel((_cont_param) => {
    let _err;
    _L: {
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS420(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
      let _bind$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _bind$5 = _ok._0;
      } else {
        const _err$2 = _bind$4;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$5 === -1) {
        return;
      } else {
        const _Some = _bind$5;
        const _payload = _Some;
        _cont(_payload);
        return;
      }
    }
    _err_cont(_err);
  });
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(-1);
  } else {
    const _Some = _bind$3;
    const _payload = _Some;
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS420(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS434(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const coro = _State_0._1;
        const _it = _M0MPC13set3Set4iterGRP411moonbitlang5async8internal9coroutine9CoroutineE(coro.downstream);
        while (true) {
          const _bind$3 = _M0MPB4Iter4nextGRP411moonbitlang5async8internal9coroutine9CoroutineE(_it);
          if (_bind$3 === undefined) {
            break;
          } else {
            const _Some = _bind$3;
            const _coro = _Some;
            _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
            continue;
          }
        }
        return _M0MPC13set3Set6removeGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
      }
      case 1: {
        const _$42$try$47$98 = _state$2;
        const coro$2 = _$42$try$47$98._1;
        const _try_err = _$42$try$47$98._0;
        coro$2.state = new _M0DTP411moonbitlang5async8internal9coroutine5State4Fail(_try_err);
        _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$2);
        continue _L;
      }
      case 2: {
        const _State_2 = _state$2;
        const coro$3 = _State_2._1;
        const _bind$3 = coro$3.state;
        if (_bind$3.$tag === 3) {
          coro$3.state = _M0DTP411moonbitlang5async8internal9coroutine5State4Done__;
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$3);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$3);
          continue _L;
        }
      }
      default: {
        const _$42$cancellation_handler$47$101 = _state$2;
        const coro$4 = _$42$cancellation_handler$47$101._1;
        const _err = _$42$cancellation_handler$47$101._0;
        if (_err.$tag === 2) {
          coro$4.state = _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled__;
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(undefined, coro$4);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98(_err, coro$4);
          continue _L;
        }
      }
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawn(f, loc) {
  _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id = _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id + 1 | 0;
  const _bind$3 = _M0DTP411moonbitlang5async8internal9coroutine5State7Running__;
  const _bind$4 = [];
  const _bind$5 = _M0MPC13set3Set3SetGRP411moonbitlang5async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$4, 0, 0), undefined);
  const _bind$6 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id;
  const coro = new _M0TP411moonbitlang5async8internal9coroutine9Coroutine(_bind$6, _bind$3, false, false, true, _bind$5, loc);
  const run = (_discard_) => {
    let _err;
    _L: {
      _L$2: {
        const _bind$7 = f((_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS434(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS434(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        });
        let _bind$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _bind$8 = _ok._0;
        } else {
          const _err$2 = _bind$7;
          _err = _err$2._0;
          break _L$2;
        }
        if (_bind$8 === -1) {
        } else {
          const _Some = _bind$8;
          const _payload = _Some;
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS434(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS434(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS474GuE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$cancellation_handler$47$167 = _state$2;
        const _err = _$42$cancellation_handler$47$167._0;
        if (_err.$tag === 2) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok($panic());
        } else {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(_err);
        }
      }
      case 1: {
        const _$42$defer_try$47$162 = _state$2;
        const _defer = _$42$defer_try$47$162._1;
        const _err$2 = _$42$defer_try$47$162._0;
        _defer();
        _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err$2);
        continue _L;
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._1;
        const _cont_param = _State_2._0;
        _defer$2();
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_cont_param);
      }
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE(f, _cont, _err_cont) {
  const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok($panic());
  } else {
    const _Some = _bind$3;
    const _coro = _Some;
    if (_coro.shielded) {
      let _err;
      _L: {
        const _bind$4 = f(_cont, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS474GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some$2 = _bind$5;
          const _payload = _Some$2;
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_payload);
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS474GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
    } else {
      _coro.shielded = true;
      const _defer = () => {
        _coro.shielded = false;
      };
      let _err;
      _L: {
        const _bind$4 = f((_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS474GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS474GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some$2 = _bind$5;
          const _payload = _Some$2;
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS474GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS474GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS516GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
  if (_state.$tag === 0) {
    const _$42$cancellation_handler$47$176 = _state;
    const _err = _$42$cancellation_handler$47$176._0;
    if (_err.$tag === 2) {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
    }
  } else {
    const _State_1 = _state;
    const _cont_param = _State_1._0;
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_cont_param));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, _cont, _err_cont) {
  let _err;
  _L: {
    const _bind$3 = f((_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS516GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    }, (_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS516GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    });
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      const _err$2 = _bind$3;
      _err = _err$2._0;
      break _L;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS516GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS516GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
}
function _M0FP411moonbitlang5async8internal11event__loop10reschedule() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros;
  if (!(_p$2.size === 0)) {
    _M0FP411moonbitlang5async8internal9coroutine10reschedule();
    if (_M0FP411moonbitlang5async8internal9coroutine29has__immediately__ready__task()) {
      _M0FP411moonbitlang5async8internal11event__loop12set__timeout(0, _M0FP411moonbitlang5async8internal11event__loop10reschedule);
      return;
    } else {
      return;
    }
  } else {
    return;
  }
}
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS539GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$defer_try$47$94 = _state$2;
        const _defer = _$42$defer_try$47$94._1;
        const _err = _$42$defer_try$47$94._0;
        _defer();
        return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err(_err);
      }
      case 1: {
        const _State_1 = _state$2;
        const _defer$2 = _State_1._2;
        const waiter = _State_1._1;
        const _bind$3 = waiter.err;
        let _defer_result;
        if (_bind$3 === undefined) {
          const _p$2 = waiter.ret;
          if (_p$2 === undefined) {
            _defer_result = $panic();
          } else {
            const _p$3 = _p$2;
            _defer_result = _p$3;
          }
        } else {
          const _Some = _bind$3;
          const _err$2 = _Some;
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f94(_err$2, _defer$2);
          continue _L;
        }
        _defer$2();
        return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(_defer_result);
      }
      default: {
        const _$42$defer_try$47$95 = _state$2;
        const _defer$3 = _$42$defer_try$47$95._2;
        const controller = _$42$defer_try$47$95._1;
        const _err$2 = _$42$defer_try$47$95._0;
        _M0MP311moonbitlang5async9js__async15AbortController5abort(controller);
        _tmp$2 = new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f94(_err$2, _defer$3);
        continue _L;
      }
    }
  }
}
function _M0MP311moonbitlang5async9js__async7Promise4waitGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(promise, abort_controller, _cont, _err_cont) {
  const waiter = new _M0TP311moonbitlang5async9js__async13PromiseWaiterGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(_M0FP411moonbitlang5async8internal9coroutine18current__coroutine(), undefined, undefined);
  const resolve = (value) => {
    waiter.ret = value;
    const _bind$3 = waiter.coro;
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
      _M0FP411moonbitlang5async8internal11event__loop10reschedule();
      return;
    }
  };
  const reject = (err) => {
    waiter.err = new _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError(err);
    const _bind$3 = waiter.coro;
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
      _M0FP411moonbitlang5async8internal11event__loop10reschedule();
      return;
    }
  };
  _M0MP311moonbitlang5async9js__async7JsValue4then(promise, resolve, reject);
  const _defer = () => {
    waiter.coro = undefined;
  };
  if (abort_controller.$tag === 1) {
    const _Some = abort_controller;
    const _controller = _Some._0;
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine7suspend((_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS539GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE8State__1(_cont_param, waiter, _defer));
          let _bind$5;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _bind$5 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          if (_bind$5 === undefined) {
            return;
          } else {
            const _Some$2 = _bind$5;
            const _payload = _Some$2;
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS539GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f95(_cont_param, _controller, _defer));
          let _bind$5;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _bind$5 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          if (_bind$5 === undefined) {
            return;
          } else {
            const _Some$2 = _bind$5;
            const _payload = _Some$2;
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$4 === -1) {
        return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(undefined);
      } else {
        const _Some$2 = _bind$4;
        const _payload = _Some$2;
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS539GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS539GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS539GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE8State__1(_cont_param, waiter, _defer));
          let _bind$5;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _bind$5 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          if (_bind$5 === undefined) {
            return;
          } else {
            const _Some = _bind$5;
            const _payload = _Some;
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS539GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f94(_cont_param, _defer));
          let _bind$5;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _bind$5 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          if (_bind$5 === undefined) {
            return;
          } else {
            const _Some = _bind$5;
            const _payload = _Some;
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$4 === -1) {
        return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(undefined);
      } else {
        const _Some = _bind$4;
        const _payload = _Some;
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS539GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS539GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS605GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$defer_try$47$148 = _state$2;
        const _defer = _$42$defer_try$47$148._1;
        const _err = _$42$defer_try$47$148._0;
        _defer();
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(_err);
      }
      case 1: {
        const _State_1 = _state$2;
        const _defer$2 = _State_1._1;
        const _cont_param = _State_1._0;
        _defer$2();
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_cont_param);
      }
      case 2: {
        const _$42$try$47$153 = _state$2;
        const _defer$3 = _$42$try$47$153._2;
        const reject = _$42$try$47$153._1;
        const _try_err = _$42$try$47$153._0;
        if (_try_err.$tag === 2) {
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE19_2adefer__try_2f148(_try_err, _defer$3);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(reject(_M0FP15Error10to__string(_try_err)), _defer$3);
          continue _L;
        }
      }
      default: {
        const _State_3 = _state$2;
        const _defer$4 = _State_3._3;
        const reject$2 = _State_3._2;
        const resolve = _State_3._1;
        const _cont_param$2 = _State_3._0;
        if (_cont_param$2.$tag === 0) {
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(reject$2(_M0MP311moonbitlang5async9js__async7JsValue12abort__error()), _defer$4);
          continue _L;
        } else {
          const _Some = _cont_param$2;
          const _ret = _Some._0;
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(resolve(_ret), _defer$4);
          continue _L;
        }
      }
    }
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, abort_signal) {
  const promise = _M0MP311moonbitlang5async9js__async7JsValue12new__promise((resolve, reject) => {
    _M0FP411moonbitlang5async8internal9coroutine5spawn((_cont, _err_cont) => {
      const coro = _M0FP411moonbitlang5async8internal9coroutine18current__coroutine();
      const abort_handler = () => {
        _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(coro);
      };
      if (abort_signal.$tag === 1) {
        const _Some = abort_signal;
        const _signal = _Some._0;
        _M0MP311moonbitlang5async9js__async11AbortSignal9on__abort(_signal, abort_handler);
      }
      const _defer = () => {
        if (abort_signal.$tag === 1) {
          const _Some = abort_signal;
          const _signal = _Some._0;
          _M0MP311moonbitlang5async9js__async11AbortSignal23remove__abort__listener(_signal, abort_handler);
          return;
        } else {
          return;
        }
      };
      if (abort_signal.$tag === 1) {
        const _Some = abort_signal;
        const _signal = _Some._0;
        if (_M0MP311moonbitlang5async9js__async11AbortSignal7aborted(_signal)) {
          _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(coro);
        }
      }
      let _err;
      _L: {
        const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS605GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$5 === -1) {
              return;
            } else {
              const _Some = _bind$5;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS605GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$5 === -1) {
              return;
            } else {
              const _Some = _bind$5;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _bind$4 = _ok._0;
        } else {
          const _err$2 = _bind$3;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$4 === undefined) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some = _bind$4;
          const _payload = _Some;
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS605GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS605GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
    }, "src/js_async/js_async.mbt:215:13-239:7@moonbitlang/async");
  });
  _M0FP411moonbitlang5async8internal11event__loop10reschedule();
  return promise;
}
function _M0IP311moonbitlang5async9js__async7JsErrorPB4Show6output(self, logger) {
  const _JsError = self;
  const _value = _JsError._0;
  logger.method_table.method_4(logger.self, { self: _M0MP311moonbitlang5async9js__async7JsValue10to__string(_value), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return self;
}
function _M0IP319moonbit_2dcommunity7rabbita2js5ValuePB4Show6output(self, logger) {
  logger.method_table.method_0(logger.self, _M0MP319moonbit_2dcommunity7rabbita2js5Value10to__string(self));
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(self, args) {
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
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok) {
  const res = new _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(_M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined()));
  _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi(op, (v) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(v);
  }, (e) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(new _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(e));
  });
  const _bind$3 = res.val;
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    const _v = _Ok._0;
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(map_ok(_v));
  } else {
    const _Err = _bind$3;
    const _e = _Err._0;
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(_e);
  }
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGRP319moonbit_2dcommunity7rabbita2js5ValueE;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok);
}
function _M0MP319moonbit_2dcommunity7rabbita2js8Optional9undefinedGRP319moonbit_2dcommunity7rabbita2js5ValueE() {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined();
}
function _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
}
function _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE() {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value4null();
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__5cause(self) {
  const _Error_ = self;
  const _inner = _Error_._0;
  const cause = _M0MP319moonbit_2dcommunity7rabbita2js7Error__10cause__ffi(_inner);
  return !_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(cause) ? new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(cause) : _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
}
function _M0IP319moonbit_2dcommunity7rabbita2js7Error__PB4Show6output(self, logger) {
  logger.method_table.method_0(logger.self, "@js.Error: ");
  const _Error_ = self;
  const _inner = _Error_._0;
  _M0MPB6Logger13write__objectGRP319moonbit_2dcommunity7rabbita2js5ValueE(logger, _inner);
  const _bind$3 = _M0MP319moonbit_2dcommunity7rabbita2js7Error__5cause(self);
  if (_bind$3.$tag === 1) {
    const _Some = _bind$3;
    const _cause_inner = _Some._0;
    logger.method_table.method_0(logger.self, "\n  caused by:\n");
    _M0MPB6Logger13write__objectGRP319moonbit_2dcommunity7rabbita2js5ValueE(logger, _cause_inner);
    return;
  } else {
    return;
  }
}
function _M0FP46vectie8moonproj7browser4host4prop(target, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key);
}
function _M0FP46vectie8moonproj7browser4host13global__value(key) {
  return _M0FP46vectie8moonproj7browser4host4prop(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, key);
}
function _M0FP46vectie8moonproj7browser4host5undef() {
  const _p$2 = _M0MP319moonbit_2dcommunity7rabbita2js8Optional9undefinedGRP319moonbit_2dcommunity7rabbita2js5ValueE();
  return _p$2;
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
function _M0FP46vectie8moonproj7browser4host6truthy(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP46vectie8moonproj7browser4host13global__value("Boolean"), [item]);
}
function _M0FP46vectie8moonproj7browser4host6number(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(_M0FP46vectie8moonproj7browser4host13global__value("Number"), [item]);
}
function _M0FP46vectie8moonproj7browser4host4same(a, b) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(a) && _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(b) ? _M0FP46vectie8moonproj7browser4host6number(a) === _M0FP46vectie8moonproj7browser4host6number(b) : _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "is", [a, b]);
}
function _M0FP46vectie8moonproj7browser4host7combine(a, b) {
  if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(a) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(b)) {
    const _p$2 = `${_M0FP46vectie8moonproj7browser4host6string(a)}${_M0FP46vectie8moonproj7browser4host6string(b)}`;
    return _p$2;
  } else {
    const _p$2 = _M0FP46vectie8moonproj7browser4host6number(a) + _M0FP46vectie8moonproj7browser4host6number(b);
    return _p$2;
  }
}
function _M0FP46vectie8moonproj7browser4host10call__void(target, key, args) {
  _M0FP46vectie8moonproj7browser4host4call(target, key, args);
}
function _M0FP46vectie8moonproj7browser4host3obj(fields) {
  const result = _M0MP319moonbit_2dcommunity7rabbita2js6Object3new();
  const _bind$3 = fields.len;
  const _bind$4 = fields.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const _foreach_element = _bind$4[_];
      const _key = _foreach_element._0;
      const _value = _foreach_element._1;
      if (_key === "__proto__") {
        _M0FP46vectie8moonproj7browser4host10own__field(result, _key, _value);
      } else {
        _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(result, _key, _value);
      }
      _tmp$2 = _ + 1 | 0;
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
  const _bind$3 = items.length;
  let _tmp$2 = 1;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$3) {
      _L: {
        const source = i >>> 0 < items.length ? items[i] : $oob();
        if (!_M0FP46vectie8moonproj7browser4host6exists(source)) {
          break _L;
        }
        const keys = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "keys", [source]);
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7entries(keys);
        const _bind$5 = _bind$4.length;
        let _tmp$3 = 0;
        while (true) {
          const _ = _tmp$3;
          if (_ < _bind$5) {
            const key = _bind$4[_];
            const name = _M0FP46vectie8moonproj7browser4host6string(key);
            if (name === "__proto__") {
              _M0FP46vectie8moonproj7browser4host10own__field(dest, name, _M0FP46vectie8moonproj7browser4host4prop(source, name));
            } else {
              _M0FP46vectie8moonproj7browser4host3put(dest, name, _M0FP46vectie8moonproj7browser4host4prop(source, name));
            }
            _tmp$3 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break _L;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return dest;
}
function _M0FP46vectie8moonproj7browser4host7without(source, excluded) {
  const result = _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), source]);
  const _bind$3 = excluded.len;
  const _bind$4 = excluded.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const key = _bind$4[_];
      _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Reflect"), "deleteProperty", [result, key]);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function _M0FP46vectie8moonproj7browser4host8sequence(items) {
  return items;
}
function _M0FP46vectie8moonproj7browser4host14default__value(item, other) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? other() : item;
}
function _M0FP46vectie8moonproj7browser4host7checked(op) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, undefined);
}
function _M0FP46vectie8moonproj7browser4host6create(name, args) {
  return _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value(name), args);
}
function _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS796(_state) {
  const _$42$try$47$124 = _state;
  const _try_err = _$42$try$47$124._0;
  let err;
  _L: {
    switch (_try_err.$tag) {
      case 2: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_try_err);
      }
      case 3: {
        const _BrowserError = _try_err;
        const _err = _BrowserError._0;
        err = _err;
        break _L;
      }
      case 1: {
        const _Error_ = _try_err;
        const _err$2 = _Error_._0;
        err = _err$2;
        break _L;
      }
      default: {
        const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
        const _p$2 = _M0FP15Error10to__string(_try_err);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host4call(_tmp$2, "reject", [_M0FP46vectie8moonproj7browser4host6create("Error", [_p$2])])));
      }
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Promise"), "reject", [err])));
}
function _M0FP46vectie8moonproj7browser4host7promise(work) {
  const _p$2 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncGRP319moonbit_2dcommunity7rabbita2js5ValueE((_cont, _err_cont) => {
    let _err;
    _L: {
      const _bind$3 = work(_cont, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS796(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_cont_param));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _tmp$2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$2 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      const _tmp$3 = _tmp$2;
      if (_tmp$3.$tag === 1) {
        const _Some = _tmp$3;
        const _payload = _Some._0;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_payload));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
    return _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS796(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
}
function _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS818(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _value = _Ok._0;
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
  } else {
    const _Err = _cont_param;
    const _reason = _Err._0;
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(new _M0DTPC15error5Error64vectie_2fmoonproj_2fbrowser_2fhost_2eBrowserError_2eBrowserError(_reason));
  }
}
function _M0FP46vectie8moonproj7browser4host4wait(op, _cont, _err_cont) {
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(op);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const pending = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "resolve", [_tmp$3]);
  const _p$2 = (item) => new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(item);
  const _p$3 = (reason) => new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(reason);
  const result = _M0FP46vectie8moonproj7browser4host4call(pending, "then", [_p$2, _p$3]);
  const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(result, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None__, (_cont_param) => {
    let _err;
    _L: {
      const _bind$5 = _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS818(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_cont_param));
      let _tmp$4;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$4 = _ok._0;
      } else {
        const _err$2 = _bind$5;
        _err = _err$2._0;
        break _L;
      }
      const _tmp$5 = _tmp$4;
      if (_tmp$5.$tag === 1) {
        const _Some = _tmp$5;
        const _payload = _Some._0;
        _cont(_payload);
        return;
      } else {
        return;
      }
    }
    _err_cont(_err);
  }, _err_cont);
  let _bind$5;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _bind$5 = _ok._0;
  } else {
    return _bind$4;
  }
  if (_bind$5 === undefined) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  } else {
    const _Some = _bind$5;
    const _payload = _Some;
    return _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS818(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_payload));
  }
}
function _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS840(_state) {
  if (_state.$tag === 0) {
    const _$42$try$47$146 = _state;
    const _try_err = _$42$try$47$146._0;
    let err;
    _L: {
      switch (_try_err.$tag) {
        case 2: {
          return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err(_try_err);
        }
        case 3: {
          const _BrowserError = _try_err;
          const _err = _BrowserError._0;
          err = _err;
          break _L;
        }
        case 1: {
          const _Error_ = _try_err;
          const _err$2 = _Error_._0;
          err = _err$2;
          break _L;
        }
        default: {
          const _p$2 = _M0FP15Error10to__string(_try_err);
          return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_M0FP46vectie8moonproj7browser4host6create("Error", [_p$2])));
        }
      }
    }
    return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(err));
  } else {
    const _State_1 = _state;
    const _cont_param = _State_1._0;
    return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(_cont_param));
  }
}
function _M0FP46vectie8moonproj7browser4host11wrap__async(op, _cont, _err_cont) {
  let _err;
  _L: {
    const _bind$3 = op((_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS840(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    }, (_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS840(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    });
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      const _err$2 = _bind$3;
      _err = _err$2._0;
      break _L;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS840(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS840(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_err));
}
function _M0FP46vectie8moonproj7browser4host6reject(reason) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP46vectie8moonproj7browser4host12BrowserErrorE3Err(new _M0DTPC15error5Error64vectie_2fmoonproj_2fbrowser_2fhost_2eBrowserError_2eBrowserError(reason));
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7fixtureN16_2aasync__driverS870(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const api = _State_1._5;
        const config = _State_1._4;
        const time = _State_1._3;
        const root = _State_1._2;
        const run = _State_1._1;
        const _cont_param = _State_1._0;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$3 = { _0: "root", _1: root };
          const _tmp$4 = { _0: "api", _1: api };
          const _tmp$5 = { _0: "board", _1: _cont_param };
          const _tmp$6 = { _0: "config", _1: config };
          const _p$2 = () => {
            const _p$3 = "2026-10-14T00:00:00Z";
            time.val = _p$3;
            time.val;
            return _M0FP46vectie8moonproj7browser4host5undef();
          };
          return _M0FP46vectie8moonproj7browser4host6invoke(run, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, { _0: "tick", _1: _p$2 }], 5))]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7fixtureN16_2aasync__driverS870(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2618State__0(_cont_param$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2618State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const value = _State_2._6;
        const api$2 = _State_2._5;
        const config$2 = _State_2._4;
        const time$2 = _State_2._3;
        const root$2 = _State_2._2;
        const run$2 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "create";
          return _M0FP46vectie8moonproj7browser4host4call(api$2, "act", [_p$2, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), value, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "execution_digest") }], 1))])]);
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7fixtureN16_2aasync__driverS870(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2618State__1(_cont_param$3, run$2, root$2, time$2, config$2, api$2, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2618State__1(_payload, run$2, root$2, time$2, config$2, api$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7fixtureN16_2aasync__driverS871(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const attempted = _State_0._1;
        if (attempted.$tag === 1) {
          const _Ok = attempted;
          const _value = _Ok._0;
          if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
          }
        } else {
          const _Err = attempted;
          const _thrown = _Err._0;
          const _bind$3 = _M0FP46vectie8moonproj7browser4host6reject(_thrown);
          let _tmp$3;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$3 = _ok._0;
          } else {
            return _bind$3;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const root = _State_1._1;
        const _cont_param = _State_1._0;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_2"), "rm"), [root, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }, { _0: "force", _1: true }], 2))]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7fixtureN16_2aasync__driverS871(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2418State__0(_cont_param$2, _cont_param));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2418State__0(_payload, _cont_param);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._3;
        const _cont$2 = _State_2._2;
        const run = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const time = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test3now.val);
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_4"), "default");
          const _p$2 = "data";
          const _tmp$6 = { _0: "data", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "join", [_cont_param$2, _p$2]) };
          const _p$3 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)))));
          const _tmp$7 = { _0: "config", _1: _p$3 };
          const _p$4 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont$3, _err_cont$3) => {
            const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _p$5 = "No operator review";
            const _bind$5 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$8, [_p$5]));
            let _tmp$9;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$9 = _ok._0;
            } else {
              return _bind$5;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$9));
          });
          const _tmp$8 = { _0: "readOperatorJson", _1: _p$4 };
          const _p$5 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont$3, _err_cont$3) => {
            const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _p$6 = "Forbidden native call";
            const _bind$5 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$9, [_p$6]));
            let _tmp$10;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$10 = _ok._0;
            } else {
              return _bind$5;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$10));
          });
          const _tmp$9 = { _0: "runMoonflow", _1: _p$5 };
          const _p$6 = () => time.val;
          return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, _tmp$8, _tmp$9, { _0: "now", _1: _p$6 }], 5));
        });
        let config;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          config = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_7"), "createDeliverableHost"), [config]));
        let api;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          api = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$3, _err_cont$3) => {
          const value = _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7options.val, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspaceRoot", _1: _cont_param$2 }], 1))]);
          const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _p$2 = "preview";
            return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$2, value]);
          }, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$8 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7fixtureN16_2aasync__driverS870(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2618State__2(_cont_param$3, run, _cont_param$2, time, config, api, value, _cont$3, _err_cont$3));
              let _tmp$5;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _tmp$5 = _ok._0;
              } else {
                const _err$2 = _bind$8;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$6 = _tmp$5;
              if (_tmp$6.$tag === 1) {
                const _Some = _tmp$6;
                const _payload = _Some._0;
                _cont$3(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
          let _tmp$5;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$5 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$6 = _tmp$5;
          if (_tmp$6.$tag === 1) {
            const _Some = _tmp$6;
            const _payload = _Some._0;
            return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7fixtureN16_2aasync__driverS870(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2618State__2(_payload, run, _cont_param$2, time, config, api, value, _cont$3, _err_cont$3));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7fixtureN16_2aasync__driverS871(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2418State__1(_cont_param$3, _cont_param$2, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _bind$7;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _bind$7 = _ok._0;
        } else {
          return _bind$6;
        }
        if (_bind$7 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$7;
          const _payload = _Some;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2418State__1(_payload, _cont_param$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7fixture(run) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_2"), "mkdtemp");
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_4"), "default");
      const _tmp$4 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_3"), "default"), "tmpdir", []);
      const _p$2 = "moonproj-prerequisites-";
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "join", [_tmp$4, _p$2])]);
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7fixtureN16_2aasync__driverS871(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2418State__2(_cont_param, run, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$3 = _tmp$2;
        if (_tmp$3.$tag === 1) {
          const _Some = _tmp$3;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7fixtureN16_2aasync__driverS871(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test74_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2efixtureL5StateS2418State__2(_payload, run, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const restarted = _State_1._3;
        const preview = _State_1._2;
        const board = _State_1._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _p$2 = () => {
            const _p$3 = "prerequisites";
            return _M0FP46vectie8moonproj7browser4host4call(restarted, "act", [_p$3, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4body.val, [board]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview, "execution_digest") }], 1))])]);
          };
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$3 = "differs";
          const _p$4 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "rejects", [_p$2, _M0FP46vectie8moonproj7browser4host4make(_tmp$4, [_p$3, _p$4])]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__0(_cont_param));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg = _State_2._7;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const child_file = _State_2._4;
        const restarted$2 = _State_2._3;
        const preview$2 = _State_2._2;
        const board$2 = _State_2._1;
        const _cont_param = _State_2._0;
        const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
        const _p$2 = "Current task prerequisites";
        const _p$3 = "";
        _M0FP46vectie8moonproj7browser4host4call(_arg, "match", [_cont_param, _M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_p$2, _p$3])]);
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_2"), "writeFile");
          const _p$4 = "different bytes";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$6, [child_file, _p$4]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__1(_cont_param$2, board$2, preview$2, restarted$2, _cont$2, _err_cont$2));
            let _tmp$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$6 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$7 = _tmp$6;
            if (_tmp$7.$tag === 1) {
              const _Some = _tmp$7;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$6;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$6 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$7 = _tmp$6;
        if (_tmp$7.$tag === 1) {
          const _Some = _tmp$7;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__1(_payload, board$2, preview$2, restarted$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const child_file$2 = _State_3._4;
        const restarted$3 = _State_3._3;
        const preview$3 = _State_3._2;
        const board$3 = _State_3._1;
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_2"), "readFile");
          const _p$4 = "utf8";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$8, [child_file$2, _p$4]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__2(_cont_param$2, board$3, preview$3, restarted$3, child_file$2, _cont$3, _err_cont$3, _arg$2));
            let _tmp$8;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$8 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$9 = _tmp$8;
            if (_tmp$9.$tag === 1) {
              const _Some = _tmp$9;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$8;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$8 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__2(_payload, board$3, preview$3, restarted$3, child_file$2, _cont$3, _err_cont$3, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$4 = _State_4._5;
        const child_file$3 = _State_4._4;
        const restarted$4 = _State_4._3;
        const preview$4 = _State_4._2;
        const board$4 = _State_4._1;
        const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$4 = "prerequisites";
          return _M0FP46vectie8moonproj7browser4host4call(restarted$4, "act", [_p$4, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4body.val, [board$4]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview$4, "execution_digest") }], 1))])]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__3(_cont_param$2, board$4, preview$4, restarted$4, child_file$3, _cont$4, _err_cont$4));
            let _tmp$10;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$10 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$11 = _tmp$10;
            if (_tmp$11.$tag === 1) {
              const _Some = _tmp$11;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$10;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$10 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$11 = _tmp$10;
        if (_tmp$11.$tag === 1) {
          const _Some = _tmp$11;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__3(_payload, board$4, preview$4, restarted$4, child_file$3, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._7;
        const _cont$5 = _State_5._6;
        const base = _State_5._5;
        const restarted$5 = _State_5._4;
        const saved = _State_5._3;
        const preview$5 = _State_5._2;
        const board$5 = _State_5._1;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_4"), "default");
          const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(saved, "id");
          const _p$4 = "inputs/draft.json";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "join", [base, _tmp$13, _p$4]);
        });
        let child_file$4;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          child_file$4 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_2"), "rm"), [child_file$4]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__4(_cont_param$2, board$5, preview$5, restarted$5, child_file$4, _cont$5, _err_cont$5));
            let _tmp$12;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$12 = _ok._0;
            } else {
              const _err$2 = _bind$9;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$13 = _tmp$12;
            if (_tmp$13.$tag === 1) {
              const _Some = _tmp$13;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$12;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$12 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__4(_payload, board$5, preview$5, restarted$5, child_file$4, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._7;
        const _cont$6 = _State_6._6;
        const base$2 = _State_6._5;
        const restarted$6 = _State_6._4;
        const saved$2 = _State_6._3;
        const preview$6 = _State_6._2;
        const board$6 = _State_6._1;
        const _cont_param$2 = _State_6._0;
        const _p$4 = (value) => {
          const _p$5 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(value, "id"), _M0FP46vectie8moonproj7browser4host4prop(board$6, "id"));
          return _p$5;
        };
        const original = _M0FP46vectie8moonproj7browser4host4call(_cont_param$2, "find", [_p$4]);
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default"), "deepEqual", [_M0FP46vectie8moonproj7browser4host4prop(original, "graph"), _M0FP46vectie8moonproj7browser4host4prop(board$6, "graph")]));
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _p$5 = () => {
            const _p$6 = "prepare";
            return _M0FP46vectie8moonproj7browser4host4call(restarted$6, "act", [_p$6, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _M0FP46vectie8moonproj7browser4host4prop(saved$2, "id") }], 1))]);
          };
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$6 = "deliverable_review_file";
          const _p$7 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "rejects", [_p$5, _M0FP46vectie8moonproj7browser4host4make(_tmp$15, [_p$6, _p$7])]);
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__5(_cont_param$3, board$6, preview$6, saved$2, restarted$6, base$2, _cont$6, _err_cont$6));
            let _tmp$14;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$14 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$15 = _tmp$14;
            if (_tmp$15.$tag === 1) {
              const _Some = _tmp$15;
              const _payload = _Some._0;
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$14;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$14 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$15 = _tmp$14;
        if (_tmp$15.$tag === 1) {
          const _Some = _tmp$15;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__5(_payload, board$6, preview$6, saved$2, restarted$6, base$2, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._7;
        const _cont$7 = _State_7._6;
        const base$3 = _State_7._5;
        const restarted$7 = _State_7._4;
        const saved$3 = _State_7._3;
        const preview$7 = _State_7._2;
        const board$7 = _State_7._1;
        const _bind$11 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(restarted$7, "list", []), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__6(_cont_param$3, board$7, preview$7, saved$3, restarted$7, base$3, _cont$7, _err_cont$7));
            let _tmp$16;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$16 = _ok._0;
            } else {
              const _err$2 = _bind$12;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$17 = _tmp$16;
            if (_tmp$17.$tag === 1) {
              const _Some = _tmp$17;
              const _payload = _Some._0;
              _cont$7(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
        let _tmp$16;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$16 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__6(_payload, board$7, preview$7, saved$3, restarted$7, base$3, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 8: {
        const _$42$for_8 = _state$2;
        const _err_cont$8 = _$42$for_8._9;
        const _cont$8 = _$42$for_8._8;
        const _bind$12 = _$42$for_8._7;
        const _bind$13 = _$42$for_8._6;
        const base$4 = _$42$for_8._5;
        const restarted$8 = _$42$for_8._4;
        const saved$4 = _$42$for_8._3;
        const preview$8 = _$42$for_8._2;
        const board$8 = _$42$for_8._1;
        const _ = _$42$for_8._0;
        if (_ < _bind$12) {
          const ref_value = _bind$13[_];
          const _arg$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _bind$14 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_2"), "readFile"), [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_4"), "default"), "join", [base$4, _M0FP46vectie8moonproj7browser4host4prop(board$8, "id"), ref_value])]), (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$15 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__10(_cont_param$3, board$8, preview$8, saved$4, restarted$8, base$4, ref_value, _, _bind$13, _bind$12, _cont$8, _err_cont$8, _arg$3));
              let _tmp$18;
              if (_bind$15.$tag === 1) {
                const _ok = _bind$15;
                _tmp$18 = _ok._0;
              } else {
                const _err$2 = _bind$15;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$19 = _tmp$18;
              if (_tmp$19.$tag === 1) {
                const _Some = _tmp$19;
                const _payload = _Some._0;
                _cont$8(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$8(_err);
          }, _err_cont$8);
          let _tmp$18;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$18 = _ok._0;
          } else {
            return _bind$14;
          }
          const _tmp$19 = _tmp$18;
          if (_tmp$19.$tag === 1) {
            const _Some = _tmp$19;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__10(_payload, board$8, preview$8, saved$4, restarted$8, base$4, ref_value, _, _bind$13, _bind$12, _cont$8, _err_cont$8, _arg$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__7(undefined, board$8, preview$8, saved$4, restarted$8, base$4, _cont$8, _err_cont$8);
          continue _L;
        }
      }
      case 9: {
        const _State_9 = _state$2;
        const _cont_param$3 = _State_9._12;
        const _arg$3 = _State_9._11;
        const _err_cont$9 = _State_9._10;
        const _cont$9 = _State_9._9;
        const _bind$14 = _State_9._8;
        const _bind$15 = _State_9._7;
        const _$2 = _State_9._6;
        const base$5 = _State_9._5;
        const restarted$9 = _State_9._4;
        const saved$5 = _State_9._3;
        const preview$9 = _State_9._2;
        const board$9 = _State_9._1;
        const _cont_param$4 = _State_9._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$3, "deepEqual", [_cont_param$3, _cont_param$4]);
        _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429_2afor__8(_$2 + 1 | 0, board$9, preview$9, saved$5, restarted$9, base$5, _bind$15, _bind$14, _cont$9, _err_cont$9);
        continue _L;
      }
      case 10: {
        const _State_10 = _state$2;
        const _arg$4 = _State_10._12;
        const _err_cont$10 = _State_10._11;
        const _cont$10 = _State_10._10;
        const _bind$16 = _State_10._9;
        const _bind$17 = _State_10._8;
        const _$3 = _State_10._7;
        const ref_value = _State_10._6;
        const base$6 = _State_10._5;
        const restarted$10 = _State_10._4;
        const saved$6 = _State_10._3;
        const preview$10 = _State_10._2;
        const board$10 = _State_10._1;
        const _cont_param$5 = _State_10._0;
        const _bind$18 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_2"), "readFile"), [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_4"), "default"), "join", [base$6, _M0FP46vectie8moonproj7browser4host4prop(saved$6, "id"), ref_value])]), (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$19 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__9(_cont_param$6, board$10, preview$10, saved$6, restarted$10, base$6, _$3, _bind$17, _bind$16, _cont$10, _err_cont$10, _arg$4, _cont_param$5));
            let _tmp$18;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$18 = _ok._0;
            } else {
              const _err$2 = _bind$19;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$19 = _tmp$18;
            if (_tmp$19.$tag === 1) {
              const _Some = _tmp$19;
              const _payload = _Some._0;
              _cont$10(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$10(_err);
        }, _err_cont$10);
        let _tmp$18;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$18 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$19 = _tmp$18;
        if (_tmp$19.$tag === 1) {
          const _Some = _tmp$19;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3428State__9(_payload, board$10, preview$10, saved$6, restarted$10, base$6, _$3, _bind$17, _bind$16, _cont$10, _err_cont$10, _arg$4, _cont_param$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 11: {
        const _State_11 = _state$2;
        const _arg$5 = _State_11._8;
        const _err_cont$11 = _State_11._7;
        const _cont$11 = _State_11._6;
        const restarted$11 = _State_11._5;
        const saved$7 = _State_11._4;
        const preview$11 = _State_11._3;
        const board$11 = _State_11._2;
        const root = _State_11._1;
        const _cont_param$6 = _State_11._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$5, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$6, "length"), 2]);
        const _bind$19 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$20 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_4"), "default");
          const _p$5 = "data/deliverables";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$20, "join", [root, _p$5]);
        });
        let base$7;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          base$7 = _ok._0;
        } else {
          return _bind$19;
        }
        const _p$5 = "source-plan.json";
        const _bind$20 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$5, _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(board$11, "source"), "local_evidence"), "files"), 0), "artifact_ref")]));
        const _bind$21 = _bind$20.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429_2afor__8(0, board$11, preview$11, saved$7, restarted$11, base$7, _bind$20, _bind$21, _cont$11, _err_cont$11);
        continue _L;
      }
      case 12: {
        const _State_12 = _state$2;
        const _arg$6 = _State_12._8;
        const _err_cont$12 = _State_12._7;
        const _cont$12 = _State_12._6;
        const restarted$12 = _State_12._5;
        const saved$8 = _State_12._4;
        const preview$12 = _State_12._3;
        const board$12 = _State_12._2;
        const root$2 = _State_12._1;
        const _cont_param$7 = _State_12._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$6, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$7, "id"), _M0FP46vectie8moonproj7browser4host4prop(saved$8, "id")]);
        const _arg$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
        const _bind$22 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(restarted$12, "list", []), (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$23 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__11(_cont_param$8, root$2, board$12, preview$12, saved$8, restarted$12, _cont$12, _err_cont$12, _arg$7));
            let _tmp$20;
            if (_bind$23.$tag === 1) {
              const _ok = _bind$23;
              _tmp$20 = _ok._0;
            } else {
              const _err$2 = _bind$23;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$21 = _tmp$20;
            if (_tmp$21.$tag === 1) {
              const _Some = _tmp$21;
              const _payload = _Some._0;
              _cont$12(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$12(_err);
        }, _err_cont$12);
        let _tmp$20;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$20 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$21 = _tmp$20;
        if (_tmp$21.$tag === 1) {
          const _Some = _tmp$21;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__11(_payload, root$2, board$12, preview$12, saved$8, restarted$12, _cont$12, _err_cont$12, _arg$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 13: {
        const _State_13 = _state$2;
        const _err_cont$13 = _State_13._7;
        const _cont$13 = _State_13._6;
        const preview$13 = _State_13._5;
        const tick = _State_13._4;
        const config = _State_13._3;
        const board$13 = _State_13._2;
        const root$3 = _State_13._1;
        const _cont_param$8 = _State_13._0;
        const _bind$23 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$22 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _tmp$23 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$8, "status");
          const _p$6 = "awaiting_import";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$22, "equal", [_tmp$23, _p$6]);
        });
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(tick, []));
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_7"), "createDeliverableHost"), [config]));
        let restarted$13;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          restarted$13 = _ok._0;
        } else {
          return _bind$25;
        }
        const _arg$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
        const _bind$26 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$6 = "prerequisites";
          return _M0FP46vectie8moonproj7browser4host4call(restarted$13, "act", [_p$6, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4body.val, [board$13]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview$13, "execution_digest") }], 1))])]);
        }, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$27 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__12(_cont_param$9, root$3, board$13, preview$13, _cont_param$8, restarted$13, _cont$13, _err_cont$13, _arg$8));
            let _tmp$22;
            if (_bind$27.$tag === 1) {
              const _ok = _bind$27;
              _tmp$22 = _ok._0;
            } else {
              const _err$2 = _bind$27;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$23 = _tmp$22;
            if (_tmp$23.$tag === 1) {
              const _Some = _tmp$23;
              const _payload = _Some._0;
              _cont$13(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$13(_err);
        }, _err_cont$13);
        let _tmp$22;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$22 = _ok._0;
        } else {
          return _bind$26;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__12(_payload, root$3, board$13, preview$13, _cont_param$8, restarted$13, _cont$13, _err_cont$13, _arg$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 14: {
        const _State_14 = _state$2;
        const _arg$9 = _State_14._9;
        const _err_cont$14 = _State_14._8;
        const _cont$14 = _State_14._7;
        const preview$14 = _State_14._6;
        const tick$2 = _State_14._5;
        const config$2 = _State_14._4;
        const board$14 = _State_14._3;
        const api = _State_14._2;
        const root$4 = _State_14._1;
        const _cont_param$9 = _State_14._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$9, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$9, "length"), 1]);
        const _bind$27 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$6 = "prerequisites";
          return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$6, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4body.val, [board$14]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview$14, "execution_digest") }], 1))])]);
        }, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$28 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__13(_cont_param$10, root$4, board$14, config$2, tick$2, preview$14, _cont$14, _err_cont$14));
            let _tmp$24;
            if (_bind$28.$tag === 1) {
              const _ok = _bind$28;
              _tmp$24 = _ok._0;
            } else {
              const _err$2 = _bind$28;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$25 = _tmp$24;
            if (_tmp$25.$tag === 1) {
              const _Some = _tmp$25;
              const _payload = _Some._0;
              _cont$14(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$14(_err);
        }, _err_cont$14);
        let _tmp$24;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$24 = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$25 = _tmp$24;
        if (_tmp$25.$tag === 1) {
          const _Some = _tmp$25;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__13(_payload, root$4, board$14, config$2, tick$2, preview$14, _cont$14, _err_cont$14);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 15: {
        const _State_15 = _state$2;
        const _err_cont$15 = _State_15._8;
        const _cont$15 = _State_15._7;
        const preview$15 = _State_15._6;
        const tick$3 = _State_15._5;
        const config$3 = _State_15._4;
        const board$15 = _State_15._3;
        const api$2 = _State_15._2;
        const root$5 = _State_15._1;
        const _arg$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
        const _bind$28 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api$2, "list", []), (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$29 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__14(_cont_param$10, root$5, api$2, board$15, config$3, tick$3, preview$15, _cont$15, _err_cont$15, _arg$10));
            let _tmp$26;
            if (_bind$29.$tag === 1) {
              const _ok = _bind$29;
              _tmp$26 = _ok._0;
            } else {
              const _err$2 = _bind$29;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$27 = _tmp$26;
            if (_tmp$27.$tag === 1) {
              const _Some = _tmp$27;
              const _payload = _Some._0;
              _cont$15(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$15(_err);
        }, _err_cont$15);
        let _tmp$26;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$26 = _ok._0;
        } else {
          return _bind$28;
        }
        const _tmp$27 = _tmp$26;
        if (_tmp$27.$tag === 1) {
          const _Some = _tmp$27;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__14(_payload, root$5, api$2, board$15, config$3, tick$3, preview$15, _cont$15, _err_cont$15, _arg$10);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 16: {
        const _State_16 = _state$2;
        const _err_cont$16 = _State_16._8;
        const _cont$16 = _State_16._7;
        const preview$16 = _State_16._6;
        const tick$4 = _State_16._5;
        const config$4 = _State_16._4;
        const board$16 = _State_16._3;
        const api$3 = _State_16._2;
        const root$6 = _State_16._1;
        const _bind$29 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$28 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _p$6 = () => {
            const _p$7 = "prerequisites";
            const _tmp$29 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
            const _tmp$30 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4body.val, [board$16]);
            const _p$8 = "Changed";
            return _M0FP46vectie8moonproj7browser4host4call(api$3, "act", [_p$7, _M0FP46vectie8moonproj7browser4host5merge([_tmp$29, _tmp$30, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "reason", _1: _p$8 }, { _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview$16, "execution_digest") }], 2))])]);
          };
          const _tmp$29 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$7 = "Preview";
          const _p$8 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$28, "rejects", [_p$6, _M0FP46vectie8moonproj7browser4host4make(_tmp$29, [_p$7, _p$8])]);
        }, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$30 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__15(_cont_param$10, root$6, api$3, board$16, config$4, tick$4, preview$16, _cont$16, _err_cont$16));
            let _tmp$28;
            if (_bind$30.$tag === 1) {
              const _ok = _bind$30;
              _tmp$28 = _ok._0;
            } else {
              const _err$2 = _bind$30;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$29 = _tmp$28;
            if (_tmp$29.$tag === 1) {
              const _Some = _tmp$29;
              const _payload = _Some._0;
              _cont$16(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$16(_err);
        }, _err_cont$16);
        let _tmp$28;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$28 = _ok._0;
        } else {
          return _bind$29;
        }
        const _tmp$29 = _tmp$28;
        if (_tmp$29.$tag === 1) {
          const _Some = _tmp$29;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__15(_payload, root$6, api$3, board$16, config$4, tick$4, preview$16, _cont$16, _err_cont$16);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 17: {
        const _State_17 = _state$2;
        const _arg$11 = _State_17._9;
        const _err_cont$17 = _State_17._8;
        const _cont$17 = _State_17._7;
        const preview$17 = _State_17._6;
        const tick$5 = _State_17._5;
        const config$5 = _State_17._4;
        const board$17 = _State_17._3;
        const api$4 = _State_17._2;
        const root$7 = _State_17._1;
        const _cont_param$10 = _State_17._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$11, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$10, "length"), 1]);
        const _bind$30 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$30 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _p$6 = () => {
            const _p$7 = "prerequisites";
            return _M0FP46vectie8moonproj7browser4host4call(api$4, "act", [_p$7, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4body.val, [board$17])]);
          };
          const _tmp$31 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$7 = "Preview";
          const _p$8 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$30, "rejects", [_p$6, _M0FP46vectie8moonproj7browser4host4make(_tmp$31, [_p$7, _p$8])]);
        }, (_cont_param$11) => {
          let _err;
          _L$2: {
            const _bind$31 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__16(_cont_param$11, root$7, api$4, board$17, config$5, tick$5, preview$17, _cont$17, _err_cont$17));
            let _tmp$30;
            if (_bind$31.$tag === 1) {
              const _ok = _bind$31;
              _tmp$30 = _ok._0;
            } else {
              const _err$2 = _bind$31;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$31 = _tmp$30;
            if (_tmp$31.$tag === 1) {
              const _Some = _tmp$31;
              const _payload = _Some._0;
              _cont$17(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$17(_err);
        }, _err_cont$17);
        let _tmp$30;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$30 = _ok._0;
        } else {
          return _bind$30;
        }
        const _tmp$31 = _tmp$30;
        if (_tmp$31.$tag === 1) {
          const _Some = _tmp$31;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__16(_payload, root$7, api$4, board$17, config$5, tick$5, preview$17, _cont$17, _err_cont$17);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 18: {
        const _State_18 = _state$2;
        const _arg$12 = _State_18._9;
        const _err_cont$18 = _State_18._8;
        const _cont$18 = _State_18._7;
        const preview$18 = _State_18._6;
        const tick$6 = _State_18._5;
        const config$6 = _State_18._4;
        const board$18 = _State_18._3;
        const api$5 = _State_18._2;
        const root$8 = _State_18._1;
        const _cont_param$11 = _State_18._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$12, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$11, "length"), 1]);
        const _arg$13 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
        const _bind$31 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$32 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_2"), "readdir");
          const _tmp$33 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_4"), "default");
          const _p$6 = "data/deliverables";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$32, [_M0FP46vectie8moonproj7browser4host4call(_tmp$33, "join", [root$8, _p$6])]);
        }, (_cont_param$12) => {
          let _err;
          _L$2: {
            const _bind$32 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__17(_cont_param$12, root$8, api$5, board$18, config$6, tick$6, preview$18, _cont$18, _err_cont$18, _arg$13));
            let _tmp$32;
            if (_bind$32.$tag === 1) {
              const _ok = _bind$32;
              _tmp$32 = _ok._0;
            } else {
              const _err$2 = _bind$32;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$33 = _tmp$32;
            if (_tmp$33.$tag === 1) {
              const _Some = _tmp$33;
              const _payload = _Some._0;
              _cont$18(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$18(_err);
        }, _err_cont$18);
        let _tmp$32;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$32 = _ok._0;
        } else {
          return _bind$31;
        }
        const _tmp$33 = _tmp$32;
        if (_tmp$33.$tag === 1) {
          const _Some = _tmp$33;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__17(_payload, root$8, api$5, board$18, config$6, tick$6, preview$18, _cont$18, _err_cont$18, _arg$13);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_19 = _state$2;
        const _err_cont$19 = _State_19._7;
        const _cont$19 = _State_19._6;
        const tick$7 = _State_19._5;
        const config$7 = _State_19._4;
        const board$19 = _State_19._3;
        const api$6 = _State_19._2;
        const root$9 = _State_19._1;
        const _cont_param$12 = _State_19._0;
        const _arg$14 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
        const _bind$32 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api$6, "list", []), (_cont_param$13) => {
          let _err;
          _L$2: {
            const _bind$33 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__18(_cont_param$13, root$9, api$6, board$19, config$7, tick$7, _cont_param$12, _cont$19, _err_cont$19, _arg$14));
            let _tmp$34;
            if (_bind$33.$tag === 1) {
              const _ok = _bind$33;
              _tmp$34 = _ok._0;
            } else {
              const _err$2 = _bind$33;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$35 = _tmp$34;
            if (_tmp$35.$tag === 1) {
              const _Some = _tmp$35;
              const _payload = _Some._0;
              _cont$19(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$19(_err);
        }, _err_cont$19);
        let _tmp$34;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$34 = _ok._0;
        } else {
          return _bind$32;
        }
        const _tmp$35 = _tmp$34;
        if (_tmp$35.$tag === 1) {
          const _Some = _tmp$35;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__18(_payload, root$9, api$6, board$19, config$7, tick$7, _cont_param$12, _cont$19, _err_cont$19, _arg$14);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS971(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._5;
        const _bind$3 = _$42$for_1._4;
        const _bind$4 = _$42$for_1._3;
        const board = _$42$for_1._2;
        const api = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$3) {
          const dependencies = _bind$4[_];
          const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
            const _p$2 = () => {
              const _p$3 = "prerequisites-preview";
              return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$3, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4body.val, [board]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dependencies", _1: dependencies }], 1))])]);
            };
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "rejects", [_p$2]);
          }, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$6 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS971(_cont, new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS6708State__4(_cont_param, api, board, dependencies, _, _bind$4, _bind$3, _cont, _err_cont));
              let _tmp$3;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$3 = _ok._0;
              } else {
                const _err$2 = _bind$6;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$4 = _tmp$3;
              if (_tmp$4.$tag === 1) {
                const _Some = _tmp$4;
                const _payload = _Some._0;
                _cont(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$3;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$3 = _ok._0;
          } else {
            return _bind$5;
          }
          const _tmp$4 = _tmp$3;
          if (_tmp$4.$tag === 1) {
            const _Some = _tmp$4;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS6708State__4(_payload, api, board, dependencies, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS6708State__0(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg = _State_2._7;
        const _err_cont$2 = _State_2._6;
        const _bind$5 = _State_2._5;
        const _bind$6 = _State_2._4;
        const _$2 = _State_2._3;
        const board$2 = _State_2._2;
        const api$2 = _State_2._1;
        const _cont_param = _State_2._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "length"), 1]);
        _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS6709_2afor__1(_$2 + 1 | 0, api$2, board$2, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._7;
        const _cont$2 = _State_3._6;
        const _bind$7 = _State_3._5;
        const _bind$8 = _State_3._4;
        const _$3 = _State_3._3;
        const board$3 = _State_3._2;
        const api$3 = _State_3._1;
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
        const _bind$9 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api$3, "list", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS971(_cont, new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS6708State__2(_cont_param$2, api$3, board$3, _$3, _bind$8, _bind$7, _err_cont$3, _arg$2));
            let _tmp$3;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$3;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$3 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS6708State__2(_payload, api$3, board$3, _$3, _bind$8, _bind$7, _err_cont$3, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._8;
        const _cont$3 = _State_4._7;
        const _bind$10 = _State_4._6;
        const _bind$11 = _State_4._5;
        const _$4 = _State_4._4;
        const dependencies = _State_4._3;
        const board$4 = _State_4._2;
        const api$4 = _State_4._1;
        const _bind$12 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _p$2 = () => {
            const _p$3 = "prerequisites";
            return _M0FP46vectie8moonproj7browser4host4call(api$4, "act", [_p$3, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4body.val, [board$4]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dependencies", _1: dependencies }, { _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(board$4, "execution_digest") }], 2))])]);
          };
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "rejects", [_p$2]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS971(_cont, new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS6708State__3(_cont_param$2, api$4, board$4, _$4, _bind$11, _bind$10, _cont$3, _err_cont$4));
            let _tmp$5;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$5;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$5 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS6708State__3(_payload, api$4, board$4, _$4, _bind$11, _bind$10, _cont$3, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS972(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const preview = _State_1._3;
        const request = _State_1._2;
        const api = _State_1._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _p$2 = () => {
            const _p$3 = "prerequisites";
            return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$3, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), request, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview, "execution_digest") }], 1))])]);
          };
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$3 = "pending native preparation";
          const _p$4 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "rejects", [_p$2, _M0FP46vectie8moonproj7browser4host4make(_tmp$4, [_p$3, _p$4])]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS972(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__0(_cont_param));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const preview$2 = _State_2._3;
        const request$2 = _State_2._2;
        const api$2 = _State_2._1;
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _p$2 = () => {
            const _p$3 = "prerequisites-preview";
            return _M0FP46vectie8moonproj7browser4host4call(api$2, "act", [_p$3, request$2]);
          };
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$3 = "pending native preparation";
          const _p$4 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "rejects", [_p$2, _M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_p$3, _p$4])]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS972(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__1(_cont_param, api$2, request$2, preview$2, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__1(_payload, api$2, request$2, preview$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const run = _State_3._4;
        const preview$3 = _State_3._3;
        const request$3 = _State_3._2;
        const api$3 = _State_3._1;
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_2"), "writeFile");
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_4"), "default");
          const _p$2 = "runtime/prepare-intent.json";
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4call(_tmp$8, "join", [run, _p$2]);
          const _p$3 = "{}";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [_tmp$9, _p$3]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS972(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__2(_cont_param, api$3, request$3, preview$3, _cont$3, _err_cont$3));
            let _tmp$7;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__2(_payload, api$3, request$3, preview$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$4 = _State_4._5;
        const run$2 = _State_4._4;
        const preview$4 = _State_4._3;
        const request$4 = _State_4._2;
        const api$4 = _State_4._1;
        const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_2"), "mkdir");
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_4"), "default");
          const _p$2 = "runtime";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$9, [_M0FP46vectie8moonproj7browser4host4call(_tmp$10, "join", [run$2, _p$2])]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS972(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__3(_cont_param, api$4, request$4, preview$4, run$2, _cont$4, _err_cont$4));
            let _tmp$9;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$10 = _tmp$9;
            if (_tmp$10.$tag === 1) {
              const _Some = _tmp$10;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$9;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$9 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__3(_payload, api$4, request$4, preview$4, run$2, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._7;
        const _cont$5 = _State_5._6;
        const projection = _State_5._5;
        const run$3 = _State_5._4;
        const preview$5 = _State_5._3;
        const request$5 = _State_5._2;
        const api$5 = _State_5._1;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_2"), "rm"), [projection]), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS972(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__4(_cont_param, api$5, request$5, preview$5, run$3, _cont$5, _err_cont$5));
            let _tmp$11;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$11 = _ok._0;
            } else {
              const _err$2 = _bind$8;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$12 = _tmp$11;
            if (_tmp$12.$tag === 1) {
              const _Some = _tmp$12;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$11;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$11 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__4(_payload, api$5, request$5, preview$5, run$3, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._7;
        const _cont$6 = _State_6._6;
        const projection$2 = _State_6._5;
        const run$4 = _State_6._4;
        const preview$6 = _State_6._3;
        const request$6 = _State_6._2;
        const api$6 = _State_6._1;
        const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _p$2 = () => {
            const _p$3 = "prerequisites";
            return _M0FP46vectie8moonproj7browser4host4call(api$6, "act", [_p$3, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), request$6, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview$6, "execution_digest") }], 1))])]);
          };
          const _tmp$14 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$3 = "unimported board";
          const _p$4 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$13, "rejects", [_p$2, _M0FP46vectie8moonproj7browser4host4make(_tmp$14, [_p$3, _p$4])]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS972(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__5(_cont_param, api$6, request$6, preview$6, run$4, projection$2, _cont$6, _err_cont$6));
            let _tmp$13;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$13 = _ok._0;
            } else {
              const _err$2 = _bind$9;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$14 = _tmp$13;
            if (_tmp$14.$tag === 1) {
              const _Some = _tmp$14;
              const _payload = _Some._0;
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$13;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$13 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__5(_payload, api$6, request$6, preview$6, run$4, projection$2, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._7;
        const _cont$7 = _State_7._6;
        const projection$3 = _State_7._5;
        const run$5 = _State_7._4;
        const preview$7 = _State_7._3;
        const request$7 = _State_7._2;
        const api$7 = _State_7._1;
        const _bind$9 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _p$2 = () => {
            const _p$3 = "prerequisites-preview";
            return _M0FP46vectie8moonproj7browser4host4call(api$7, "act", [_p$3, request$7]);
          };
          const _tmp$16 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$3 = "unimported board";
          const _p$4 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "rejects", [_p$2, _M0FP46vectie8moonproj7browser4host4make(_tmp$16, [_p$3, _p$4])]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS972(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__6(_cont_param, api$7, request$7, preview$7, run$5, projection$3, _cont$7, _err_cont$7));
            let _tmp$15;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$16 = _tmp$15;
            if (_tmp$16.$tag === 1) {
              const _Some = _tmp$16;
              const _payload = _Some._0;
              _cont$7(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
        let _tmp$15;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$15 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__6(_payload, api$7, request$7, preview$7, run$5, projection$3, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._7;
        const _cont$8 = _State_8._6;
        const projection$4 = _State_8._5;
        const run$6 = _State_8._4;
        const preview$8 = _State_8._3;
        const request$8 = _State_8._2;
        const api$8 = _State_8._1;
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$17 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_2"), "writeFile");
          const _p$2 = "{}";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$17, [projection$4, _p$2]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS972(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__7(_cont_param, api$8, request$8, preview$8, run$6, projection$4, _cont$8, _err_cont$8));
            let _tmp$17;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$17 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$18 = _tmp$17;
            if (_tmp$18.$tag === 1) {
              const _Some = _tmp$18;
              const _payload = _Some._0;
              _cont$8(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$17;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$17 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$18 = _tmp$17;
        if (_tmp$18.$tag === 1) {
          const _Some = _tmp$18;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__7(_payload, api$8, request$8, preview$8, run$6, projection$4, _cont$8, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._6;
        const _cont$9 = _State_9._5;
        const request$9 = _State_9._4;
        const board = _State_9._3;
        const api$9 = _State_9._2;
        const root = _State_9._1;
        const _cont_param = _State_9._0;
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$19 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_4"), "default");
          const _p$2 = "data/deliverables";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$19, "join", [root, _p$2, _M0FP46vectie8moonproj7browser4host4prop(board, "id")]);
        });
        let run$7;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          run$7 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$19 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_4"), "default");
          const _p$2 = ".moonsuite/products/moonflow/runs";
          const _tmp$20 = _M0FP46vectie8moonproj7browser4host4prop(board, "id");
          const _p$3 = "projection.json";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$19, "join", [run$7, _p$2, _tmp$20, _p$3]);
        });
        let projection$5;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          projection$5 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_2"), "mkdir"), [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_4"), "default"), "dirname", [projection$5]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }], 1))]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS972(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__8(_cont_param$2, api$9, request$9, _cont_param, run$7, projection$5, _cont$9, _err_cont$9));
            let _tmp$19;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _tmp$19 = _ok._0;
            } else {
              const _err$2 = _bind$14;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$20 = _tmp$19;
            if (_tmp$20.$tag === 1) {
              const _Some = _tmp$20;
              const _payload = _Some._0;
              _cont$9(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$19;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$19 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__8(_payload, api$9, request$9, _cont_param, run$7, projection$5, _cont$9, _err_cont$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS973(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._1;
        const _cont_param = _State_0._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "length"), 1]);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const root = _State_1._1;
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_2"), "readdir");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_4"), "default");
          const _p$2 = "data/deliverables";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_M0FP46vectie8moonproj7browser4host4call(_tmp$4, "join", [root, _p$2])]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS973(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__0(_cont_param$2, _arg$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__0(_payload, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const preview = _State_2._4;
        const board = _State_2._3;
        const api = _State_2._2;
        const root$2 = _State_2._1;
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _p$2 = () => {
            const _p$3 = "prerequisites";
            return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$3, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4body.val, [board]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview, "execution_digest") }], 1))])]);
          };
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "rejects", [_p$2]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS973(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__1(_cont_param$2, root$2, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__1(_payload, root$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const preview$2 = _State_3._4;
        const board$2 = _State_3._3;
        const api$2 = _State_3._2;
        const root$3 = _State_3._1;
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _p$2 = () => {
            const _p$3 = "prerequisites-preview";
            return _M0FP46vectie8moonproj7browser4host4call(api$2, "act", [_p$3, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4body.val, [board$2])]);
          };
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "rejects", [_p$2]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS973(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__2(_cont_param$2, root$3, api$2, board$2, preview$2, _cont$3, _err_cont$3));
            let _tmp$7;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__2(_payload, root$3, api$2, board$2, preview$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$4 = _State_4._5;
        const preview$3 = _State_4._4;
        const board$3 = _State_4._3;
        const api$3 = _State_4._2;
        const root$4 = _State_4._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__3(undefined, root$4, api$3, board$3, preview$3, _cont$4, _err_cont$4);
        continue _L;
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._6;
        const _cont$5 = _State_5._5;
        const preview$4 = _State_5._4;
        const board$4 = _State_5._3;
        const api$4 = _State_5._2;
        const root$5 = _State_5._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__3(undefined, root$5, api$4, board$4, preview$4, _cont$5, _err_cont$5);
        continue _L;
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._8;
        const _cont$6 = _State_6._7;
        const other = _State_6._6;
        const file = _State_6._5;
        const preview$5 = _State_6._4;
        const board$5 = _State_6._3;
        const api$5 = _State_6._2;
        const root$6 = _State_6._1;
        const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_2"), "symlink"), [other, file]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS973(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__5(_cont_param$2, root$6, api$5, board$5, preview$5, _cont$6, _err_cont$6));
            let _tmp$9;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$10 = _tmp$9;
            if (_tmp$10.$tag === 1) {
              const _Some = _tmp$10;
              const _payload = _Some._0;
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$9;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$9 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__5(_payload, root$6, api$5, board$5, preview$5, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._9;
        const _cont$7 = _State_7._8;
        const bytes = _State_7._7;
        const file$2 = _State_7._6;
        const preview$6 = _State_7._5;
        const board$6 = _State_7._4;
        const api$6 = _State_7._3;
        const root$7 = _State_7._2;
        const fault = _State_7._1;
        const _p$2 = "symlink";
        const _p$3 = _M0FP46vectie8moonproj7browser4host4same(fault, _p$2);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
          const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_4"), "default");
            const _p$4 = "replacement";
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "join", [root$7, _p$4]);
          });
          let other$2;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            other$2 = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_2"), "writeFile"), [other$2, bytes]), (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$9 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS973(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__6(_cont_param$2, root$7, api$6, board$6, preview$6, file$2, other$2, _cont$7, _err_cont$7));
              let _tmp$11;
              if (_bind$9.$tag === 1) {
                const _ok = _bind$9;
                _tmp$11 = _ok._0;
              } else {
                const _err$2 = _bind$9;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$12 = _tmp$11;
              if (_tmp$12.$tag === 1) {
                const _Some = _tmp$12;
                const _payload = _Some._0;
                _cont$7(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$7(_err);
          }, _err_cont$7);
          let _tmp$11;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$11 = _ok._0;
          } else {
            return _bind$8;
          }
          const _tmp$12 = _tmp$11;
          if (_tmp$12.$tag === 1) {
            const _Some = _tmp$12;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__6(_payload, root$7, api$6, board$6, preview$6, file$2, other$2, _cont$7, _err_cont$7);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__3(undefined, root$7, api$6, board$6, preview$6, _cont$7, _err_cont$7);
          continue _L;
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._8;
        const _cont$8 = _State_8._7;
        const file$3 = _State_8._6;
        const preview$7 = _State_8._5;
        const board$7 = _State_8._4;
        const api$7 = _State_8._3;
        const root$8 = _State_8._2;
        const fault$2 = _State_8._1;
        const _cont_param$2 = _State_8._0;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_2"), "rm"), [file$3]), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS973(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__7(_cont_param$3, fault$2, root$8, api$7, board$7, preview$7, file$3, _cont_param$2, _cont$8, _err_cont$8));
            let _tmp$11;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$11 = _ok._0;
            } else {
              const _err$2 = _bind$8;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$12 = _tmp$11;
            if (_tmp$12.$tag === 1) {
              const _Some = _tmp$12;
              const _payload = _Some._0;
              _cont$8(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$11;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$11 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__7(_payload, fault$2, root$8, api$7, board$7, preview$7, file$3, _cont_param$2, _cont$8, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._7;
        const _cont$9 = _State_9._6;
        const board$8 = _State_9._5;
        const api$8 = _State_9._4;
        const root$9 = _State_9._3;
        const fault$3 = _State_9._2;
        const ref_value = _State_9._1;
        const _cont_param$3 = _State_9._0;
        let relative;
        const _p$4 = "evidence";
        const _p$5 = _M0FP46vectie8moonproj7browser4host4same(ref_value, _p$4);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$5)) {
          relative = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(board$8, "source"), "local_evidence"), "files"), 0), "artifact_ref");
        } else {
          relative = ref_value;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_4"), "default");
          const _p$6 = "data/deliverables";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$13, "join", [root$9, _p$6, _M0FP46vectie8moonproj7browser4host4prop(board$8, "id"), relative]);
        });
        let file$4;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          file$4 = _ok._0;
        } else {
          return _bind$8;
        }
        const _p$6 = "changed";
        const _p$7 = _M0FP46vectie8moonproj7browser4host4same(fault$3, _p$6);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$7)) {
          const _bind$9 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_2"), "writeFile");
            const _p$8 = "Changed bytes";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$13, [file$4, _p$8]);
          }, (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$10 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS973(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__4(_cont_param$4, root$9, api$8, board$8, _cont_param$3, _cont$9, _err_cont$9));
              let _tmp$13;
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                _tmp$13 = _ok._0;
              } else {
                const _err$2 = _bind$10;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$14 = _tmp$13;
              if (_tmp$14.$tag === 1) {
                const _Some = _tmp$14;
                const _payload = _Some._0;
                _cont$9(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$9(_err);
          }, _err_cont$9);
          let _tmp$13;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$13 = _ok._0;
          } else {
            return _bind$9;
          }
          const _tmp$14 = _tmp$13;
          if (_tmp$14.$tag === 1) {
            const _Some = _tmp$14;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__4(_payload, root$9, api$8, board$8, _cont_param$3, _cont$9, _err_cont$9);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          const _bind$9 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_2"), "readFile"), [file$4]), (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$10 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS973(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__8(_cont_param$4, fault$3, root$9, api$8, board$8, _cont_param$3, file$4, _cont$9, _err_cont$9));
              let _tmp$13;
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                _tmp$13 = _ok._0;
              } else {
                const _err$2 = _bind$10;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$14 = _tmp$13;
              if (_tmp$14.$tag === 1) {
                const _Some = _tmp$14;
                const _payload = _Some._0;
                _cont$9(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$9(_err);
          }, _err_cont$9);
          let _tmp$13;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$13 = _ok._0;
          } else {
            return _bind$9;
          }
          const _tmp$14 = _tmp$13;
          if (_tmp$14.$tag === 1) {
            const _Some = _tmp$14;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__8(_payload, fault$3, root$9, api$8, board$8, _cont_param$3, file$4, _cont$9, _err_cont$9);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS974(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _value = _Ok._0;
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
  } else {
    const _Err = _cont_param;
    const _thrown = _Err._0;
    const _tmp$2 = { _0: "ok", _1: false };
    const _p$2 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _M0FP46vectie8moonproj7browser4host4prop(_thrown, "message") }], 1)))));
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "json", _1: _p$2 }], 2))));
  }
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS975(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "deliverables", _1: _cont_param }], 1))));
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS976(_state) {
  const _State_0 = _state;
  const dispose = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(dispose, []));
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _value = _Ok._0;
    if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
    }
  } else {
    const _Err = _cont_param;
    const _thrown = _Err._0;
    const _bind$4 = _M0FP46vectie8moonproj7browser4host6reject(_thrown);
    let _tmp$2;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$2 = _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS977(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._2;
        const h = _State_0._1;
        const _cont_param = _State_0._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "length"), 2]);
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(h, "host"), "innerHTML");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Prerequisite revision history";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "match", [_tmp$4, _M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_p$2, _p$3])]);
        });
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(h, "host"), "innerHTML");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "parent review cannot authorize";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "match", [_tmp$4, _M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_p$2, _p$3])]);
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const h$2 = _State_1._2;
        const api = _State_1._1;
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api, "list", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS977(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__0(_cont_param$2, h$2, _arg$2));
            let _tmp$3;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$3;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$3 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__0(_payload, h$2, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _cont$2 = _State_2._3;
        const h$3 = _State_2._2;
        const api$2 = _State_2._1;
        const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "prerequisites";
          return _M0FP46vectie8moonproj7browser4host4call(h$3, "click", [_p$2]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS977(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__1(_cont_param$2, api$2, h$3, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__1(_payload, api$2, h$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._4;
        const _cont$3 = _State_3._3;
        const h$4 = _State_3._2;
        const api$3 = _State_3._1;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test13select__value.val;
          const _p$2 = "[data-dependency-task]";
          const _p$3 = "review";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [h$4, _p$2, _p$3]);
        });
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _p$2 = "[data-action=\"prerequisites\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h$4, "get", [_p$2]), "disabled"), true]);
        });
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4fill.val, [h$4]));
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "prerequisites-preview";
          return _M0FP46vectie8moonproj7browser4host4call(h$4, "click", [_p$2]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS977(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__2(_cont_param$2, api$3, h$4, _cont$3, _err_cont$3));
            let _tmp$7;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$7;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$7 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__2(_payload, api$3, h$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._4;
        const _cont$4 = _State_4._3;
        const h$5 = _State_4._2;
        const api$4 = _State_4._1;
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(h$5, "host"), "innerHTML");
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "&lt;script&gt;changed&lt;\\/script&gt;";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "match", [_tmp$10, _M0FP46vectie8moonproj7browser4host4make(_tmp$11, [_p$2, _p$3])]);
        });
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "[data-dependency-prerequisite=\"research\"]";
          return _M0FP46vectie8moonproj7browser4host4call(h$5, "check", [_p$2]);
        });
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _p$2 = "[data-action=\"prerequisites\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h$5, "get", [_p$2]), "disabled"), true]);
        });
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "prerequisites-preview";
          return _M0FP46vectie8moonproj7browser4host4call(h$5, "click", [_p$2]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS977(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__3(_cont_param$2, api$4, h$5, _cont$4, _err_cont$4));
            let _tmp$9;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$15;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$10 = _tmp$9;
            if (_tmp$10.$tag === 1) {
              const _Some = _tmp$10;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$9;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$9 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__3(_payload, api$4, h$5, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _arg$3 = _State_5._5;
        const _err_cont$5 = _State_5._4;
        const _cont$5 = _State_5._3;
        const h$6 = _State_5._2;
        const api$5 = _State_5._1;
        const _cont_param$2 = _State_5._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$3, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "length"), 1]);
        const _bind$15 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "prerequisites-preview";
          return _M0FP46vectie8moonproj7browser4host4call(h$6, "click", [_p$2]);
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS977(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__4(_cont_param$3, api$5, h$6, _cont$5, _err_cont$5));
            let _tmp$11;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$11 = _ok._0;
            } else {
              const _err$2 = _bind$16;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$12 = _tmp$11;
            if (_tmp$12.$tag === 1) {
              const _Some = _tmp$12;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$11;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$11 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__4(_payload, api$5, h$6, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._4;
        const _cont$6 = _State_6._3;
        const h$7 = _State_6._2;
        const api$6 = _State_6._1;
        const _arg$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
        const _bind$16 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api$6, "list", []), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS977(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__5(_cont_param$3, api$6, h$7, _cont$6, _err_cont$6, _arg$4));
            let _tmp$13;
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _tmp$13 = _ok._0;
            } else {
              const _err$2 = _bind$17;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$14 = _tmp$13;
            if (_tmp$14.$tag === 1) {
              const _Some = _tmp$14;
              const _payload = _Some._0;
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$13;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$13 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__5(_payload, api$6, h$7, _cont$6, _err_cont$6, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._4;
        const _cont$7 = _State_7._3;
        const h$8 = _State_7._2;
        const api$7 = _State_7._1;
        const _bind$17 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _p$2 = "[data-action=\"prerequisites\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h$8, "get", [_p$2]), "disabled"), false]);
        });
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(h$8, "host"), "innerHTML");
          const _tmp$17 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Added: facts";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "match", [_tmp$16, _M0FP46vectie8moonproj7browser4host4make(_tmp$17, [_p$2, _p$3])]);
        });
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(h$8, "host"), "innerHTML");
          const _tmp$17 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Removed: research";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "match", [_tmp$16, _M0FP46vectie8moonproj7browser4host4make(_tmp$17, [_p$2, _p$3])]);
        });
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(h$8, "host"), "innerHTML");
          const _tmp$17 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "draft, review";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "match", [_tmp$16, _M0FP46vectie8moonproj7browser4host4make(_tmp$17, [_p$2, _p$3])]);
        });
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "[data-action=\"prerequisites\"]";
          return _M0FP46vectie8moonproj7browser4host4call(h$8, "get", [_p$2]);
        });
        let stale_save;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          stale_save = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "dependencyReason";
          const _p$3 = "<script>changed</script>";
          return _M0FP46vectie8moonproj7browser4host4call(h$8, "input", [_p$2, _p$3]);
        });
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(stale_save, "events"), "click", []), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$24 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS977(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__6(_cont_param$3, api$7, h$8, _cont$7, _err_cont$7));
            let _tmp$15;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$24;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$16 = _tmp$15;
            if (_tmp$16.$tag === 1) {
              const _Some = _tmp$16;
              const _payload = _Some._0;
              _cont$7(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
        let _tmp$15;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$15 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__6(_payload, api$7, h$8, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._4;
        const _cont$8 = _State_8._3;
        const h$9 = _State_8._2;
        const api$8 = _State_8._1;
        const _bind$24 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4fill.val, [h$9]));
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "prerequisites-preview";
          return _M0FP46vectie8moonproj7browser4host4call(h$9, "click", [_p$2]);
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$26 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS977(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__7(_cont_param$3, api$8, h$9, _cont$8, _err_cont$8));
            let _tmp$17;
            if (_bind$26.$tag === 1) {
              const _ok = _bind$26;
              _tmp$17 = _ok._0;
            } else {
              const _err$2 = _bind$26;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$18 = _tmp$17;
            if (_tmp$18.$tag === 1) {
              const _Some = _tmp$18;
              const _payload = _Some._0;
              _cont$8(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$17;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$17 = _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$18 = _tmp$17;
        if (_tmp$18.$tag === 1) {
          const _Some = _tmp$18;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__7(_payload, api$8, h$9, _cont$8, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS978(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._1;
        const _cont_param = _State_0._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "length"), 2]);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const old_field = _State_1._3;
        const h = _State_1._2;
        const api = _State_1._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(old_field, "checked", false));
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(old_field, "events"), "change", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "target", _1: old_field }], 1))]));
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _p$2 = "[data-action=\"prerequisites\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h, "get", [_p$2]), "disabled"), true]);
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
        const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api, "list", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS978(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12158State__0(_cont_param$2, _arg$2));
            let _tmp$3;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$3;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$3 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12158State__0(_payload, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const h$2 = _State_2._3;
        const child = _State_2._2;
        const api$2 = _State_2._1;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "[data-action=\"prerequisites\"]";
          return _M0FP46vectie8moonproj7browser4host4call(h$2, "get", [_p$2]);
        });
        let old_save;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          old_save = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "[data-dependency-prerequisite=\"facts\"]";
          return _M0FP46vectie8moonproj7browser4host4call(h$2, "get", [_p$2]);
        });
        let old_field$2;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          old_field$2 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test13select__value.val;
          const _p$2 = "[data-select]";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [h$2, _p$2, _M0FP46vectie8moonproj7browser4host4prop(child, "id")]);
        });
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(old_save, "events"), "click", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS978(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12158State__1(_cont_param$2, api$2, h$2, old_field$2, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$5 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12158State__1(_payload, api$2, h$2, old_field$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const h$3 = _State_3._4;
        const child$2 = _State_3._3;
        const board = _State_3._2;
        const api$3 = _State_3._1;
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test13select__value.val;
          const _p$2 = "[data-select]";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [h$3, _p$2, _M0FP46vectie8moonproj7browser4host4prop(board, "id")]);
        });
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4fill.val, [h$3]));
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "prerequisites-preview";
          return _M0FP46vectie8moonproj7browser4host4call(h$3, "click", [_p$2]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS978(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12158State__2(_cont_param$2, api$3, child$2, h$3, _cont$3, _err_cont$3));
            let _tmp$7;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$14;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$7;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$7 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12158State__2(_payload, api$3, child$2, h$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS979(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const dispose = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(dispose, []));
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _value = _Ok._0;
          if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
          }
        } else {
          const _Err = _cont_param;
          const _thrown = _Err._0;
          const _bind$4 = _M0FP46vectie8moonproj7browser4host6reject(_thrown);
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const board = _State_1._2;
        const api = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_9"), "harness"), []));
        let h;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          h = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_8"), "mountDeliverablePanel"), [_M0FP46vectie8moonproj7browser4host4prop(h, "host"), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test12local__fetch.val, [api]) }], 1))]));
        let dispose$2;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          dispose$2 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
          const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
            const _p$2 = (resolve) => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("setTimeout"), [resolve, 20]);
            return _M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$2]);
          }, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$8 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS978(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12158State__3(_cont_param$3, api, board, _cont_param$2, h, _cont$2, _err_cont$2));
              let _tmp$3;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _tmp$3 = _ok._0;
              } else {
                const _err$2 = _bind$8;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$4 = _tmp$3;
              if (_tmp$4.$tag === 1) {
                const _Some = _tmp$4;
                const _payload = _Some._0;
                _cont$2(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _tmp$3;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$3 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$4 = _tmp$3;
          if (_tmp$4.$tag === 1) {
            const _Some = _tmp$4;
            const _payload = _Some._0;
            return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS978(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12158State__3(_payload, api, board, _cont_param$2, h, _cont$2, _err_cont$2));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS979(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12098State__0(_cont_param$3, dispose$2));
            let _tmp$3;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _bind$7;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _bind$7 = _ok._0;
        } else {
          return _bind$6;
        }
        if (_bind$7 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$7;
          const _payload = _Some;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12098State__0(_payload, dispose$2);
          continue _L;
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _cont$2 = _State_2._3;
        const board$2 = _State_2._2;
        const api$2 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "prerequisites";
          return _M0FP46vectie8moonproj7browser4host4call(api$2, "act", [_p$2, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4body.val, [board$2]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param$3, "execution_digest") }], 1))])]);
        }, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS979(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12098State__1(_cont_param$4, api$2, board$2, _cont$2, _err_cont$2));
            let _tmp$3;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$9;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$3;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$3 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12098State__1(_payload, api$2, board$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS980(_state) {
  const _State_0 = _state;
  const dispose = _State_0._2;
  const release = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(release.val, []));
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(dispose, []));
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _value = _Ok._0;
    if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
    }
  } else {
    const _Err = _cont_param;
    const _thrown = _Err._0;
    const _bind$5 = _M0FP46vectie8moonproj7browser4host6reject(_thrown);
    let _tmp$2;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$2 = _ok._0;
    } else {
      return _bind$5;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS981(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const response = _State_0._1;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(response));
      }
      case 1: {
        const _State_1 = _state$2;
        const response$2 = _State_1._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13138State__0(undefined, response$2);
        continue _L;
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont = _State_2._4;
        const _cont = _State_2._3;
        const url = _State_2._2;
        const hold = _State_2._1;
        const _cont_param = _State_2._0;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "/prerequisites-preview";
          return _M0FP46vectie8moonproj7browser4host4call(url, "endsWith", [_p$2]);
        });
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$3)) {
          const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => hold, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$5 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS981(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13138State__1(_cont_param$2, _cont_param));
              let _tmp$4;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _tmp$4 = _ok._0;
              } else {
                const _err$2 = _bind$5;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$5 = _tmp$4;
              if (_tmp$5.$tag === 1) {
                const _Some = _tmp$5;
                const _payload = _Some._0;
                _cont(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$4;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$4 = _ok._0;
          } else {
            return _bind$4;
          }
          const _tmp$5 = _tmp$4;
          if (_tmp$5.$tag === 1) {
            const _Some = _tmp$5;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13138State__1(_payload, _cont_param);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13138State__0(undefined, _cont_param);
          continue _L;
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS982(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._1;
        const _cont_param = _State_0._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "length"), 1]);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const after = _State_1._4;
        const h = _State_1._3;
        const api = _State_1._2;
        const cancel = _State_1._1;
        const _p$2 = "dispose";
        const _p$3 = _M0FP46vectie8moonproj7browser4host4same(cancel, _p$2);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
          const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(h, "host"), "innerHTML"), after]));
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
        } else {
          const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
            const _p$4 = "[data-action=\"prerequisites\"]";
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h, "get", [_p$4]), "disabled"), true]);
          });
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
            const _p$4 = "[data-field=\"dependencyReason\"]";
            const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h, "get", [_p$4]), "value");
            const _p$5 = "Newer draft";
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "equal", [_tmp$4, _p$5]);
          });
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
        }
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api, "list", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS982(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__0(_cont_param$2, _arg$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__0(_payload, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const pending = _State_2._5;
        const release = _State_2._4;
        const h$2 = _State_2._3;
        const api$2 = _State_2._2;
        const cancel$2 = _State_2._1;
        const after$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(h$2, "host"), "innerHTML");
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(release.val, []));
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => pending, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS982(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__1(_cont_param$2, cancel$2, api$2, h$2, after$2, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$5 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__1(_payload, cancel$2, api$2, h$2, after$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._7;
        const _cont$3 = _State_3._6;
        const pending$2 = _State_3._5;
        const release$2 = _State_3._4;
        const h$3 = _State_3._3;
        const api$3 = _State_3._2;
        const cancel$3 = _State_3._1;
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4fill.val, [h$3]));
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$4 = "dependencyReason";
          const _p$5 = "Newer draft";
          return _M0FP46vectie8moonproj7browser4host4call(h$3, "input", [_p$4, _p$5]);
        });
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__2(undefined, cancel$3, api$3, h$3, release$2, pending$2, _cont$3, _err_cont$3);
        continue _L;
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._8;
        const _cont$4 = _State_4._7;
        const pending$3 = _State_4._6;
        const dispose = _State_4._5;
        const release$3 = _State_4._4;
        const h$4 = _State_4._3;
        const api$4 = _State_4._2;
        const cancel$4 = _State_4._1;
        const _p$4 = "dispose";
        const _p$5 = _M0FP46vectie8moonproj7browser4host4same(cancel$4, _p$4);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$5)) {
          const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(dispose, []));
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__2(undefined, cancel$4, api$4, h$4, release$3, pending$3, _cont$4, _err_cont$4);
          continue _L;
        } else {
          const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(h$4, "click", [cancel$4]), (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$9 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS982(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__3(_cont_param$2, cancel$4, api$4, h$4, release$3, pending$3, _cont$4, _err_cont$4));
              let _tmp$7;
              if (_bind$9.$tag === 1) {
                const _ok = _bind$9;
                _tmp$7 = _ok._0;
              } else {
                const _err$2 = _bind$9;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$8 = _tmp$7;
              if (_tmp$8.$tag === 1) {
                const _Some = _tmp$8;
                const _payload = _Some._0;
                _cont$4(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$4(_err);
          }, _err_cont$4);
          let _tmp$7;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$7 = _ok._0;
          } else {
            return _bind$8;
          }
          const _tmp$8 = _tmp$7;
          if (_tmp$8.$tag === 1) {
            const _Some = _tmp$8;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__3(_payload, cancel$4, api$4, h$4, release$3, pending$3, _cont$4, _err_cont$4);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._7;
        const _cont$5 = _State_5._6;
        const dispose$2 = _State_5._5;
        const release$4 = _State_5._4;
        const h$5 = _State_5._3;
        const api$5 = _State_5._2;
        const cancel$5 = _State_5._1;
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4fill.val, [h$5]));
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$6 = "prerequisites-preview";
          return _M0FP46vectie8moonproj7browser4host4call(h$5, "click", [_p$6]);
        });
        let pending$4;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          pending$4 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4turn.val, []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS982(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__4(_cont_param$2, cancel$5, api$5, h$5, release$4, dispose$2, pending$4, _cont$5, _err_cont$5));
            let _tmp$7;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$7;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$7 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__4(_payload, cancel$5, api$5, h$5, release$4, dispose$2, pending$4, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS983(_state) {
  const _State_0 = _state;
  const dispose = _State_0._2;
  const release = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(release.val, []));
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(dispose, []));
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _value = _Ok._0;
    if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
    }
  } else {
    const _Err = _cont_param;
    const _thrown = _Err._0;
    const _bind$5 = _M0FP46vectie8moonproj7browser4host6reject(_thrown);
    let _tmp$2;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$2 = _ok._0;
    } else {
      return _bind$5;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS984(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const opts = _State_0._3;
      const url = _State_0._2;
      const base = _State_0._1;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(base, [url, opts]));
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
    } else {
      const _State_1 = _state$2;
      const opts = _State_1._3;
      const url = _State_1._2;
      const base = _State_1._1;
      _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14498State__0(undefined, base, url, opts);
      continue;
    }
  }
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS985(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._1;
        const _cont_param = _State_0._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "length"), 2]);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const api = _State_1._1;
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api, "list", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS985(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__0(_cont_param$2, _arg$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__0(_payload, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const pending = _State_2._4;
        const saves = _State_2._3;
        const release = _State_2._2;
        const api$2 = _State_2._1;
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default"), "equal", [saves.val, 1]));
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(release.val, []));
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => pending, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS985(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__1(_cont_param$2, api$2, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__1(_payload, api$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._7;
        const _cont$3 = _State_3._6;
        const pending$2 = _State_3._5;
        const saves$2 = _State_3._4;
        const release$2 = _State_3._3;
        const h = _State_3._2;
        const api$3 = _State_3._1;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
          const _p$2 = "[data-action=\"prerequisites-cancel\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h, "get", [_p$2]), "disabled"), true]);
        });
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "prerequisites-cancel";
          return _M0FP46vectie8moonproj7browser4host4call(h, "click", [_p$2]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS985(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__2(_cont_param$2, api$3, release$2, saves$2, pending$2, _cont$3, _err_cont$3));
            let _tmp$7;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$9;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$7;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$7 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__2(_payload, api$3, release$2, saves$2, pending$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$4 = _State_4._5;
        const saves$3 = _State_4._4;
        const release$3 = _State_4._3;
        const h$2 = _State_4._2;
        const api$4 = _State_4._1;
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "[data-action=\"prerequisites\"]";
          return _M0FP46vectie8moonproj7browser4host4call(h$2, "get", [_p$2]);
        });
        let old;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          old = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(old, "events"), "click", []));
        let pending$3;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          pending$3 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(old, "events"), "click", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS985(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__3(_cont_param$2, api$4, h$2, release$3, saves$3, pending$3, _cont$4, _err_cont$4));
            let _tmp$9;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$12;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$10 = _tmp$9;
            if (_tmp$10.$tag === 1) {
              const _Some = _tmp$10;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$9;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$9 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__3(_payload, api$4, h$2, release$3, saves$3, pending$3, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._6;
        const _cont$5 = _State_5._5;
        const saves$4 = _State_5._4;
        const release$4 = _State_5._3;
        const h$3 = _State_5._2;
        const api$5 = _State_5._1;
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4fill.val, [h$3]));
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "prerequisites-preview";
          return _M0FP46vectie8moonproj7browser4host4call(h$3, "click", [_p$2]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS985(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__4(_cont_param$2, api$5, h$3, release$4, saves$4, _cont$5, _err_cont$5));
            let _tmp$11;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _tmp$11 = _ok._0;
            } else {
              const _err$2 = _bind$14;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$12 = _tmp$11;
            if (_tmp$12.$tag === 1) {
              const _Some = _tmp$12;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$11;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$11 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__4(_payload, api$5, h$3, release$4, saves$4, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initialize(bindings) {
  _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, bindings]);
  const _p$2 = "2026-10-13T00:00:00Z";
  _M0FP46vectie8moonproj7browser31deliverable__dependencies__test3now.val = _p$2;
  const _p$3 = "research";
  const _p$4 = "draft";
  const _p$5 = "review";
  const _p$6 = "facts";
  _M0FP46vectie8moonproj7browser31deliverable__dependencies__test3ids.val = _M0FP46vectie8moonproj7browser4host8sequence([_p$3, _p$4, _p$5, _p$6]);
  const _p$7 = "moonproj.project-plan-artifact.v1";
  const _tmp$2 = { _0: "contract_id", _1: _p$7 };
  const _p$8 = "prerequisite-revision";
  const _tmp$3 = { _0: "project", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "project_id", _1: _p$8 }], 1)) };
  const _p$9 = "pending_review";
  const _tmp$4 = { _0: "workflow", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$9 }, { _0: "accepted", _1: false }], 2)) };
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Object");
  const _p$10 = "spend_authorized";
  const _p$11 = "accounting_posted";
  const _p$12 = "payment_released";
  const _p$13 = "contract_signed";
  const _p$14 = "work_executed";
  const _tmp$6 = _M0FP46vectie8moonproj7browser4host8sequence([_p$10, _p$11, _p$12, _p$13, _p$14]);
  const _p$15 = (key) => _M0FP46vectie8moonproj7browser4host8sequence([key, false]);
  const _tmp$7 = { _0: "authority_effects", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "fromEntries", [_M0FP46vectie8moonproj7browser4host4call(_tmp$6, "map", [_p$15])]) };
  const _p$16 = "a";
  const _tmp$8 = { _0: "owner_id", _1: _p$16 };
  const _p$17 = "Ari";
  const _tmp$9 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "display_name", _1: _p$17 }], 2));
  const _p$18 = "b";
  const _tmp$10 = { _0: "owner_id", _1: _p$18 };
  const _p$19 = "Bo";
  const _tmp$11 = { _0: "owners", _1: _M0FP46vectie8moonproj7browser4host8sequence([_tmp$9, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, { _0: "display_name", _1: _p$19 }], 2))]) };
  const _tmp$12 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test3ids.val;
  const _p$20 = (task_id, index) => {
    const _tmp$13 = { _0: "task_id", _1: task_id };
    let _tmp$14;
    const _p$21 = _M0FP46vectie8moonproj7browser4host6number(index) < 2;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$21)) {
      const _p$22 = "Same display name";
      _tmp$14 = _p$22;
    } else {
      _tmp$14 = task_id;
    }
    const _tmp$15 = { _0: "name", _1: _tmp$14 };
    let _tmp$16;
    const _p$22 = _M0IPC16double6DoublePB3Mod3mod(_M0FP46vectie8moonproj7browser4host6number(index), 2);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$22)) {
      const _p$23 = "b";
      _tmp$16 = _p$23;
    } else {
      const _p$23 = "a";
      _tmp$16 = _p$23;
    }
    const _tmp$17 = { _0: "owner_id", _1: _tmp$16 };
    let _tmp$18;
    const _p$23 = _M0FP46vectie8moonproj7browser4host4same(index, 1);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$23)) {
      const _p$24 = "research";
      _tmp$18 = _M0FP46vectie8moonproj7browser4host8sequence([_p$24]);
    } else {
      const _p$24 = _M0FP46vectie8moonproj7browser4host4same(index, 2);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$24)) {
        const _p$25 = "draft";
        _tmp$18 = _M0FP46vectie8moonproj7browser4host8sequence([_p$25]);
      } else {
        _tmp$18 = _M0FP46vectie8moonproj7browser4host8sequence([]);
      }
    }
    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$15, _tmp$17, { _0: "dependencies", _1: _tmp$18 }, { _0: "acceptance_gate_ids", _1: _M0FP46vectie8moonproj7browser4host8sequence([task_id]) }], 5));
  };
  const _tmp$13 = { _0: "tasks", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "map", [_p$20]) };
  const _tmp$14 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test3ids.val;
  const _p$21 = (id) => {
    const _tmp$15 = { _0: "gate_id", _1: id };
    const _p$22 = "task";
    const _tmp$16 = { _0: "scope_type", _1: _p$22 };
    const _tmp$17 = { _0: "scope_id", _1: id };
    const _p$23 = "Verify ";
    const _tmp$18 = { _0: "criteria", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host7combine(_p$23, id)]) };
    const _p$24 = "Result ";
    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$16, _tmp$17, _tmp$18, { _0: "required_evidence", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host7combine(_p$24, id)]) }], 5));
  };
  _M0FP46vectie8moonproj7browser31deliverable__dependencies__test4plan.val = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$7, _tmp$11, _tmp$13, { _0: "acceptance_gates", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "map", [_p$21]) }], 7));
  const _tmp$15 = _M0FP46vectie8moonproj7browser4host13global__value("Buffer");
  const _p$22 = "﻿Original source\r\nExact bytes.\r\n";
  _M0FP46vectie8moonproj7browser31deliverable__dependencies__test13source__bytes.val = _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "from", [_p$22]);
  const _tmp$16 = { _0: "planText", _1: _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_5"), "json"), [_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4plan.val]) };
  const _p$23 = "Source-backed delegated brief";
  const _tmp$17 = { _0: "outcome", _1: _p$23 };
  const _p$24 = "/tmp/fixture";
  const _tmp$18 = { _0: "workspaceRoot", _1: _p$24 };
  const _p$25 = "moongate/model";
  const _tmp$19 = { _0: "modelSelector", _1: _p$25 };
  const _p$26 = "/tmp/fixture/data/deliverables";
  const _tmp$20 = { _0: "artifactRoot", _1: _p$26 };
  const _tmp$21 = { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser31deliverable__dependencies__test3now.val };
  const _p$27 = "facts.md";
  const _tmp$22 = { _0: "name", _1: _p$27 };
  const _tmp$23 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test13source__bytes.val;
  const _p$28 = "base64";
  const _tmp$24 = { _0: "content_base64", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$23, "toString", [_p$28]) };
  const _p$29 = "facts";
  const _p$30 = "draft";
  _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7options.val = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, _tmp$17, _tmp$18, _tmp$19, _tmp$20, _tmp$21, { _0: "evidenceFiles", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$22, _tmp$24, { _0: "task_ids", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$29, _p$30]) }], 3))]) }], 7));
  const _p$31 = (handoff) => {
    const _tmp$25 = { _0: "handoff", _1: handoff };
    const _tmp$26 = { _0: "executionDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(handoff, "execution_digest") };
    const _p$32 = "draft";
    const _tmp$27 = { _0: "taskId", _1: _p$32 };
    const _p$33 = "facts";
    const _tmp$28 = { _0: "dependencies", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$33]) };
    const _p$34 = "Use the independently checked facts";
    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$25, _tmp$26, _tmp$27, _tmp$28, { _0: "reason", _1: _p$34 }, { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser31deliverable__dependencies__test3now.val }], 6));
  };
  _M0FP46vectie8moonproj7browser31deliverable__dependencies__test5input.val = _p$31;
  const _p$32 = (handoff, arg_1) => {
    const changes = _M0FP46vectie8moonproj7browser4host14default__value(arg_1, () => _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    return _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_5"), "proposeDependencyRevision"), [_M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test5input.val, [handoff]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), changes, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))])]);
  };
  _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7propose.val = _p$32;
  const _p$33 = (board) => {
    const _tmp$25 = { _0: "id", _1: _M0FP46vectie8moonproj7browser4host4prop(board, "id") };
    const _tmp$26 = { _0: "executionDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(board, "execution_digest") };
    const _p$34 = "draft";
    const _tmp$27 = { _0: "taskId", _1: _p$34 };
    const _p$35 = "facts";
    const _tmp$28 = { _0: "dependencies", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$35]) };
    const _p$36 = "Use the independently checked facts";
    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$25, _tmp$26, _tmp$27, _tmp$28, { _0: "reason", _1: _p$36 }], 5));
  };
  _M0FP46vectie8moonproj7browser31deliverable__dependencies__test4body.val = _p$33;
  const _tmp$25 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_0"), "default");
  const _p$34 = "prerequisite revision changes real Flow edges and Claw scope, preserves original/gates/sources and invalidates review";
  const _p$35 = () => {
    const original = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_5"), "compileDeliverable"), [_M0FP46vectie8moonproj7browser31deliverable__dependencies__test7options.val]);
    const before = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_5"), "json"), [original]);
    const child = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test7propose.val, [original]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_5"), "json"), [original]), before]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default"), "notEqual", [_M0FP46vectie8moonproj7browser4host4prop(child, "id"), _M0FP46vectie8moonproj7browser4host4prop(original, "id")]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default"), "notEqual", [_M0FP46vectie8moonproj7browser4host4prop(child, "execution_digest"), _M0FP46vectie8moonproj7browser4host4prop(original, "execution_digest")]);
    const _tmp$26 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
    const _tmp$27 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "graph"), "items");
    const _p$36 = (item) => _M0FP46vectie8moonproj7browser4host4prop(item, "depends_on");
    const _tmp$28 = _M0FP46vectie8moonproj7browser4host4call(_tmp$27, "map", [_p$36]);
    const _tmp$29 = _M0FP46vectie8moonproj7browser4host8sequence([]);
    const _p$37 = "facts";
    const _tmp$30 = _M0FP46vectie8moonproj7browser4host8sequence([_p$37]);
    const _p$38 = "draft";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$26, "deepEqual", [_tmp$28, _M0FP46vectie8moonproj7browser4host8sequence([_tmp$29, _tmp$30, _M0FP46vectie8moonproj7browser4host8sequence([_p$38]), _M0FP46vectie8moonproj7browser4host8sequence([])])]);
    const _tmp$31 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
    const _tmp$32 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "source"), "tasks");
    const _p$39 = (arg_0) => {
      _M0FP46vectie8moonproj7browser4host4prop(arg_0, "dependencies");
      return _M0FP46vectie8moonproj7browser4host7without(arg_0, new _M0TPB5ArrayGsE(["dependencies"], 1));
    };
    const _tmp$33 = _M0FP46vectie8moonproj7browser4host4call(_tmp$32, "map", [_p$39]);
    const _tmp$34 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(original, "source"), "tasks");
    const _p$40 = (arg_0) => {
      _M0FP46vectie8moonproj7browser4host4prop(arg_0, "dependencies");
      return _M0FP46vectie8moonproj7browser4host7without(arg_0, new _M0TPB5ArrayGsE(["dependencies"], 1));
    };
    _M0FP46vectie8moonproj7browser4host4call(_tmp$31, "deepEqual", [_tmp$33, _M0FP46vectie8moonproj7browser4host4call(_tmp$34, "map", [_p$40])]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default"), "deepEqual", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "source"), "local_evidence"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(original, "source"), "local_evidence")]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "source"), "plan_digest"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(original, "source"), "plan_digest")]);
    const change = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "source"), "dependency_revisions"), 0);
    const _tmp$35 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
    const _tmp$36 = _M0FP46vectie8moonproj7browser4host4prop(change, "previous_dependencies");
    const _p$41 = "research";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$35, "deepEqual", [_tmp$36, _M0FP46vectie8moonproj7browser4host8sequence([_p$41])]);
    const _tmp$37 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
    const _tmp$38 = _M0FP46vectie8moonproj7browser4host4prop(change, "next_dependencies");
    const _p$42 = "facts";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$37, "deepEqual", [_tmp$38, _M0FP46vectie8moonproj7browser4host8sequence([_p$42])]);
    const _tmp$39 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
    const _tmp$40 = _M0FP46vectie8moonproj7browser4host4prop(change, "added_dependencies");
    const _p$43 = "facts";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$39, "deepEqual", [_tmp$40, _M0FP46vectie8moonproj7browser4host8sequence([_p$43])]);
    const _tmp$41 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
    const _tmp$42 = _M0FP46vectie8moonproj7browser4host4prop(change, "removed_dependencies");
    const _p$44 = "research";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$41, "deepEqual", [_tmp$42, _M0FP46vectie8moonproj7browser4host8sequence([_p$44])]);
    const _tmp$43 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
    const _tmp$44 = _M0FP46vectie8moonproj7browser4host4prop(change, "affected_task_ids");
    const _p$45 = "draft";
    const _p$46 = "review";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$43, "deepEqual", [_tmp$44, _M0FP46vectie8moonproj7browser4host8sequence([_p$45, _p$46])]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(change, "parent_execution_digest"), _M0FP46vectie8moonproj7browser4host4prop(original, "execution_digest")]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(change, "parent_id"), _M0FP46vectie8moonproj7browser4host4prop(original, "id")]);
    const _tmp$45 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
    const _tmp$46 = _M0FP46vectie8moonproj7browser4host4prop(child, "requests");
    const _p$47 = "inputs/draft.json";
    const _tmp$47 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_tmp$46, _p$47), "profile"), "instructions");
    const _p$48 = "\n";
    const _tmp$48 = _M0FP46vectie8moonproj7browser4host4call(_tmp$47, "join", [_p$48]);
    const _tmp$49 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$49 = "Current task prerequisites";
    const _p$50 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$45, "match", [_tmp$48, _M0FP46vectie8moonproj7browser4host4make(_tmp$49, [_p$49, _p$50])]);
    const _tmp$50 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
    const _p$51 = () => {
      const _tmp$51 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_5"), "verifyApproval");
      const _p$52 = "moonproj.deliverable-review.v1";
      const _tmp$52 = { _0: "contract_id", _1: _p$52 };
      const _p$53 = "approved";
      const _tmp$53 = { _0: "decision", _1: _p$53 };
      const _tmp$54 = { _0: "execution_digest", _1: _M0FP46vectie8moonproj7browser4host4prop(original, "execution_digest") };
      const _p$54 = "operator";
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$51, [child, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$52, _tmp$53, _tmp$54, { _0: "reviewer_id", _1: _p$54 }, { _0: "reviewed_at", _1: _M0FP46vectie8moonproj7browser31deliverable__dependencies__test3now.val }], 5))]);
    };
    const _tmp$51 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$52 = "exact named";
    const _p$53 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$50, "throws", [_p$51, _M0FP46vectie8moonproj7browser4host4make(_tmp$51, [_p$52, _p$53])]);
    const _tmp$52 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
    const _tmp$53 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7propose.val;
    const _p$54 = "2026-10-14T00:00:00Z";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$52, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$53, [original, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recordedAt", _1: _p$54 }], 1))]), "id"), _M0FP46vectie8moonproj7browser4host4prop(child, "id")]);
    const _tmp$54 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_6"), "delegationBrief");
    const _tmp$55 = { _0: "handoff", _1: child };
    const _p$55 = "b";
    const brief = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$54, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$55, { _0: "ownerId", _1: _p$55 }, { _0: "executionDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(child, "execution_digest") }, { _0: "includeSourceText", _1: false }, { _0: "evidenceBytes", _1: _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Map"), [_M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "source"), "local_evidence"), "files"), 0), "artifact_ref"), _M0FP46vectie8moonproj7browser31deliverable__dependencies__test13source__bytes.val])])]) }], 5))]);
    const _tmp$56 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
    const _tmp$57 = _M0FP46vectie8moonproj7browser4host4prop(brief, "text");
    const _tmp$58 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$56 = "Prerequisite revision context";
    const _p$57 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$56, "match", [_tmp$57, _M0FP46vectie8moonproj7browser4host4make(_tmp$58, [_p$56, _p$57])]);
    const _tmp$59 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
    const _tmp$60 = _M0FP46vectie8moonproj7browser4host4prop(brief, "text");
    const _tmp$61 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$58 = "Use the independently checked facts";
    const _p$59 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$59, "match", [_tmp$60, _M0FP46vectie8moonproj7browser4host4make(_tmp$61, [_p$58, _p$59])]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$25, [_p$34, _p$35]);
  const _tmp$26 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_0"), "default");
  const _p$36 = "add/remove/canonical order, retained history and owner/capacity/specialist composition";
  const _p$37 = () => {
    const parent = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_5"), "compileDeliverable"), [_M0FP46vectie8moonproj7browser31deliverable__dependencies__test7options.val]);
    const _tmp$27 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7propose.val;
    const _p$38 = "facts";
    const _p$39 = "research";
    const child = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$27, [parent, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dependencies", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$38, _p$39]) }], 1))]);
    const _tmp$28 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
    const _tmp$29 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "source"), "tasks"), 1), "dependencies");
    const _p$40 = "research";
    const _p$41 = "facts";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$28, "deepEqual", [_tmp$29, _M0FP46vectie8moonproj7browser4host8sequence([_p$40, _p$41])]);
    const _tmp$30 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
    const _tmp$31 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7propose.val;
    const _p$42 = "research";
    const _p$43 = "facts";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$30, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$31, [parent, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dependencies", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$42, _p$43]) }], 1))]), "id"), _M0FP46vectie8moonproj7browser4host4prop(child, "id")]);
    const _tmp$32 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7propose.val;
    const _tmp$33 = { _0: "dependencies", _1: _M0FP46vectie8moonproj7browser4host8sequence([]) };
    const _p$44 = "The draft uses only its assigned source file";
    const independent = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$32, [child, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$33, { _0: "reason", _1: _p$44 }], 2))]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default"), "deepEqual", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(independent, "source"), "tasks"), 1), "dependencies"), _M0FP46vectie8moonproj7browser4host8sequence([])]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(independent, "source"), "dependency_revisions"), "length"), 2]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(independent, "source"), "dependency_revisions"), 1), "parent_id"), _M0FP46vectie8moonproj7browser4host4prop(child, "id")]);
    const _tmp$34 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_5"), "proposeOwnerHandoff");
    const _tmp$35 = { _0: "handoff", _1: child };
    const _p$45 = "draft";
    const _tmp$36 = { _0: "taskId", _1: _p$45 };
    const _p$46 = "a";
    const _tmp$37 = { _0: "ownerId", _1: _p$46 };
    const _p$47 = "Owner available";
    const owner = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$34, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$35, _tmp$36, _tmp$37, { _0: "reason", _1: _p$47 }, { _0: "planText", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test7options.val, "planText") }, { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser31deliverable__dependencies__test3now.val }], 6))]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default"), "deepEqual", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(owner, "source"), "dependency_revisions"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "source"), "dependency_revisions")]);
    const _tmp$38 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
    const _tmp$39 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test7propose.val, [owner, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dependencies", _1: _M0FP46vectie8moonproj7browser4host8sequence([]) }], 1))]), "source"), "tasks"), 1), "owner_id");
    const _p$48 = "a";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$38, "equal", [_tmp$39, _p$48]);
    const capacity = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_5"), "proposeCapacity"), [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "handoff", _1: child }, { _0: "ownerLimits", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "a", _1: 1 }, { _0: "b", _1: 1 }], 2)) }, { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser31deliverable__dependencies__test3now.val }], 3))]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default"), "deepEqual", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(capacity, "source"), "dependency_revisions"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "source"), "dependency_revisions")]);
    const _tmp$40 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
    const _tmp$41 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(capacity, "source"), "tasks"), 1), "dependencies");
    const _p$49 = "facts";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$40, "ok", [_M0FP46vectie8moonproj7browser4host4call(_tmp$41, "includes", [_p$49])]);
    const _tmp$42 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_5"), "proposeSpecialists");
    const _tmp$43 = { _0: "handoff", _1: child };
    const _p$50 = "draft";
    const _tmp$44 = { _0: "taskId", _1: _p$50 };
    const _p$51 = "one";
    const _p$52 = "two";
    const _tmp$45 = _M0FP46vectie8moonproj7browser4host8sequence([_p$51, _p$52]);
    const _p$53 = (task_id) => {
      const _tmp$46 = { _0: "task_id", _1: task_id };
      const _tmp$47 = { _0: "name", _1: task_id };
      const _p$54 = "a";
      const _tmp$48 = { _0: "owner_id", _1: _p$54 };
      const _p$55 = "Check it";
      const _tmp$49 = { _0: "acceptance_criteria", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$55]) };
      const _p$56 = "Notes";
      return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$46, _tmp$47, _tmp$48, _tmp$49, { _0: "required_evidence", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$56]) }], 5));
    };
    const specialists = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$42, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$43, _tmp$44, { _0: "specialists", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$45, "map", [_p$53]) }, { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser31deliverable__dependencies__test3now.val }], 4))]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default"), "deepEqual", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(specialists, "source"), "dependency_revisions"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "source"), "dependency_revisions")]);
    const _tmp$46 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
    const _tmp$47 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(specialists, "source"), "tasks");
    const _p$54 = (task) => {
      const _tmp$48 = _M0FP46vectie8moonproj7browser4host4prop(task, "task_id");
      const _p$55 = "one";
      const _p$56 = _M0FP46vectie8moonproj7browser4host4same(_tmp$48, _p$55);
      return _p$56;
    };
    const _tmp$48 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$47, "find", [_p$54]), "dependencies");
    const _p$55 = "facts";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$46, "ok", [_M0FP46vectie8moonproj7browser4host4call(_tmp$48, "includes", [_p$55])]);
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([capacity, specialists]));
    const _bind$4 = _bind$3.length;
    let _tmp$49 = 0;
    while (true) {
      const _ = _tmp$49;
      if (_ < _bind$4) {
        const scoped = _bind$3[_];
        const _tmp$50 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
        const _p$56 = () => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test7propose.val, [scoped]);
        const _tmp$51 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
        const _p$57 = "before capacity";
        const _p$58 = "";
        _M0FP46vectie8moonproj7browser4host4call(_tmp$50, "throws", [_p$56, _M0FP46vectie8moonproj7browser4host4make(_tmp$51, [_p$57, _p$58])]);
        _tmp$49 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$26, [_p$36, _p$37]);
  const _tmp$27 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_0"), "default");
  const _p$38 = "cycles/self/missing/duplicate/no-op/malformed/stale scope/reason reject without mutating parent";
  const _p$39 = () => {
    const parent = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_5"), "compileDeliverable"), [_M0FP46vectie8moonproj7browser31deliverable__dependencies__test7options.val]);
    const before = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_5"), "json"), [parent]);
    const _p$40 = "review";
    const _tmp$28 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dependencies", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$40]) }], 1));
    const _p$41 = "draft";
    const _tmp$29 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dependencies", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$41]) }], 1));
    const _p$42 = "missing";
    const _tmp$30 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dependencies", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$42]) }], 1));
    const _p$43 = "facts";
    const _p$44 = "facts";
    const _tmp$31 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dependencies", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$43, _p$44]) }], 1));
    const _p$45 = "research";
    const _tmp$32 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dependencies", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$45]) }], 1));
    const _tmp$33 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dependencies", _1: _M0FP46vectie8moonproj7browser4host6absent }], 1));
    const _p$46 = "facts";
    const _tmp$34 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dependencies", _1: _p$46 }], 1));
    const _tmp$35 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dependencies", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host6absent]) }], 1));
    const _p$47 = "__proto__";
    const _tmp$36 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dependencies", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$47]) }], 1));
    const _p$48 = "missing";
    const _tmp$37 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "taskId", _1: _p$48 }], 1));
    const _p$49 = "";
    const _tmp$38 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "reason", _1: _p$49 }], 1));
    const _p$50 = " ";
    const _tmp$39 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "reason", _1: _p$50 }], 1));
    const _p$51 = "x";
    const _tmp$40 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "reason", _1: _M0FP46vectie8moonproj7browser4host4call(_p$51, "repeat", [4097]) }], 1));
    const _tmp$41 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "executionDigest", _1: _M0FP46vectie8moonproj7browser4host5undef() }], 1));
    const _p$52 = "sha256:stale";
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_tmp$28, _tmp$29, _tmp$30, _tmp$31, _tmp$32, _tmp$33, _tmp$34, _tmp$35, _tmp$36, _tmp$37, _tmp$38, _tmp$39, _tmp$40, _tmp$41, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "executionDigest", _1: _p$52 }], 1))]));
    const _bind$4 = _bind$3.length;
    let _tmp$42 = 0;
    while (true) {
      const _ = _tmp$42;
      if (_ < _bind$4) {
        const change = _bind$3[_];
        const _tmp$43 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
        const _p$53 = () => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test7propose.val, [parent, change]);
        _M0FP46vectie8moonproj7browser4host4call(_tmp$43, "throws", [_p$53]);
        _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_5"), "json"), [parent]), before]);
        _tmp$42 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$43 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
    const _p$53 = () => {
      const _tmp$44 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7propose.val;
      const _p$54 = "research";
      const _tmp$45 = { _0: "taskId", _1: _p$54 };
      const _p$55 = "review";
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$44, [parent, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$45, { _0: "dependencies", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$55]) }], 2))]);
    };
    const _tmp$44 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$54 = "cycle";
    const _p$55 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$43, "throws", [_p$53, _M0FP46vectie8moonproj7browser4host4make(_tmp$44, [_p$54, _p$55])]);
    const revision = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(parent);
    let _tmp$45 = 0;
    while (true) {
      const i = _tmp$45;
      const _p$56 = _M0FP46vectie8moonproj7browser4host6number(i) < 32;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$56)) {
        const _tmp$46 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7propose.val;
        const _tmp$47 = revision.val;
        let _tmp$48;
        const _p$57 = _M0IPC16double6DoublePB3Mod3mod(_M0FP46vectie8moonproj7browser4host6number(i), 2);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$57)) {
          const _p$58 = "research";
          _tmp$48 = _M0FP46vectie8moonproj7browser4host8sequence([_p$58]);
        } else {
          const _p$58 = "facts";
          _tmp$48 = _M0FP46vectie8moonproj7browser4host8sequence([_p$58]);
        }
        revision.val = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$46, [_tmp$47, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dependencies", _1: _tmp$48 }], 1))]);
        revision.val;
        const _p$58 = _M0FP46vectie8moonproj7browser4host6number(i) + 1;
        _tmp$45 = _p$58;
        continue;
      } else {
        break;
      }
    }
    const _tmp$46 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_1"), "default");
    const _p$56 = () => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test7propose.val, [revision.val]);
    const _tmp$47 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$57 = "32 revisions";
    const _p$58 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$46, "throws", [_p$56, _M0FP46vectie8moonproj7browser4host4make(_tmp$47, [_p$57, _p$58])]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$27, [_p$38, _p$39]);
  const _tmp$28 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_0"), "default");
  const _p$40 = "durable no-write preview/save/restart/exact retry repairs interruption and keeps original bytes";
  const _p$41 = () => {
    const _p$42 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const root = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "root");
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
      const config = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "config");
      const tick = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "tick");
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _p$43 = "prerequisites-preview";
        return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$43, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4body.val, [board])]);
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__19(_cont_param, root, api, board, config, tick, _cont, _err_cont));
          let _tmp$29;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$29 = _ok._0;
          } else {
            const _err$2 = _bind$4;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$30 = _tmp$29;
          if (_tmp$30.$tag === 1) {
            const _Some = _tmp$30;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$29;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$29 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$30 = _tmp$29;
      if (_tmp$30.$tag === 1) {
        const _Some = _tmp$30;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS970(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS3429State__19(_payload, root, api, board, config, tick, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7fixture(_p$42);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$28, [_p$40, _p$41]);
  const _tmp$29 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_0"), "default");
  const _p$42 = "invalid proposals have no saved child and no native calls";
  const _p$43 = () => {
    const _p$44 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
      const _p$45 = "review";
      const _tmp$30 = _M0FP46vectie8moonproj7browser4host8sequence([_p$45]);
      const _p$46 = "draft";
      const _tmp$31 = _M0FP46vectie8moonproj7browser4host8sequence([_p$46]);
      const _p$47 = "missing";
      const _tmp$32 = _M0FP46vectie8moonproj7browser4host8sequence([_p$47]);
      const _p$48 = "facts";
      const _p$49 = "facts";
      const _tmp$33 = _M0FP46vectie8moonproj7browser4host8sequence([_p$48, _p$49]);
      const _p$50 = "research";
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_tmp$30, _tmp$31, _tmp$32, _tmp$33, _M0FP46vectie8moonproj7browser4host8sequence([_p$50]), _M0FP46vectie8moonproj7browser4host6absent]));
      const _bind$4 = _bind$3.length;
      return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS971(_cont, new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS6709_2afor__1(0, api, board, _bind$3, _bind$4, _err_cont));
    });
    return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7fixture(_p$44);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$29, [_p$42, _p$43]);
  const _tmp$30 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_0"), "default");
  const _p$44 = "imported or interrupted-preparation parent rejects preview and save";
  const _p$45 = () => {
    const _p$46 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const root = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "root");
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4body.val, [board]));
      let request;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        request = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _p$47 = "prerequisites-preview";
        return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$47, request]);
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS972(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__9(_cont_param, root, api, board, request, _cont, _err_cont));
          let _tmp$31;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$31 = _ok._0;
          } else {
            const _err$2 = _bind$5;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$32 = _tmp$31;
          if (_tmp$32.$tag === 1) {
            const _Some = _tmp$32;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$31;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$31 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$32 = _tmp$31;
      if (_tmp$32.$tag === 1) {
        const _Some = _tmp$32;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS972(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS7338State__9(_payload, root, api, board, request, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7fixture(_p$46);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$30, [_p$44, _p$45]);
  const _p$46 = "source-plan.json";
  const _p$47 = "evidence";
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$46, _p$47]));
  const _bind$4 = _bind$3.length;
  let _tmp$31 = 0;
  while (true) {
    const _ = _tmp$31;
    if (_ < _bind$4) {
      const ref_value = _bind$3[_];
      const _p$48 = "changed";
      const _p$49 = "missing";
      const _p$50 = "symlink";
      const _bind$5 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$48, _p$49, _p$50]));
      const _bind$6 = _bind$5.length;
      let _tmp$32 = 0;
      while (true) {
        const _$2 = _tmp$32;
        if (_$2 < _bind$6) {
          const fault = _bind$5[_$2];
          const _tmp$33 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_0"), "default");
          const _p$51 = `${_M0FP46vectie8moonproj7browser4host6string(fault)} ${_M0FP46vectie8moonproj7browser4host6string(ref_value)} prevents preview/save and leaves parent only`;
          const _p$52 = () => {
            const _p$53 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
              const root = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "root");
              const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
              const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
              const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => {
                const _p$54 = "prerequisites-preview";
                return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$54, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4body.val, [board])]);
              }, (_cont_param) => {
                let _err;
                _L: {
                  const _bind$8 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS973(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__9(_cont_param, ref_value, fault, root, api, board, _cont, _err_cont));
                  let _tmp$34;
                  if (_bind$8.$tag === 1) {
                    const _ok = _bind$8;
                    _tmp$34 = _ok._0;
                  } else {
                    const _err$2 = _bind$8;
                    _err = _err$2._0;
                    break _L;
                  }
                  const _tmp$35 = _tmp$34;
                  if (_tmp$35.$tag === 1) {
                    const _Some = _tmp$35;
                    const _payload = _Some._0;
                    _cont(_payload);
                    return;
                  } else {
                    return;
                  }
                }
                _err_cont(_err);
              }, _err_cont);
              let _tmp$34;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$34 = _ok._0;
              } else {
                return _bind$7;
              }
              const _tmp$35 = _tmp$34;
              if (_tmp$35.$tag === 1) {
                const _Some = _tmp$35;
                const _payload = _Some._0;
                return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS973(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS8848State__9(_payload, ref_value, fault, root, api, board, _cont, _err_cont));
              } else {
                return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
              }
            });
            return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7fixture(_p$53);
          };
          _M0FP46vectie8moonproj7browser4host6invoke(_tmp$33, [_p$51, _p$52]);
          _tmp$32 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$31 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$48 = () => {
    const _tmp$32 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
    const _p$49 = (resolve) => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("setTimeout"), [resolve, 0]);
    return _M0FP46vectie8moonproj7browser4host4make(_tmp$32, [_p$49]);
  };
  _M0FP46vectie8moonproj7browser31deliverable__dependencies__test4turn.val = _p$48;
  const _p$49 = (h, selector, value) => {
    const field = _M0FP46vectie8moonproj7browser4host4call(h, "get", [selector]);
    _M0FP46vectie8moonproj7browser4host3put(field, "value", value);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(field, "events"), "change", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "target", _1: field }], 1))]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser31deliverable__dependencies__test13select__value.val = _p$49;
  const _p$50 = (h) => {
    const _tmp$32 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test13select__value.val;
    const _p$51 = "[data-dependency-task]";
    const _p$52 = "draft";
    _M0FP46vectie8moonproj7browser4host6invoke(_tmp$32, [h, _p$51, _p$52]);
    const _p$53 = "[data-dependency-prerequisite=\"research\"]";
    _M0FP46vectie8moonproj7browser4host4call(h, "check", [_p$53, false]);
    const _p$54 = "[data-dependency-prerequisite=\"facts\"]";
    _M0FP46vectie8moonproj7browser4host4call(h, "check", [_p$54]);
    const _p$55 = "dependencyReason";
    const _p$56 = "Use checked facts";
    _M0FP46vectie8moonproj7browser4host4call(h, "input", [_p$55, _p$56]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser31deliverable__dependencies__test4fill.val = _p$50;
  const _p$51 = (api) => {
    const _p$52 = (url, opts) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const _bind$5 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const _tmp$32 = { _0: "ok", _1: true };
        const _p$53 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont$3, _err_cont$3) => {
          if (_M0FP46vectie8moonproj7browser4host6truthy(opts)) {
            return _M0FP46vectie8moonproj7browser4host4wait(() => {
              const _p$54 = "/";
              return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(url, "split", [_p$54]), "at", [-1]), _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "parse", [_M0FP46vectie8moonproj7browser4host4prop(opts, "body")])]);
            }, _cont$3, _err_cont$3);
          } else {
            const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api, "list", []), (_cont_param) => {
              let _err;
              _L: {
                const _bind$7 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS975(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10418State__0(_cont_param));
                let _tmp$33;
                if (_bind$7.$tag === 1) {
                  const _ok = _bind$7;
                  _tmp$33 = _ok._0;
                } else {
                  const _err$2 = _bind$7;
                  _err = _err$2._0;
                  break _L;
                }
                const _tmp$34 = _tmp$33;
                if (_tmp$34.$tag === 1) {
                  const _Some = _tmp$34;
                  const _payload = _Some._0;
                  _cont$3(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$3(_err);
            }, _err_cont$3);
            let _tmp$33;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$33 = _ok._0;
            } else {
              return _bind$6;
            }
            const _tmp$34 = _tmp$33;
            if (_tmp$34.$tag === 1) {
              const _Some = _tmp$34;
              const _payload = _Some._0;
              return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS975(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10418State__0(_payload));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          }
        });
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$32, { _0: "json", _1: _p$53 }], 2))));
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS974(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10338State__0(_cont_param));
          let _tmp$32;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$32 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$33 = _tmp$32;
          if (_tmp$33.$tag === 1) {
            const _Some = _tmp$33;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _bind$6;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _bind$6 = _ok._0;
      } else {
        return _bind$5;
      }
      if (_bind$6 === undefined) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$6;
        const _payload = _Some;
        return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS974(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10338State__0(_payload));
      }
    });
    return _p$52;
  };
  _M0FP46vectie8moonproj7browser31deliverable__dependencies__test12local__fetch.val = _p$51;
  const _tmp$32 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_0"), "default");
  const _p$52 = "mounted editor selects stable IDs, invalidates on reason/checkbox/task and saves a complete inspectable child";
  const _p$53 = () => {
    const _p$54 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_9"), "harness"), []));
      let h;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        h = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_8"), "mountDeliverablePanel"), [_M0FP46vectie8moonproj7browser4host4prop(h, "host"), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test12local__fetch.val, [api]) }], 1))]));
      let dispose;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        dispose = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$33 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
          const _p$55 = (resolve) => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("setTimeout"), [resolve, 20]);
          return _M0FP46vectie8moonproj7browser4host4make(_tmp$33, [_p$55]);
        }, (_cont_param) => {
          let _err;
          _L: {
            const _bind$9 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS977(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__8(_cont_param, api, h, _cont$2, _err_cont$2));
            let _tmp$33;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$33 = _ok._0;
            } else {
              const _err$2 = _bind$9;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$34 = _tmp$33;
            if (_tmp$34.$tag === 1) {
              const _Some = _tmp$34;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$33;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$33 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$34 = _tmp$33;
        if (_tmp$34.$tag === 1) {
          const _Some = _tmp$34;
          const _payload = _Some._0;
          return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS977(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10758State__8(_payload, api, h, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$8 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS976(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10718State__0(_cont_param, dispose));
          let _tmp$33;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$33 = _ok._0;
          } else {
            const _err$2 = _bind$8;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$34 = _tmp$33;
          if (_tmp$34.$tag === 1) {
            const _Some = _tmp$34;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _bind$8;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _bind$8 = _ok._0;
      } else {
        return _bind$7;
      }
      if (_bind$8 === undefined) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$8;
        const _payload = _Some;
        return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS976(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS10718State__0(_payload, dispose));
      }
    });
    return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7fixture(_p$54);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$32, [_p$52, _p$53]);
  const _tmp$33 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_0"), "default");
  const _p$54 = "selecting another saved board clears preview and detached controls cannot mutate it";
  const _p$55 = () => {
    const _p$56 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
      const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _p$57 = "prerequisites-preview";
        return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$57, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test4body.val, [board])]);
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS979(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12098State__2(_cont_param, api, board, _cont, _err_cont));
          let _tmp$34;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$34 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$35 = _tmp$34;
          if (_tmp$35.$tag === 1) {
            const _Some = _tmp$35;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$34;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$34 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$35 = _tmp$34;
      if (_tmp$35.$tag === 1) {
        const _Some = _tmp$35;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS979(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS12098State__2(_payload, api, board, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7fixture(_p$56);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$33, [_p$54, _p$55]);
  const _p$56 = "prerequisites-cancel";
  const _p$57 = "cancel-draft";
  const _p$58 = "dispose";
  const _bind$5 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$56, _p$57, _p$58]));
  const _bind$6 = _bind$5.length;
  let _tmp$34 = 0;
  while (true) {
    const _ = _tmp$34;
    if (_ < _bind$6) {
      const cancel = _bind$5[_];
      const _tmp$35 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_0"), "default");
      const _p$59 = `${_M0FP46vectie8moonproj7browser4host6string(cancel)} prevents a late preview restoring discarded scope`;
      const _p$60 = () => {
        const _p$61 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
          const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
          const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_9"), "harness"), []));
          let h;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            h = _ok._0;
          } else {
            return _bind$7;
          }
          const release = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
          const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$36 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
            const _p$62 = (resolve) => {
              release.val = resolve;
              release.val;
              return _M0FP46vectie8moonproj7browser4host5undef();
            };
            return _M0FP46vectie8moonproj7browser4host4make(_tmp$36, [_p$62]);
          });
          let hold;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            hold = _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test12local__fetch.val, [api]));
          let base;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            base = _ok._0;
          } else {
            return _bind$9;
          }
          const _p$62 = (url, opts) => _M0FP46vectie8moonproj7browser4host7promise((_cont$2, _err_cont$2) => {
            const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(base, [url, opts]), (_cont_param) => {
              let _err;
              _L: {
                const _bind$11 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS981(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13138State__2(_cont_param, hold, url, _cont$2, _err_cont$2));
                let _tmp$36;
                if (_bind$11.$tag === 1) {
                  const _ok = _bind$11;
                  _tmp$36 = _ok._0;
                } else {
                  const _err$2 = _bind$11;
                  _err = _err$2._0;
                  break _L;
                }
                const _tmp$37 = _tmp$36;
                if (_tmp$37.$tag === 1) {
                  const _Some = _tmp$37;
                  const _payload = _Some._0;
                  _cont$2(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$2(_err);
            }, _err_cont$2);
            let _tmp$36;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$36 = _ok._0;
            } else {
              return _bind$10;
            }
            const _tmp$37 = _tmp$36;
            if (_tmp$37.$tag === 1) {
              const _Some = _tmp$37;
              const _payload = _Some._0;
              return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS981(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13138State__2(_payload, hold, url, _cont$2, _err_cont$2));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          });
          const fetcher = _p$62;
          const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_8"), "mountDeliverablePanel"), [_M0FP46vectie8moonproj7browser4host4prop(h, "host"), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: fetcher }], 1))]));
          let dispose;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            dispose = _ok._0;
          } else {
            return _bind$10;
          }
          const _bind$11 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
            const _bind$12 = _M0FP46vectie8moonproj7browser4host4wait(() => {
              const _tmp$36 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
              const _p$63 = (resolve) => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("setTimeout"), [resolve, 20]);
              return _M0FP46vectie8moonproj7browser4host4make(_tmp$36, [_p$63]);
            }, (_cont_param) => {
              let _err;
              _L: {
                const _bind$13 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS982(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__5(_cont_param, cancel, api, h, release, dispose, _cont$2, _err_cont$2));
                let _tmp$36;
                if (_bind$13.$tag === 1) {
                  const _ok = _bind$13;
                  _tmp$36 = _ok._0;
                } else {
                  const _err$2 = _bind$13;
                  _err = _err$2._0;
                  break _L;
                }
                const _tmp$37 = _tmp$36;
                if (_tmp$37.$tag === 1) {
                  const _Some = _tmp$37;
                  const _payload = _Some._0;
                  _cont$2(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$2(_err);
            }, _err_cont$2);
            let _tmp$36;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$36 = _ok._0;
            } else {
              return _bind$12;
            }
            const _tmp$37 = _tmp$36;
            if (_tmp$37.$tag === 1) {
              const _Some = _tmp$37;
              const _payload = _Some._0;
              return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS982(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13448State__5(_payload, cancel, api, h, release, dispose, _cont$2, _err_cont$2));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          }, (_cont_param) => {
            let _err;
            _L: {
              const _bind$12 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS980(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13098State__0(_cont_param, release, dispose));
              let _tmp$36;
              if (_bind$12.$tag === 1) {
                const _ok = _bind$12;
                _tmp$36 = _ok._0;
              } else {
                const _err$2 = _bind$12;
                _err = _err$2._0;
                break _L;
              }
              const _tmp$37 = _tmp$36;
              if (_tmp$37.$tag === 1) {
                const _Some = _tmp$37;
                const _payload = _Some._0;
                _cont(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _bind$12;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _bind$12 = _ok._0;
          } else {
            return _bind$11;
          }
          if (_bind$12 === undefined) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          } else {
            const _Some = _bind$12;
            const _payload = _Some;
            return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS980(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS13098State__0(_payload, release, dispose));
          }
        });
        return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7fixture(_p$61);
      };
      _M0FP46vectie8moonproj7browser4host6invoke(_tmp$35, [_p$59, _p$60]);
      _tmp$34 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$35 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_0"), "default");
  const _p$59 = "repeat preview/save serialized; save cannot be cancelled as if no board was created";
  const _p$60 = () => {
    const _p$61 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_9"), "harness"), []));
      let h;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        h = _ok._0;
      } else {
        return _bind$7;
      }
      const release = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
      const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$36 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
        const _p$62 = (resolve) => {
          release.val = resolve;
          release.val;
          return _M0FP46vectie8moonproj7browser4host5undef();
        };
        return _M0FP46vectie8moonproj7browser4host4make(_tmp$36, [_p$62]);
      });
      let hold;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        hold = _ok._0;
      } else {
        return _bind$8;
      }
      const saves = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
      const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test12local__fetch.val, [api]));
      let base;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        base = _ok._0;
      } else {
        return _bind$9;
      }
      const _p$62 = (url, opts) => _M0FP46vectie8moonproj7browser4host7promise((_cont$2, _err_cont$2) => {
        const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$63 = "/prerequisites";
          return _M0FP46vectie8moonproj7browser4host4call(url, "endsWith", [_p$63]);
        });
        let _tmp$36;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$36 = _ok._0;
        } else {
          return _bind$10;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$36)) {
          saves.val = _M0FP46vectie8moonproj7browser4host7combine(saves.val, 1);
          saves.val;
          const _bind$11 = _M0FP46vectie8moonproj7browser4host4wait(() => hold, (_cont_param) => {
            let _err;
            _L: {
              const _bind$12 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS984(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14498State__1(_cont_param, base, url, opts));
              let _tmp$37;
              if (_bind$12.$tag === 1) {
                const _ok = _bind$12;
                _tmp$37 = _ok._0;
              } else {
                const _err$2 = _bind$12;
                _err = _err$2._0;
                break _L;
              }
              const _tmp$38 = _tmp$37;
              if (_tmp$38.$tag === 1) {
                const _Some = _tmp$38;
                const _payload = _Some._0;
                _cont$2(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _tmp$37;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$37 = _ok._0;
          } else {
            return _bind$11;
          }
          const _tmp$38 = _tmp$37;
          if (_tmp$38.$tag === 1) {
            const _Some = _tmp$38;
            const _payload = _Some._0;
            return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS984(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14498State__1(_payload, base, url, opts));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS984(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14498State__0(undefined, base, url, opts));
        }
      });
      const fetcher = _p$62;
      const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser31deliverable__dependencies__test13api__bindings, "dependency_8"), "mountDeliverablePanel"), [_M0FP46vectie8moonproj7browser4host4prop(h, "host"), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: fetcher }], 1))]));
      let dispose;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        dispose = _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const _bind$12 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$36 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
          const _p$63 = (resolve) => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("setTimeout"), [resolve, 20]);
          return _M0FP46vectie8moonproj7browser4host4make(_tmp$36, [_p$63]);
        }, (_cont_param) => {
          let _err;
          _L: {
            const _bind$13 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS985(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__5(_cont_param, api, h, release, saves, _cont$2, _err_cont$2));
            let _tmp$36;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$36 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$37 = _tmp$36;
            if (_tmp$37.$tag === 1) {
              const _Some = _tmp$37;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$36;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$36 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$37 = _tmp$36;
        if (_tmp$37.$tag === 1) {
          const _Some = _tmp$37;
          const _payload = _Some._0;
          return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS985(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14718State__5(_payload, api, h, release, saves, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$12 = _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS983(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14458State__0(_cont_param, release, dispose));
          let _tmp$36;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$36 = _ok._0;
          } else {
            const _err$2 = _bind$12;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$37 = _tmp$36;
          if (_tmp$37.$tag === 1) {
            const _Some = _tmp$37;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _bind$12;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _bind$12 = _ok._0;
      } else {
        return _bind$11;
      }
      if (_bind$12 === undefined) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$12;
        const _payload = _Some;
        return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initializeN16_2aasync__driverS983(new _M0DTP46vectie8moonproj7browser31deliverable__dependencies__test77_24vectie_2fmoonproj_2fbrowser_2fdeliverable__dependencies__test_2einitializeL5StateS14458State__0(_payload, release, dispose));
      }
    });
    return _M0FP46vectie8moonproj7browser31deliverable__dependencies__test7fixture(_p$61);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$35, [_p$59, _p$60]);
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}
_M0FP46vectie8moonproj7browser31deliverable__dependencies__test10initialize({meta:import.meta,dependency_0,dependency_1,dependency_2,dependency_3,dependency_4,dependency_5,dependency_6,dependency_7,dependency_8,dependency_9});
