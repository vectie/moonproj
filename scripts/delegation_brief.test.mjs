// Generated from browser/delegation_brief_test by moon run scripts/build_platform.mbtx
import * as dependency_0 from "node:test";
import * as dependency_1 from "node:assert/strict";
import * as dependency_2 from "node:fs/promises";
import * as dependency_3 from "node:os";
import * as dependency_4 from "node:path";
import * as dependency_5 from "./deliverable_host.mjs";
import * as dependency_6 from "./deliverable_workflow.mjs";
import * as dependency_7 from "../frontend/opc_public/deliverable_panel.js";
import * as dependency_8 from "./deliverable_panel_harness.mjs";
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
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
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
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error64vectie_2fmoonproj_2fbrowser_2fhost_2eBrowserError_2eBrowserError(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error64vectie_2fmoonproj_2fbrowser_2fhost_2eBrowserError_2eBrowserError.prototype.$tag = 4;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled() {}
_M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled.prototype.$tag = 3;
var _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled__ = new _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled();
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 2;
function _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__.prototype.$tag = 1;
function _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError.prototype.$tag = 0;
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
function _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2498State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2498State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2498State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2498State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2498State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2498State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2298State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2298State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2298State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2298State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2298State__2(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2298State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test67_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2esnapshotL5StateS3348State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test67_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2esnapshotL5StateS3348State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test67_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2esnapshotL5StateS3288State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test67_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2esnapshotL5StateS3288State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test67_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2esnapshotL5StateS3288State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test67_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2esnapshotL5StateS3288State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2emountedL5StateS3928State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2emountedL5StateS3928State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2emountedL5StateS3928State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2emountedL5StateS3928State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2emountedL5StateS3788State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2emountedL5StateS3788State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2emountedL5StateS3748State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2emountedL5StateS3748State__0.prototype.$tag = 0;
function _M0DTPC16result6ResultGOuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test71_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2eawait__ownerL5StateS4408State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test71_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2eawait__ownerL5StateS4408State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test71_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2eawait__ownerL5StateS4409_2afor__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test71_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2eawait__ownerL5StateS4409_2afor__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test71_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2eawait__ownerL5StateS4408State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test71_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2eawait__ownerL5StateS4408State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__4(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__5(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS5628State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS5628State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS5628State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS5628State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS5628State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS5628State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6038State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6038State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6038State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6038State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6039_2afor__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6039_2afor__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6038State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6038State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6038State__4(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6038State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__5(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__6(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__7(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__7.prototype.$tag = 7;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__8(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__8.prototype.$tag = 8;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__9(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__9.prototype.$tag = 9;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6679State__10(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6679State__10.prototype.$tag = 10;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6679State__11(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6679State__11.prototype.$tag = 11;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__3(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__4(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__5(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__5(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__6(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__7(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__7.prototype.$tag = 7;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__8(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__8.prototype.$tag = 8;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10838State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10838State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10838State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10838State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10838State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10838State__2.prototype.$tag = 2;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__3(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__5(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__6(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__3(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__4(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__5(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__6(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__3(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__4(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__5(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__6(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14568State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14568State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14568State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14568State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14568State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14568State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9358State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9358State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12268State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12268State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13518State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13518State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13438State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13438State__0.prototype.$tag = 0;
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
var _M0FP15Error13_2amethods__2 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRPB7FailureE };
var _M0FP15Error13_2amethods__3 = { _0: "moonbitlang/core/builtin.Cancelled.Cancelled", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error13_2amethods__4 = { _0: "vectie/moonproj/browser/host.BrowserError.BrowserError", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error10_2amethods = [_M0FP15Error13_2amethods__0, _M0FP15Error13_2amethods__1, _M0FP15Error13_2amethods__2, _M0FP15Error13_2amethods__3, _M0FP15Error13_2amethods__4];
var _M0MPB4Iter4nextN6constrS113GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0MPB4Iter4nextN6constrS114GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0MPB4Iter4IterN6constrS126GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP46vectie8moonproj7browser4host11fallthrough = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP46vectie8moonproj7browser23delegation__brief__test7request = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser23delegation__brief__test7text__a = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser23delegation__brief__test15evidence__files = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser23delegation__brief__test4plan = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser23delegation__brief__test5input = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser23delegation__brief__test3now = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS429 = 1;
var _M0FP46vectie8moonproj7browser23delegation__brief__test6settle = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser23delegation__brief__test13select__value = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser23delegation__brief__test12await__ownerN6recordS1109 = new _M0TPC16string10StringView("Timed out waiting for the delegation owner selector", 0, 51);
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
function _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(self, obj) {
  const _p = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
  _p.method_table.method_2(_p.self, obj);
}
function _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(self, obj) {
  const _p = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
  _p.method_table.method_0(_p.self, obj);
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
function _M0IP016_24default__implPB4Show10to__stringGRPB7FailureE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB7FailurePB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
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
    self.size_hint = _M0MPB4Iter4nextN6constrS114GRP411moonbitlang5async8internal9coroutine9CoroutineE;
  } else {
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS113GRP411moonbitlang5async8internal9coroutine9CoroutineE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0FPB4failGuE(msg, loc) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(_string_builder, loc);
  const _p = " FAILED: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, msg);
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_string_builder.val));
}
function _M0MPB4Iter4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS126GRP411moonbitlang5async8internal9coroutine9CoroutineE;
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
function _M0IPB7FailurePB4Show6output(self, logger) {
  const _Failure = self;
  const _msg = _Failure._0;
  logger.method_table.method_0(logger.self, "Failure: ");
  logger.method_table.method_0(logger.self, _msg);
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
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS429;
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
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS435(_state) {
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
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS435(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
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
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS435(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS449(_state) {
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
        if (_err.$tag === 3) {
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
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS449(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS449(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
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
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS449(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS449(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS489GuE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$cancellation_handler$47$167 = _state$2;
        const _err = _$42$cancellation_handler$47$167._0;
        if (_err.$tag === 3) {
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS489GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS489GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS489GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS489GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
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
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS489GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS489GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS531GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
  if (_state.$tag === 0) {
    const _$42$cancellation_handler$47$176 = _state;
    const _err = _$42$cancellation_handler$47$176._0;
    if (_err.$tag === 3) {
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS531GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS531GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS531GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS531GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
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
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS554GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(_state) {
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS554GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS554GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f95(_cont_param, _controller, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS554GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS554GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS554GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS554GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f94(_cont_param, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS554GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS554GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS620GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
        if (_try_err.$tag === 3) {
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS620GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS620GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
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
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS620GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS620GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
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
function _M0FP46vectie8moonproj7browser4host14default__value(item, other) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? other() : item;
}
function _M0FP46vectie8moonproj7browser4host16optional__method(target, key, args) {
  return _M0FP46vectie8moonproj7browser4host6exists(_M0FP46vectie8moonproj7browser4host3opt(target, key)) ? _M0FP46vectie8moonproj7browser4host4call(target, key, args) : _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser4host7checked(op) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, undefined);
}
function _M0FP46vectie8moonproj7browser4host6create(name, args) {
  return _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value(name), args);
}
function _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS808(_state) {
  const _$42$try$47$124 = _state;
  const _try_err = _$42$try$47$124._0;
  let err;
  _L: {
    switch (_try_err.$tag) {
      case 3: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_try_err);
      }
      case 4: {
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
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS808(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS808(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p;
}
function _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS830(_state) {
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
      const _bind$5 = _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS830(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS830(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_payload));
  }
}
function _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS852(_state) {
  if (_state.$tag === 0) {
    const _$42$try$47$146 = _state;
    const _try_err = _$42$try$47$146._0;
    let err;
    _L: {
      switch (_try_err.$tag) {
        case 3: {
          return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err(_try_err);
        }
        case 4: {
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS852(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_cont_param));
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS852(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_cont_param));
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
      return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS852(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS852(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_err));
}
function _M0FP46vectie8moonproj7browser4host6reject(reason) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP46vectie8moonproj7browser4host12BrowserErrorE3Err(new _M0DTPC15error5Error64vectie_2fmoonproj_2fbrowser_2fhost_2eBrowserError_2eBrowserError(reason));
}
function _M0FP46vectie8moonproj7browser4host12wrap__method(handler) {
  const _p = () => {
  };
  const _p$2 = (_discard_, receiver, args) => handler(receiver, args);
  return _M0FP46vectie8moonproj7browser4host6create("Proxy", [_p, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "apply", _1: _p$2 }], 1))]);
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test7fixtureN16_2aasync__driverS886(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const api = _State_1._4;
        const options = _State_1._3;
        const root = _State_1._2;
        const run = _State_1._1;
        const _cont_param = _State_1._0;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(run, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "root", _1: root }, { _0: "api", _1: api }, { _0: "board", _1: _cont_param }, { _0: "options", _1: options }], 4))]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser23delegation__brief__test7fixtureN16_2aasync__driverS886(new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2498State__0(_cont_param$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2498State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const value = _State_2._5;
        const api$2 = _State_2._4;
        const options$2 = _State_2._3;
        const root$2 = _State_2._2;
        const run$2 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p = "create";
          return _M0FP46vectie8moonproj7browser4host4call(api$2, "act", [_p, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), value, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "execution_digest") }], 1))])]);
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP46vectie8moonproj7browser23delegation__brief__test7fixtureN16_2aasync__driverS886(new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2498State__1(_cont_param$3, run$2, root$2, options$2, api$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2498State__1(_payload, run$2, root$2, options$2, api$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test7fixtureN16_2aasync__driverS887(_state) {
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
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_2"), "rm"), [root, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }, { _0: "force", _1: true }], 2))]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser23delegation__brief__test7fixtureN16_2aasync__driverS887(new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2298State__0(_cont_param$2, _cont_param));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2298State__0(_payload, _cont_param);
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_4"), "default");
          const _p = "data";
          const _tmp$6 = { _0: "data", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "join", [_cont_param$2, _p]) };
          const _p$2 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont$3, _err_cont$3) => {
            const _tmp$7 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _p$3 = "Brief must not read execution configuration";
            const _bind$5 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [_p$3]));
            let _tmp$8;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$8 = _ok._0;
            } else {
              return _bind$5;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$8));
          });
          const _tmp$7 = { _0: "config", _1: _p$2 };
          const _p$3 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont$3, _err_cont$3) => {
            const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _p$4 = "Brief must not read operator files";
            const _bind$5 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$8, [_p$4]));
            let _tmp$9;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$9 = _ok._0;
            } else {
              return _bind$5;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$9));
          });
          const _tmp$8 = { _0: "readOperatorJson", _1: _p$3 };
          const _p$4 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont$3, _err_cont$3) => {
            const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _p$5 = "Brief must not call native runtime";
            const _bind$5 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$9, [_p$5]));
            let _tmp$10;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$10 = _ok._0;
            } else {
              return _bind$5;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$10));
          });
          const _tmp$9 = { _0: "runMoonflow", _1: _p$4 };
          const _p$5 = () => _M0FP46vectie8moonproj7browser23delegation__brief__test3now.val;
          return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, _tmp$8, _tmp$9, { _0: "now", _1: _p$5 }], 5));
        });
        let options;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          options = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_5"), "createDeliverableHost"), [options]));
        let api;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          api = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$3, _err_cont$3) => {
          const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23delegation__brief__test5input.val, [_cont_param$2]));
          let value;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            value = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _p = "preview";
            return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p, value]);
          }, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$9 = _M0FP46vectie8moonproj7browser23delegation__brief__test7fixtureN16_2aasync__driverS886(new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2498State__2(_cont_param$3, run, _cont_param$2, options, api, value, _cont$3, _err_cont$3));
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
                _cont$3(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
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
            return _M0FP46vectie8moonproj7browser23delegation__brief__test7fixtureN16_2aasync__driverS886(new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2498State__2(_payload, run, _cont_param$2, options, api, value, _cont$3, _err_cont$3));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser23delegation__brief__test7fixtureN16_2aasync__driverS887(new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2298State__1(_cont_param$3, _cont_param$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2298State__1(_payload, _cont_param$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test7fixture(run) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_2"), "mkdtemp");
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_4"), "default");
      const _tmp$4 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_3"), "default"), "tmpdir", []);
      const _p = "delegation-brief-";
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "join", [_tmp$4, _p])]);
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser23delegation__brief__test7fixtureN16_2aasync__driverS887(new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2298State__2(_cont_param, run, _cont, _err_cont));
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
      return _M0FP46vectie8moonproj7browser23delegation__brief__test7fixtureN16_2aasync__driverS887(new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2efixtureL5StateS2298State__2(_payload, run, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test8snapshotN16_2aasync__driverS983(_state) {
  const _State_0 = _state;
  const _arg = _State_0._2;
  const _arg$2 = _State_0._1;
  const _cont_param = _State_0._0;
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host8sequence([_arg$2, _M0FP46vectie8moonproj7browser4host6invoke(_arg, [_cont_param])])));
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test8snapshotN16_2aasync__driverS984(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const _arg = _State_0._1;
      const _cont_param = _State_0._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host4call(_arg, "fromEntries", [_cont_param])));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const root = _State_1._1;
      const _cont_param = _State_1._0;
      const _arg = _M0FP46vectie8moonproj7browser4host13global__value("Object");
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
      const _p = (entry) => _M0FP46vectie8moonproj7browser4host4call(entry, "isFile", []);
      const _tmp$4 = _M0FP46vectie8moonproj7browser4host4call(_cont_param, "filter", [_p]);
      const _p$2 = (entry) => _M0FP46vectie8moonproj7browser4host7promise((_cont$2, _err_cont$2) => {
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_4"), "default"), "join", [_M0FP46vectie8moonproj7browser4host4prop(entry, "parentPath"), _M0FP46vectie8moonproj7browser4host4prop(entry, "name")]));
        let file;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          file = _ok._0;
        } else {
          return _bind$3;
        }
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_4"), "default"), "relative", [root, file]);
        const _arg$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_6"), "sha");
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_2"), "readFile"), [file]), (_cont_param$2) => {
          let _err;
          _L: {
            const _bind$5 = _M0FP46vectie8moonproj7browser23delegation__brief__test8snapshotN16_2aasync__driverS983(new _M0DTP46vectie8moonproj7browser23delegation__brief__test67_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2esnapshotL5StateS3348State__0(_cont_param$2, _arg$2, _arg$3));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L;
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
          return _M0FP46vectie8moonproj7browser23delegation__brief__test8snapshotN16_2aasync__driverS983(new _M0DTP46vectie8moonproj7browser23delegation__brief__test67_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2esnapshotL5StateS3348State__0(_payload, _arg$2, _arg$3));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      });
      const pending_item = _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "all", [_M0FP46vectie8moonproj7browser4host4call(_tmp$4, "map", [_p$2])]);
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => pending_item, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser23delegation__brief__test8snapshotN16_2aasync__driverS984(new _M0DTP46vectie8moonproj7browser23delegation__brief__test67_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2esnapshotL5StateS3288State__0(_cont_param$2, _arg));
          let _tmp$5;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$5 = _ok._0;
          } else {
            const _err$2 = _bind$4;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$6 = _tmp$5;
          if (_tmp$6.$tag === 1) {
            const _Some = _tmp$6;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$5;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$5 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$6 = _tmp$5;
      if (_tmp$6.$tag === 1) {
        const _Some = _tmp$6;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test67_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2esnapshotL5StateS3288State__0(_payload, _arg);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test8snapshot(root) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_2"), "readdir"), [root, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }, { _0: "withFileTypes", _1: true }], 2))]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser23delegation__brief__test8snapshotN16_2aasync__driverS984(new _M0DTP46vectie8moonproj7browser23delegation__brief__test67_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2esnapshotL5StateS3288State__1(_cont_param, root, _cont, _err_cont));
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
      return _M0FP46vectie8moonproj7browser23delegation__brief__test8snapshotN16_2aasync__driverS984(new _M0DTP46vectie8moonproj7browser23delegation__brief__test67_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2esnapshotL5StateS3288State__1(_payload, root, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test7mountedN16_2aasync__driverS1034(_state) {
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
function _M0FP46vectie8moonproj7browser23delegation__brief__test7mountedN16_2aasync__driverS1035(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "deliverables", _1: _cont_param }], 1))));
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test7mountedN16_2aasync__driverS1036(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const value = _State_0._1;
      const _tmp$3 = { _0: "ok", _1: true };
      const _p = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(value)));
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "json", _1: _p }], 2))));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const body = _State_1._2;
      const extension_value = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host16optional__method(extension_value, "delay", [body]), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser23delegation__brief__test7mountedN16_2aasync__driverS1036(new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2emountedL5StateS3928State__0(_cont_param$2, _cont_param));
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2emountedL5StateS3928State__0(_payload, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test7mounted(api, arg_1) {
  const extension_value = _M0FP46vectie8moonproj7browser4host14default__value(arg_1, () => _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
  const h = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_8"), "harness"), []);
  const downloads = _M0FP46vectie8moonproj7browser4host8sequence([]);
  const calls = _M0FP46vectie8moonproj7browser4host8sequence([]);
  const _p = (url, options) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(options);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
      const _tmp$2 = { _0: "ok", _1: true };
      const _p$3 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont$2, _err_cont$2) => {
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api, "list", []), (_cont_param) => {
          let _err;
          _L: {
            const _bind$4 = _M0FP46vectie8moonproj7browser23delegation__brief__test7mountedN16_2aasync__driverS1035(new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2emountedL5StateS3788State__0(_cont_param));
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
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          return _M0FP46vectie8moonproj7browser23delegation__brief__test7mountedN16_2aasync__driverS1035(new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2emountedL5StateS3788State__0(_payload));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      });
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "json", _1: _p$3 }], 2))));
    }
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "parse", [_M0FP46vectie8moonproj7browser4host4prop(options, "body")]));
    let body;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      body = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(calls, "push", [body]));
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
      const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _p$3 = "/";
        return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(url, "split", [_p$3]), "at", [-1]), body]);
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$7 = _M0FP46vectie8moonproj7browser23delegation__brief__test7mountedN16_2aasync__driverS1036(new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2emountedL5StateS3928State__1(_cont_param, extension_value, body, _cont$2, _err_cont$2));
          let _tmp$2;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$2 = _ok._0;
          } else {
            const _err$2 = _bind$7;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$2;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$2 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$3 = _tmp$2;
      if (_tmp$3.$tag === 1) {
        const _Some = _tmp$3;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser23delegation__brief__test7mountedN16_2aasync__driverS1036(new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2emountedL5StateS3928State__1(_payload, extension_value, body, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP46vectie8moonproj7browser23delegation__brief__test7mountedN16_2aasync__driverS1034(new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2emountedL5StateS3748State__0(_cont_param));
        let _tmp$2;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$6;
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
      return _M0FP46vectie8moonproj7browser23delegation__brief__test7mountedN16_2aasync__driverS1034(new _M0DTP46vectie8moonproj7browser23delegation__brief__test66_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2emountedL5StateS3748State__0(_payload));
    }
  });
  const fetcher = _p;
  const _tmp$2 = { _0: "h", _1: h };
  const _tmp$3 = { _0: "downloads", _1: downloads };
  const _tmp$4 = { _0: "calls", _1: calls };
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_7"), "mountDeliverablePanel");
  const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(h, "host");
  const _tmp$7 = { _0: "fetcher", _1: fetcher };
  const _p$2 = (text, filename) => _M0FP46vectie8moonproj7browser4host4call(downloads, "push", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: text }, { _0: "filename", _1: filename }], 2))]);
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, { _0: "dispose", _1: _M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_tmp$6, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "download", _1: _p$2 }], 2))]) }], 4));
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test12await__ownerN16_2aasync__driverS1108(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _bind$3 = _M0FPB4failGuE(_M0FP46vectie8moonproj7browser23delegation__brief__test12await__ownerN6recordS1109, "browser/delegation_brief_test/main.mbt:2239:3-2239:62@vectie/moonproj");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGOuRPB7FailureE2Ok(undefined);
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._4;
        const _cont = _$42$for_1._3;
        const _bind$4 = _$42$for_1._2;
        const h = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(h, "host");
          const _p = "[data-brief-owner]";
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "querySelector", [_p]))) {
            return new _M0DTPC16result6ResultGOuRPB7FailureE2Ok(undefined);
          }
          const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23delegation__brief__test6settle.val, []), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$6 = _M0FP46vectie8moonproj7browser23delegation__brief__test12await__ownerN16_2aasync__driverS1108(new _M0DTP46vectie8moonproj7browser23delegation__brief__test71_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2eawait__ownerL5StateS4408State__2(_cont_param, h, _, _bind$4, _cont, _err_cont));
              let _bind$7;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _bind$7 = _ok._0;
              } else {
                const _err$2 = _bind$6;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$7 === -1) {
                return;
              } else {
                const _Some = _bind$7;
                const _payload = _Some;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$4;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$4 = _ok._0;
          } else {
            return _bind$5;
          }
          const _tmp$5 = _tmp$4;
          if (_tmp$5.$tag === 1) {
            const _Some = _tmp$5;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test71_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2eawait__ownerL5StateS4408State__2(_payload, h, _, _bind$4, _cont, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOuRPB7FailureE2Ok(-1);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test71_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2eawait__ownerL5StateS4408State__0(undefined);
          continue _L;
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const _bind$5 = _State_2._3;
        const _$2 = _State_2._2;
        const h$2 = _State_2._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test71_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2eawait__ownerL5StateS4409_2afor__1(_$2 + 1 | 0, h$2, _bind$5, _cont$2, _err_cont$2);
        continue _L;
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test12await__owner(h, _cont, _err_cont) {
  return _M0FP46vectie8moonproj7browser23delegation__brief__test12await__ownerN16_2aasync__driverS1108(new _M0DTP46vectie8moonproj7browser23delegation__brief__test71_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2eawait__ownerL5StateS4409_2afor__1(0, h, 100, _cont, _err_cont));
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1135(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "text");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "Wait for named acceptance of:[\\s\\S]*Alex \\(a\\)";
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "match", [_tmp$4, _M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_p, _p$2])]);
        });
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "text");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "Check first";
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "doesNotMatch", [_tmp$4, _M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_p, _p$2])]);
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg = _State_1._5;
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const board = _State_1._2;
        const api = _State_1._1;
        const _cont_param$2 = _State_1._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "length"), 1]);
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p = "delegation-brief";
          const _tmp$3 = _M0FP46vectie8moonproj7browser23delegation__brief__test7request.val;
          const _p$2 = "b";
          return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p, _M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [board, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ownerId", _1: _p$2 }], 1))])]);
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1135(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__0(_cont_param$3));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg$2 = _State_2._7;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const next = _State_2._4;
        const before = _State_2._3;
        const board$2 = _State_2._2;
        const api$2 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$2, "deepEqual", [_cont_param$3, before]);
        const _arg$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
        const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(next, "list", []), (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1135(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__1(_cont_param$4, api$2, board$2, _cont$2, _err_cont$2, _arg$3));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__1(_payload, api$2, board$2, _cont$2, _err_cont$2, _arg$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg$4 = _State_3._9;
        const _err_cont$3 = _State_3._8;
        const _cont$3 = _State_3._7;
        const next$2 = _State_3._6;
        const brief = _State_3._5;
        const before$2 = _State_3._4;
        const board$3 = _State_3._3;
        const api$3 = _State_3._2;
        const root = _State_3._1;
        const _cont_param$4 = _State_3._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$4, "deepEqual", [_cont_param$4, brief]);
        const _arg$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
        const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser23delegation__brief__test8snapshot(root), (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1135(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__2(_cont_param$5, api$3, board$3, before$2, next$2, _cont$3, _err_cont$3, _arg$5));
            let _tmp$7;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$8;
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
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$7 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__2(_payload, api$3, board$3, before$2, next$2, _cont$3, _err_cont$3, _arg$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._7;
        const _cont$4 = _State_4._6;
        const before$3 = _State_4._5;
        const options = _State_4._4;
        const board$4 = _State_4._3;
        const api$4 = _State_4._2;
        const root$2 = _State_4._1;
        const _cont_param$5 = _State_4._0;
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$5, "task_ids");
          const _p = "first";
          const _p$2 = "third";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "deepEqual", [_tmp$10, _M0FP46vectie8moonproj7browser4host8sequence([_p, _p$2])]);
        });
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$5, "source_text_included"), false]));
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$5, "content_digest"), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_6"), "sha"), [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$5, "text")])]));
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$5, "text");
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "Check first";
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "match", [_tmp$10, _M0FP46vectie8moonproj7browser4host4make(_tmp$11, [_p, _p$2])]);
        });
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$5, "text");
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "Evidence third";
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "match", [_tmp$10, _M0FP46vectie8moonproj7browser4host4make(_tmp$11, [_p, _p$2])]);
        });
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$5, "text");
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "second \\(second\\), Bao \\(b\\)";
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "match", [_tmp$10, _M0FP46vectie8moonproj7browser4host4make(_tmp$11, [_p, _p$2])]);
        });
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$5, "text");
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "Check second|OTHER OWNER SOURCE ONLY|Original source|private-model";
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "doesNotMatch", [_tmp$10, _M0FP46vectie8moonproj7browser4host4make(_tmp$11, [_p, _p$2])]);
        });
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _p = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$5, "text"), "includes", [root$2]));
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "ok", [_p]);
        });
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$5, "text");
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "not a current execution-status report";
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "match", [_tmp$10, _M0FP46vectie8moonproj7browser4host4make(_tmp$11, [_p, _p$2])]);
        });
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$5, "text");
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "No work starts";
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "match", [_tmp$10, _M0FP46vectie8moonproj7browser4host4make(_tmp$11, [_p, _p$2])]);
        });
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$5, "text");
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "<script>";
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "doesNotMatch", [_tmp$10, _M0FP46vectie8moonproj7browser4host4make(_tmp$11, [_p, _p$2])]);
        });
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$5, "text");
          const _p = "\\<script\\>";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "ok", [_M0FP46vectie8moonproj7browser4host4call(_tmp$10, "includes", [_p])]);
        });
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_5"), "createDeliverableHost"), [options]));
        let next$3;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          next$3 = _ok._0;
        } else {
          return _bind$20;
        }
        const _arg$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
        const _bind$21 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p = "delegation-brief";
          return _M0FP46vectie8moonproj7browser4host4call(next$3, "act", [_p, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23delegation__brief__test7request.val, [board$4]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "packetDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param$5, "content_digest") }], 1))])]);
        }, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$22 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1135(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__3(_cont_param$6, root$2, api$4, board$4, before$3, _cont_param$5, next$3, _cont$4, _err_cont$4, _arg$6));
            let _tmp$9;
            if (_bind$22.$tag === 1) {
              const _ok = _bind$22;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$22;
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
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$9 = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__3(_payload, root$2, api$4, board$4, before$3, _cont_param$5, next$3, _cont$4, _err_cont$4, _arg$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._6;
        const _cont$5 = _State_5._5;
        const options$2 = _State_5._4;
        const board$5 = _State_5._3;
        const api$5 = _State_5._2;
        const root$3 = _State_5._1;
        const _cont_param$6 = _State_5._0;
        const _bind$22 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p = "delegation-brief";
          return _M0FP46vectie8moonproj7browser4host4call(api$5, "act", [_p, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23delegation__brief__test7request.val, [board$5])]);
        }, (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$23 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1135(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__4(_cont_param$7, root$3, api$5, board$5, options$2, _cont_param$6, _cont$5, _err_cont$5));
            let _tmp$11;
            if (_bind$23.$tag === 1) {
              const _ok = _bind$23;
              _tmp$11 = _ok._0;
            } else {
              const _err$2 = _bind$23;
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
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$11 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__4(_payload, root$3, api$5, board$5, options$2, _cont_param$6, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1136(_state) {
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
        const excluded = _State_1._3;
        const board = _State_1._2;
        const api = _State_1._1;
        const _cont_param = _State_1._0;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "notEqual", [_M0FP46vectie8moonproj7browser4host4prop(excluded, "content_digest"), _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "content_digest")]));
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "text"), "split", [_M0FP46vectie8moonproj7browser23delegation__brief__test7text__a.val]), "length"), 2]));
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "text");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "``````text";
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "match", [_tmp$4, _M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_p, _p$2])]);
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "text");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "OTHER OWNER SOURCE ONLY";
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "doesNotMatch", [_tmp$4, _M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_p, _p$2])]);
        });
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "source_refs"), "length"), 1]));
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _p = () => {
            const _p$2 = "delegation-brief";
            return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$2, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23delegation__brief__test7request.val, [board, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "includeSourceText", _1: true }], 1))]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "packetDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(excluded, "content_digest") }], 1))])]);
          };
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Preview this exact owner brief";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "rejects", [_p, _M0FP46vectie8moonproj7browser4host4make(_tmp$4, [_p$2, _p$3])]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1136(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS5628State__0(_cont_param$2));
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
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS5628State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _cont$2 = _State_2._3;
        const board$2 = _State_2._2;
        const api$2 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$9 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p = "delegation-brief";
          return _M0FP46vectie8moonproj7browser4host4call(api$2, "act", [_p, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23delegation__brief__test7request.val, [board$2, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "includeSourceText", _1: true }], 1))])]);
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1136(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS5628State__1(_cont_param$3, api$2, board$2, _cont_param$2, _cont$2, _err_cont$2));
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
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS5628State__1(_payload, api$2, board$2, _cont_param$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1137(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._2;
        const before = _State_0._1;
        const _cont_param = _State_0._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg, "deepEqual", [_cont_param, before]);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const before$2 = _State_1._2;
        const root = _State_1._1;
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser23delegation__brief__test8snapshot(root), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1137(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6038State__0(_cont_param$2, before$2, _arg$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6038State__0(_payload, before$2, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _$42$for_2 = _state$2;
        const _err_cont$2 = _$42$for_2._8;
        const _cont$2 = _$42$for_2._7;
        const _bind$4 = _$42$for_2._6;
        const _bind$5 = _$42$for_2._5;
        const before$3 = _$42$for_2._4;
        const board = _$42$for_2._3;
        const api = _$42$for_2._2;
        const root$2 = _$42$for_2._1;
        const _ = _$42$for_2._0;
        if (_ < _bind$4) {
          const extra = _bind$5[_];
          const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
            const _p = () => {
              const _p$2 = "delegation-brief";
              return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$2, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23delegation__brief__test7request.val, [board, extra])]);
            };
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "rejects", [_p]);
          }, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$7 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1137(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6038State__3(_cont_param$2, root$2, api, board, before$3, _, _bind$5, _bind$4, _cont$2, _err_cont$2));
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6038State__3(_payload, root$2, api, board, before$3, _, _bind$5, _bind$4, _cont$2, _err_cont$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6038State__1(undefined, root$2, before$3, _cont$2, _err_cont$2);
          continue _L;
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._9;
        const _cont$3 = _State_3._8;
        const _bind$6 = _State_3._7;
        const _bind$7 = _State_3._6;
        const _$2 = _State_3._5;
        const before$4 = _State_3._4;
        const board$2 = _State_3._3;
        const api$2 = _State_3._2;
        const root$3 = _State_3._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6039_2afor__2(_$2 + 1 | 0, root$3, api$2, board$2, before$4, _bind$7, _bind$6, _cont$3, _err_cont$3);
        continue _L;
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._5;
        const _cont$4 = _State_4._4;
        const board$3 = _State_4._3;
        const api$3 = _State_4._2;
        const root$4 = _State_4._1;
        const _cont_param$2 = _State_4._0;
        const _p = "";
        const _tmp$5 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ownerId", _1: _p }], 1));
        const _p$2 = "../a";
        const _tmp$6 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ownerId", _1: _p$2 }], 1));
        const _p$3 = "absent";
        const _tmp$7 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ownerId", _1: _p$3 }], 1));
        const _p$4 = "__proto__";
        const _tmp$8 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ownerId", _1: _p$4 }], 1));
        const _p$5 = "true";
        const _tmp$9 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "includeSourceText", _1: _p$5 }], 1));
        const _tmp$10 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "includeSourceText", _1: _M0FP46vectie8moonproj7browser4host5undef() }], 1));
        const _p$6 = "sha256:stale";
        const _tmp$11 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "executionDigest", _1: _p$6 }], 1));
        const _p$7 = "sha256:stale";
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "packetDigest", _1: _p$7 }], 1))]));
        const _bind$9 = _bind$8.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6039_2afor__2(0, root$4, api$3, board$3, _cont_param$2, _bind$8, _bind$9, _cont$4, _err_cont$4);
        continue _L;
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1138(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const board = _State_1._2;
        const api = _State_1._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _p = () => {
            const _p$2 = "delegation-brief";
            return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$2, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23delegation__brief__test7request.val, [board])]);
          };
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Source plan bytes changed";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "rejects", [_p, _M0FP46vectie8moonproj7browser4host4make(_tmp$4, [_p$2, _p$3])]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1138(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__0(_cont_param));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const base = _State_2._3;
        const board$2 = _State_2._2;
        const api$2 = _State_2._1;
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_2"), "writeFile");
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_4"), "default");
          const _p = "source-plan.json";
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "join", [base, _p]);
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_6"), "json"), [_M0FP46vectie8moonproj7browser23delegation__brief__test4plan.val]);
          const _p$2 = " ";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_tmp$7, _M0FP46vectie8moonproj7browser4host7combine(_tmp$8, _p$2)]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1138(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__1(_cont_param, api$2, board$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__1(_payload, api$2, board$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const file = _State_3._4;
        const base$2 = _State_3._3;
        const board$3 = _State_3._2;
        const api$3 = _State_3._1;
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_2"), "writeFile"), [file, _M0FP46vectie8moonproj7browser23delegation__brief__test7text__a.val]), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1138(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__2(_cont_param, api$3, board$3, base$2, _cont$3, _err_cont$3));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__2(_payload, api$3, board$3, base$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$4 = _State_4._5;
        const file$2 = _State_4._4;
        const base$3 = _State_4._3;
        const board$4 = _State_4._2;
        const api$4 = _State_4._1;
        const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_2"), "rm"), [file$2]), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1138(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__3(_cont_param, api$4, board$4, base$3, file$2, _cont$4, _err_cont$4));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__3(_payload, api$4, board$4, base$3, file$2, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._6;
        const _cont$5 = _State_5._5;
        const file$3 = _State_5._4;
        const base$4 = _State_5._3;
        const board$5 = _State_5._2;
        const api$5 = _State_5._1;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _p = () => {
            const _p$2 = "delegation-brief";
            return _M0FP46vectie8moonproj7browser4host4call(api$5, "act", [_p$2, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23delegation__brief__test7request.val, [board$5])]);
          };
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "symlink";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "rejects", [_p, _M0FP46vectie8moonproj7browser4host4make(_tmp$12, [_p$2, _p$3])]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1138(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__4(_cont_param, api$5, board$5, base$4, file$3, _cont$5, _err_cont$5));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__4(_payload, api$5, board$5, base$4, file$3, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._7;
        const _cont$6 = _State_6._6;
        const outside = _State_6._5;
        const file$4 = _State_6._4;
        const base$5 = _State_6._3;
        const board$6 = _State_6._2;
        const api$6 = _State_6._1;
        const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_2"), "symlink"), [outside, file$4]), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1138(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__5(_cont_param, api$6, board$6, base$5, file$4, _cont$6, _err_cont$6));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__5(_payload, api$6, board$6, base$5, file$4, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._7;
        const _cont$7 = _State_7._6;
        const file$5 = _State_7._5;
        const base$6 = _State_7._4;
        const board$7 = _State_7._3;
        const api$7 = _State_7._2;
        const root = _State_7._1;
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_4"), "default");
          const _p = "outside.md";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "join", [root, _p]);
        });
        let outside$2;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          outside$2 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_2"), "writeFile"), [outside$2, _M0FP46vectie8moonproj7browser23delegation__brief__test7text__a.val]), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1138(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__6(_cont_param, api$7, board$7, base$6, file$5, outside$2, _cont$7, _err_cont$7));
            let _tmp$15;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$11;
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
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$15 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__6(_payload, api$7, board$7, base$6, file$5, outside$2, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._7;
        const _cont$8 = _State_8._6;
        const file$6 = _State_8._5;
        const base$7 = _State_8._4;
        const board$8 = _State_8._3;
        const api$8 = _State_8._2;
        const root$2 = _State_8._1;
        const _bind$11 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$17 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _p = () => {
            const _p$2 = "delegation-brief";
            return _M0FP46vectie8moonproj7browser4host4call(api$8, "act", [_p$2, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23delegation__brief__test7request.val, [board$8])]);
          };
          const _tmp$18 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "ENOENT";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$17, "rejects", [_p, _M0FP46vectie8moonproj7browser4host4make(_tmp$18, [_p$2, _p$3])]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1138(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__7(_cont_param, root$2, api$8, board$8, base$7, file$6, _cont$8, _err_cont$8));
            let _tmp$17;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$17 = _ok._0;
            } else {
              const _err$2 = _bind$12;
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
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$17 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$18 = _tmp$17;
        if (_tmp$18.$tag === 1) {
          const _Some = _tmp$18;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__7(_payload, root$2, api$8, board$8, base$7, file$6, _cont$8, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._7;
        const _cont$9 = _State_9._6;
        const file$7 = _State_9._5;
        const base$8 = _State_9._4;
        const board$9 = _State_9._3;
        const api$9 = _State_9._2;
        const root$3 = _State_9._1;
        const _bind$12 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_2"), "rm"), [file$7]), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1138(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__8(_cont_param, root$3, api$9, board$9, base$8, file$7, _cont$9, _err_cont$9));
            let _tmp$19;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$19 = _ok._0;
            } else {
              const _err$2 = _bind$13;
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
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$19 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__8(_payload, root$3, api$9, board$9, base$8, file$7, _cont$9, _err_cont$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 10: {
        const _State_10 = _state$2;
        const _err_cont$10 = _State_10._8;
        const _cont$10 = _State_10._7;
        const brief = _State_10._6;
        const file$8 = _State_10._5;
        const base$9 = _State_10._4;
        const board$10 = _State_10._3;
        const api$10 = _State_10._2;
        const root$4 = _State_10._1;
        const _bind$13 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$21 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _p = () => {
            const _p$2 = "delegation-brief";
            return _M0FP46vectie8moonproj7browser4host4call(api$10, "act", [_p$2, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23delegation__brief__test7request.val, [board$10]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "packetDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(brief, "content_digest") }], 1))])]);
          };
          const _tmp$22 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "bytes changed";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$21, "rejects", [_p, _M0FP46vectie8moonproj7browser4host4make(_tmp$22, [_p$2, _p$3])]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1138(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__9(_cont_param, root$4, api$10, board$10, base$9, file$8, _cont$10, _err_cont$10));
            let _tmp$21;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _tmp$21 = _ok._0;
            } else {
              const _err$2 = _bind$14;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$22 = _tmp$21;
            if (_tmp$22.$tag === 1) {
              const _Some = _tmp$22;
              const _payload = _Some._0;
              _cont$10(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$10(_err);
        }, _err_cont$10);
        let _tmp$21;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$21 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$22 = _tmp$21;
        if (_tmp$22.$tag === 1) {
          const _Some = _tmp$22;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6678State__9(_payload, root$4, api$10, board$10, base$9, file$8, _cont$10, _err_cont$10);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_11 = _state$2;
        const _err_cont$11 = _State_11._7;
        const _cont$11 = _State_11._6;
        const file$9 = _State_11._5;
        const base$10 = _State_11._4;
        const board$11 = _State_11._3;
        const api$11 = _State_11._2;
        const root$5 = _State_11._1;
        const _cont_param = _State_11._0;
        const _bind$14 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$23 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_2"), "writeFile");
          const _p = "changed";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$23, [file$9, _p]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1138(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6679State__10(_cont_param$2, root$5, api$11, board$11, base$10, file$9, _cont_param, _cont$11, _err_cont$11));
            let _tmp$23;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$23 = _ok._0;
            } else {
              const _err$2 = _bind$15;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$24 = _tmp$23;
            if (_tmp$24.$tag === 1) {
              const _Some = _tmp$24;
              const _payload = _Some._0;
              _cont$11(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$11(_err);
        }, _err_cont$11);
        let _tmp$23;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$23 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$24 = _tmp$23;
        if (_tmp$24.$tag === 1) {
          const _Some = _tmp$24;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6679State__10(_payload, root$5, api$11, board$11, base$10, file$9, _cont_param, _cont$11, _err_cont$11);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1139(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._1;
        const _cont_param = _State_0._0;
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "source"), "tasks"), 0), "owner_id");
        const _p = "a";
        _M0FP46vectie8moonproj7browser4host4call(_arg, "equal", [_tmp$3, _p]);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const capacity = _State_1._4;
        const delegated = _State_1._3;
        const board = _State_1._2;
        const api = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "task_ids");
          const _p$2 = "first";
          const _p$3 = "facts";
          const _p$4 = "writing";
          const _p$5 = "second";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "deepEqual", [_tmp$5, _M0FP46vectie8moonproj7browser4host8sequence([_p$2, _p$3, _p$4, _p$5])]);
        });
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "text");
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Alex \\(a\\) → Bao \\(b\\)";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "match", [_tmp$5, _M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_p$2, _p$3])]);
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "text");
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Coverage while Alex is away";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "match", [_tmp$5, _M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_p$2, _p$3])]);
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "text");
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Specialist integration boundary";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "match", [_tmp$5, _M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_p$2, _p$3])]);
        });
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "text");
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Owner capacity lanes";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "match", [_tmp$5, _M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_p$2, _p$3])]);
        });
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "ok", [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "text"), "includes", [_M0FP46vectie8moonproj7browser4host4prop(delegated, "id")])]));
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "ok", [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "text"), "includes", [_M0FP46vectie8moonproj7browser4host4prop(capacity, "execution_digest")])]));
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "text");
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "No local source files assigned";
          const _p$3 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "match", [_tmp$5, _M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_p$2, _p$3])]);
        });
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "ok", [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "text"), "includes", [_M0FP46vectie8moonproj7browser23delegation__brief__test7text__a.val])]));
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
        const _bind$12 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api, "state", [_M0FP46vectie8moonproj7browser4host4prop(board, "id")]), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1139(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__0(_cont_param$3, _arg$2));
            let _tmp$4;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$4 = _ok._0;
            } else {
              const _err$2 = _bind$13;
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
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$4 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$5 = _tmp$4;
        if (_tmp$5.$tag === 1) {
          const _Some = _tmp$5;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__0(_payload, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const delegated$2 = _State_2._3;
        const board$2 = _State_2._2;
        const api$2 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _bind$13 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "delegation-brief";
          const _tmp$6 = _M0FP46vectie8moonproj7browser23delegation__brief__test7request.val;
          const _p$3 = "b";
          return _M0FP46vectie8moonproj7browser4host4call(api$2, "act", [_p$2, _M0FP46vectie8moonproj7browser4host6invoke(_tmp$6, [_cont_param$3, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ownerId", _1: _p$3 }, { _0: "includeSourceText", _1: true }], 2))])]);
        }, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1139(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__1(_cont_param$4, api$2, board$2, delegated$2, _cont_param$3, _cont$2, _err_cont$2));
            let _tmp$6;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _tmp$6 = _ok._0;
            } else {
              const _err$2 = _bind$14;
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
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$6 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$7 = _tmp$6;
        if (_tmp$7.$tag === 1) {
          const _Some = _tmp$7;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__1(_payload, api$2, board$2, delegated$2, _cont_param$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._4;
        const _cont$3 = _State_3._3;
        const board$3 = _State_3._2;
        const api$3 = _State_3._1;
        const _cont_param$4 = _State_3._0;
        const _bind$14 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "capacity";
          return _M0FP46vectie8moonproj7browser4host4call(api$3, "act", [_p$2, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param$4, "id") }, { _0: "ownerLimits", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "a", _1: 1 }, { _0: "b", _1: 1 }], 2)) }], 2))]);
        }, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1139(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__2(_cont_param$5, api$3, board$3, _cont_param$4, _cont$3, _err_cont$3));
            let _tmp$8;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$8 = _ok._0;
            } else {
              const _err$2 = _bind$15;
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
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$8 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__2(_payload, api$3, board$3, _cont_param$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._4;
        const _cont$4 = _State_4._3;
        const board$4 = _State_4._2;
        const api$4 = _State_4._1;
        const _cont_param$5 = _State_4._0;
        const _bind$15 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "specialists";
          const _tmp$10 = { _0: "id", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param$5, "id") };
          const _p$3 = "second";
          const _tmp$11 = { _0: "taskId", _1: _p$3 };
          const _p$4 = "facts";
          const _p$5 = "writing";
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host8sequence([_p$4, _p$5]);
          const _p$6 = (task_id) => {
            const _tmp$13 = { _0: "task_id", _1: task_id };
            const _tmp$14 = { _0: "name", _1: task_id };
            const _p$7 = "b";
            const _tmp$15 = { _0: "owner_id", _1: _p$7 };
            const _p$8 = "Review contribution";
            const _tmp$16 = { _0: "acceptance_criteria", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$8]) };
            const _p$9 = "Contribution notes";
            return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$14, _tmp$15, _tmp$16, { _0: "required_evidence", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$9]) }], 5));
          };
          return _M0FP46vectie8moonproj7browser4host4call(api$4, "act", [_p$2, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, { _0: "specialists", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "map", [_p$6]) }], 3))]);
        }, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1139(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__3(_cont_param$6, api$4, board$4, _cont$4, _err_cont$4));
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
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__3(_payload, api$4, board$4, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._5;
        const _cont$5 = _State_5._4;
        const change = _State_5._3;
        const board$5 = _State_5._2;
        const api$5 = _State_5._1;
        const _cont_param$6 = _State_5._0;
        const _bind$16 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "owner-handoff";
          return _M0FP46vectie8moonproj7browser4host4call(api$5, "act", [_p$2, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), change, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param$6, "execution_digest") }], 1))])]);
        }, (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1139(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__4(_cont_param$7, api$5, board$5, _cont$5, _err_cont$5));
            let _tmp$12;
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _tmp$12 = _ok._0;
            } else {
              const _err$2 = _bind$17;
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
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$12 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__4(_payload, api$5, board$5, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1140(_state) {
  const _State_0 = _state;
  const m = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(m, "dispose", []));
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
function _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1141(_state) {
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
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const h = _State_1._2;
        const api = _State_1._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _p = "[data-action=\"brief-download\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h, "get", [_p]), "disabled"), true]);
        });
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _p = "[data-brief-source]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h, "get", [_p]), "checked"), false]);
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api, "list", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1141(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__0(_cont_param$2, _arg$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__0(_payload, _arg$2);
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
        const m = _State_2._2;
        const api$2 = _State_2._1;
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(m, "downloads"), "length"), 2]));
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "deepEqual", [_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(m, "downloads"), 0), _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(m, "downloads"), 1)]));
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p = "refresh";
          return _M0FP46vectie8moonproj7browser4host4call(h$2, "click", [_p]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1141(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__1(_cont_param$2, api$2, h$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__1(_payload, api$2, h$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const h$3 = _State_3._4;
        const m$2 = _State_3._3;
        const board = _State_3._2;
        const api$3 = _State_3._1;
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(m$2, "downloads"), "length"), 1]));
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "ok", [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(m$2, "downloads"), 0), "text"), "includes", [_M0FP46vectie8moonproj7browser23delegation__brief__test7text__a.val])]));
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(m$2, "calls"), "at", [-1]), "packetDigest"), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_6"), "sha"), [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(m$2, "downloads"), 0), "text")])]));
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(m$2, "calls"), "at", [-1]), "executionDigest"), _M0FP46vectie8moonproj7browser4host4prop(board, "execution_digest")]));
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p = "brief-download";
          return _M0FP46vectie8moonproj7browser4host4call(h$3, "click", [_p]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1141(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__2(_cont_param$2, api$3, m$2, h$3, _cont$3, _err_cont$3));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__2(_payload, api$3, m$2, h$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$4 = _State_4._5;
        const h$4 = _State_4._4;
        const m$3 = _State_4._3;
        const board$2 = _State_4._2;
        const api$4 = _State_4._1;
        const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(h$4, "host"), "innerHTML");
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "Source text included";
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "match", [_tmp$10, _M0FP46vectie8moonproj7browser4host4make(_tmp$11, [_p, _p$2])]);
        });
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(h$4, "host"), "innerHTML");
          const _p = "&lt;/textarea&gt;&lt;script&gt;";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "ok", [_M0FP46vectie8moonproj7browser4host4call(_tmp$10, "includes", [_p])]);
        });
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p = "brief-download";
          return _M0FP46vectie8moonproj7browser4host4call(h$4, "click", [_p]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1141(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__3(_cont_param$2, api$4, board$2, m$3, h$4, _cont$4, _err_cont$4));
            let _tmp$9;
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$17;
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
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$9 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__3(_payload, api$4, board$2, m$3, h$4, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._6;
        const _cont$5 = _State_5._5;
        const h$5 = _State_5._4;
        const m$4 = _State_5._3;
        const board$3 = _State_5._2;
        const api$5 = _State_5._1;
        const _bind$17 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(m$4, "downloads"), "length"), 0]));
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p = "brief-preview";
          return _M0FP46vectie8moonproj7browser4host4call(h$5, "click", [_p]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$19 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1141(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__4(_cont_param$2, api$5, board$3, m$4, h$5, _cont$5, _err_cont$5));
            let _tmp$11;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$11 = _ok._0;
            } else {
              const _err$2 = _bind$19;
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
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$11 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__4(_payload, api$5, board$3, m$4, h$5, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._6;
        const _cont$6 = _State_6._5;
        const h$6 = _State_6._4;
        const m$5 = _State_6._3;
        const board$4 = _State_6._2;
        const api$6 = _State_6._1;
        const _bind$19 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p = "brief-download";
          return _M0FP46vectie8moonproj7browser4host4call(h$6, "click", [_p]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$20 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1141(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__5(_cont_param$2, api$6, board$4, m$5, h$6, _cont$6, _err_cont$6));
            let _tmp$13;
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _tmp$13 = _ok._0;
            } else {
              const _err$2 = _bind$20;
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
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$13 = _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__5(_payload, api$6, board$4, m$5, h$6, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._6;
        const _cont$7 = _State_7._5;
        const h$7 = _State_7._4;
        const m$6 = _State_7._3;
        const board$5 = _State_7._2;
        const api$7 = _State_7._1;
        const _bind$20 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _p = "[data-action=\"brief-download\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h$7, "get", [_p]), "disabled"), false]);
        });
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(h$7, "host"), "innerHTML");
          const _tmp$17 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "Source text excluded";
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "match", [_tmp$16, _M0FP46vectie8moonproj7browser4host4make(_tmp$17, [_p, _p$2])]);
        });
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p = "[data-action=\"brief-download\"]";
          return _M0FP46vectie8moonproj7browser4host4call(h$7, "get", [_p]);
        });
        let detached;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          detached = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p = "[data-brief-source]";
          return _M0FP46vectie8moonproj7browser4host4call(h$7, "check", [_p]);
        });
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _p = "[data-action=\"brief-download\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h$7, "get", [_p]), "disabled"), true]);
        });
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(detached, "events"), "click", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$26 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1141(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__6(_cont_param$2, api$7, board$5, m$6, h$7, _cont$7, _err_cont$7));
            let _tmp$15;
            if (_bind$26.$tag === 1) {
              const _ok = _bind$26;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$26;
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
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$15 = _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__6(_payload, api$7, board$5, m$6, h$7, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._6;
        const _cont$8 = _State_8._5;
        const h$8 = _State_8._4;
        const m$7 = _State_8._3;
        const board$6 = _State_8._2;
        const api$8 = _State_8._1;
        const _bind$26 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$17 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _p = "[data-action=\"brief-preview\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$17, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h$8, "get", [_p]), "disabled"), true]);
        });
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$17 = _M0FP46vectie8moonproj7browser23delegation__brief__test13select__value.val;
          const _p = "[data-brief-owner]";
          const _p$2 = "a";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$17, [h$8, _p, _p$2]);
        });
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _ok._0;
        } else {
          return _bind$27;
        }
        const _bind$28 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p = "brief-preview";
          return _M0FP46vectie8moonproj7browser4host4call(h$8, "click", [_p]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$29 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1141(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__7(_cont_param$2, api$8, board$6, m$7, h$8, _cont$8, _err_cont$8));
            let _tmp$17;
            if (_bind$29.$tag === 1) {
              const _ok = _bind$29;
              _tmp$17 = _ok._0;
            } else {
              const _err$2 = _bind$29;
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
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$17 = _ok._0;
        } else {
          return _bind$28;
        }
        const _tmp$18 = _tmp$17;
        if (_tmp$18.$tag === 1) {
          const _Some = _tmp$18;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__7(_payload, api$8, board$6, m$7, h$8, _cont$8, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1142(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const html = _State_0._2;
        const disposed = _State_0._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(disposed, "h"), "host"), "innerHTML"), html]));
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(disposed, "downloads"), "length"), 0]));
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const disposed$2 = _State_1._2;
        const finish = _State_1._1;
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser23delegation__brief__test13select__value.val;
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(disposed$2, "h");
          const _p = "[data-brief-owner]";
          const _p$2 = "a";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_tmp$4, _p, _p$2]);
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(disposed$2, "h");
          const _p = "brief-preview";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "click", [_p]);
        });
        let pending;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          pending = _ok._0;
        } else {
          return _bind$6;
        }
        const html$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(disposed$2, "h"), "host"), "innerHTML");
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(disposed$2, "dispose", []));
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(finish.val, []));
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host4wait(() => pending, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1142(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10838State__0(_cont_param, disposed$2, html$2));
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
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10838State__0(_payload, disposed$2, html$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const m = _State_2._3;
        const release = _State_2._2;
        const api = _State_2._1;
        const _cont_param = _State_2._0;
        const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(release.val, []));
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(m, "dispose", []));
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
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
          const _bind$12 = _M0FP46vectie8moonproj7browser4host6reject(_thrown);
          let _tmp$5;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$5 = _ok._0;
          } else {
            return _bind$12;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
        }
        const finish$2 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
          const _p = (resolve) => {
            finish$2.val = resolve;
            finish$2.val;
            return _M0FP46vectie8moonproj7browser4host5undef();
          };
          return _M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_p]);
        });
        let wait_value;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          wait_value = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p = () => wait_value;
          return _M0FP46vectie8moonproj7browser23delegation__brief__test7mounted(api, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "delay", _1: _p }], 1)));
        });
        let disposed$3;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          disposed$3 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP46vectie8moonproj7browser23delegation__brief__test12await__owner(_M0FP46vectie8moonproj7browser4host4prop(disposed$3, "h"), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1142(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10838State__1(_cont_param$2, finish$2, disposed$3, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$15;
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
        let _bind$15;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _bind$15 = _ok._0;
        } else {
          return _bind$14;
        }
        if (_bind$15 === -1) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$15;
          const _payload = _Some;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10838State__1(_payload, finish$2, disposed$3, _cont$2, _err_cont$2);
          continue _L;
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1143(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const h = _State_0._2;
        const m = _State_0._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(m, "downloads"), "length"), 0]));
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _p = "[data-brief-source]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h, "get", [_p]), "checked"), false]);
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
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const old_download = _State_1._3;
        const h$2 = _State_1._2;
        const m$2 = _State_1._1;
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(old_download, "events"), "click", []), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1143(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__0(_cont_param, m$2, h$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__0(_payload, m$2, h$2);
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
        const m$3 = _State_2._1;
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p = "[data-action=\"brief-download\"]";
          return _M0FP46vectie8moonproj7browser4host4call(h$3, "get", [_p]);
        });
        let old_download$2;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          old_download$2 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p = "brief-cancel";
          return _M0FP46vectie8moonproj7browser4host4call(h$3, "click", [_p]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1143(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__1(_cont_param, m$3, h$3, old_download$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__1(_payload, m$3, h$3, old_download$2, _cont$2, _err_cont$2);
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
        const m$4 = _State_3._1;
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _p = "[data-action=\"brief-download\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h$4, "get", [_p]), "disabled"), true]);
        });
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(h$4, "host"), "innerHTML");
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "Owner brief ready to inspect";
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "doesNotMatch", [_tmp$8, _M0FP46vectie8moonproj7browser4host4make(_tmp$9, [_p, _p$2])]);
        });
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p = "brief-preview";
          return _M0FP46vectie8moonproj7browser4host4call(h$4, "click", [_p]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1143(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__2(_cont_param, m$4, h$4, _cont$3, _err_cont$3));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__2(_payload, m$4, h$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$4 = _State_4._5;
        const pending = _State_4._4;
        const h$5 = _State_4._3;
        const m$5 = _State_4._2;
        const release = _State_4._1;
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser23delegation__brief__test13select__value.val;
          const _p = "[data-brief-owner]";
          const _p$2 = "b";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$9, [h$5, _p, _p$2]);
        });
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(release.val, []));
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP46vectie8moonproj7browser4host4wait(() => pending, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1143(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__3(_cont_param, m$5, h$5, _cont$4, _err_cont$4));
            let _tmp$9;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$14;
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
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$9 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__3(_payload, m$5, h$5, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._6;
        const _cont$5 = _State_5._5;
        const pending$2 = _State_5._4;
        const h$6 = _State_5._3;
        const m$6 = _State_5._2;
        const release$2 = _State_5._1;
        const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(m$6, "calls"), "length"), 1]));
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p = "brief-cancel";
          return _M0FP46vectie8moonproj7browser4host4call(h$6, "click", [_p]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1143(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__4(_cont_param, release$2, m$6, h$6, pending$2, _cont$5, _err_cont$5));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__4(_payload, release$2, m$6, h$6, pending$2, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._5;
        const _cont$6 = _State_6._4;
        const h$7 = _State_6._3;
        const m$7 = _State_6._2;
        const release$3 = _State_6._1;
        const _bind$16 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$13 = _M0FP46vectie8moonproj7browser23delegation__brief__test13select__value.val;
          const _p = "[data-brief-owner]";
          const _p$2 = "a";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$13, [h$7, _p, _p$2]);
        });
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p = "[data-action=\"brief-preview\"]";
          return _M0FP46vectie8moonproj7browser4host4call(h$7, "get", [_p]);
        });
        let button;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          button = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(button, "events"), "click", []));
        let pending$3;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          pending$3 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(button, "events"), "click", []), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$20 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1143(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__5(_cont_param, release$3, m$7, h$7, pending$3, _cont$6, _err_cont$6));
            let _tmp$13;
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _tmp$13 = _ok._0;
            } else {
              const _err$2 = _bind$20;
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
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$13 = _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__5(_payload, release$3, m$7, h$7, pending$3, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1144(_state) {
  const _State_0 = _state;
  const m = _State_0._2;
  const release = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(release.val, []));
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(m, "dispose", []));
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
function _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1145(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const m = _State_0._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(m, "downloads"), "length"), 0]));
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(m, "h"), "host"), "innerHTML");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "bytes changed";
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
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(m, "h");
          const _p = "[data-action=\"brief-download\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$4, "get", [_p]), "disabled"), true]);
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const m$2 = _State_1._1;
        const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(m$2, "h");
          const _p = "brief-download";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "click", [_p]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1145(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__0(_cont_param, m$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__0(_payload, m$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const m$3 = _State_2._3;
        const board = _State_2._2;
        const root = _State_2._1;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_2"), "writeFile");
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_4"), "default");
          const _p = "data/deliverables";
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "join", [root, _p, _M0FP46vectie8moonproj7browser4host4prop(board, "id"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(board, "source"), "local_evidence"), "files"), 0), "artifact_ref")]);
          const _p$2 = "tampered";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_tmp$7, _p$2]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1145(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__1(_cont_param, m$3, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__1(_payload, m$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._5;
        const _cont$3 = _State_3._4;
        const m$4 = _State_3._3;
        const board$2 = _State_3._2;
        const root$2 = _State_3._1;
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(m$4, "downloads"), "length"), 0]));
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser23delegation__brief__test13select__value.val;
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(m$4, "h");
          const _p = "[data-brief-owner]";
          const _p$2 = "a";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [_tmp$8, _p, _p$2]);
        });
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(m$4, "h");
          const _p = "brief-preview";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "click", [_p]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1145(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__2(_cont_param, root$2, board$2, m$4, _cont$3, _err_cont$3));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__2(_payload, root$2, board$2, m$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._7;
        const _cont$4 = _State_4._6;
        const pending = _State_4._5;
        const m$5 = _State_4._4;
        const release = _State_4._3;
        const board$3 = _State_4._2;
        const root$3 = _State_4._1;
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(release.val, []));
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP46vectie8moonproj7browser4host4wait(() => pending, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1145(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__3(_cont_param, root$3, board$3, m$5, _cont$4, _err_cont$4));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__3(_payload, root$3, board$3, m$5, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._6;
        const _cont$5 = _State_5._5;
        const m$6 = _State_5._4;
        const release$2 = _State_5._3;
        const board$4 = _State_5._2;
        const root$4 = _State_5._1;
        const _bind$13 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(m$6, "h");
          const _p = "brief-download";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "click", [_p]);
        });
        let pending$2;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          pending$2 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(m$6, "h");
          const _p = "brief-cancel";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "click", [_p]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1145(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__4(_cont_param, root$4, board$4, release$2, m$6, pending$2, _cont$5, _err_cont$5));
            let _tmp$11;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$11 = _ok._0;
            } else {
              const _err$2 = _bind$15;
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
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$11 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__4(_payload, root$4, board$4, release$2, m$6, pending$2, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._6;
        const _cont$6 = _State_6._5;
        const m$7 = _State_6._4;
        const release$3 = _State_6._3;
        const board$5 = _State_6._2;
        const root$5 = _State_6._1;
        const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$13 = _M0FP46vectie8moonproj7browser23delegation__brief__test13select__value.val;
          const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(m$7, "h");
          const _p = "[data-brief-owner]";
          const _p$2 = "a";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$13, [_tmp$14, _p, _p$2]);
        });
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(m$7, "h");
          const _p = "brief-preview";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$13, "click", [_p]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1145(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__5(_cont_param, root$5, board$5, release$3, m$7, _cont$6, _err_cont$6));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__5(_payload, root$5, board$5, release$3, m$7, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1146(_state) {
  const _State_0 = _state;
  const dispose = _State_0._4;
  const old_revoke = _State_0._3;
  const old_create = _State_0._2;
  const old_document = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(dispose, []));
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _p = _M0FP46vectie8moonproj7browser4host4same(old_document, _M0FP46vectie8moonproj7browser4host5undef());
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p)) {
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Reflect");
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("globalThis");
      const _p$2 = "document";
      return _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "deleteProperty", [_tmp$3, _p$2]);
    });
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  } else {
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(_M0FP46vectie8moonproj7browser4host13global__value("globalThis"), "document", old_document));
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(_M0FP46vectie8moonproj7browser4host13global__value("URL"), "createObjectURL", old_create));
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(_M0FP46vectie8moonproj7browser4host13global__value("URL"), "revokeObjectURL", old_revoke));
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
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
    const _bind$6 = _M0FP46vectie8moonproj7browser4host6reject(_thrown);
    let _tmp$2;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$2 = _ok._0;
    } else {
      return _bind$6;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1147(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "deliverables", _1: _cont_param }], 1))));
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1148(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._3;
        const revoked = _State_0._2;
        const clicks = _State_0._1;
        const _cont_param = _State_0._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg, "ok", [_M0FP46vectie8moonproj7browser4host4call(_cont_param, "includes", [_M0FP46vectie8moonproj7browser23delegation__brief__test7text__a.val])]);
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(clicks, 0), "filename");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "^deliverable-[a-f0-9]{24}-a-[a-f0-9]{12}-brief\\.md$";
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "match", [_tmp$4, _M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_p, _p$2])]);
        });
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(clicks, 0), "href");
          const _p = "blob:local-brief";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "equal", [_tmp$4, _p]);
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _p = "blob:local-brief";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "deepEqual", [revoked, _M0FP46vectie8moonproj7browser4host8sequence([_p])]);
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const revoked$2 = _State_1._3;
        const clicks$2 = _State_1._2;
        const blobs = _State_1._1;
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(blobs, "length"), 1]));
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(blobs, 0), "type");
          const _p = "text/markdown;charset=utf-8";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "equal", [_tmp$4, _p]);
        });
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
        const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host6lookup(blobs, 0), "text", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1148(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__0(_cont_param$2, clicks$2, revoked$2, _arg$2));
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
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__0(_payload, clicks$2, revoked$2, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const revoked$3 = _State_2._3;
        const clicks$3 = _State_2._2;
        const blobs$2 = _State_2._1;
        const _bind$9 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23delegation__brief__test6settle.val, []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1148(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__1(_cont_param$2, blobs$2, clicks$3, revoked$3, _cont$2, _err_cont$2));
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
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__1(_payload, blobs$2, clicks$3, revoked$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const revoked$4 = _State_3._4;
        const clicks$4 = _State_3._3;
        const blobs$3 = _State_3._2;
        const h = _State_3._1;
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p = "brief-download";
          return _M0FP46vectie8moonproj7browser4host4call(h, "click", [_p]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1148(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__2(_cont_param$2, blobs$3, clicks$4, revoked$4, _cont$3, _err_cont$3));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__2(_payload, blobs$3, clicks$4, revoked$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$4 = _State_4._5;
        const revoked$5 = _State_4._4;
        const clicks$5 = _State_4._3;
        const blobs$4 = _State_4._2;
        const h$2 = _State_4._1;
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser23delegation__brief__test13select__value.val;
          const _p = "[data-brief-owner]";
          const _p$2 = "a";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$9, [h$2, _p, _p$2]);
        });
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(h$2, "host"), "innerHTML");
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p = "<details open><summary>Prepare an owner delegation brief";
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "match", [_tmp$10, _M0FP46vectie8moonproj7browser4host4make(_tmp$11, [_p, _p$2])]);
        });
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p = "[data-brief-source]";
          return _M0FP46vectie8moonproj7browser4host4call(h$2, "check", [_p]);
        });
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p = "brief-preview";
          return _M0FP46vectie8moonproj7browser4host4call(h$2, "click", [_p]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1148(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__3(_cont_param$2, h$2, blobs$4, clicks$5, revoked$5, _cont$4, _err_cont$4));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__3(_payload, h$2, blobs$4, clicks$5, revoked$5, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1149(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const m = _State_0._2;
        const other = _State_0._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(m, "calls"), "at", [-1]), "id"), _M0FP46vectie8moonproj7browser4host4prop(other, "id")]));
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(m, "calls"), "at", [-1]), "ownerId");
          const _p = "b";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "equal", [_tmp$4, _p]);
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
        const m$2 = _State_1._2;
        const other$2 = _State_1._1;
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(m$2, "h");
          const _p = "brief-download";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "click", [_p]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1149(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__0(_cont_param, other$2, m$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__0(_payload, other$2, m$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _cont$2 = _State_2._3;
        const m$3 = _State_2._2;
        const other$3 = _State_2._1;
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(m$3, "h");
          const _p = "[data-action=\"brief-download\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$6, "get", [_p]), "disabled"), true]);
        });
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(m$3, "downloads"), "length"), 0]));
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(m$3, "h");
          const _p = "brief-preview";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "click", [_p]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1149(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__1(_cont_param, other$3, m$3, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__1(_payload, other$3, m$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._4;
        const _cont$3 = _State_3._3;
        const m$4 = _State_3._2;
        const other$4 = _State_3._1;
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(m$4, "h");
          const _p = "[data-action=\"brief-download\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "get", [_p]);
        });
        let prior;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          prior = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser23delegation__brief__test13select__value.val;
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(m$4, "h");
          const _p = "[data-brief-owner]";
          const _p$2 = "b";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [_tmp$8, _p, _p$2]);
        });
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(prior, "events"), "click", []), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1149(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__2(_cont_param, other$4, m$4, _cont$3, _err_cont$3));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__2(_payload, other$4, m$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._4;
        const _cont$4 = _State_4._3;
        const m$5 = _State_4._2;
        const other$5 = _State_4._1;
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(m$5, "h");
          const _p = "[data-action=\"brief-download\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$10, "get", [_p]), "disabled"), true]);
        });
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(m$5, "downloads"), "length"), 0]));
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(m$5, "h");
          const _p = "[data-brief-source]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$10, "get", [_p]), "checked"), false]);
        });
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser23delegation__brief__test13select__value.val;
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(m$5, "h");
          const _p = "[data-brief-owner]";
          const _p$2 = "a";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$9, [_tmp$10, _p, _p$2]);
        });
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(m$5, "h");
          const _p = "brief-preview";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "click", [_p]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1149(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__3(_cont_param, other$5, m$5, _cont$4, _err_cont$4));
            let _tmp$9;
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$17;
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
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$9 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__3(_payload, other$5, m$5, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._4;
        const _cont$5 = _State_5._3;
        const m$6 = _State_5._2;
        const other$6 = _State_5._1;
        const _bind$17 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(m$6, "h");
          const _p = "[data-brief-owner]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "get", [_p]);
        });
        let stale_owner;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          stale_owner = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(m$6, "h");
          const _p = "[data-action=\"brief-download\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "get", [_p]);
        });
        let stale_download;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          stale_download = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$11 = _M0FP46vectie8moonproj7browser23delegation__brief__test13select__value.val;
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(m$6, "h");
          const _p = "[data-select]";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$11, [_tmp$12, _p, _M0FP46vectie8moonproj7browser4host4prop(other$6, "id")]);
        });
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p = "a";
          return _M0FP46vectie8moonproj7browser4host3put(stale_owner, "value", _p);
        });
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(stale_owner, "events"), "change", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "target", _1: stale_owner }], 1))]));
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(stale_download, "events"), "click", []), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$23 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1149(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__4(_cont_param, other$6, m$6, _cont$5, _err_cont$5));
            let _tmp$11;
            if (_bind$23.$tag === 1) {
              const _ok = _bind$23;
              _tmp$11 = _ok._0;
            } else {
              const _err$2 = _bind$23;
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
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$11 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__4(_payload, other$6, m$6, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._5;
        const _cont$6 = _State_6._4;
        const m$7 = _State_6._3;
        const other$7 = _State_6._2;
        const board = _State_6._1;
        const _bind$23 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$13 = _M0FP46vectie8moonproj7browser23delegation__brief__test13select__value.val;
          const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(m$7, "h");
          const _p = "[data-select]";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$13, [_tmp$14, _p, _M0FP46vectie8moonproj7browser4host4prop(board, "id")]);
        });
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$13 = _M0FP46vectie8moonproj7browser23delegation__brief__test13select__value.val;
          const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(m$7, "h");
          const _p = "[data-brief-owner]";
          const _p$2 = "a";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$13, [_tmp$14, _p, _p$2]);
        });
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(m$7, "h");
          const _p = "brief-preview";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$13, "click", [_p]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$26 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1149(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__5(_cont_param, other$7, m$7, _cont$6, _err_cont$6));
            let _tmp$13;
            if (_bind$26.$tag === 1) {
              const _ok = _bind$26;
              _tmp$13 = _ok._0;
            } else {
              const _err$2 = _bind$26;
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
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$13 = _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__5(_payload, other$7, m$7, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1150(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const m = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(m, "dispose", []));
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser23delegation__brief__test7mounted(api, _M0FP46vectie8moonproj7browser4host5undef()));
        let m$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          m$2 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
          const _bind$6 = _M0FP46vectie8moonproj7browser23delegation__brief__test12await__owner(_M0FP46vectie8moonproj7browser4host4prop(m$2, "h"), (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$7 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1149(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__6(_cont_param$3, board, _cont_param$2, m$2, _cont$2, _err_cont$2));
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
          if (_bind$7 === -1) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          } else {
            const _Some = _bind$7;
            const _payload = _Some;
            return _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1149(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14628State__6(_payload, board, _cont_param$2, m$2, _cont$2, _err_cont$2));
          }
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1150(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14568State__0(_cont_param$3, m$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14568State__0(_payload, m$2);
          continue _L;
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const other_input = _State_2._3;
        const board$2 = _State_2._2;
        const api$2 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p = "create";
          return _M0FP46vectie8moonproj7browser4host4call(api$2, "act", [_p, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), other_input, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param$3, "execution_digest") }], 1))])]);
        }, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1150(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14568State__1(_cont_param$4, api$2, board$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14568State__1(_payload, api$2, board$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser23delegation__brief__test10initialize(bindings) {
  _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, bindings]);
  const _p = "2026-10-13T02:00:00Z";
  _M0FP46vectie8moonproj7browser23delegation__brief__test3now.val = _p;
  const _p$2 = "moonproj.project-plan-artifact.v1";
  const _tmp$2 = { _0: "contract_id", _1: _p$2 };
  const _p$3 = "brief-fixture";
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
  const _p$11 = "a";
  const _tmp$8 = { _0: "owner_id", _1: _p$11 };
  const _p$12 = "Alex";
  const _tmp$9 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "display_name", _1: _p$12 }], 2));
  const _p$13 = "b";
  const _tmp$10 = { _0: "owner_id", _1: _p$13 };
  const _p$14 = "Bao";
  const _tmp$11 = { _0: "owners", _1: _M0FP46vectie8moonproj7browser4host8sequence([_tmp$9, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, { _0: "display_name", _1: _p$14 }], 2))]) };
  const _p$15 = "first";
  const _p$16 = "second";
  const _p$17 = "third";
  const _tmp$12 = _M0FP46vectie8moonproj7browser4host8sequence([_p$15, _p$16, _p$17]);
  const _p$18 = (id, index) => {
    const _tmp$13 = { _0: "task_id", _1: id };
    let _tmp$14;
    const _p$19 = _M0FP46vectie8moonproj7browser4host4same(index, 0);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$19)) {
      const _p$20 = "<script>Source [check](javascript:bad)</script>";
      _tmp$14 = _p$20;
    } else {
      _tmp$14 = id;
    }
    const _tmp$15 = { _0: "name", _1: _tmp$14 };
    let _tmp$16;
    const _p$20 = _M0FP46vectie8moonproj7browser4host4same(index, 1);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$20)) {
      const _p$21 = "b";
      _tmp$16 = _p$21;
    } else {
      const _p$21 = "a";
      _tmp$16 = _p$21;
    }
    const _tmp$17 = { _0: "owner_id", _1: _tmp$16 };
    let _tmp$18;
    const _p$21 = _M0FP46vectie8moonproj7browser4host4same(index, 1);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$21)) {
      const _p$22 = "first";
      _tmp$18 = _M0FP46vectie8moonproj7browser4host8sequence([_p$22]);
    } else {
      _tmp$18 = _M0FP46vectie8moonproj7browser4host8sequence([]);
    }
    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$15, _tmp$17, { _0: "dependencies", _1: _tmp$18 }, { _0: "acceptance_gate_ids", _1: _M0FP46vectie8moonproj7browser4host8sequence([id]) }], 5));
  };
  const _tmp$13 = { _0: "tasks", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "map", [_p$18]) };
  const _p$19 = "first";
  const _p$20 = "second";
  const _p$21 = "third";
  const _tmp$14 = _M0FP46vectie8moonproj7browser4host8sequence([_p$19, _p$20, _p$21]);
  const _p$22 = (id) => {
    const _tmp$15 = { _0: "gate_id", _1: id };
    const _p$23 = "task";
    const _tmp$16 = { _0: "scope_type", _1: _p$23 };
    const _tmp$17 = { _0: "scope_id", _1: id };
    const _p$24 = "Check ";
    const _tmp$18 = { _0: "criteria", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host7combine(_p$24, id)]) };
    const _p$25 = "Evidence ";
    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$16, _tmp$17, _tmp$18, { _0: "required_evidence", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host7combine(_p$25, id)]) }], 5));
  };
  _M0FP46vectie8moonproj7browser23delegation__brief__test4plan.val = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$7, _tmp$11, _tmp$13, { _0: "acceptance_gates", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "map", [_p$22]) }], 7));
  const _p$23 = "﻿Original source\r\n```\n</textarea><script>bad()</script>\n`````\n";
  _M0FP46vectie8moonproj7browser23delegation__brief__test7text__a.val = _p$23;
  const _p$24 = "source.md";
  const _tmp$15 = { _0: "name", _1: _p$24 };
  const _tmp$16 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Buffer"), "from", [_M0FP46vectie8moonproj7browser23delegation__brief__test7text__a.val]);
  const _p$25 = "base64";
  const _tmp$17 = { _0: "content_base64", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$16, "toString", [_p$25]) };
  const _p$26 = "first";
  const _p$27 = "third";
  const _tmp$18 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$17, { _0: "task_ids", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$26, _p$27]) }], 3));
  const _p$28 = "other.md";
  const _tmp$19 = { _0: "name", _1: _p$28 };
  const _tmp$20 = _M0FP46vectie8moonproj7browser4host13global__value("Buffer");
  const _p$29 = "OTHER OWNER SOURCE ONLY";
  const _tmp$21 = _M0FP46vectie8moonproj7browser4host4call(_tmp$20, "from", [_p$29]);
  const _p$30 = "base64";
  const _tmp$22 = { _0: "content_base64", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$21, "toString", [_p$30]) };
  const _p$31 = "second";
  _M0FP46vectie8moonproj7browser23delegation__brief__test15evidence__files.val = _M0FP46vectie8moonproj7browser4host8sequence([_tmp$18, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$19, _tmp$22, { _0: "task_ids", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$31]) }], 3))]);
  const _p$32 = (root) => {
    const _tmp$23 = { _0: "planText", _1: _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_6"), "json"), [_M0FP46vectie8moonproj7browser23delegation__brief__test4plan.val]) };
    const _p$33 = "Compare local sources";
    const _tmp$24 = { _0: "outcome", _1: _p$33 };
    const _tmp$25 = { _0: "workspaceRoot", _1: root };
    const _p$34 = "moongate/private-model";
    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$23, _tmp$24, _tmp$25, { _0: "modelSelector", _1: _p$34 }, { _0: "evidenceFiles", _1: _M0FP46vectie8moonproj7browser23delegation__brief__test15evidence__files.val }], 5));
  };
  _M0FP46vectie8moonproj7browser23delegation__brief__test5input.val = _p$32;
  const _p$33 = (board, arg_1) => {
    const extra = _M0FP46vectie8moonproj7browser4host14default__value(arg_1, () => _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const _tmp$23 = { _0: "id", _1: _M0FP46vectie8moonproj7browser4host4prop(board, "id") };
    const _p$34 = "a";
    return _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$23, { _0: "ownerId", _1: _p$34 }, { _0: "executionDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(board, "execution_digest") }, { _0: "includeSourceText", _1: false }], 4)), extra, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
  };
  _M0FP46vectie8moonproj7browser23delegation__brief__test7request.val = _p$33;
  const _p$34 = (h, selector, value) => {
    const node = _M0FP46vectie8moonproj7browser4host4call(h, "get", [selector]);
    _M0FP46vectie8moonproj7browser4host3put(node, "value", value);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(node, "events"), "change", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "target", _1: node }], 1))]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser23delegation__brief__test13select__value.val = _p$34;
  const _p$35 = () => {
    const _tmp$23 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
    const _p$36 = (resolve) => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("setTimeout"), [resolve, 15]);
    return _M0FP46vectie8moonproj7browser4host4make(_tmp$23, [_p$36]);
  };
  _M0FP46vectie8moonproj7browser23delegation__brief__test6settle.val = _p$35;
  const _tmp$23 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_0"), "default");
  const _p$36 = "owner brief is a readable no-write exact-scope handoff with dependency owners, acceptance and downstream context";
  const _p$37 = () => {
    const _p$38 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const root = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "root");
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
      const options = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "options");
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser23delegation__brief__test8snapshot(root), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1135(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__5(_cont_param, root, api, board, options, _cont, _err_cont));
          let _tmp$24;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$24 = _ok._0;
          } else {
            const _err$2 = _bind$4;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$25 = _tmp$24;
          if (_tmp$25.$tag === 1) {
            const _Some = _tmp$25;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$24;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$24 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$25 = _tmp$24;
      if (_tmp$25.$tag === 1) {
        const _Some = _tmp$25;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1135(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS4668State__5(_payload, root, api, board, options, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    return _M0FP46vectie8moonproj7browser23delegation__brief__test7fixture(_p$38);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$23, [_p$36, _p$37]);
  const _tmp$24 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_0"), "default");
  const _p$38 = "explicit opt-in includes only assigned full source bytes once, safely fenced, and changes packet digest";
  const _p$39 = () => {
    const _p$40 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _p$41 = "delegation-brief";
        return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$41, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23delegation__brief__test7request.val, [board])]);
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1136(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS5628State__2(_cont_param, api, board, _cont, _err_cont));
          let _tmp$25;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$25 = _ok._0;
          } else {
            const _err$2 = _bind$4;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$26 = _tmp$25;
          if (_tmp$26.$tag === 1) {
            const _Some = _tmp$26;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$25;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$25 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$26 = _tmp$25;
      if (_tmp$26.$tag === 1) {
        const _Some = _tmp$26;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1136(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS5628State__2(_payload, api, board, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    return _M0FP46vectie8moonproj7browser23delegation__brief__test7fixture(_p$40);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$24, [_p$38, _p$39]);
  const _tmp$25 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_0"), "default");
  const _p$40 = "invalid owner, missing boolean, stale board and stale packet fail without creating work";
  const _p$41 = () => {
    const _p$42 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const root = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "root");
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser23delegation__brief__test8snapshot(root), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1137(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6038State__4(_cont_param, root, api, board, _cont, _err_cont));
          let _tmp$26;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$26 = _ok._0;
          } else {
            const _err$2 = _bind$4;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$27 = _tmp$26;
          if (_tmp$27.$tag === 1) {
            const _Some = _tmp$27;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$26;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$26 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$27 = _tmp$26;
      if (_tmp$27.$tag === 1) {
        const _Some = _tmp$27;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1137(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6038State__4(_payload, root, api, board, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    return _M0FP46vectie8moonproj7browser23delegation__brief__test7fixture(_p$42);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$25, [_p$40, _p$41]);
  const _tmp$26 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_0"), "default");
  const _p$42 = "export verifies exact native plan and all saved evidence, including reference-only and download requests";
  const _p$43 = () => {
    const _p$44 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const root = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "root");
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$27 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_4"), "default");
        const _p$45 = "data/deliverables";
        return _M0FP46vectie8moonproj7browser4host4call(_tmp$27, "join", [root, _p$45, _M0FP46vectie8moonproj7browser4host4prop(board, "id")]);
      });
      let base;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        base = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_4"), "default"), "join", [base, _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(board, "source"), "local_evidence"), "files"), 0), "artifact_ref")]));
      let file;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        file = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _p$45 = "delegation-brief";
        return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$45, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23delegation__brief__test7request.val, [board])]);
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1138(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6679State__11(_cont_param, root, api, board, base, file, _cont, _err_cont));
          let _tmp$27;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$27 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$28 = _tmp$27;
          if (_tmp$28.$tag === 1) {
            const _Some = _tmp$28;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$27;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$27 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$28 = _tmp$27;
      if (_tmp$28.$tag === 1) {
        const _Some = _tmp$28;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1138(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS6679State__11(_payload, root, api, board, base, file, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    return _M0FP46vectie8moonproj7browser23delegation__brief__test7fixture(_p$44);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$26, [_p$42, _p$43]);
  const _tmp$27 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_0"), "default");
  const _p$44 = "reassigned owner, specialist integration and capacity composition export the current scope and retained provenance";
  const _p$45 = () => {
    const _p$46 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
      const _tmp$28 = { _0: "id", _1: _M0FP46vectie8moonproj7browser4host4prop(board, "id") };
      const _p$47 = "first";
      const _tmp$29 = { _0: "taskId", _1: _p$47 };
      const _p$48 = "b";
      const _tmp$30 = { _0: "ownerId", _1: _p$48 };
      const _p$49 = "Coverage while Alex is away";
      const change = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$28, _tmp$29, _tmp$30, { _0: "reason", _1: _p$49 }], 4));
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _p$50 = "owner-handoff-preview";
        return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$50, change]);
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1139(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__5(_cont_param, api, board, change, _cont, _err_cont));
          let _tmp$31;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$31 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$31 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$32 = _tmp$31;
      if (_tmp$32.$tag === 1) {
        const _Some = _tmp$32;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1139(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS8508State__5(_payload, api, board, change, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    return _M0FP46vectie8moonproj7browser23delegation__brief__test7fixture(_p$46);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$27, [_p$44, _p$45]);
  const _tmp$28 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_0"), "default");
  const _p$46 = "mounted owner selection previews, explicit source opt-in invalidates, and download reverifies exact bytes";
  const _p$47 = () => {
    const _p$48 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser23delegation__brief__test7mounted(api, _M0FP46vectie8moonproj7browser4host5undef()));
      let m;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        m = _ok._0;
      } else {
        return _bind$3;
      }
      const h = _M0FP46vectie8moonproj7browser4host4prop(m, "h");
      const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const _bind$5 = _M0FP46vectie8moonproj7browser23delegation__brief__test12await__owner(h, (_cont_param) => {
          let _err;
          _L: {
            const _bind$6 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1141(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__8(_cont_param, api, board, m, h, _cont$2, _err_cont$2));
            let _tmp$29;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$29 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$30 = _tmp$29;
            if (_tmp$30.$tag === 1) {
              const _Some = _tmp$30;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _bind$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _bind$6 = _ok._0;
        } else {
          return _bind$5;
        }
        if (_bind$6 === -1) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$6;
          const _payload = _Some;
          return _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1141(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9398State__8(_payload, api, board, m, h, _cont$2, _err_cont$2));
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1140(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9358State__0(_cont_param, m));
          let _tmp$29;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$29 = _ok._0;
          } else {
            const _err$2 = _bind$5;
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
        return _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1140(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS9358State__0(_payload, m));
      }
    });
    return _M0FP46vectie8moonproj7browser23delegation__brief__test7fixture(_p$48);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$28, [_p$46, _p$47]);
  const _tmp$29 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_0"), "default");
  const _p$48 = "mounted repeated preview, cancel, stale selection and disposal cannot restore or download a late packet";
  const _p$49 = () => {
    const _p$50 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const release = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$30 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
        const _p$51 = (resolve) => {
          release.val = resolve;
          release.val;
          return _M0FP46vectie8moonproj7browser4host5undef();
        };
        return _M0FP46vectie8moonproj7browser4host4make(_tmp$30, [_p$51]);
      });
      let delayed;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        delayed = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$51 = () => delayed;
        return _M0FP46vectie8moonproj7browser23delegation__brief__test7mounted(api, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "delay", _1: _p$51 }], 1)));
      });
      let m;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        m = _ok._0;
      } else {
        return _bind$4;
      }
      const h = _M0FP46vectie8moonproj7browser4host4prop(m, "h");
      const _bind$5 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const _bind$6 = _M0FP46vectie8moonproj7browser23delegation__brief__test12await__owner(h, (_cont_param) => {
          let _err;
          _L: {
            const _bind$7 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1143(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__6(_cont_param, release, m, h, _cont$2, _err_cont$2));
            let _tmp$30;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$30 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$31 = _tmp$30;
            if (_tmp$31.$tag === 1) {
              const _Some = _tmp$31;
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
        if (_bind$7 === -1) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$7;
          const _payload = _Some;
          return _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1143(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10878State__6(_payload, release, m, h, _cont$2, _err_cont$2));
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1142(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10838State__2(_cont_param, api, release, m, _cont, _err_cont));
          let _tmp$30;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$30 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$31 = _tmp$30;
          if (_tmp$31.$tag === 1) {
            const _Some = _tmp$31;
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
        return _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1142(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS10838State__2(_payload, api, release, m, _cont, _err_cont));
      }
    });
    return _M0FP46vectie8moonproj7browser23delegation__brief__test7fixture(_p$50);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$29, [_p$48, _p$49]);
  const _tmp$30 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_0"), "default");
  const _p$50 = "mounted cancelled download never creates a file and changed saved bytes clear preview with repairable error";
  const _p$51 = () => {
    const _p$52 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const root = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "root");
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
      const release = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$31 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
        const _p$53 = (resolve) => {
          release.val = resolve;
          release.val;
          return _M0FP46vectie8moonproj7browser4host5undef();
        };
        return _M0FP46vectie8moonproj7browser4host4make(_tmp$31, [_p$53]);
      });
      let delayed;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        delayed = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$53 = (body) => _M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(body, "packetDigest")) ? delayed : _M0FP46vectie8moonproj7browser4host5undef();
        return _M0FP46vectie8moonproj7browser23delegation__brief__test7mounted(api, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "delay", _1: _p$53 }], 1)));
      });
      let m;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        m = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const _bind$6 = _M0FP46vectie8moonproj7browser23delegation__brief__test12await__owner(_M0FP46vectie8moonproj7browser4host4prop(m, "h"), (_cont_param) => {
          let _err;
          _L: {
            const _bind$7 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1145(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__6(_cont_param, root, board, release, m, _cont$2, _err_cont$2));
            let _tmp$31;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$31 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$32 = _tmp$31;
            if (_tmp$32.$tag === 1) {
              const _Some = _tmp$32;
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
        if (_bind$7 === -1) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$7;
          const _payload = _Some;
          return _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1145(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12308State__6(_payload, root, board, release, m, _cont$2, _err_cont$2));
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1144(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12268State__0(_cont_param, release, m));
          let _tmp$31;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$31 = _ok._0;
          } else {
            const _err$2 = _bind$6;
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
        return _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1144(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS12268State__0(_payload, release, m));
      }
    });
    return _M0FP46vectie8moonproj7browser23delegation__brief__test7fixture(_p$52);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$30, [_p$50, _p$51]);
  const _tmp$31 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_0"), "default");
  const _p$52 = "actual browser download adapter creates exact UTF-8 Markdown Blob, safe filename and revokes temporary URL";
  const _p$53 = () => {
    const _p$54 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_8"), "harness"), []));
      let h;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        h = _ok._0;
      } else {
        return _bind$3;
      }
      const blobs = _M0FP46vectie8moonproj7browser4host8sequence([]);
      const clicks = _M0FP46vectie8moonproj7browser4host8sequence([]);
      const revoked = _M0FP46vectie8moonproj7browser4host8sequence([]);
      const old_document = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("globalThis"), "document");
      const old_create = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("URL"), "createObjectURL");
      const old_revoke = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("URL"), "revokeObjectURL");
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(_M0FP46vectie8moonproj7browser4host13global__value("globalThis"), "document", _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "createElement", _1: _M0FP46vectie8moonproj7browser4host12wrap__method((_receiver, args_list) => {
        const tag = _M0FP46vectie8moonproj7browser4host4prop(args_list, "0");
        const _tmp$32 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_1"), "default");
        const _p$55 = "a";
        _M0FP46vectie8moonproj7browser4host4call(_tmp$32, "equal", [tag, _p$55]);
        return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "click", _1: _M0FP46vectie8moonproj7browser4host12wrap__method((receiver, _args_list) => {
          _M0FP46vectie8moonproj7browser4host4call(clicks, "push", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "href", _1: _M0FP46vectie8moonproj7browser4host4prop(receiver, "href") }, { _0: "filename", _1: _M0FP46vectie8moonproj7browser4host4prop(receiver, "download") }], 2))]);
          return _M0FP46vectie8moonproj7browser4host5undef();
        }) }], 1));
      }) }], 1))));
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$32 = _M0FP46vectie8moonproj7browser4host13global__value("URL");
        const _p$55 = (blob) => {
          _M0FP46vectie8moonproj7browser4host4call(blobs, "push", [blob]);
          const _p$56 = "blob:local-brief";
          return _p$56;
        };
        return _M0FP46vectie8moonproj7browser4host3put(_tmp$32, "createObjectURL", _p$55);
      });
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$32 = _M0FP46vectie8moonproj7browser4host13global__value("URL");
        const _p$55 = (url) => _M0FP46vectie8moonproj7browser4host4call(revoked, "push", [url]);
        return _M0FP46vectie8moonproj7browser4host3put(_tmp$32, "revokeObjectURL", _p$55);
      });
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _p$55 = (url, options) => _M0FP46vectie8moonproj7browser4host7promise((_cont$2, _err_cont$2) => {
        const _tmp$32 = { _0: "ok", _1: true };
        const _p$56 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont$3, _err_cont$3) => {
          if (_M0FP46vectie8moonproj7browser4host6truthy(options)) {
            const _p$57 = "/";
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host4call(api, "act", [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(url, "split", [_p$57]), "at", [-1]), _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "parse", [_M0FP46vectie8moonproj7browser4host4prop(options, "body")])])));
          } else {
            const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api, "list", []), (_cont_param) => {
              let _err;
              _L: {
                const _bind$8 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1147(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13518State__0(_cont_param));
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
                  _cont$3(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$3(_err);
            }, _err_cont$3);
            let _tmp$33;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$33 = _ok._0;
            } else {
              return _bind$7;
            }
            const _tmp$34 = _tmp$33;
            if (_tmp$34.$tag === 1) {
              const _Some = _tmp$34;
              const _payload = _Some._0;
              return _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1147(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13518State__0(_payload));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          }
        });
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$32, { _0: "json", _1: _p$56 }], 2))));
      });
      const fetcher = _p$55;
      const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_7"), "mountDeliverablePanel"), [_M0FP46vectie8moonproj7browser4host4prop(h, "host"), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: fetcher }], 1))]));
      let dispose;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        dispose = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const _bind$9 = _M0FP46vectie8moonproj7browser23delegation__brief__test12await__owner(h, (_cont_param) => {
          let _err;
          _L: {
            const _bind$10 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1148(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__4(_cont_param, h, blobs, clicks, revoked, _cont$2, _err_cont$2));
            let _tmp$32;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$32 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$33 = _tmp$32;
            if (_tmp$33.$tag === 1) {
              const _Some = _tmp$33;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _bind$10;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _bind$10 = _ok._0;
        } else {
          return _bind$9;
        }
        if (_bind$10 === -1) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$10;
          const _payload = _Some;
          return _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1148(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13668State__4(_payload, h, blobs, clicks, revoked, _cont$2, _err_cont$2));
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$9 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1146(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13438State__0(_cont_param, old_document, old_create, old_revoke, dispose));
          let _tmp$32;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$32 = _ok._0;
          } else {
            const _err$2 = _bind$9;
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
        return _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1146(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS13438State__0(_payload, old_document, old_create, old_revoke, dispose));
      }
    });
    return _M0FP46vectie8moonproj7browser23delegation__brief__test7fixture(_p$54);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$31, [_p$52, _p$53]);
  const _tmp$32 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23delegation__brief__test13api__bindings, "dependency_0"), "default");
  const _p$54 = "changing board or owner invalidates preview and detached controls cannot export the new selection";
  const _p$55 = () => {
    const _p$56 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
      const root = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "root");
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$33 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        const _tmp$34 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23delegation__brief__test5input.val, [root]);
        const _p$57 = "A different deliverable";
        return _M0FP46vectie8moonproj7browser4host5merge([_tmp$33, _tmp$34, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "outcome", _1: _p$57 }], 1))]);
      });
      let other_input;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        other_input = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _p$57 = "preview";
        return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$57, other_input]);
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1150(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14568State__2(_cont_param, api, board, other_input, _cont, _err_cont));
          let _tmp$33;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$33 = _ok._0;
          } else {
            const _err$2 = _bind$5;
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
      let _tmp$33;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$33 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$34 = _tmp$33;
      if (_tmp$34.$tag === 1) {
        const _Some = _tmp$34;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser23delegation__brief__test10initializeN16_2aasync__driverS1150(new _M0DTP46vectie8moonproj7browser23delegation__brief__test69_24vectie_2fmoonproj_2fbrowser_2fdelegation__brief__test_2einitializeL5StateS14568State__2(_payload, api, board, other_input, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    return _M0FP46vectie8moonproj7browser23delegation__brief__test7fixture(_p$56);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$32, [_p$54, _p$55]);
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}
_M0FP46vectie8moonproj7browser23delegation__brief__test10initialize({meta:import.meta,dependency_0,dependency_1,dependency_2,dependency_3,dependency_4,dependency_5,dependency_6,dependency_7,dependency_8});
