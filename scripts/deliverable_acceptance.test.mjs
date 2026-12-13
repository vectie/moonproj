// Generated from browser/deliverable_acceptance_test by moon run scripts/build_platform.mbtx
import * as dependency_0 from "node:test";
import * as dependency_1 from "node:assert/strict";
import * as dependency_2 from "node:fs/promises";
import * as dependency_3 from "node:os";
import * as dependency_4 from "node:path";
import * as dependency_5 from "../frontend/opc_public/deliverable_acceptance.js";
import * as dependency_6 from "../frontend/opc_public/deliverable_panel.js";
import * as dependency_7 from "./deliverable_workflow.mjs";
import * as dependency_8 from "./deliverable_host.mjs";
import * as dependency_9 from "./deliverable_panel_harness.mjs";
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
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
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
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2278State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2278State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2278State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2278State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2738State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2738State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2738State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2738State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1608State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1608State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1608State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1608State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1608State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1608State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1848State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1848State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1808State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1808State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2238State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2238State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3478State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3478State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3479_2afor__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3479_2afor__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3478State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3478State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3478State__3(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3478State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__3(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__4(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__5(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__6(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__7(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__7.prototype.$tag = 7;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__8(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__8.prototype.$tag = 8;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__9(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__9.prototype.$tag = 9;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3949State__10(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3949State__10.prototype.$tag = 10;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3949State__11(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3949State__11.prototype.$tag = 11;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3949State__12(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3949State__12.prototype.$tag = 12;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__2(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5659_2afor__3(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5659_2afor__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__5(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__6(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__7(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__7.prototype.$tag = 7;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__8(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__8.prototype.$tag = 8;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__9(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__9.prototype.$tag = 9;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS6828State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS6828State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS6828State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS6828State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS6828State__2(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS6828State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__3(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__4(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__5(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__6(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8228State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8228State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8228State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8228State__1.prototype.$tag = 1;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8548State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8548State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8548State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8548State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8548State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8548State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__4(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9748State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9748State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9748State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9748State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS10208State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS10208State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS10208State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS10208State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7218State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7218State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8988State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8988State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS10068State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS10068State__0.prototype.$tag = 0;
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
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP46vectie8moonproj7browser29deliverable__acceptance__test8as__file = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser29deliverable__acceptance__test4plan = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
var _M0FP46vectie8moonproj7browser29deliverable__acceptance__test4tick = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser29deliverable__acceptance__test4time = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser4host11fallthrough = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS412 = 1;
var _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10fill__rows = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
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
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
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
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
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
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp$2 = _p$2 >= 55296 && _p$2 <= 56319;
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
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp$2 = _p$2 >= 55296 && _p$2 <= 56319;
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
  const _p = self.buf;
  const old_cap = _p.length;
  const new_cap = old_cap === 0 ? 8 : Math.imul(old_cap, 2) | 0;
  const new_buf = _M0MPC15deque5Deque27unsafe__make__and__blit__toGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, new_cap, 0);
  self.head = 0;
  self.buf = new_buf;
}
function _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, value) {
  const _tmp$2 = self.len;
  const _p = self.buf;
  if (_tmp$2 === _p.length) {
    _M0MPC15deque5Deque7reallocGRP411moonbitlang5async8internal9coroutine9CoroutineE(self);
  }
  const _p$2 = self.buf;
  const cap = _p$2.length;
  const _p$3 = self.head + self.len | 0;
  const write_idx = _p$3 >= cap ? _p$3 - cap | 0 : _p$3;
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
    const _p = self.head + 1 | 0;
    const _p$2 = self.buf;
    const _p$3 = _p$2.length;
    self.head = _p >= _p$3 ? _p - _p$3 | 0 : _p;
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
    const _p = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$3 = _p$2;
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
          const _p = _curr_entry.key;
          _tmp$4 = _p.coro_id === key.coro_id;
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
          const _p = _curr_entry.key;
          _tmp$4 = _p.coro_id === key.coro_id;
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
    const _p = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$3 = _p$2;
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
        const _p = _entry.key;
        _tmp$4 = _p.coro_id === key.coro_id;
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
  const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_p === undefined) {
    return $panic();
  } else {
    const _p$2 = _p;
    return _p$2;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine29has__immediately__ready__task() {
  const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
  return !(_p.len === 0);
}
function _M0FP411moonbitlang5async8internal9coroutine10reschedule() {
  const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
  const n = _p.len;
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
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS412;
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
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS418(_state) {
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
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS418(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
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
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS418(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS432(_state) {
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
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS432(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS432(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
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
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS432(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS432(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS472GuE(_state) {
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS472GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS472GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS472GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS472GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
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
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS472GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS472GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS514GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS514GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS514GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS514GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS514GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
}
function _M0FP411moonbitlang5async8internal11event__loop10reschedule() {
  const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros;
  if (!(_p.size === 0)) {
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
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS537GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(_state) {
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
          const _p = waiter.ret;
          if (_p === undefined) {
            _defer_result = $panic();
          } else {
            const _p$2 = _p;
            _defer_result = _p$2;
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS537GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS537GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f95(_cont_param, _controller, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS537GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS537GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS537GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS537GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f94(_cont_param, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS537GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS537GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS603GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS603GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS603GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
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
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS603GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS603GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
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
  const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Optional9undefinedGRP319moonbit_2dcommunity7rabbita2js5ValueE();
  return _p;
}
function _M0FP46vectie8moonproj7browser4host6exists(item) {
  return !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(item) && !_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item);
}
function _M0FP46vectie8moonproj7browser4host3opt(target, key) {
  return _M0FP46vectie8moonproj7browser4host6exists(target) ? _M0FP46vectie8moonproj7browser4host4prop(target, key) : _M0FP46vectie8moonproj7browser4host5undef();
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
    const _p = `${_M0FP46vectie8moonproj7browser4host6string(a)}${_M0FP46vectie8moonproj7browser4host6string(b)}`;
    return _p;
  } else {
    const _p = _M0FP46vectie8moonproj7browser4host6number(a) + _M0FP46vectie8moonproj7browser4host6number(b);
    return _p;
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
function _M0FP46vectie8moonproj7browser4host8sequence(items) {
  return items;
}
function _M0FP46vectie8moonproj7browser4host11then__value(item, next) {
  return _M0FP46vectie8moonproj7browser4host6truthy(item) ? next() : item;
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
function _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS789(_state) {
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
        const _p = _M0FP15Error10to__string(_try_err);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host4call(_tmp$2, "reject", [_M0FP46vectie8moonproj7browser4host6create("Error", [_p])])));
      }
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Promise"), "reject", [err])));
}
function _M0FP46vectie8moonproj7browser4host7promise(work) {
  const _p = _M0MP311moonbitlang5async9js__async7Promise11from__asyncGRP319moonbit_2dcommunity7rabbita2js5ValueE((_cont, _err_cont) => {
    let _err;
    _L: {
      const _bind$3 = work(_cont, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS789(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS789(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p;
}
function _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS811(_state) {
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
  const _p = (item) => new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(item);
  const _p$2 = (reason) => new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(reason);
  const result = _M0FP46vectie8moonproj7browser4host4call(pending, "then", [_p, _p$2]);
  const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(result, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None__, (_cont_param) => {
    let _err;
    _L: {
      const _bind$5 = _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS811(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS811(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_payload));
  }
}
function _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS833(_state) {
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
          const _p = _M0FP15Error10to__string(_try_err);
          return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_M0FP46vectie8moonproj7browser4host6create("Error", [_p])));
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS833(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_cont_param));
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS833(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_cont_param));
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
      return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS833(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS833(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_err));
}
function _M0FP46vectie8moonproj7browser4host6reject(reason) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP46vectie8moonproj7browser4host12BrowserErrorE3Err(new _M0DTPC15error5Error64vectie_2fmoonproj_2fbrowser_2fhost_2eBrowserError_2eBrowserError(reason));
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS863(_state) {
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
    const _p = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _M0FP46vectie8moonproj7browser4host4prop(_thrown, "message") }], 1)))));
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "json", _1: _p }], 2))));
  }
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS864(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "deliverables", _1: _cont_param }], 1))));
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS865(_state) {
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
    const _p = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _M0FP46vectie8moonproj7browser4host4prop(_thrown, "message") }], 1)))));
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "json", _1: _p }], 2))));
  }
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS866(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const response = _State_0._1;
      const _cont_param = _State_0._0;
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      const _p = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_cont_param)));
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5merge([_tmp$3, response, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "json", _1: _p }], 1))])));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._2;
      const _cont = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_cont_param, "json", []), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS866(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2278State__0(_cont_param$2, _cont_param));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
            _err = _err$2._0;
            break _L;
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2278State__0(_payload, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS867(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._10;
      const _cont = _State_1._9;
      const fill = _State_1._8;
      const dispose = _State_1._7;
      const mount = _State_1._6;
      const requests = _State_1._5;
      const h = _State_1._4;
      const api = _State_1._3;
      const directory = _State_1._2;
      const run = _State_1._1;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(run, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "h", _1: h }, { _0: "api", _1: api }, { _0: "requests", _1: requests }, { _0: "directory", _1: directory }, { _0: "dispose", _1: dispose }, { _0: "fill", _1: fill }, { _0: "mount", _1: mount }], 7))]), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS867(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2738State__0(_cont_param));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
            _err = _err$2._0;
            break _L;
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2738State__0(_payload);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS868(_state) {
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
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const disposers = _State_1._2;
        const directory = _State_1._1;
        const _cont_param = _State_1._0;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p = (dispose) => _M0FP46vectie8moonproj7browser4host6invoke(dispose, []);
          return _M0FP46vectie8moonproj7browser4host4call(disposers, "forEach", [_p]);
        });
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_2"), "rm"), [directory, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }, { _0: "force", _1: true }], 2))]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS868(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1608State__0(_cont_param$2, _cont_param));
            let _tmp$3;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$5;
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
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$3 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1608State__0(_payload, _cont_param);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _cont$2 = _State_2._3;
        const intercept = _State_2._2;
        const run = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_8"), "createDeliverableHost");
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_4"), "default");
          const _p = "data";
          const _tmp$7 = { _0: "data", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "join", [_cont_param$2, _p]) };
          const _p$2 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)))));
          const _tmp$8 = { _0: "config", _1: _p$2 };
          const _p$3 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont$3, _err_cont$3) => {
            const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _p$4 = "Unconfigured";
            const _bind$6 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$9, [_p$4]));
            let _tmp$10;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$10 = _ok._0;
            } else {
              return _bind$6;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$10));
          });
          const _tmp$9 = { _0: "readOperatorJson", _1: _p$3 };
          const _p$4 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont$3, _err_cont$3) => {
            const _tmp$10 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _p$5 = "Execution forbidden";
            const _bind$6 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$10, [_p$5]));
            let _tmp$11;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$11 = _ok._0;
            } else {
              return _bind$6;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$11));
          });
          const _tmp$10 = { _0: "runMoonflow", _1: _p$4 };
          const _p$5 = () => _M0FP46vectie8moonproj7browser29deliverable__acceptance__test4time.val;
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, _tmp$9, _tmp$10, { _0: "now", _1: _p$5 }], 5))]);
        });
        let api;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          api = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_9"), "harness"), []));
        let h;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          h = _ok._0;
        } else {
          return _bind$6;
        }
        const requests = _M0FP46vectie8moonproj7browser4host8sequence([]);
        const _p = (url, options) => _M0FP46vectie8moonproj7browser4host7promise((_cont$3, _err_cont$3) => {
          const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(options);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
            const _tmp$5 = { _0: "ok", _1: true };
            const _p$3 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont$4, _err_cont$4) => {
              const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api, "list", []), (_cont_param$3) => {
                let _err;
                _L$2: {
                  const _bind$8 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS864(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1848State__0(_cont_param$3));
                  let _tmp$6;
                  if (_bind$8.$tag === 1) {
                    const _ok = _bind$8;
                    _tmp$6 = _ok._0;
                  } else {
                    const _err$2 = _bind$8;
                    _err = _err$2._0;
                    break _L$2;
                  }
                  const _tmp$7 = _tmp$6;
                  if (_tmp$7.$tag === 1) {
                    const _Some = _tmp$7;
                    const _payload = _Some._0;
                    _cont$4(_payload);
                    return;
                  } else {
                    return;
                  }
                }
                _err_cont$4(_err);
              }, _err_cont$4);
              let _tmp$6;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$6 = _ok._0;
              } else {
                return _bind$7;
              }
              const _tmp$7 = _tmp$6;
              if (_tmp$7.$tag === 1) {
                const _Some = _tmp$7;
                const _payload = _Some._0;
                return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS864(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1848State__0(_payload));
              } else {
                return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
              }
            });
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "json", _1: _p$3 }], 2))));
          }
          const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "parse", [_M0FP46vectie8moonproj7browser4host4prop(options, "body")]));
          let body;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            body = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(requests, "push", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "url", _1: url }, { _0: "body", _1: body }], 2))]));
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$9 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$4, _err_cont$4) => {
            const _tmp$5 = { _0: "ok", _1: true };
            const _p$3 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont$5, _err_cont$5) => _M0FP46vectie8moonproj7browser4host4wait(() => {
              const _p$4 = "/";
              return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(url, "split", [_p$4]), "at", [-1]), body]);
            }, _cont$5, _err_cont$5));
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "json", _1: _p$3 }], 2))));
          }, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$10 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS863(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1808State__0(_cont_param$3));
              let _tmp$5;
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                _tmp$5 = _ok._0;
              } else {
                const _err$2 = _bind$10;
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
          let _bind$10;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _bind$10 = _ok._0;
          } else {
            return _bind$9;
          }
          if (_bind$10 === undefined) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          } else {
            const _Some = _bind$10;
            const _payload = _Some;
            return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS863(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1808State__0(_payload));
          }
        });
        const fetcher = _p;
        const _p$2 = (url, options) => _M0FP46vectie8moonproj7browser4host7promise((_cont$3, _err_cont$3) => {
          const _bind$7 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$4, _err_cont$4) => {
            const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(fetcher, [url, options]), (_cont_param$3) => {
              let _err;
              _L$2: {
                const _bind$9 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS866(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2278State__1(_cont_param$3, _cont$4, _err_cont$4));
                let _tmp$5;
                if (_bind$9.$tag === 1) {
                  const _ok = _bind$9;
                  _tmp$5 = _ok._0;
                } else {
                  const _err$2 = _bind$9;
                  _err = _err$2._0;
                  break _L$2;
                }
                const _tmp$6 = _tmp$5;
                if (_tmp$6.$tag === 1) {
                  const _Some = _tmp$6;
                  const _payload = _Some._0;
                  _cont$4(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$4(_err);
            }, _err_cont$4);
            let _tmp$5;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$5 = _ok._0;
            } else {
              return _bind$8;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS866(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2278State__1(_payload, _cont$4, _err_cont$4));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          }, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$8 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS865(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2238State__0(_cont_param$3));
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
            return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS865(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2238State__0(_payload));
          }
        });
        const safe_fetch = _p$2;
        const disposers$2 = _M0FP46vectie8moonproj7browser4host8sequence([]);
        const _p$3 = (arg_0) => {
          const target = _M0FP46vectie8moonproj7browser4host14default__value(arg_0, () => h);
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_6"), "mountDeliverablePanel");
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(target, "host");
          let _tmp$7;
          if (_M0FP46vectie8moonproj7browser4host6truthy(intercept)) {
            const _p$4 = (url, options) => _M0FP46vectie8moonproj7browser4host6invoke(intercept, [url, options, safe_fetch]);
            _tmp$7 = _p$4;
          } else {
            _tmp$7 = safe_fetch;
          }
          const dispose = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_tmp$6, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: _tmp$7 }], 1))]);
          _M0FP46vectie8moonproj7browser4host4call(disposers$2, "push", [dispose]);
          return dispose;
        };
        const mount = _p$3;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(mount, []));
        let dispose;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          dispose = _ok._0;
        } else {
          return _bind$7;
        }
        const _p$4 = () => {
          const _p$5 = "planText";
          _M0FP46vectie8moonproj7browser4host4call(h, "input", [_p$5, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_7"), "json"), [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test4plan.val, [])])]);
          const _p$6 = "outcome";
          const _p$7 = "Reviewed brief";
          _M0FP46vectie8moonproj7browser4host4call(h, "input", [_p$6, _p$7]);
          const _p$8 = "workspaceRoot";
          _M0FP46vectie8moonproj7browser4host4call(h, "input", [_p$8, _cont_param$2]);
          const _p$9 = "modelSelector";
          const _p$10 = "moongate/model";
          _M0FP46vectie8moonproj7browser4host4call(h, "input", [_p$9, _p$10]);
          return _M0FP46vectie8moonproj7browser4host5undef();
        };
        const fill = _p$4;
        const _bind$8 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$3, _err_cont$3) => {
          const _bind$9 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test4tick.val, []), (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$10 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS867(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2738State__1(_cont_param$3, run, _cont_param$2, api, h, requests, mount, dispose, fill, _cont$3, _err_cont$3));
              let _tmp$5;
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                _tmp$5 = _ok._0;
              } else {
                const _err$2 = _bind$10;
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
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$5 = _ok._0;
          } else {
            return _bind$9;
          }
          const _tmp$6 = _tmp$5;
          if (_tmp$6.$tag === 1) {
            const _Some = _tmp$6;
            const _payload = _Some._0;
            return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS867(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS2738State__1(_payload, run, _cont_param$2, api, h, requests, mount, dispose, fill, _cont$3, _err_cont$3));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS868(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1608State__1(_cont_param$3, _cont_param$2, disposers$2, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$9;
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
        let _bind$9;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _bind$9 = _ok._0;
        } else {
          return _bind$8;
        }
        if (_bind$9 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$9;
          const _payload = _Some;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1608State__1(_payload, _cont_param$2, disposers$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixture(run, intercept) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_2"), "mkdtemp");
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_4"), "default");
      const _tmp$4 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_3"), "default"), "tmpdir", []);
      const _p = "moonproj-acceptance-";
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "join", [_tmp$4, _p])]);
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS868(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1608State__2(_cont_param, run, intercept, _cont, _err_cont));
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
      return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixtureN16_2aasync__driverS868(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2efixtureL5StateS1608State__2(_payload, run, intercept, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1051(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._3;
        const _bind$3 = _$42$for_1._2;
        const _bind$4 = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$3) {
          const file = _bind$4[_];
          const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
            const _p = () => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_5"), "readNativePlanFile"), [file]);
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "rejects", [_p]);
          }, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$6 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1051(_cont, new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3478State__2(_cont_param, _, _bind$4, _bind$3, _err_cont));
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3478State__2(_payload, _, _bind$4, _bind$3, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3478State__0(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _bind$5 = _State_2._3;
        const _bind$6 = _State_2._2;
        const _$2 = _State_2._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3479_2afor__1(_$2 + 1 | 0, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
      default: {
        const _State_3 = _state$2;
        const _arg = _State_3._3;
        const _err_cont$3 = _State_3._2;
        const text = _State_3._1;
        const _cont_param = _State_3._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg, "equal", [_cont_param, text]);
        const _tmp$3 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test8as__file.val;
        const _p = "x.txt";
        const _tmp$4 = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [text, _p]);
        const _tmp$5 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test8as__file.val;
        const _p$2 = "";
        const _tmp$6 = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_p$2]);
        const _tmp$7 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test8as__file.val;
        const _p$3 = "﻿";
        const _tmp$8 = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [_M0FP46vectie8moonproj7browser4host7combine(_p$3, text)]);
        const _tmp$9 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test8as__file.val;
        const _p$4 = "{}";
        const _tmp$10 = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$9, [_p$4]);
        const _p$5 = "x.json";
        const _tmp$11 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$5 }, { _0: "size", _1: 1048577 }], 2));
        const _p$6 = "x.json";
        const _tmp$12 = { _0: "name", _1: _p$6 };
        const _tmp$13 = { _0: "size", _1: 1 };
        const _p$7 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont$2, _err_cont$4) => {
          const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Buffer"), "from", [_M0FP46vectie8moonproj7browser4host8sequence([255])]));
          let _tmp$14;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$14 = _ok._0;
          } else {
            return _bind$7;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$14));
        });
        const _tmp$14 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, { _0: "arrayBuffer", _1: _p$7 }], 3));
        const _p$8 = "x.json";
        const _tmp$15 = { _0: "name", _1: _p$8 };
        const _tmp$16 = { _0: "size", _1: 1 };
        const _p$9 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont$2, _err_cont$4) => {
          const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$17 = _M0FP46vectie8moonproj7browser4host13global__value("Buffer");
            const _p$10 = "{}";
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$17, "from", [_p$10]);
          });
          let _tmp$17;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$17 = _ok._0;
          } else {
            return _bind$7;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$17));
        });
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_tmp$4, _tmp$6, _tmp$8, _tmp$10, _tmp$11, _tmp$14, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$16, { _0: "arrayBuffer", _1: _p$9 }], 3))]));
        const _bind$8 = _bind$7.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3479_2afor__1(0, _bind$7, _bind$8, _err_cont$3);
        continue _L;
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1052(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._1;
        const _cont_param = _State_0._0;
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_cont_param, 0), "status");
        const _p = "awaiting_import";
        _M0FP46vectie8moonproj7browser4host4call(_arg, "equal", [_tmp$3, _p]);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const reopened = _State_1._2;
        const f = _State_1._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(reopened, "host"), "innerHTML");
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "deliverable_review_file";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "match", [_tmp$5, _M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_p$2, _p$3])]);
        });
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(f, "api"), "list", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1052(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__0(_cont_param$2, _arg$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__0(_payload, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _cont$2 = _State_2._3;
        const reopened$2 = _State_2._2;
        const f$2 = _State_2._1;
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(reopened$2, "host"), "innerHTML");
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Check research";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "match", [_tmp$7, _M0FP46vectie8moonproj7browser4host4make(_tmp$8, [_p$2, _p$3])]);
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(reopened$2, "host"), "innerHTML");
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Required evidence: write notes";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "match", [_tmp$7, _M0FP46vectie8moonproj7browser4host4make(_tmp$8, [_p$2, _p$3])]);
        });
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "prepare";
          return _M0FP46vectie8moonproj7browser4host4call(reopened$2, "click", [_p$2]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1052(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__1(_cont_param$2, f$2, reopened$2, _cont$2, _err_cont$2));
            let _tmp$6;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$6 = _ok._0;
            } else {
              const _err$2 = _bind$8;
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
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$6 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$7 = _tmp$6;
        if (_tmp$7.$tag === 1) {
          const _Some = _tmp$7;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__1(_payload, f$2, reopened$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg$3 = _State_3._4;
        const _err_cont$3 = _State_3._3;
        const _cont$3 = _State_3._2;
        const f$3 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$3, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "length"), 1]);
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(f$3, "dispose", []));
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_9"), "harness"), []));
        let reopened$3;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          reopened$3 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(f$3, "mount", [reopened$3]));
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test4tick.val, []), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1052(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__2(_cont_param$3, f$3, reopened$3, _cont$3, _err_cont$3));
            let _tmp$8;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$8 = _ok._0;
            } else {
              const _err$2 = _bind$12;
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
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$8 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__2(_payload, f$3, reopened$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._3;
        const _cont$4 = _State_4._2;
        const f$4 = _State_4._1;
        const _arg$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
        const _bind$12 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(f$4, "api"), "list", []), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1052(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__3(_cont_param$3, f$4, _cont$4, _err_cont$4, _arg$4));
            let _tmp$10;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$10 = _ok._0;
            } else {
              const _err$2 = _bind$13;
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
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$10 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$11 = _tmp$10;
        if (_tmp$11.$tag === 1) {
          const _Some = _tmp$11;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__3(_payload, f$4, _cont$4, _err_cont$4, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _arg$5 = _State_5._5;
        const _err_cont$5 = _State_5._4;
        const _cont$5 = _State_5._3;
        const preview = _State_5._2;
        const f$5 = _State_5._1;
        const _cont_param$3 = _State_5._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$5, "equal", [_cont_param$3, _M0FP46vectie8moonproj7browser4host4prop(preview, "planText")]);
        const _bind$13 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(f$5, "h");
          const _p$2 = "create";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "click", [_p$2]);
        }, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1052(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__4(_cont_param$4, f$5, _cont$5, _err_cont$5));
            let _tmp$12;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _tmp$12 = _ok._0;
            } else {
              const _err$2 = _bind$14;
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
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$12 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__4(_payload, f$5, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._4;
        const _cont$6 = _State_6._3;
        const preview$2 = _State_6._2;
        const f$6 = _State_6._1;
        const _cont_param$4 = _State_6._0;
        const board = _M0FP46vectie8moonproj7browser4host3opt(_cont_param$4, "0");
        const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(board, "status");
          const _p$2 = "awaiting_import";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "equal", [_tmp$15, _p$2]);
        });
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(board, "source"), "tasks");
          const _p$2 = (task) => _M0FP46vectie8moonproj7browser4host4prop(task, "acceptance_criteria");
          const _tmp$16 = _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "map", [_p$2]);
          const _p$3 = "Check research";
          const _p$4 = "Verify sources for research";
          const _tmp$17 = _M0FP46vectie8moonproj7browser4host8sequence([_p$3, _p$4]);
          const _p$5 = "Check write";
          const _p$6 = "Verify sources for write";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "deepEqual", [_tmp$16, _M0FP46vectie8moonproj7browser4host8sequence([_tmp$17, _M0FP46vectie8moonproj7browser4host8sequence([_p$5, _p$6])])]);
        });
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(board, "graph"), "items");
          const _p$2 = (task) => _M0FP46vectie8moonproj7browser4host4prop(task, "depends_on");
          const _tmp$16 = _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "map", [_p$2]);
          const _tmp$17 = _M0FP46vectie8moonproj7browser4host8sequence([]);
          const _p$3 = "research";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "deepEqual", [_tmp$16, _M0FP46vectie8moonproj7browser4host8sequence([_tmp$17, _M0FP46vectie8moonproj7browser4host8sequence([_p$3])])]);
        });
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _arg$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
        const _bind$17 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_2"), "readFile");
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_4"), "default");
          const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(f$6, "directory");
          const _p$2 = "data/deliverables";
          const _tmp$17 = _M0FP46vectie8moonproj7browser4host4prop(board, "id");
          const _p$3 = "source-plan.json";
          const _tmp$18 = _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "join", [_tmp$16, _p$2, _tmp$17, _p$3]);
          const _p$4 = "utf8";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$14, [_tmp$18, _p$4]);
        }, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$18 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1052(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__5(_cont_param$5, f$6, preview$2, _cont$6, _err_cont$6, _arg$6));
            let _tmp$14;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _tmp$14 = _ok._0;
            } else {
              const _err$2 = _bind$18;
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
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$14 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$15 = _tmp$14;
        if (_tmp$15.$tag === 1) {
          const _Some = _tmp$15;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__5(_payload, f$6, preview$2, _cont$6, _err_cont$6, _arg$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._4;
        const _cont$7 = _State_7._3;
        const preview$3 = _State_7._2;
        const f$7 = _State_7._1;
        const _bind$18 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(f$7, "api"), "list", []), (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$19 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1052(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__6(_cont_param$5, f$7, preview$3, _cont$7, _err_cont$7));
            let _tmp$16;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$16 = _ok._0;
            } else {
              const _err$2 = _bind$19;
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
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$16 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__6(_payload, f$7, preview$3, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _arg$7 = _State_8._4;
        const _err_cont$8 = _State_8._3;
        const _cont$8 = _State_8._2;
        const f$8 = _State_8._1;
        const _cont_param$5 = _State_8._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$7, "deepEqual", [_cont_param$5, _M0FP46vectie8moonproj7browser4host8sequence([])]);
        const _bind$19 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$18 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$19 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$8, "h"), "host"), "innerHTML");
          const _tmp$20 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Exact task acceptance preview";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$18, "match", [_tmp$19, _M0FP46vectie8moonproj7browser4host4make(_tmp$20, [_p$2, _p$3])]);
        });
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$18 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$19 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$8, "h"), "host"), "innerHTML");
          const _tmp$20 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Required outputs: research notes";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$18, "match", [_tmp$19, _M0FP46vectie8moonproj7browser4host4make(_tmp$20, [_p$2, _p$3])]);
        });
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$18 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$19 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$8, "h"), "host"), "innerHTML");
          const _tmp$20 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Complete proposed task graph";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$18, "match", [_tmp$19, _M0FP46vectie8moonproj7browser4host4make(_tmp$20, [_p$2, _p$3])]);
        });
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(f$8, "requests"), "at", [-1]), "body"));
        let preview$4;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          preview$4 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$18 = _M0FP46vectie8moonproj7browser4host4prop(f$8, "h");
          const _p$2 = "create";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$18, "click", [_p$2]);
        }, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$24 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1052(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__7(_cont_param$6, f$8, preview$4, _cont$8, _err_cont$8));
            let _tmp$18;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _tmp$18 = _ok._0;
            } else {
              const _err$2 = _bind$24;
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
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$18 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$19 = _tmp$18;
        if (_tmp$19.$tag === 1) {
          const _Some = _tmp$19;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__7(_payload, f$8, preview$4, _cont$8, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._3;
        const _cont$9 = _State_9._2;
        const f$9 = _State_9._1;
        const _arg$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
        const _bind$24 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(f$9, "api"), "list", []), (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$25 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1052(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__8(_cont_param$6, f$9, _cont$9, _err_cont$9, _arg$8));
            let _tmp$20;
            if (_bind$25.$tag === 1) {
              const _ok = _bind$25;
              _tmp$20 = _ok._0;
            } else {
              const _err$2 = _bind$25;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$21 = _tmp$20;
            if (_tmp$21.$tag === 1) {
              const _Some = _tmp$21;
              const _payload = _Some._0;
              _cont$9(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$20;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$20 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$21 = _tmp$20;
        if (_tmp$21.$tag === 1) {
          const _Some = _tmp$21;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__8(_payload, f$9, _cont$9, _err_cont$9, _arg$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 10: {
        const _State_10 = _state$2;
        const _err_cont$10 = _State_10._3;
        const _cont$10 = _State_10._2;
        const f$10 = _State_10._1;
        const _bind$25 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$10, "requests"), "length"), 0]));
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$22 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$23 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$10, "h"), "host"), "innerHTML");
          const _tmp$24 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Preview the complete";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$22, "match", [_tmp$23, _M0FP46vectie8moonproj7browser4host4make(_tmp$24, [_p$2, _p$3])]);
        });
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$22 = _M0FP46vectie8moonproj7browser4host4prop(f$10, "h");
          const _p$2 = "preview";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$22, "click", [_p$2]);
        }, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$28 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1052(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__9(_cont_param$6, f$10, _cont$10, _err_cont$10));
            let _tmp$22;
            if (_bind$28.$tag === 1) {
              const _ok = _bind$28;
              _tmp$22 = _ok._0;
            } else {
              const _err$2 = _bind$28;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$23 = _tmp$22;
            if (_tmp$23.$tag === 1) {
              const _Some = _tmp$23;
              const _payload = _Some._0;
              _cont$10(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$10(_err);
        }, _err_cont$10);
        let _tmp$22;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$22 = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3948State__9(_payload, f$10, _cont$10, _err_cont$10);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 11: {
        const _State_11 = _state$2;
        const _err_cont$11 = _State_11._3;
        const _cont$11 = _State_11._2;
        const f$11 = _State_11._1;
        const _bind$28 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$11, "requests"), "length"), 0]));
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        const _bind$29 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$24 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$25 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$11, "h"), "host"), "innerHTML");
          const _tmp$26 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "research needs explicit";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$24, "match", [_tmp$25, _M0FP46vectie8moonproj7browser4host4make(_tmp$26, [_p$2, _p$3])]);
        });
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test10fill__rows.val, [_M0FP46vectie8moonproj7browser4host4prop(f$11, "h")]));
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _ok._0;
        } else {
          return _bind$30;
        }
        const _bind$31 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$24 = _M0FP46vectie8moonproj7browser4host4prop(f$11, "h");
          const _p$2 = "create";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$24, "click", [_p$2]);
        }, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$32 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1052(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3949State__10(_cont_param$6, f$11, _cont$11, _err_cont$11));
            let _tmp$24;
            if (_bind$32.$tag === 1) {
              const _ok = _bind$32;
              _tmp$24 = _ok._0;
            } else {
              const _err$2 = _bind$32;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$25 = _tmp$24;
            if (_tmp$25.$tag === 1) {
              const _Some = _tmp$25;
              const _payload = _Some._0;
              _cont$11(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$11(_err);
        }, _err_cont$11);
        let _tmp$24;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$24 = _ok._0;
        } else {
          return _bind$31;
        }
        const _tmp$25 = _tmp$24;
        if (_tmp$25.$tag === 1) {
          const _Some = _tmp$25;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3949State__10(_payload, f$11, _cont$11, _err_cont$11);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_12 = _state$2;
        const _err_cont$12 = _State_12._3;
        const _cont$12 = _State_12._2;
        const f$12 = _State_12._1;
        const _bind$32 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$26 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$27 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$12, "h"), "host"), "innerHTML");
          const _tmp$28 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Task-specific acceptance JSON";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$26, "doesNotMatch", [_tmp$27, _M0FP46vectie8moonproj7browser4host4make(_tmp$28, [_p$2, _p$3])]);
        });
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$26 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$27 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$12, "h"), "host"), "innerHTML");
          const _tmp$28 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "milestone m · inherited context";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$26, "match", [_tmp$27, _M0FP46vectie8moonproj7browser4host4make(_tmp$28, [_p$2, _p$3])]);
        });
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _ok._0;
        } else {
          return _bind$33;
        }
        const _bind$34 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$26 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$27 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$12, "h"), "host"), "innerHTML");
          const _tmp$28 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "project acceptance-project · inherited context";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$26, "match", [_tmp$27, _M0FP46vectie8moonproj7browser4host4make(_tmp$28, [_p$2, _p$3])]);
        });
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _ok._0;
        } else {
          return _bind$34;
        }
        const _bind$35 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$26 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$27 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$12, "h"), "host"), "innerHTML");
          const _tmp$28 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Same name &lt;unsafe&gt; \\(research\\)";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$26, "match", [_tmp$27, _M0FP46vectie8moonproj7browser4host4make(_tmp$28, [_p$2, _p$3])]);
        });
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _ok._0;
        } else {
          return _bind$35;
        }
        const _bind$36 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$26 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$27 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$12, "h"), "host"), "innerHTML");
          const _tmp$28 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Same name <unsafe>";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$26, "doesNotMatch", [_tmp$27, _M0FP46vectie8moonproj7browser4host4make(_tmp$28, [_p$2, _p$3])]);
        });
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _ok._0;
        } else {
          return _bind$36;
        }
        const _bind$37 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$26 = _M0FP46vectie8moonproj7browser4host4prop(f$12, "h");
          const _p$2 = "preview";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$26, "click", [_p$2]);
        }, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$38 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1052(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3949State__11(_cont_param$6, f$12, _cont$12, _err_cont$12));
            let _tmp$26;
            if (_bind$38.$tag === 1) {
              const _ok = _bind$38;
              _tmp$26 = _ok._0;
            } else {
              const _err$2 = _bind$38;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$27 = _tmp$26;
            if (_tmp$27.$tag === 1) {
              const _Some = _tmp$27;
              const _payload = _Some._0;
              _cont$12(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$12(_err);
        }, _err_cont$12);
        let _tmp$26;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _tmp$26 = _ok._0;
        } else {
          return _bind$37;
        }
        const _tmp$27 = _tmp$26;
        if (_tmp$27.$tag === 1) {
          const _Some = _tmp$27;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3949State__11(_payload, f$12, _cont$12, _err_cont$12);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1053(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._1;
        const _cont_param = _State_0._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg, "deepEqual", [_cont_param, _M0FP46vectie8moonproj7browser4host8sequence([])]);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const f = _State_1._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(f, "h");
          const _p = "[data-field=\"planText\"]";
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$4, "get", [_p]), "value");
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "equal", [_tmp$5, _p$2]);
        });
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f, "h"), "host");
          const _p = "[data-acceptance-field]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$4, "querySelectorAll", [_p]), "length"), 0]);
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(f, "api"), "list", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1053(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__0(_cont_param$2, _arg$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__0(_payload, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._3;
        const _cont$2 = _State_2._2;
        const f$2 = _State_2._1;
        const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(f$2, "h");
          const _p = "cancel-draft";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "click", [_p]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1053(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__1(_cont_param$2, f$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__1(_payload, f$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _$42$for_3 = _state$2;
        const _err_cont$3 = _$42$for_3._5;
        const _cont$3 = _$42$for_3._4;
        const _bind$7 = _$42$for_3._3;
        const _bind$8 = _$42$for_3._2;
        const f$3 = _$42$for_3._1;
        const _ = _$42$for_3._0;
        if (_ < _bind$7) {
          const element_10315 = _bind$8[_];
          const field = _M0FP46vectie8moonproj7browser4host3opt(element_10315, "0");
          const value = _M0FP46vectie8moonproj7browser4host3opt(element_10315, "1");
          const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(f$3, "h"), "input", [field, value]));
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
            const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(f$3, "h");
            const _p = "[data-action=\"create\"]";
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "ok", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$8, "get", [_p]), "disabled")]);
          });
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _ok._0;
          } else {
            return _bind$10;
          }
          const _bind$11 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(f$3, "h");
            const _p = "preview";
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "click", [_p]);
          }, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$12 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1053(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__4(_cont_param$2, f$3, _, _bind$8, _bind$7, _cont$3, _err_cont$3));
              let _tmp$7;
              if (_bind$12.$tag === 1) {
                const _ok = _bind$12;
                _tmp$7 = _ok._0;
              } else {
                const _err$2 = _bind$12;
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
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$7 = _ok._0;
          } else {
            return _bind$11;
          }
          const _tmp$8 = _tmp$7;
          if (_tmp$8.$tag === 1) {
            const _Some = _tmp$8;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__4(_payload, f$3, _, _bind$8, _bind$7, _cont$3, _err_cont$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__2(undefined, f$3, _cont$3, _err_cont$3);
          continue _L;
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$4 = _State_4._5;
        const _bind$9 = _State_4._4;
        const _bind$10 = _State_4._3;
        const _$2 = _State_4._2;
        const f$4 = _State_4._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5659_2afor__3(_$2 + 1 | 0, f$4, _bind$10, _bind$9, _cont$4, _err_cont$4);
        continue _L;
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._3;
        const _cont$5 = _State_5._2;
        const f$5 = _State_5._1;
        const _p = "outcome";
        const _p$2 = "Changed";
        const _tmp$7 = _M0FP46vectie8moonproj7browser4host8sequence([_p, _p$2]);
        const _p$3 = "workspaceRoot";
        const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(f$5, "directory");
        const _p$4 = "/other";
        const _tmp$9 = _M0FP46vectie8moonproj7browser4host8sequence([_p$3, _M0FP46vectie8moonproj7browser4host7combine(_tmp$8, _p$4)]);
        const _p$5 = "modelSelector";
        const _p$6 = "moongate/other";
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_tmp$7, _tmp$9, _M0FP46vectie8moonproj7browser4host8sequence([_p$5, _p$6])]));
        const _bind$12 = _bind$11.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5659_2afor__3(0, f$5, _bind$11, _bind$12, _cont$5, _err_cont$5);
        continue _L;
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._3;
        const _cont$6 = _State_6._2;
        const f$6 = _State_6._1;
        const _bind$13 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$6, "h"), "host"), "innerHTML");
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$7 = "research needs explicit";
          const _p$8 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$10, "match", [_tmp$11, _M0FP46vectie8moonproj7browser4host4make(_tmp$12, [_p$7, _p$8])]);
        });
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test10fill__rows.val, [_M0FP46vectie8moonproj7browser4host4prop(f$6, "h")]));
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(f$6, "h");
          const _p$7 = "preview";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$10, "click", [_p$7]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1053(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__5(_cont_param$2, f$6, _cont$6, _err_cont$6));
            let _tmp$10;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$10 = _ok._0;
            } else {
              const _err$2 = _bind$16;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$11 = _tmp$10;
            if (_tmp$11.$tag === 1) {
              const _Some = _tmp$11;
              const _payload = _Some._0;
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$10;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$10 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$11 = _tmp$10;
        if (_tmp$11.$tag === 1) {
          const _Some = _tmp$11;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__5(_payload, f$6, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._4;
        const _cont$7 = _State_7._3;
        const stale = _State_7._2;
        const f$7 = _State_7._1;
        const _bind$16 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test4plan.val, []));
        let p;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          p = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(p, "tasks"), 0);
          const _p$7 = "Replacement scope";
          return _M0FP46vectie8moonproj7browser4host3put(_tmp$12, "name", _p$7);
        });
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(f$7, "h");
          const _p$7 = "planText";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "input", [_p$7, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_7"), "json"), [p])]);
        });
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$7 = "Stale acceptance";
          return _M0FP46vectie8moonproj7browser4host3put(stale, "value", _p$7);
        });
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(stale, "events"), "input", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "target", _1: stale }], 1))]));
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(f$7, "h");
          const _p$7 = "preview";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "click", [_p$7]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$22 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1053(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__6(_cont_param$2, f$7, _cont$7, _err_cont$7));
            let _tmp$12;
            if (_bind$22.$tag === 1) {
              const _ok = _bind$22;
              _tmp$12 = _ok._0;
            } else {
              const _err$2 = _bind$22;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$13 = _tmp$12;
            if (_tmp$13.$tag === 1) {
              const _Some = _tmp$13;
              const _payload = _Some._0;
              _cont$7(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
        let _tmp$12;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$12 = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__6(_payload, f$7, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._5;
        const _cont$8 = _State_8._4;
        const count = _State_8._3;
        const stale$2 = _State_8._2;
        const f$8 = _State_8._1;
        const _bind$22 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$8, "requests"), "length"), count]));
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(f$8, "h");
          const _p$7 = "preview";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "click", [_p$7]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$24 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1053(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__7(_cont_param$2, f$8, stale$2, _cont$8, _err_cont$8));
            let _tmp$14;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _tmp$14 = _ok._0;
            } else {
              const _err$2 = _bind$24;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$15 = _tmp$14;
            if (_tmp$15.$tag === 1) {
              const _Some = _tmp$15;
              const _payload = _Some._0;
              _cont$8(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$14;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$14 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$15 = _tmp$14;
        if (_tmp$15.$tag === 1) {
          const _Some = _tmp$15;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__7(_payload, f$8, stale$2, _cont$8, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._3;
        const _cont$9 = _State_9._2;
        const f$9 = _State_9._1;
        const _bind$24 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$9, "h"), "host");
          const _p$7 = "[data-acceptance-field]";
          return _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4call(_tmp$16, "querySelectorAll", [_p$7]), 0);
        });
        let stale$3;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          stale$3 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(f$9, "h");
          const _p$7 = "research";
          const _p$8 = "criteria";
          const _p$9 = "Updated research";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$16, "acceptance", [_p$7, _p$8, _p$9]);
        });
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$17 = _M0FP46vectie8moonproj7browser4host4prop(f$9, "h");
          const _p$7 = "[data-action=\"create\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$16, "ok", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$17, "get", [_p$7]), "disabled")]);
        });
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _ok._0;
        } else {
          return _bind$26;
        }
        const count$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$9, "requests"), "length");
        const _bind$27 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(f$9, "h");
          const _p$7 = "create";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$16, "click", [_p$7]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$28 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1053(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__8(_cont_param$2, f$9, stale$3, count$2, _cont$9, _err_cont$9));
            let _tmp$16;
            if (_bind$28.$tag === 1) {
              const _ok = _bind$28;
              _tmp$16 = _ok._0;
            } else {
              const _err$2 = _bind$28;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$17 = _tmp$16;
            if (_tmp$17.$tag === 1) {
              const _Some = _tmp$17;
              const _payload = _Some._0;
              _cont$9(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$16;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$16 = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__8(_payload, f$9, stale$3, count$2, _cont$9, _err_cont$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1054(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const f = _State_0._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f, "requests"), "length"), 1]));
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const f$2 = _State_1._1;
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$2, "h"), "host"), "innerHTML");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "Check research";
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "match", [_tmp$4, _M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_p, _p$2])]);
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$2, "h"), "host"), "innerHTML");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "native review-pending";
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "match", [_tmp$4, _M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_p, _p$2])]);
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(f$2, "h");
          const _p = "preview";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "click", [_p]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1054(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS6828State__0(_cont_param, f$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS6828State__0(_payload, f$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._3;
        const _cont$2 = _State_2._2;
        const f$3 = _State_2._1;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(f$3, "h");
          const _tmp$6 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test8as__file.val;
          const _p = "{}";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "loadPlan", [_M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host6invoke(_tmp$6, [_p])])]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1054(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS6828State__1(_cont_param, f$3, _cont$2, _err_cont$2));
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
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS6828State__1(_payload, f$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1055(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1056(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._1;
        const _cont_param = _State_0._0;
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_cont_param, 0), "outcome");
        const _p = "New scope";
        _M0FP46vectie8moonproj7browser4host4call(_arg, "equal", [_tmp$3, _p]);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const f = _State_1._1;
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(f, "api"), "list", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1056(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__0(_cont_param$2, _arg$2));
            let _tmp$4;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$4 = _ok._0;
            } else {
              const _err$2 = _bind$4;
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
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _tmp$4;
        if (_tmp$5.$tag === 1) {
          const _Some = _tmp$5;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__0(_payload, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg$3 = _State_2._4;
        const _err_cont$2 = _State_2._3;
        const _cont$2 = _State_2._2;
        const f$2 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$3, "deepEqual", [_cont_param$2, _M0FP46vectie8moonproj7browser4host8sequence([])]);
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(f$2, "h");
          const _p$2 = "create";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "click", [_p$2]);
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1056(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__1(_cont_param$3, f$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__1(_payload, f$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._3;
        const _cont$3 = _State_3._2;
        const f$3 = _State_3._1;
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$3, "h"), "host"), "innerHTML");
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Outcome: New scope";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$8, "match", [_tmp$9, _M0FP46vectie8moonproj7browser4host4make(_tmp$10, [_p$2, _p$3])]);
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _arg$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
        const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(f$3, "api"), "list", []), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1056(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__2(_cont_param$3, f$3, _cont$3, _err_cont$3, _arg$4));
            let _tmp$8;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$8 = _ok._0;
            } else {
              const _err$2 = _bind$7;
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
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$8 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__2(_payload, f$3, _cont$3, _err_cont$3, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._5;
        const _cont$4 = _State_4._4;
        const first = _State_4._3;
        const f$4 = _State_4._2;
        const release = _State_4._1;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$4, "h"), "host"), "innerHTML");
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Outcome: New scope";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$10, "match", [_tmp$11, _M0FP46vectie8moonproj7browser4host4make(_tmp$12, [_p$2, _p$3])]);
        });
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(release.val, []));
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host4wait(() => first, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1056(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__3(_cont_param$3, f$4, _cont$4, _err_cont$4));
            let _tmp$10;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$10 = _ok._0;
            } else {
              const _err$2 = _bind$10;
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
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$10 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$11 = _tmp$10;
        if (_tmp$11.$tag === 1) {
          const _Some = _tmp$11;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__3(_payload, f$4, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._5;
        const _cont$5 = _State_5._4;
        const first$2 = _State_5._3;
        const f$5 = _State_5._2;
        const release$2 = _State_5._1;
        const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(f$5, "fill", []));
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test10fill__rows.val, [_M0FP46vectie8moonproj7browser4host4prop(f$5, "h")]));
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(f$5, "h");
          const _p$2 = "outcome";
          const _p$3 = "New scope";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "input", [_p$2, _p$3]);
        });
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(f$5, "h");
          const _p$2 = "preview";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "click", [_p$2]);
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1056(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__4(_cont_param$3, release$2, f$5, first$2, _cont$5, _err_cont$5));
            let _tmp$12;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _tmp$12 = _ok._0;
            } else {
              const _err$2 = _bind$14;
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
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$12 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__4(_payload, release$2, f$5, first$2, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._6;
        const _cont$6 = _State_6._5;
        const first$3 = _State_6._4;
        const f$6 = _State_6._3;
        const calls = _State_6._2;
        const release$3 = _State_6._1;
        const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default"), "equal", [calls.val, 1]));
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(f$6, "h");
          const _p$2 = "cancel-draft";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "click", [_p$2]);
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1056(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__5(_cont_param$3, release$3, f$6, first$3, _cont$6, _err_cont$6));
            let _tmp$14;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$14 = _ok._0;
            } else {
              const _err$2 = _bind$16;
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
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$14 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$15 = _tmp$14;
        if (_tmp$15.$tag === 1) {
          const _Some = _tmp$15;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__5(_payload, release$3, f$6, first$3, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1057(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const next = _State_0._3;
      const options = _State_0._2;
      const url = _State_0._1;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(next, [url, options]));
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
      const next = _State_1._3;
      const options = _State_1._2;
      const url = _State_1._1;
      _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8228State__0(undefined, url, options, next);
      continue;
    }
  }
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1058(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const before = _State_0._2;
        const f = _State_0._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f, "h"), "host"), "innerHTML"), before]));
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const text = _State_1._2;
        const f$2 = _State_1._1;
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(f$2, "h");
          const _p = "[data-field=\"planText\"]";
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$4, "get", [_p]), "value");
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "equal", [_tmp$5, _p$2]);
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$2, "h"), "host");
          const _p = "[data-acceptance-field]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$4, "querySelectorAll", [_p]), "length"), 0]);
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const release_again = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
          const _p = (resolve) => {
            release_again.val = resolve;
            release_again.val;
            return _M0FP46vectie8moonproj7browser4host5undef();
          };
          return _M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p]);
        });
        let late;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          late = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(f$2, "h");
          const _p = "late.json";
          const _tmp$4 = { _0: "name", _1: _p };
          const _tmp$5 = { _0: "size", _1: _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Buffer"), "byteLength", [text]) };
          const _p$2 = () => late;
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "loadPlan", [_M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "arrayBuffer", _1: _p$2 }], 3))])]);
        });
        let again;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          again = _ok._0;
        } else {
          return _bind$7;
        }
        const before$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f$2, "h"), "host"), "innerHTML");
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(f$2, "dispose", []));
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(release_again.val, [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Buffer"), "from", [text])]));
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => again, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1058(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8548State__0(_cont_param, f$2, before$2));
            let _tmp$3;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$11;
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
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$3 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8548State__0(_payload, f$2, before$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const read = _State_2._4;
        const text$2 = _State_2._3;
        const release = _State_2._2;
        const f$3 = _State_2._1;
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(release.val, [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Buffer"), "from", [text$2])]));
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP46vectie8moonproj7browser4host4wait(() => read, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1058(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8548State__1(_cont_param, f$3, text$2, _cont$2, _err_cont$2));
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
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8548State__1(_payload, f$3, text$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1059(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1060(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._2;
        const f = _State_0._1;
        const _cont_param = _State_0._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "length"), 1]);
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f, "h"), "host"), "innerHTML");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "Task board saved";
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "match", [_tmp$4, _M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_p, _p$2])]);
        });
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const f$2 = _State_1._1;
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(f$2, "api"), "list", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1060(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__0(_cont_param$2, f$2, _arg$2));
            let _tmp$3;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$5;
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
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$3 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__0(_payload, f$2, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const first = _State_2._3;
        const f$3 = _State_2._2;
        const release = _State_2._1;
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(f$3, "h");
          const _p = "[data-field=\"planText\"]";
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$6, "get", [_p]), "value");
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "notEqual", [_tmp$7, _p$2]);
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(release.val, []));
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => first, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1060(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__1(_cont_param$2, f$3, _cont$2, _err_cont$2));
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
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__1(_payload, f$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const first$2 = _State_3._4;
        const f$4 = _State_3._3;
        const saves = _State_3._2;
        const release$2 = _State_3._1;
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default"), "equal", [saves.val, 1]));
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(f$4, "h");
          const _p = "[data-action=\"cancel-draft\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "ok", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$8, "get", [_p]), "disabled")]);
        });
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(f$4, "h");
          const _p = "cancel-draft";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "click", [_p]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1060(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__2(_cont_param$2, release$2, f$4, first$2, _cont$3, _err_cont$3));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__2(_payload, release$2, f$4, first$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._5;
        const _cont$4 = _State_4._4;
        const f$5 = _State_4._3;
        const saves$2 = _State_4._2;
        const release$3 = _State_4._1;
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(f$5, "h");
          const _p = "create";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "click", [_p]);
        });
        let first$3;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          first$3 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(f$5, "h");
          const _p = "create";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "click", [_p]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1060(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__3(_cont_param$2, release$3, saves$2, f$5, first$3, _cont$4, _err_cont$4));
            let _tmp$9;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$13;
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
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$9 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__3(_payload, release$3, saves$2, f$5, first$3, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1061(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const next = _State_0._3;
      const options = _State_0._2;
      const url = _State_0._1;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(next, [url, options]));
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
      const next = _State_1._3;
      const options = _State_1._2;
      const url = _State_1._1;
      _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9748State__0(undefined, url, options, next);
      continue;
    }
  }
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1062(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p = "cp \"\\$ROOT\\/frontend\\/opc_public\\/deliverable_acceptance\\.js\" \"\\$DIST\\/deliverable_acceptance\\.js\"";
    const _p$2 = "";
    return _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "match", [_cont_param, _M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p, _p$2])]);
  });
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1063(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const f = _State_0._1;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f, "requests"), "length"), 1]));
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const f = _State_1._1;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f, "requests"), "length"), 0]));
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
        const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(f, "h"), "host"), "innerHTML");
        const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
        const _p = "host request limit";
        const _p$2 = "";
        return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "match", [_tmp$4, _M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_p, _p$2])]);
      });
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(f, "h");
        const _p = "planText";
        return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "input", [_p, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_7"), "json"), [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test4plan.val, [])])]);
      });
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test10fill__rows.val, [_M0FP46vectie8moonproj7browser4host4prop(f, "h")]));
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(f, "h");
        const _p = "preview";
        return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "click", [_p]);
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$8 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1063(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS10208State__0(_cont_param, f));
          let _tmp$3;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$8;
            _err = _err$2._0;
            break _L;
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS10208State__0(_payload, f);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initialize(bindings) {
  _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, bindings]);
  const _p = () => {
    const _p$2 = "moonproj.project-plan-artifact.v1";
    const _tmp$2 = { _0: "contract_id", _1: _p$2 };
    const _p$3 = "acceptance-project";
    const _tmp$3 = { _0: "project", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "project_id", _1: _p$3 }], 1)) };
    const _p$4 = "pending_review";
    const _tmp$4 = { _0: "workflow", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$4 }, { _0: "accepted", _1: false }], 2)) };
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Object");
    const _p$5 = "spend_authorized";
    const _p$6 = "accounting_posted";
    const _p$7 = "payment_released";
    const _p$8 = "contract_signed";
    const _p$9 = "work_executed";
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host8sequence([_p$5, _p$6, _p$7, _p$8, _p$9]);
    const _p$10 = (key) => _M0FP46vectie8moonproj7browser4host8sequence([key, false]);
    const _tmp$7 = { _0: "authority_effects", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "fromEntries", [_M0FP46vectie8moonproj7browser4host4call(_tmp$6, "map", [_p$10])]) };
    const _p$11 = "writer";
    const _tmp$8 = { _0: "owner_id", _1: _p$11 };
    const _p$12 = "Writer";
    const _tmp$9 = { _0: "owners", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "display_name", _1: _p$12 }], 2))]) };
    const _p$13 = "research";
    const _p$14 = "write";
    const _tmp$10 = _M0FP46vectie8moonproj7browser4host8sequence([_p$13, _p$14]);
    const _p$15 = (id, i) => {
      const _tmp$11 = { _0: "task_id", _1: id };
      const _p$16 = "Same name <unsafe>";
      const _tmp$12 = { _0: "name", _1: _p$16 };
      const _p$17 = "writer";
      const _tmp$13 = { _0: "owner_id", _1: _p$17 };
      const _p$18 = "m";
      const _tmp$14 = { _0: "milestone_id", _1: _p$18 };
      let _tmp$15;
      if (_M0FP46vectie8moonproj7browser4host6truthy(i)) {
        const _p$19 = "research";
        _tmp$15 = _M0FP46vectie8moonproj7browser4host8sequence([_p$19]);
      } else {
        _tmp$15 = _M0FP46vectie8moonproj7browser4host8sequence([]);
      }
      const _tmp$16 = { _0: "dependencies", _1: _tmp$15 };
      let _tmp$17;
      if (_M0FP46vectie8moonproj7browser4host6truthy(i)) {
        const _p$19 = "project-gate";
        _tmp$17 = _M0FP46vectie8moonproj7browser4host8sequence([_p$19]);
      } else {
        const _p$19 = "milestone-gate";
        _tmp$17 = _M0FP46vectie8moonproj7browser4host8sequence([_p$19]);
      }
      return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$16, { _0: "acceptance_gate_ids", _1: _tmp$17 }], 6));
    };
    const _tmp$11 = { _0: "tasks", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$10, "map", [_p$15]) };
    const _p$16 = "milestone-gate";
    const _tmp$12 = { _0: "gate_id", _1: _p$16 };
    const _p$17 = "milestone";
    const _tmp$13 = { _0: "scope_type", _1: _p$17 };
    const _p$18 = "m";
    const _tmp$14 = { _0: "scope_id", _1: _p$18 };
    const _p$19 = "Complete milestone <safely>";
    const _tmp$15 = { _0: "criteria", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$19]) };
    const _p$20 = "Milestone report";
    const _tmp$16 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, _tmp$14, _tmp$15, { _0: "required_evidence", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$20]) }], 5));
    const _p$21 = "project-gate";
    const _tmp$17 = { _0: "gate_id", _1: _p$21 };
    const _p$22 = "project";
    const _tmp$18 = { _0: "scope_type", _1: _p$22 };
    const _p$23 = "acceptance-project";
    const _tmp$19 = { _0: "scope_id", _1: _p$23 };
    const _p$24 = "Review whole project";
    const _tmp$20 = { _0: "criteria", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$24]) };
    const _p$25 = "Project report";
    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$7, _tmp$9, _tmp$11, { _0: "acceptance_gates", _1: _M0FP46vectie8moonproj7browser4host8sequence([_tmp$16, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, _tmp$18, _tmp$19, _tmp$20, { _0: "required_evidence", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$25]) }], 5))]) }], 7));
  };
  _M0FP46vectie8moonproj7browser29deliverable__acceptance__test4plan.val = _p;
  const _p$2 = "2026-10-12T18:30:00Z";
  _M0FP46vectie8moonproj7browser29deliverable__acceptance__test4time.val = _p$2;
  const _p$3 = (text, arg_1) => {
    const name = _M0FP46vectie8moonproj7browser4host14default__value(arg_1, () => {
      const _p$4 = "saved-plan.json";
      return _p$4;
    });
    const _tmp$2 = { _0: "name", _1: name };
    const _tmp$3 = { _0: "size", _1: _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Buffer"), "byteLength", [text]) };
    const _p$4 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Buffer"), "from", [text]));
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
    });
    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, { _0: "arrayBuffer", _1: _p$4 }], 3));
  };
  _M0FP46vectie8moonproj7browser29deliverable__acceptance__test8as__file.val = _p$3;
  const _p$4 = () => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
    const _p$5 = (resolve) => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("setTimeout"), [resolve, 5]);
    return _M0FP46vectie8moonproj7browser4host4make(_tmp$2, [_p$5]);
  };
  _M0FP46vectie8moonproj7browser29deliverable__acceptance__test4tick.val = _p$4;
  const _p$5 = (h) => {
    const _p$6 = "research";
    const _p$7 = "write";
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$6, _p$7]));
    const _bind$4 = _bind$3.length;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const id = _bind$3[_];
        const _p$8 = "criteria";
        const _p$9 = `Check ${_M0FP46vectie8moonproj7browser4host6string(id)}\nVerify sources for ${_M0FP46vectie8moonproj7browser4host6string(id)}`;
        _M0FP46vectie8moonproj7browser4host4call(h, "acceptance", [id, _p$8, _p$9]);
        const _p$10 = "evidence";
        const _p$11 = `${_M0FP46vectie8moonproj7browser4host6string(id)} notes`;
        _M0FP46vectie8moonproj7browser4host4call(h, "acceptance", [id, _p$10, _p$11]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10fill__rows.val = _p$5;
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_0"), "default");
  const _p$6 = "R611 shared plan inspection exposes inherited scope without silently accepting it";
  const _p$7 = () => {
    const rows = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_5"), "acceptanceRows"), [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_7"), "json"), [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test4plan.val, [])])]);
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
    const _p$8 = (row) => _M0FP46vectie8moonproj7browser4host4prop(row, "task_id");
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host4call(rows, "map", [_p$8]);
    const _p$9 = "research";
    const _p$10 = "write";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "deepEqual", [_tmp$4, _M0FP46vectie8moonproj7browser4host8sequence([_p$9, _p$10])]);
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
    const _p$11 = (row) => _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(row, "inherited"), () => {
      const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(row, "criteria");
      const _p$12 = "";
      const _p$13 = _M0FP46vectie8moonproj7browser4host4same(_tmp$6, _p$12);
      return _p$13;
    }), () => {
      const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(row, "evidence");
      const _p$12 = "";
      const _p$13 = _M0FP46vectie8moonproj7browser4host4same(_tmp$6, _p$12);
      return _p$13;
    });
    _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "ok", [_M0FP46vectie8moonproj7browser4host4call(rows, "every", [_p$11])]);
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
    const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(rows, 0), "owner_name");
    const _p$12 = "Writer";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "equal", [_tmp$7, _p$12]);
    const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
    const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(rows, 1), "dependencies");
    const _p$13 = "research";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$8, "deepEqual", [_tmp$9, _M0FP46vectie8moonproj7browser4host8sequence([_p$13])]);
    const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
    const _p$14 = () => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_5"), "acceptanceMap"), [rows]);
    const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$15 = "research needs explicit";
    const _p$16 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$10, "throws", [_p$14, _M0FP46vectie8moonproj7browser4host4make(_tmp$11, [_p$15, _p$16])]);
    const _p$17 = (row) => {
      const _p$18 = `  Check ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(row, "task_id"))} \n\nSecond criterion`;
      _M0FP46vectie8moonproj7browser4host3put(row, "criteria", _p$18);
      const _p$19 = `  ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(row, "task_id"))}.md  `;
      _M0FP46vectie8moonproj7browser4host3put(row, "evidence", _p$19);
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host4call(rows, "forEach", [_p$17]);
    const map_value = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_5"), "acceptanceMap"), [rows]);
    const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
    const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(map_value, "research");
    const _p$18 = "Check research";
    const _p$19 = "Second criterion";
    const _tmp$14 = { _0: "criteria", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$18, _p$19]) };
    const _p$20 = "research.md";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "deepEqual", [_tmp$13, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, { _0: "required_evidence", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$20]) }], 2))]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default"), "notDeepEqual", [_M0FP46vectie8moonproj7browser4host4prop(map_value, "research"), _M0FP46vectie8moonproj7browser4host4prop(map_value, "write")]);
    const _p$21 = (p) => {
      const _tmp$15 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(p, "tasks"), 1);
      const _p$22 = "research";
      _M0FP46vectie8moonproj7browser4host3put(_tmp$15, "task_id", _p$22);
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    const _p$22 = (p) => {
      const _tmp$15 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(p, "tasks"), 0);
      const _p$23 = "write";
      _M0FP46vectie8moonproj7browser4host3put(_tmp$15, "dependencies", _M0FP46vectie8moonproj7browser4host8sequence([_p$23]));
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    const _p$23 = (p) => {
      const _tmp$15 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(p, "tasks"), 0);
      const _p$24 = "missing";
      _M0FP46vectie8moonproj7browser4host3put(_tmp$15, "owner_id", _p$24);
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    const _p$24 = (p) => {
      const _tmp$15 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(p, "acceptance_gates"), 0);
      const _p$25 = "wrong";
      _M0FP46vectie8moonproj7browser4host3put(_tmp$15, "scope_id", _p$25);
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    const _p$25 = (p) => {
      _M0FP46vectie8moonproj7browser4host3put(_M0FP46vectie8moonproj7browser4host4prop(p, "workflow"), "accepted", true);
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    const _p$26 = (p) => {
      _M0FP46vectie8moonproj7browser4host3put(_M0FP46vectie8moonproj7browser4host4prop(p, "authority_effects"), "work_executed", true);
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$21, _p$22, _p$23, _p$24, _p$25, _p$26]));
    const _bind$4 = _bind$3.length;
    let _tmp$15 = 0;
    while (true) {
      const _ = _tmp$15;
      if (_ < _bind$4) {
        const edit = _bind$3[_];
        const p = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test4plan.val, []);
        _M0FP46vectie8moonproj7browser4host6invoke(edit, [p]);
        const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
        const _p$27 = () => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_5"), "inspectAcceptancePlan"), [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_7"), "json"), [p])]);
        _M0FP46vectie8moonproj7browser4host4call(_tmp$16, "throws", [_p$27]);
        _tmp$15 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [_p$6, _p$7]);
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_0"), "default");
  const _p$8 = "R611 unique task IDs remain safe for duplicate names and object prototype property names";
  const _p$9 = () => {
    const p = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test4plan.val, []);
    const _p$10 = "__proto__";
    const _p$11 = "constructor";
    const _p$12 = "toString";
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host8sequence([_p$10, _p$11, _p$12]);
    const _p$13 = (task_id) => _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(p, "tasks"), 0), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "task_id", _1: task_id }], 1))]);
    _M0FP46vectie8moonproj7browser4host3put(p, "tasks", _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "map", [_p$13]));
    const rows = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_5"), "acceptanceRows"), [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_7"), "json"), [p])]);
    const _p$14 = (row) => {
      const _p$15 = `Check ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(row, "task_id"))}`;
      _M0FP46vectie8moonproj7browser4host3put(row, "criteria", _p$15);
      const _p$16 = "Notes";
      _M0FP46vectie8moonproj7browser4host3put(row, "evidence", _p$16);
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host4call(rows, "forEach", [_p$14]);
    const map_value = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_5"), "acceptanceMap"), [rows]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "getPrototypeOf", [map_value]), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "prototype")]);
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "keys", [map_value]);
    const _p$15 = "__proto__";
    const _p$16 = "constructor";
    const _p$17 = "toString";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "deepEqual", [_tmp$6, _M0FP46vectie8moonproj7browser4host8sequence([_p$15, _p$16, _p$17])]);
    const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_7"), "compileDeliverable");
    const _tmp$8 = { _0: "planText", _1: _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_7"), "json"), [p]) };
    const _tmp$9 = { _0: "taskCriteria", _1: map_value };
    const _p$18 = "Outcome";
    const _tmp$10 = { _0: "outcome", _1: _p$18 };
    const _p$19 = "/tmp/approved";
    const _tmp$11 = { _0: "workspaceRoot", _1: _p$19 };
    const _p$20 = "moongate/model";
    const _tmp$12 = { _0: "modelSelector", _1: _p$20 };
    const _tmp$13 = { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser29deliverable__acceptance__test4time.val };
    const _p$21 = "/tmp/approved/data";
    const result_value = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, { _0: "artifactRoot", _1: _p$21 }], 7))]);
    const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
    const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(result_value, "source"), "tasks");
    const _p$22 = (task) => _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(task, "acceptance_criteria"), 0);
    const _tmp$16 = _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "map", [_p$22]);
    const _p$23 = "Check __proto__";
    const _p$24 = "Check constructor";
    const _p$25 = "Check toString";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "deepEqual", [_tmp$16, _M0FP46vectie8moonproj7browser4host8sequence([_p$23, _p$24, _p$25])]);
    const _tmp$17 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
    const _p$26 = () => {
      const _tmp$18 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_7"), "compileDeliverable");
      const _tmp$19 = { _0: "planText", _1: _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_7"), "json"), [p]) };
      const _p$27 = "Outcome";
      const _tmp$20 = { _0: "outcome", _1: _p$27 };
      const _p$28 = "/tmp/approved";
      const _tmp$21 = { _0: "workspaceRoot", _1: _p$28 };
      const _p$29 = "moongate/model";
      const _tmp$22 = { _0: "modelSelector", _1: _p$29 };
      const _tmp$23 = { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser29deliverable__acceptance__test4time.val };
      const _p$30 = "/tmp/approved/data";
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$18, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$19, _tmp$20, _tmp$21, _tmp$22, _tmp$23, { _0: "artifactRoot", _1: _p$30 }], 6))]);
    };
    const _tmp$18 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$27 = "Task-specific acceptance is required";
    const _p$28 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$17, "throws", [_p$26, _M0FP46vectie8moonproj7browser4host4make(_tmp$18, [_p$27, _p$28])]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$8, _p$9]);
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_0"), "default");
  const _p$10 = "R611 unchanged native task criteria retain whitespace and embedded line breaks exactly";
  const _p$11 = () => {
    const p = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test4plan.val, []);
    _M0FP46vectie8moonproj7browser4host3put(p, "tasks", _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(p, "tasks"), 0)]));
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(p, "acceptance_gates");
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host6string(0);
    const _tmp$7 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$8 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(p, "acceptance_gates"), 0);
    const _p$12 = "task";
    const _tmp$9 = { _0: "scope_type", _1: _p$12 };
    const _p$13 = "research";
    const _tmp$10 = { _0: "scope_id", _1: _p$13 };
    const _p$14 = " Check\nunchanged ";
    const _tmp$11 = { _0: "criteria", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$14]) };
    const _p$15 = " Notes\nfile ";
    _M0FP46vectie8moonproj7browser4host3put(_tmp$5, _tmp$6, _M0FP46vectie8moonproj7browser4host5merge([_tmp$7, _tmp$8, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, _tmp$10, _tmp$11, { _0: "required_evidence", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$15]) }], 4))]));
    const rows = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_5"), "acceptanceRows"), [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_7"), "json"), [p])]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(rows, 0), "inherited"), false]);
    const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
    const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_5"), "acceptanceMap"), [rows]), "research");
    const _p$16 = " Check\nunchanged ";
    const _tmp$14 = { _0: "criteria", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$16]) };
    const _p$17 = " Notes\nfile ";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "deepEqual", [_tmp$13, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, { _0: "required_evidence", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$17]) }], 2))]);
    const _tmp$15 = _M0FP46vectie8moonproj7browser4host6lookup(rows, 0);
    const _p$18 = " ";
    _M0FP46vectie8moonproj7browser4host3put(_tmp$15, "criteria", _p$18);
    const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
    const _p$19 = () => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_5"), "acceptanceMap"), [rows]);
    const _tmp$17 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$20 = "explicit acceptance";
    const _p$21 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$16, "throws", [_p$19, _M0FP46vectie8moonproj7browser4host4make(_tmp$17, [_p$20, _p$21])]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$10, _p$11]);
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_0"), "default");
  const _p$12 = "R611 saved plan reader preserves UTF-8/CRLF exact source and rejects invalid intake";
  const _p$13 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _tmp$6 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_7"), "json"), [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test4plan.val, [])]);
      const _p$14 = "\n";
      const _p$15 = "\r\n";
      return _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "replaceAll", [_p$14, _p$15]);
    });
    let text;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      text = _ok._0;
    } else {
      return _bind$3;
    }
    const _arg = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_1"), "default");
    const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_5"), "readNativePlanFile"), [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test8as__file.val, [text])]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1051(_cont, new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3478State__3(_cont_param, text, _err_cont, _arg));
        let _tmp$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$6 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$7 = _tmp$6;
        if (_tmp$7.$tag === 1) {
          const _Some = _tmp$7;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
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
      return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1051(_cont, new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3478State__3(_payload, text, _err_cont, _arg));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_p$12, _p$13]);
  const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_0"), "default");
  const _p$14 = "R611 mounted forms load saved plan, require task acceptance, preview exact board, save, reopen and retain review boundary";
  const _p$15 = () => {
    const _p$16 = (f) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(f, "fill", []));
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(f, "h"), "loadPlan", [_M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test8as__file.val, [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_7"), "json"), [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test4plan.val, [])])])])]), (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1052(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3949State__12(_cont_param, f, _cont, _err_cont));
          let _tmp$7;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$7 = _ok._0;
          } else {
            const _err$2 = _bind$5;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$8 = _tmp$7;
          if (_tmp$8.$tag === 1) {
            const _Some = _tmp$8;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$7;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$7 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$8 = _tmp$7;
      if (_tmp$8.$tag === 1) {
        const _Some = _tmp$8;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1052(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS3949State__12(_payload, f, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixture(_p$16, _M0FP46vectie8moonproj7browser4host5undef());
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$6, [_p$14, _p$15]);
  const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_0"), "default");
  const _p$16 = "R611 mounted edits invalidate previews; stale task and source controls cannot edit a replacement plan";
  const _p$17 = () => {
    const _p$18 = (f) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(f, "fill", []));
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test10fill__rows.val, [_M0FP46vectie8moonproj7browser4host4prop(f, "h")]));
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(f, "h");
        const _p$19 = "preview";
        return _M0FP46vectie8moonproj7browser4host4call(_tmp$8, "click", [_p$19]);
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1053(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__9(_cont_param, f, _cont, _err_cont));
          let _tmp$8;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$8 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$9 = _tmp$8;
          if (_tmp$9.$tag === 1) {
            const _Some = _tmp$9;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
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
        return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1053(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS5658State__9(_payload, f, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixture(_p$18, _M0FP46vectie8moonproj7browser4host5undef());
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [_p$16, _p$17]);
  const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_0"), "default");
  const _p$18 = "R611 failed saved-plan replacement preserves edited acceptance and picker cancellation is a no-op";
  const _p$19 = () => {
    const _p$20 = (f) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(f, "fill", []));
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test10fill__rows.val, [_M0FP46vectie8moonproj7browser4host4prop(f, "h")]));
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(f, "h"), "loadPlan", [_M0FP46vectie8moonproj7browser4host8sequence([])]), (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1054(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS6828State__2(_cont_param, f, _cont, _err_cont));
          let _tmp$9;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$9 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$10 = _tmp$9;
          if (_tmp$10.$tag === 1) {
            const _Some = _tmp$10;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$9;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$9 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$10 = _tmp$9;
      if (_tmp$10.$tag === 1) {
        const _Some = _tmp$10;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1054(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS6828State__2(_payload, f, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixture(_p$20, _M0FP46vectie8moonproj7browser4host5undef());
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$8, [_p$18, _p$19]);
  const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_0"), "default");
  const _p$20 = "R611 cancel and repeated clicks isolate a late preview from a new draft";
  const _p$21 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const release = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
    const calls = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _tmp$10 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
      const _p$22 = (resolve) => {
        release.val = resolve;
        release.val;
        return _M0FP46vectie8moonproj7browser4host5undef();
      };
      return _M0FP46vectie8moonproj7browser4host4make(_tmp$10, [_p$22]);
    });
    let pending;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      pending = _ok._0;
    } else {
      return _bind$3;
    }
    const _p$22 = (f) => _M0FP46vectie8moonproj7browser4host7promise((_cont$2, _err_cont$2) => {
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(f, "fill", []));
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test10fill__rows.val, [_M0FP46vectie8moonproj7browser4host4prop(f, "h")]));
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(f, "h");
        const _p$23 = "preview";
        return _M0FP46vectie8moonproj7browser4host4call(_tmp$10, "click", [_p$23]);
      });
      let first;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        first = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(f, "h");
        const _p$23 = "preview";
        return _M0FP46vectie8moonproj7browser4host4call(_tmp$10, "click", [_p$23]);
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$8 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1056(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__6(_cont_param, release, calls, f, first, _cont$2, _err_cont$2));
          let _tmp$10;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$10 = _ok._0;
          } else {
            const _err$2 = _bind$8;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$11 = _tmp$10;
          if (_tmp$11.$tag === 1) {
            const _Some = _tmp$11;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$10;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$10 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$11 = _tmp$10;
      if (_tmp$11.$tag === 1) {
        const _Some = _tmp$11;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1056(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7258State__6(_payload, release, calls, f, first, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const _p$23 = (url, options, next) => _M0FP46vectie8moonproj7browser4host7promise((_cont$2, _err_cont$2) => {
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$24 = "/preview";
        return _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4call(url, "endsWith", [_p$24]), () => {
          calls.val = _M0FP46vectie8moonproj7browser4host7combine(calls.val, 1);
          const _p$25 = _M0FP46vectie8moonproj7browser4host4same(calls.val, 1);
          return _p$25;
        });
      });
      let _tmp$10;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$10 = _ok._0;
      } else {
        return _bind$4;
      }
      if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$10)) {
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => pending, (_cont_param) => {
          let _err;
          _L: {
            const _bind$6 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1057(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8228State__1(_cont_param, url, options, next));
            let _tmp$11;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$11 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$12 = _tmp$11;
            if (_tmp$12.$tag === 1) {
              const _Some = _tmp$12;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$11;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$11 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1057(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8228State__1(_payload, url, options, next));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      } else {
        return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1057(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8228State__0(undefined, url, options, next));
      }
    });
    const pending_item = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixture(_p$22, _p$23);
    const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => pending_item, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1055(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7218State__0(_cont_param));
        let _tmp$10;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$10 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$11 = _tmp$10;
        if (_tmp$11.$tag === 1) {
          const _Some = _tmp$11;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$10;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$10 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$11 = _tmp$10;
    if (_tmp$11.$tag === 1) {
      const _Some = _tmp$11;
      const _payload = _Some._0;
      return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1055(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS7218State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$9, [_p$20, _p$21]);
  const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_0"), "default");
  const _p$22 = "R611 cancelled or disposed late file reads cannot restore discarded task forms";
  const _p$23 = () => {
    const _p$24 = (f) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(f, "fill", []));
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const release = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
        const _p$25 = (resolve) => {
          release.val = resolve;
          release.val;
          return _M0FP46vectie8moonproj7browser4host5undef();
        };
        return _M0FP46vectie8moonproj7browser4host4make(_tmp$11, [_p$25]);
      });
      let pending;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        pending = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_7"), "json"), [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test4plan.val, [])]));
      let text;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        text = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(f, "h");
        const _p$25 = "late.json";
        const _tmp$12 = { _0: "name", _1: _p$25 };
        const _tmp$13 = { _0: "size", _1: _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Buffer"), "byteLength", [text]) };
        const _p$26 = () => pending;
        return _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "loadPlan", [_M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, { _0: "arrayBuffer", _1: _p$26 }], 3))])]);
      });
      let read;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        read = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(f, "h");
        const _p$25 = "cancel-draft";
        return _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "click", [_p$25]);
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$8 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1058(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8548State__2(_cont_param, f, release, text, read, _cont, _err_cont));
          let _tmp$11;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$11 = _ok._0;
          } else {
            const _err$2 = _bind$8;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$12 = _tmp$11;
          if (_tmp$12.$tag === 1) {
            const _Some = _tmp$12;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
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
        return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1058(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8548State__2(_payload, f, release, text, read, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixture(_p$24, _M0FP46vectie8moonproj7browser4host5undef());
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$10, [_p$22, _p$23]);
  const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_0"), "default");
  const _p$24 = "R611 repeated save clicks serialize and cancellation cannot misrepresent an in-flight save";
  const _p$25 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const release = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
    const saves = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _tmp$12 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
      const _p$26 = (resolve) => {
        release.val = resolve;
        release.val;
        return _M0FP46vectie8moonproj7browser4host5undef();
      };
      return _M0FP46vectie8moonproj7browser4host4make(_tmp$12, [_p$26]);
    });
    let pending;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      pending = _ok._0;
    } else {
      return _bind$3;
    }
    const _p$26 = (f) => _M0FP46vectie8moonproj7browser4host7promise((_cont$2, _err_cont$2) => {
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(f, "fill", []));
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test10fill__rows.val, [_M0FP46vectie8moonproj7browser4host4prop(f, "h")]));
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(f, "h");
        const _p$27 = "preview";
        return _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "click", [_p$27]);
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$7 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1060(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__4(_cont_param, release, saves, f, _cont$2, _err_cont$2));
          let _tmp$12;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$12 = _ok._0;
          } else {
            const _err$2 = _bind$7;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$13 = _tmp$12;
          if (_tmp$13.$tag === 1) {
            const _Some = _tmp$13;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$12;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$12 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$13 = _tmp$12;
      if (_tmp$13.$tag === 1) {
        const _Some = _tmp$13;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1060(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9028State__4(_payload, release, saves, f, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const _p$27 = (url, options, next) => _M0FP46vectie8moonproj7browser4host7promise((_cont$2, _err_cont$2) => {
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$28 = "/create";
        return _M0FP46vectie8moonproj7browser4host4call(url, "endsWith", [_p$28]);
      });
      let _tmp$12;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$12 = _ok._0;
      } else {
        return _bind$4;
      }
      if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$12)) {
        saves.val = _M0FP46vectie8moonproj7browser4host7combine(saves.val, 1);
        saves.val;
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => pending, (_cont_param) => {
          let _err;
          _L: {
            const _bind$6 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1061(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9748State__1(_cont_param, url, options, next));
            let _tmp$13;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$13 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$14 = _tmp$13;
            if (_tmp$14.$tag === 1) {
              const _Some = _tmp$14;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$13;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$13 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1061(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9748State__1(_payload, url, options, next));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      } else {
        return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1061(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS9748State__0(undefined, url, options, next));
      }
    });
    const pending_item = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixture(_p$26, _p$27);
    const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => pending_item, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1059(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8988State__0(_cont_param));
        let _tmp$12;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$12 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$12;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$12 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$13 = _tmp$12;
    if (_tmp$13.$tag === 1) {
      const _Some = _tmp$13;
      const _payload = _Some._0;
      return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1059(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS8988State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$11, [_p$24, _p$25]);
  const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_0"), "default");
  const _p$26 = "R611 frontend packaging includes the shared module used by the production panel";
  const _p$27 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
      const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_2"), "readFile");
      const _tmp$14 = _M0FP46vectie8moonproj7browser4host13global__value("URL");
      const _p$28 = "./build_opc_frontend.sh";
      const _tmp$15 = _M0FP46vectie8moonproj7browser4host4make(_tmp$14, [_p$28, _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "meta"), "url")]);
      const _p$29 = "utf8";
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$13, [_tmp$15, _p$29]);
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1062(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS10068State__0(_cont_param));
        let _tmp$13;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$13 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$13;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$13 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$14 = _tmp$13;
    if (_tmp$14.$tag === 1) {
      const _Some = _tmp$14;
      const _payload = _Some._0;
      return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1062(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS10068State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$12, [_p$26, _p$27]);
  const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_0"), "default");
  const _p$28 = "R611 oversize combined request fails before network and keeps the task draft repairable";
  const _p$29 = () => {
    const _p$30 = (f) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(f, "fill", []));
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test10fill__rows.val, [_M0FP46vectie8moonproj7browser4host4prop(f, "h")]));
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test4plan.val, []));
      let large;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        large = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$31 = "x";
        return _M0FP46vectie8moonproj7browser4host3put(large, "unused_native_context", _M0FP46vectie8moonproj7browser4host4call(_p$31, "repeat", [1000000]));
      });
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(f, "h");
        const _p$31 = "planText";
        return _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "input", [_p$31, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test13api__bindings, "dependency_7"), "json"), [large])]);
      });
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser29deliverable__acceptance__test10fill__rows.val, [_M0FP46vectie8moonproj7browser4host4prop(f, "h")]));
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(f, "h");
        const _p$31 = "preview";
        return _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "click", [_p$31]);
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1063(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS10208State__1(_cont_param, f, _cont, _err_cont));
          let _tmp$14;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$14 = _ok._0;
          } else {
            const _err$2 = _bind$10;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$15 = _tmp$14;
          if (_tmp$15.$tag === 1) {
            const _Some = _tmp$15;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$14;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$14 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$15 = _tmp$14;
      if (_tmp$15.$tag === 1) {
        const _Some = _tmp$15;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initializeN16_2aasync__driverS1063(new _M0DTP46vectie8moonproj7browser29deliverable__acceptance__test75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance__test_2einitializeL5StateS10208State__1(_payload, f, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    return _M0FP46vectie8moonproj7browser29deliverable__acceptance__test7fixture(_p$30, _M0FP46vectie8moonproj7browser4host5undef());
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$13, [_p$28, _p$29]);
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}
_M0FP46vectie8moonproj7browser29deliverable__acceptance__test10initialize({meta:import.meta,dependency_0,dependency_1,dependency_2,dependency_3,dependency_4,dependency_5,dependency_6,dependency_7,dependency_8,dependency_9});
