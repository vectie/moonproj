// Generated from browser/deliverable_sources_test by moon run scripts/build_platform.mbtx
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
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3518State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3518State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3518State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3518State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3518State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3518State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3518State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3518State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3318State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3318State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3318State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3318State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3318State__2(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3318State__2.prototype.$tag = 2;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__4(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__5(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__6(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649_2afor__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649_2afor__7.prototype.$tag = 7;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__8.prototype.$tag = 8;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__9.prototype.$tag = 9;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__10(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__10.prototype.$tag = 10;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__11(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__11.prototype.$tag = 11;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__12(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__12.prototype.$tag = 12;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__13(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__13.prototype.$tag = 13;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__14(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__14.prototype.$tag = 14;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__15(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__15.prototype.$tag = 15;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__16(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__16.prototype.$tag = 16;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__17(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__17.prototype.$tag = 17;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__18(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__18.prototype.$tag = 18;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7759_2afor__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7759_2afor__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__3(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__5(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__6(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7759_2afor__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7759_2afor__7.prototype.$tag = 7;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__8.prototype.$tag = 8;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__9(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__9.prototype.$tag = 9;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7759State__10(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7759State__10.prototype.$tag = 10;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7759State__11(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7759State__11.prototype.$tag = 11;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339_2afor__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339_2afor__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339_2afor__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339_2afor__7.prototype.$tag = 7;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__8.prototype.$tag = 8;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__9.prototype.$tag = 9;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__10(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__10.prototype.$tag = 10;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__11(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__11.prototype.$tag = 11;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS93310_2afor__12(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS93310_2afor__12.prototype.$tag = 12;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__13(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__13.prototype.$tag = 13;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__14(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__14.prototype.$tag = 14;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__15(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__15.prototype.$tag = 15;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__16(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
  this._13 = param13;
  this._14 = param14;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__16.prototype.$tag = 16;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS93310_2afor__17(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
  this._16 = param16;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS93310_2afor__17.prototype.$tag = 17;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__18(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__18.prototype.$tag = 18;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__19(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
  this._13 = param13;
  this._14 = param14;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__19.prototype.$tag = 19;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__20(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__20.prototype.$tag = 20;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__21(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__21.prototype.$tag = 21;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__22(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__22.prototype.$tag = 22;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13219_2afor__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13219_2afor__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__5(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__6(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__7.prototype.$tag = 7;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__8.prototype.$tag = 8;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__9.prototype.$tag = 9;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13219State__10(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13219State__10.prototype.$tag = 10;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__3(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__4(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__5(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__6(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__7(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__7.prototype.$tag = 7;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__8(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__8.prototype.$tag = 8;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16638State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16638State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16638State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16638State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16638State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16638State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16638State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16638State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17388State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17388State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17388State__1(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17388State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17388State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17388State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18778State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18778State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18778State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18778State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__5(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4498State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4498State__0.prototype.$tag = 0;
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS14858State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS14858State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS14778State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS14778State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15158State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15158State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16598State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16598State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17348State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17348State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18738State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18738State__0.prototype.$tag = 0;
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
var _M0FP46vectie8moonproj7browser26deliverable__sources__test13select__value = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser26deliverable__sources__test5input = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser26deliverable__sources__test4plan = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP46vectie8moonproj7browser26deliverable__sources__test7propose = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser26deliverable__sources__test4fill = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser26deliverable__sources__test4refs = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser26deliverable__sources__test4body = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser26deliverable__sources__test3now = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP46vectie8moonproj7browser4host6absent = _p;
var _M0FP46vectie8moonproj7browser26deliverable__sources__test5specs = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser26deliverable__sources__test4turn = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser26deliverable__sources__test12local__fetch = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser26deliverable__sources__test5bytes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser26deliverable__sources__test7options = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser26deliverable__sources__test5split = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS414 = 1;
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
function _M0FP46vectie8moonproj7browser4host6spread(items) {
  return _M0FP46vectie8moonproj7browser4host4call(items, "flat", []);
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
function _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS800(_state) {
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
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS800(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS800(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
}
function _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS822(_state) {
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
      const _bind$5 = _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS822(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS822(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_payload));
  }
}
function _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS844(_state) {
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS844(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_cont_param));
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS844(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_cont_param));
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
      return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS844(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS844(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_err));
}
function _M0FP46vectie8moonproj7browser4host6reject(reason) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP46vectie8moonproj7browser4host12BrowserErrorE3Err(new _M0DTPC15error5Error64vectie_2fmoonproj_2fbrowser_2fhost_2eBrowserError_2eBrowserError(reason));
}
function _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixtureN16_2aasync__driverS874(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._8;
        const _cont = _State_1._7;
        const original = _State_1._6;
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
          const _tmp$6 = { _0: "original", _1: original };
          const _tmp$7 = { _0: "config", _1: config };
          const _p$2 = () => {
            const _p$3 = "2026-10-14T00:00:00Z";
            time.val = _p$3;
            time.val;
            return _M0FP46vectie8moonproj7browser4host5undef();
          };
          return _M0FP46vectie8moonproj7browser4host6invoke(run, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, { _0: "tick", _1: _p$2 }], 6))]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixtureN16_2aasync__driverS874(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3518State__0(_cont_param$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3518State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const api$2 = _State_2._5;
        const config$2 = _State_2._4;
        const time$2 = _State_2._3;
        const root$2 = _State_2._2;
        const run$2 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "specialists";
          const _tmp$5 = { _0: "id", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "id") };
          const _p$3 = "draft";
          return _M0FP46vectie8moonproj7browser4host4call(api$2, "act", [_p$2, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "taskId", _1: _p$3 }, { _0: "specialists", _1: _M0FP46vectie8moonproj7browser26deliverable__sources__test5specs.val }], 3))]);
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixtureN16_2aasync__driverS874(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3518State__1(_cont_param$3, run$2, root$2, time$2, config$2, api$2, _cont_param$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3518State__1(_payload, run$2, root$2, time$2, config$2, api$2, _cont_param$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._8;
        const _cont$3 = _State_3._7;
        const value = _State_3._6;
        const api$3 = _State_3._5;
        const config$3 = _State_3._4;
        const time$3 = _State_3._3;
        const root$3 = _State_3._2;
        const run$3 = _State_3._1;
        const _cont_param$3 = _State_3._0;
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "create";
          return _M0FP46vectie8moonproj7browser4host4call(api$3, "act", [_p$2, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), value, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param$3, "execution_digest") }], 1))])]);
        }, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixtureN16_2aasync__driverS874(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3518State__2(_cont_param$4, run$3, root$3, time$3, config$3, api$3, _cont$3, _err_cont$3));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3518State__2(_payload, run$3, root$3, time$3, config$3, api$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixtureN16_2aasync__driverS875(_state) {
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
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "rm"), [root, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }, { _0: "force", _1: true }], 2))]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixtureN16_2aasync__driverS875(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3318State__0(_cont_param$2, _cont_param));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3318State__0(_payload, _cont_param);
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
        const time = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser26deliverable__sources__test3now.val);
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default");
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
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_7"), "createDeliverableHost"), [config]));
        let api;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          api = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$3, _err_cont$3) => {
          const value = _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser26deliverable__sources__test7options.val, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspaceRoot", _1: _cont_param$2 }], 1))]);
          const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _p$2 = "preview";
            return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$2, value]);
          }, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$8 = _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixtureN16_2aasync__driverS874(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3518State__3(_cont_param$3, run, _cont_param$2, time, config, api, value, _cont$3, _err_cont$3));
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
            return _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixtureN16_2aasync__driverS874(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3518State__3(_payload, run, _cont_param$2, time, config, api, value, _cont$3, _err_cont$3));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixtureN16_2aasync__driverS875(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3318State__1(_cont_param$3, _cont_param$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3318State__1(_payload, _cont_param$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixture(run) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "mkdtemp");
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default");
      const _tmp$4 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_3"), "default"), "tmpdir", []);
      const _p$2 = "moonproj-sources-";
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "join", [_tmp$4, _p$2])]);
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixtureN16_2aasync__driverS875(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3318State__2(_cont_param, run, _cont, _err_cont));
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
      return _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixtureN16_2aasync__driverS875(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test69_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2efixtureL5StateS3318State__2(_payload, run, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}
function _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS991(_state) {
  const _State_0 = _state;
  const names = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "compileDeliverable");
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$4 = _M0FP46vectie8moonproj7browser26deliverable__sources__test7options.val;
    const _p$2 = (name, index) => {
      const _tmp$5 = { _0: "name", _1: name };
      const _tmp$6 = _M0FP46vectie8moonproj7browser4host6lookup(_cont_param, index);
      const _p$3 = "base64";
      const _tmp$7 = { _0: "content_base64", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "toString", [_p$3]) };
      const _p$4 = "draft";
      return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$7, { _0: "task_ids", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$4]) }], 3));
    };
    return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [_M0FP46vectie8moonproj7browser4host5merge([_tmp$3, _tmp$4, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "evidenceFiles", _1: _M0FP46vectie8moonproj7browser4host4call(names, "map", [_p$2]) }], 1))])]);
  });
  let original;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    original = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test5split.val, [original]));
  let delegated;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    delegated = _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test7propose.val, [delegated]));
  let first;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    first = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser26deliverable__sources__test7propose.val;
    const _p$2 = "alternatives";
    const _tmp$3 = { _0: "taskId", _1: _p$2 };
    const _tmp$4 = { _0: "artifactRefs", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4refs.val, [first]), 1)]) };
    const _p$3 = "Compare the supplied alternatives";
    return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [first, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "reason", _1: _p$3 }], 3))]);
  });
  let child;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    child = _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "source"), "local_evidence"), "files");
    const _p$2 = (file) => _M0FP46vectie8moonproj7browser4host4prop(file, "task_ids");
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "map", [_p$2]);
    const _p$3 = "facts";
    const _p$4 = "draft";
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host8sequence([_p$3, _p$4]);
    const _p$5 = "alternatives";
    const _p$6 = "draft";
    return _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "deepEqual", [_tmp$4, _M0FP46vectie8moonproj7browser4host8sequence([_tmp$5, _M0FP46vectie8moonproj7browser4host8sequence([_p$5, _p$6])])]);
  });
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_6"), "delegationBrief");
    const _tmp$3 = { _0: "handoff", _1: child };
    const _p$2 = "b";
    const _tmp$4 = { _0: "ownerId", _1: _p$2 };
    const _tmp$5 = { _0: "executionDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(child, "execution_digest") };
    const _tmp$6 = { _0: "includeSourceText", _1: true };
    const _tmp$7 = _M0FP46vectie8moonproj7browser4host13global__value("Map");
    const _tmp$8 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4refs.val, [child]);
    const _p$3 = (ref_value, index) => _M0FP46vectie8moonproj7browser4host8sequence([ref_value, _M0FP46vectie8moonproj7browser4host6lookup(_cont_param, index)]);
    return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, { _0: "evidenceBytes", _1: _M0FP46vectie8moonproj7browser4host4make(_tmp$7, [_M0FP46vectie8moonproj7browser4host4call(_tmp$8, "map", [_p$3])]) }], 5))]);
  });
  let brief;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    brief = _ok._0;
  } else {
    return _bind$8;
  }
  const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(brief, "text");
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$2 = "invented demonstration material";
    const _p$3 = "";
    return _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "match", [_tmp$3, _M0FP46vectie8moonproj7browser4host4make(_tmp$4, [_p$2, _p$3])]);
  });
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(brief, "text");
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$2 = "synthetic_setup_assumption";
    const _p$3 = "";
    return _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "match", [_tmp$3, _M0FP46vectie8moonproj7browser4host4make(_tmp$4, [_p$2, _p$3])]);
  });
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _ok._0;
  } else {
    return _bind$10;
  }
  const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(brief, "source_refs"), "length"), 2]));
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _ok._0;
  } else {
    return _bind$11;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS992(_state) {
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
        const restarted = _State_1._2;
        const saved = _State_1._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
          const _p$2 = () => {
            const _p$3 = "prepare";
            return _M0FP46vectie8moonproj7browser4host4call(restarted, "act", [_p$3, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _M0FP46vectie8moonproj7browser4host4prop(saved, "id") }], 1))]);
          };
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$3 = "deliverable_review_file";
          const _p$4 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "rejects", [_p$2, _M0FP46vectie8moonproj7browser4host4make(_tmp$4, [_p$3, _p$4])]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS992(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__0(_cont_param));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const restarted$2 = _State_2._4;
        const saved$2 = _State_2._3;
        const preview = _State_2._2;
        const board = _State_2._1;
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
          const _p$2 = () => {
            const _p$3 = "source-assignment";
            return _M0FP46vectie8moonproj7browser4host4call(restarted$2, "act", [_p$3, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4body.val, [board]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview, "execution_digest") }], 1))])]);
          };
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$3 = "differs";
          const _p$4 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "rejects", [_p$2, _M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_p$3, _p$4])]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS992(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__1(_cont_param, saved$2, restarted$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__1(_payload, saved$2, restarted$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg = _State_3._8;
        const _err_cont$3 = _State_3._7;
        const _cont$3 = _State_3._6;
        const child_file = _State_3._5;
        const restarted$3 = _State_3._4;
        const saved$3 = _State_3._3;
        const preview$2 = _State_3._2;
        const board$2 = _State_3._1;
        const _cont_param = _State_3._0;
        const _tmp$7 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
        const _p$2 = "Local source assignments";
        const _p$3 = "";
        _M0FP46vectie8moonproj7browser4host4call(_arg, "match", [_cont_param, _M0FP46vectie8moonproj7browser4host4make(_tmp$7, [_p$2, _p$3])]);
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "writeFile");
          const _p$4 = "different bytes";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$8, [child_file, _p$4]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS992(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__2(_cont_param$2, board$2, preview$2, saved$3, restarted$3, _cont$3, _err_cont$3));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__2(_payload, board$2, preview$2, saved$3, restarted$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._7;
        const _cont$4 = _State_4._6;
        const child_file$2 = _State_4._5;
        const restarted$4 = _State_4._4;
        const saved$4 = _State_4._3;
        const preview$3 = _State_4._2;
        const board$3 = _State_4._1;
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
        const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "readFile");
          const _p$4 = "utf8";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$10, [child_file$2, _p$4]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS992(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__3(_cont_param$2, board$3, preview$3, saved$4, restarted$4, child_file$2, _cont$4, _err_cont$4, _arg$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__3(_payload, board$3, preview$3, saved$4, restarted$4, child_file$2, _cont$4, _err_cont$4, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._7;
        const _cont$5 = _State_5._6;
        const child_file$3 = _State_5._5;
        const restarted$5 = _State_5._4;
        const saved$5 = _State_5._3;
        const preview$4 = _State_5._2;
        const board$4 = _State_5._1;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$4 = "source-assignment";
          return _M0FP46vectie8moonproj7browser4host4call(restarted$5, "act", [_p$4, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4body.val, [board$4]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview$4, "execution_digest") }], 1))])]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS992(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__4(_cont_param$2, board$4, preview$4, saved$5, restarted$5, child_file$3, _cont$5, _err_cont$5));
            let _tmp$12;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$12 = _ok._0;
            } else {
              const _err$2 = _bind$8;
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
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$12 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__4(_payload, board$4, preview$4, saved$5, restarted$5, child_file$3, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._7;
        const _cont$6 = _State_6._6;
        const restarted$6 = _State_6._5;
        const saved$6 = _State_6._4;
        const preview$5 = _State_6._3;
        const base = _State_6._2;
        const board$5 = _State_6._1;
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default");
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(saved$6, "id");
          const _p$4 = "inputs/facts.json";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "join", [base, _tmp$15, _p$4]);
        });
        let child_file$4;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          child_file$4 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "rm"), [child_file$4]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS992(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__5(_cont_param$2, board$5, preview$5, saved$6, restarted$6, child_file$4, _cont$6, _err_cont$6));
            let _tmp$14;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$14 = _ok._0;
            } else {
              const _err$2 = _bind$10;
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__5(_payload, board$5, preview$5, saved$6, restarted$6, child_file$4, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _$42$for_7 = _state$2;
        const _err_cont$7 = _$42$for_7._9;
        const _cont$7 = _$42$for_7._8;
        const _bind$10 = _$42$for_7._7;
        const _bind$11 = _$42$for_7._6;
        const restarted$7 = _$42$for_7._5;
        const saved$7 = _$42$for_7._4;
        const preview$6 = _$42$for_7._3;
        const base$2 = _$42$for_7._2;
        const board$6 = _$42$for_7._1;
        const _ = _$42$for_7._0;
        if (_ < _bind$10) {
          const ref_value = _bind$11[_];
          const _arg$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
          const _bind$12 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "readFile"), [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default"), "join", [base$2, _M0FP46vectie8moonproj7browser4host4prop(board$6, "id"), ref_value])]), (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$13 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS992(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__9(_cont_param$2, board$6, base$2, preview$6, saved$7, restarted$7, ref_value, _, _bind$11, _bind$10, _cont$7, _err_cont$7, _arg$3));
              let _tmp$16;
              if (_bind$13.$tag === 1) {
                const _ok = _bind$13;
                _tmp$16 = _ok._0;
              } else {
                const _err$2 = _bind$13;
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
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$16 = _ok._0;
          } else {
            return _bind$12;
          }
          const _tmp$17 = _tmp$16;
          if (_tmp$17.$tag === 1) {
            const _Some = _tmp$17;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__9(_payload, board$6, base$2, preview$6, saved$7, restarted$7, ref_value, _, _bind$11, _bind$10, _cont$7, _err_cont$7, _arg$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__6(undefined, board$6, base$2, preview$6, saved$7, restarted$7, _cont$7, _err_cont$7);
          continue _L;
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _cont_param$2 = _State_8._12;
        const _arg$3 = _State_8._11;
        const _err_cont$8 = _State_8._10;
        const _cont$8 = _State_8._9;
        const _bind$12 = _State_8._8;
        const _bind$13 = _State_8._7;
        const _$2 = _State_8._6;
        const restarted$8 = _State_8._5;
        const saved$8 = _State_8._4;
        const preview$7 = _State_8._3;
        const base$3 = _State_8._2;
        const board$7 = _State_8._1;
        const _cont_param$3 = _State_8._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$3, "deepEqual", [_cont_param$2, _cont_param$3]);
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649_2afor__7(_$2 + 1 | 0, board$7, base$3, preview$7, saved$8, restarted$8, _bind$13, _bind$12, _cont$8, _err_cont$8);
        continue _L;
      }
      case 9: {
        const _State_9 = _state$2;
        const _arg$4 = _State_9._12;
        const _err_cont$9 = _State_9._11;
        const _cont$9 = _State_9._10;
        const _bind$14 = _State_9._9;
        const _bind$15 = _State_9._8;
        const _$3 = _State_9._7;
        const ref_value = _State_9._6;
        const restarted$9 = _State_9._5;
        const saved$9 = _State_9._4;
        const preview$8 = _State_9._3;
        const base$4 = _State_9._2;
        const board$8 = _State_9._1;
        const _cont_param$4 = _State_9._0;
        const _bind$16 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "readFile"), [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default"), "join", [base$4, _M0FP46vectie8moonproj7browser4host4prop(saved$9, "id"), ref_value])]), (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS992(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__8(_cont_param$5, board$8, base$4, preview$8, saved$9, restarted$9, _$3, _bind$15, _bind$14, _cont$9, _err_cont$9, _arg$4, _cont_param$4));
            let _tmp$16;
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _tmp$16 = _ok._0;
            } else {
              const _err$2 = _bind$17;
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
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$16 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4648State__8(_payload, board$8, base$4, preview$8, saved$9, restarted$9, _$3, _bind$15, _bind$14, _cont$9, _err_cont$9, _arg$4, _cont_param$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 10: {
        const _State_10 = _state$2;
        const _arg$5 = _State_10._8;
        const _err_cont$10 = _State_10._7;
        const _cont$10 = _State_10._6;
        const restarted$10 = _State_10._5;
        const saved$10 = _State_10._4;
        const preview$9 = _State_10._3;
        const base$5 = _State_10._2;
        const board$9 = _State_10._1;
        const _cont_param$5 = _State_10._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$5, "deepEqual", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$5, "source"), _M0FP46vectie8moonproj7browser4host4prop(board$9, "source")]);
        const _p$4 = "source-plan.json";
        const _tmp$18 = _M0FP46vectie8moonproj7browser4host8sequence([_p$4]);
        const _p$5 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "from", [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4refs.val, [board$9])]);
        const _bind$17 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_tmp$18, _p$5])));
        const _bind$18 = _bind$17.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649_2afor__7(0, board$9, base$5, preview$9, saved$10, restarted$10, _bind$17, _bind$18, _cont$10, _err_cont$10);
        continue _L;
      }
      case 11: {
        const _State_11 = _state$2;
        const _arg$6 = _State_11._8;
        const _err_cont$11 = _State_11._7;
        const _cont$11 = _State_11._6;
        const restarted$11 = _State_11._5;
        const saved$11 = _State_11._4;
        const preview$10 = _State_11._3;
        const base$6 = _State_11._2;
        const board$10 = _State_11._1;
        const _cont_param$6 = _State_11._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$6, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$6, "length"), 3]);
        const _arg$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
        const _bind$19 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(restarted$11, "state", [_M0FP46vectie8moonproj7browser4host4prop(board$10, "id")]), (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$20 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS992(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__10(_cont_param$7, board$10, base$6, preview$10, saved$11, restarted$11, _cont$11, _err_cont$11, _arg$7));
            let _tmp$19;
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _tmp$19 = _ok._0;
            } else {
              const _err$2 = _bind$20;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$20 = _tmp$19;
            if (_tmp$20.$tag === 1) {
              const _Some = _tmp$20;
              const _payload = _Some._0;
              _cont$11(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$11(_err);
        }, _err_cont$11);
        let _tmp$19;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$19 = _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__10(_payload, board$10, base$6, preview$10, saved$11, restarted$11, _cont$11, _err_cont$11, _arg$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 12: {
        const _State_12 = _state$2;
        const _arg$8 = _State_12._8;
        const _err_cont$12 = _State_12._7;
        const _cont$12 = _State_12._6;
        const restarted$12 = _State_12._5;
        const saved$12 = _State_12._4;
        const preview$11 = _State_12._3;
        const base$7 = _State_12._2;
        const board$11 = _State_12._1;
        const _cont_param$7 = _State_12._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$8, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$7, "id"), _M0FP46vectie8moonproj7browser4host4prop(saved$12, "id")]);
        const _arg$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
        const _bind$20 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(restarted$12, "list", []), (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$21 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS992(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__11(_cont_param$8, board$11, base$7, preview$11, saved$12, restarted$12, _cont$12, _err_cont$12, _arg$9));
            let _tmp$21;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _tmp$21 = _ok._0;
            } else {
              const _err$2 = _bind$21;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$22 = _tmp$21;
            if (_tmp$22.$tag === 1) {
              const _Some = _tmp$22;
              const _payload = _Some._0;
              _cont$12(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$12(_err);
        }, _err_cont$12);
        let _tmp$21;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$21 = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$22 = _tmp$21;
        if (_tmp$22.$tag === 1) {
          const _Some = _tmp$22;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__11(_payload, board$11, base$7, preview$11, saved$12, restarted$12, _cont$12, _err_cont$12, _arg$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 13: {
        const _State_13 = _state$2;
        const _err_cont$13 = _State_13._7;
        const _cont$13 = _State_13._6;
        const preview$12 = _State_13._5;
        const base$8 = _State_13._4;
        const tick = _State_13._3;
        const config = _State_13._2;
        const board$12 = _State_13._1;
        const _cont_param$8 = _State_13._0;
        const _bind$21 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(tick, []));
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$23 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
          const _tmp$24 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$8, "status");
          const _p$6 = "awaiting_import";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$23, "equal", [_tmp$24, _p$6]);
        });
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_7"), "createDeliverableHost"), [config]));
        let restarted$13;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          restarted$13 = _ok._0;
        } else {
          return _bind$23;
        }
        const _arg$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
        const _bind$24 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$6 = "source-assignment";
          return _M0FP46vectie8moonproj7browser4host4call(restarted$13, "act", [_p$6, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4body.val, [board$12]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview$12, "execution_digest") }], 1))])]);
        }, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$25 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS992(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__12(_cont_param$9, board$12, base$8, preview$12, _cont_param$8, restarted$13, _cont$13, _err_cont$13, _arg$10));
            let _tmp$23;
            if (_bind$25.$tag === 1) {
              const _ok = _bind$25;
              _tmp$23 = _ok._0;
            } else {
              const _err$2 = _bind$25;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$24 = _tmp$23;
            if (_tmp$24.$tag === 1) {
              const _Some = _tmp$24;
              const _payload = _Some._0;
              _cont$13(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$13(_err);
        }, _err_cont$13);
        let _tmp$23;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$23 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$24 = _tmp$23;
        if (_tmp$24.$tag === 1) {
          const _Some = _tmp$24;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__12(_payload, board$12, base$8, preview$12, _cont_param$8, restarted$13, _cont$13, _err_cont$13, _arg$10);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 14: {
        const _State_14 = _state$2;
        const _err_cont$14 = _State_14._8;
        const _cont$14 = _State_14._7;
        const preview$13 = _State_14._6;
        const base$9 = _State_14._5;
        const tick$2 = _State_14._4;
        const config$2 = _State_14._3;
        const board$13 = _State_14._2;
        const api = _State_14._1;
        const _bind$25 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$6 = "source-assignment";
          return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$6, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4body.val, [board$13]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview$13, "execution_digest") }], 1))])]);
        }, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$26 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS992(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__13(_cont_param$9, board$13, config$2, tick$2, base$9, preview$13, _cont$14, _err_cont$14));
            let _tmp$25;
            if (_bind$26.$tag === 1) {
              const _ok = _bind$26;
              _tmp$25 = _ok._0;
            } else {
              const _err$2 = _bind$26;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$26 = _tmp$25;
            if (_tmp$26.$tag === 1) {
              const _Some = _tmp$26;
              const _payload = _Some._0;
              _cont$14(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$14(_err);
        }, _err_cont$14);
        let _tmp$25;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$25 = _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$26 = _tmp$25;
        if (_tmp$26.$tag === 1) {
          const _Some = _tmp$26;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__13(_payload, board$13, config$2, tick$2, base$9, preview$13, _cont$14, _err_cont$14);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 15: {
        const _State_15 = _state$2;
        const _err_cont$15 = _State_15._8;
        const _cont$15 = _State_15._7;
        const preview$14 = _State_15._6;
        const base$10 = _State_15._5;
        const tick$3 = _State_15._4;
        const config$3 = _State_15._3;
        const board$14 = _State_15._2;
        const api$2 = _State_15._1;
        const _bind$26 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$27 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
          const _p$6 = () => {
            const _p$7 = "source-assignment";
            const _tmp$28 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
            const _tmp$29 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4body.val, [board$14]);
            const _p$8 = "Changed";
            return _M0FP46vectie8moonproj7browser4host4call(api$2, "act", [_p$7, _M0FP46vectie8moonproj7browser4host5merge([_tmp$28, _tmp$29, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "reason", _1: _p$8 }, { _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview$14, "execution_digest") }], 2))])]);
          };
          const _tmp$28 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$7 = "Preview";
          const _p$8 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$27, "rejects", [_p$6, _M0FP46vectie8moonproj7browser4host4make(_tmp$28, [_p$7, _p$8])]);
        }, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$27 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS992(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__14(_cont_param$9, api$2, board$14, config$3, tick$3, base$10, preview$14, _cont$15, _err_cont$15));
            let _tmp$27;
            if (_bind$27.$tag === 1) {
              const _ok = _bind$27;
              _tmp$27 = _ok._0;
            } else {
              const _err$2 = _bind$27;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$28 = _tmp$27;
            if (_tmp$28.$tag === 1) {
              const _Some = _tmp$28;
              const _payload = _Some._0;
              _cont$15(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$15(_err);
        }, _err_cont$15);
        let _tmp$27;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$27 = _ok._0;
        } else {
          return _bind$26;
        }
        const _tmp$28 = _tmp$27;
        if (_tmp$28.$tag === 1) {
          const _Some = _tmp$28;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__14(_payload, api$2, board$14, config$3, tick$3, base$10, preview$14, _cont$15, _err_cont$15);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 16: {
        const _State_16 = _state$2;
        const _arg$11 = _State_16._10;
        const _err_cont$16 = _State_16._9;
        const _cont$16 = _State_16._8;
        const preview$15 = _State_16._7;
        const before = _State_16._6;
        const base$11 = _State_16._5;
        const tick$4 = _State_16._4;
        const config$4 = _State_16._3;
        const board$15 = _State_16._2;
        const api$3 = _State_16._1;
        const _cont_param$9 = _State_16._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$11, "deepEqual", [_M0FP46vectie8moonproj7browser4host4call(_cont_param$9, "sort", []), before]);
        const _bind$27 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$29 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
          const _p$6 = () => {
            const _p$7 = "source-assignment";
            return _M0FP46vectie8moonproj7browser4host4call(api$3, "act", [_p$7, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4body.val, [board$15])]);
          };
          const _tmp$30 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$7 = "Preview";
          const _p$8 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$29, "rejects", [_p$6, _M0FP46vectie8moonproj7browser4host4make(_tmp$30, [_p$7, _p$8])]);
        }, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$28 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS992(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__15(_cont_param$10, api$3, board$15, config$4, tick$4, base$11, preview$15, _cont$16, _err_cont$16));
            let _tmp$29;
            if (_bind$28.$tag === 1) {
              const _ok = _bind$28;
              _tmp$29 = _ok._0;
            } else {
              const _err$2 = _bind$28;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$30 = _tmp$29;
            if (_tmp$30.$tag === 1) {
              const _Some = _tmp$30;
              const _payload = _Some._0;
              _cont$16(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$16(_err);
        }, _err_cont$16);
        let _tmp$29;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$29 = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$30 = _tmp$29;
        if (_tmp$30.$tag === 1) {
          const _Some = _tmp$30;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__15(_payload, api$3, board$15, config$4, tick$4, base$11, preview$15, _cont$16, _err_cont$16);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 17: {
        const _State_17 = _state$2;
        const _err_cont$17 = _State_17._8;
        const _cont$17 = _State_17._7;
        const before$2 = _State_17._6;
        const base$12 = _State_17._5;
        const tick$5 = _State_17._4;
        const config$5 = _State_17._3;
        const board$16 = _State_17._2;
        const api$4 = _State_17._1;
        const _cont_param$10 = _State_17._0;
        const _arg$12 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
        const _bind$28 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "readdir"), [base$12, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }], 1))]), (_cont_param$11) => {
          let _err;
          _L$2: {
            const _bind$29 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS992(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__16(_cont_param$11, api$4, board$16, config$5, tick$5, base$12, before$2, _cont_param$10, _cont$17, _err_cont$17, _arg$12));
            let _tmp$31;
            if (_bind$29.$tag === 1) {
              const _ok = _bind$29;
              _tmp$31 = _ok._0;
            } else {
              const _err$2 = _bind$29;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$32 = _tmp$31;
            if (_tmp$32.$tag === 1) {
              const _Some = _tmp$32;
              const _payload = _Some._0;
              _cont$17(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$17(_err);
        }, _err_cont$17);
        let _tmp$31;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$31 = _ok._0;
        } else {
          return _bind$28;
        }
        const _tmp$32 = _tmp$31;
        if (_tmp$32.$tag === 1) {
          const _Some = _tmp$32;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__16(_payload, api$4, board$16, config$5, tick$5, base$12, before$2, _cont_param$10, _cont$17, _err_cont$17, _arg$12);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_18 = _state$2;
        const _err_cont$18 = _State_18._7;
        const _cont$18 = _State_18._6;
        const base$13 = _State_18._5;
        const tick$6 = _State_18._4;
        const config$6 = _State_18._3;
        const board$17 = _State_18._2;
        const api$5 = _State_18._1;
        const _cont_param$11 = _State_18._0;
        const before$3 = _M0FP46vectie8moonproj7browser4host4call(_cont_param$11, "sort", []);
        const _bind$29 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$6 = "source-assignment-preview";
          return _M0FP46vectie8moonproj7browser4host4call(api$5, "act", [_p$6, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4body.val, [board$17])]);
        }, (_cont_param$12) => {
          let _err;
          _L$2: {
            const _bind$30 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS992(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__17(_cont_param$12, api$5, board$17, config$6, tick$6, base$13, before$3, _cont$18, _err_cont$18));
            let _tmp$33;
            if (_bind$30.$tag === 1) {
              const _ok = _bind$30;
              _tmp$33 = _ok._0;
            } else {
              const _err$2 = _bind$30;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$34 = _tmp$33;
            if (_tmp$34.$tag === 1) {
              const _Some = _tmp$34;
              const _payload = _Some._0;
              _cont$18(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$18(_err);
        }, _err_cont$18);
        let _tmp$33;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$33 = _ok._0;
        } else {
          return _bind$29;
        }
        const _tmp$34 = _tmp$33;
        if (_tmp$34.$tag === 1) {
          const _Some = _tmp$34;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__17(_payload, api$5, board$17, config$6, tick$6, base$13, before$3, _cont$18, _err_cont$18);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS993(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._6;
        const _bind$3 = _$42$for_1._5;
        const _bind$4 = _$42$for_1._4;
        const preview = _$42$for_1._3;
        const request = _$42$for_1._2;
        const api = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$3) {
          const action = _bind$4[_];
          const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
            const _p$2 = () => _M0FP46vectie8moonproj7browser4host4call(api, "act", [action, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), request, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview, "execution_digest") }], 1))])]);
            const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
            const _p$3 = "pending native preparation";
            const _p$4 = "";
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "rejects", [_p$2, _M0FP46vectie8moonproj7browser4host4make(_tmp$4, [_p$3, _p$4])]);
          }, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$6 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS993(_cont, new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__2(_cont_param, api, request, preview, _, _bind$4, _bind$3, _err_cont));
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__2(_payload, api, request, preview, _, _bind$4, _bind$3, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__0(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _bind$5 = _State_2._6;
        const _bind$6 = _State_2._5;
        const _$2 = _State_2._4;
        const preview$2 = _State_2._3;
        const request$2 = _State_2._2;
        const api$2 = _State_2._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7759_2afor__1(_$2 + 1 | 0, api$2, request$2, preview$2, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._4;
        const preview$3 = _State_3._3;
        const request$3 = _State_3._2;
        const api$3 = _State_3._1;
        const _p$2 = "source-assignment-preview";
        const _p$3 = "source-assignment";
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$2, _p$3]));
        const _bind$8 = _bind$7.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7759_2afor__1(0, api$3, request$3, preview$3, _bind$7, _bind$8, _err_cont$3);
        continue _L;
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$2 = _State_4._5;
        const run = _State_4._4;
        const preview$4 = _State_4._3;
        const request$4 = _State_4._2;
        const api$4 = _State_4._1;
        const _bind$9 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "writeFile");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default");
          const _p$4 = "runtime/prepare-intent.json";
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "join", [run, _p$4]);
          const _p$5 = "{}";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_tmp$5, _p$5]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS993(_cont, new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__3(_cont_param, api$4, request$4, preview$4, _err_cont$4));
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
          _err_cont$4(_err);
        }, _err_cont$4);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__3(_payload, api$4, request$4, preview$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._6;
        const _cont$3 = _State_5._5;
        const run$2 = _State_5._4;
        const preview$5 = _State_5._3;
        const request$5 = _State_5._2;
        const api$5 = _State_5._1;
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "mkdir");
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default");
          const _p$4 = "runtime";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_M0FP46vectie8moonproj7browser4host4call(_tmp$6, "join", [run$2, _p$4])]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS993(_cont, new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__4(_cont_param, api$5, request$5, preview$5, run$2, _cont$3, _err_cont$5));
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
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__4(_payload, api$5, request$5, preview$5, run$2, _cont$3, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._7;
        const _cont$4 = _State_6._6;
        const projection = _State_6._5;
        const run$3 = _State_6._4;
        const preview$6 = _State_6._3;
        const request$6 = _State_6._2;
        const api$6 = _State_6._1;
        const _bind$11 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "rm"), [projection]), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS993(_cont, new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__5(_cont_param, api$6, request$6, preview$6, run$3, _cont$4, _err_cont$6));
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
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__5(_payload, api$6, request$6, preview$6, run$3, _cont$4, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _$42$for_7 = _state$2;
        const _err_cont$7 = _$42$for_7._9;
        const _cont$5 = _$42$for_7._8;
        const _bind$12 = _$42$for_7._7;
        const _bind$13 = _$42$for_7._6;
        const projection$2 = _$42$for_7._5;
        const run$4 = _$42$for_7._4;
        const preview$7 = _$42$for_7._3;
        const request$7 = _$42$for_7._2;
        const api$7 = _$42$for_7._1;
        const _$3 = _$42$for_7._0;
        if (_$3 < _bind$12) {
          const action = _bind$13[_$3];
          const _bind$14 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
            const _p$4 = () => _M0FP46vectie8moonproj7browser4host4call(api$7, "act", [action, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), request$7, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview$7, "execution_digest") }], 1))])]);
            const _tmp$10 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
            const _p$5 = "unimported board";
            const _p$6 = "";
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "rejects", [_p$4, _M0FP46vectie8moonproj7browser4host4make(_tmp$10, [_p$5, _p$6])]);
          }, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$15 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS993(_cont, new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__8(_cont_param, api$7, request$7, preview$7, run$4, projection$2, _$3, _bind$13, _bind$12, _cont$5, _err_cont$7));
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
                _cont$5(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$7(_err);
          }, _err_cont$7);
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__8(_payload, api$7, request$7, preview$7, run$4, projection$2, _$3, _bind$13, _bind$12, _cont$5, _err_cont$7);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__6(undefined, api$7, request$7, preview$7, run$4, projection$2, _cont$5, _err_cont$7);
          continue _L;
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._10;
        const _cont$6 = _State_8._9;
        const _bind$14 = _State_8._8;
        const _bind$15 = _State_8._7;
        const _$4 = _State_8._6;
        const projection$3 = _State_8._5;
        const run$5 = _State_8._4;
        const preview$8 = _State_8._3;
        const request$8 = _State_8._2;
        const api$8 = _State_8._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7759_2afor__7(_$4 + 1 | 0, api$8, request$8, preview$8, run$5, projection$3, _bind$15, _bind$14, _cont$6, _err_cont$8);
        continue _L;
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._7;
        const _cont$7 = _State_9._6;
        const projection$4 = _State_9._5;
        const run$6 = _State_9._4;
        const preview$9 = _State_9._3;
        const request$9 = _State_9._2;
        const api$9 = _State_9._1;
        const _p$4 = "source-assignment-preview";
        const _p$5 = "source-assignment";
        const _bind$16 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$4, _p$5]));
        const _bind$17 = _bind$16.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7759_2afor__7(0, api$9, request$9, preview$9, run$6, projection$4, _bind$16, _bind$17, _cont$7, _err_cont$9);
        continue _L;
      }
      case 10: {
        const _State_10 = _state$2;
        const _err_cont$10 = _State_10._7;
        const _cont$8 = _State_10._6;
        const projection$5 = _State_10._5;
        const run$7 = _State_10._4;
        const preview$10 = _State_10._3;
        const request$10 = _State_10._2;
        const api$10 = _State_10._1;
        const _bind$18 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "writeFile");
          const _p$6 = "{}";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$9, [projection$5, _p$6]);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$19 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS993(_cont, new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__9(_cont_param, api$10, request$10, preview$10, run$7, projection$5, _cont$8, _err_cont$10));
            let _tmp$9;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$19;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$10 = _tmp$9;
            if (_tmp$10.$tag === 1) {
              const _Some = _tmp$10;
              const _payload = _Some._0;
              _cont$8(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$10(_err);
        }, _err_cont$10);
        let _tmp$9;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$9 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7758State__9(_payload, api$10, request$10, preview$10, run$7, projection$5, _cont$8, _err_cont$10);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_11 = _state$2;
        const _err_cont$11 = _State_11._6;
        const _cont$9 = _State_11._5;
        const request$11 = _State_11._4;
        const board = _State_11._3;
        const api$11 = _State_11._2;
        const root = _State_11._1;
        const _cont_param = _State_11._0;
        const _bind$19 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default");
          const _p$6 = "data/deliverables";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "join", [root, _p$6, _M0FP46vectie8moonproj7browser4host4prop(board, "id")]);
        });
        let run$8;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          run$8 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default");
          const _p$6 = ".moonsuite/products/moonflow/runs";
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(board, "id");
          const _p$7 = "projection.json";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "join", [run$8, _p$6, _tmp$12, _p$7]);
        });
        let projection$6;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          projection$6 = _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "mkdir"), [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default"), "dirname", [projection$6]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }], 1))]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$22 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS993(_cont, new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7759State__10(_cont_param$2, api$11, request$11, _cont_param, run$8, projection$6, _cont$9, _err_cont$11));
            let _tmp$11;
            if (_bind$22.$tag === 1) {
              const _ok = _bind$22;
              _tmp$11 = _ok._0;
            } else {
              const _err$2 = _bind$22;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$12 = _tmp$11;
            if (_tmp$12.$tag === 1) {
              const _Some = _tmp$12;
              const _payload = _Some._0;
              _cont$9(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$11(_err);
        }, _err_cont$11);
        let _tmp$11;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$11 = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7759State__10(_payload, api$11, request$11, _cont_param, run$8, projection$6, _cont$9, _err_cont$11);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS994(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._1;
        const _cont_param = _State_0._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "length"), 2]);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const base = _State_1._1;
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "readdir"), [base]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS994(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__0(_cont_param$2, _arg$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__0(_payload, _arg$2);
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
        const base$2 = _$42$for_2._4;
        const preview = _$42$for_2._3;
        const request = _$42$for_2._2;
        const api = _$42$for_2._1;
        const _ = _$42$for_2._0;
        if (_ < _bind$4) {
          const action = _bind$5[_];
          const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
            const _p$2 = () => _M0FP46vectie8moonproj7browser4host4call(api, "act", [action, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), request, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview, "execution_digest") }], 1))])]);
            const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
            const _p$3 = "pending native preparation";
            const _p$4 = "";
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "rejects", [_p$2, _M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_p$3, _p$4])]);
          }, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$7 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS994(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__3(_cont_param$2, api, request, preview, base$2, _, _bind$5, _bind$4, _cont$2, _err_cont$2));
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__3(_payload, api, request, preview, base$2, _, _bind$5, _bind$4, _cont$2, _err_cont$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__1(undefined, base$2, _cont$2, _err_cont$2);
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
        const base$3 = _State_3._4;
        const preview$2 = _State_3._3;
        const request$2 = _State_3._2;
        const api$2 = _State_3._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339_2afor__2(_$2 + 1 | 0, api$2, request$2, preview$2, base$3, _bind$7, _bind$6, _cont$3, _err_cont$3);
        continue _L;
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$4 = _State_4._5;
        const base$4 = _State_4._4;
        const preview$3 = _State_4._3;
        const request$3 = _State_4._2;
        const api$3 = _State_4._1;
        const _p$2 = "source-assignment-preview";
        const _p$3 = "source-assignment";
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$2, _p$3]));
        const _bind$9 = _bind$8.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339_2afor__2(0, api$3, request$3, preview$3, base$4, _bind$8, _bind$9, _cont$4, _err_cont$4);
        continue _L;
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._8;
        const _cont$5 = _State_5._7;
        const file = _State_5._6;
        const base$5 = _State_5._5;
        const preview$4 = _State_5._4;
        const request$4 = _State_5._3;
        const api$4 = _State_5._2;
        const root = _State_5._1;
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "symlink");
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default");
          const _p$4 = "missing-native-state";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_M0FP46vectie8moonproj7browser4host4call(_tmp$6, "join", [root, _p$4]), file]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS994(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__4(_cont_param$2, api$4, request$4, preview$4, base$5, _cont$5, _err_cont$5));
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
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__4(_payload, api$4, request$4, preview$4, base$5, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._8;
        const _cont$6 = _State_6._7;
        const file$2 = _State_6._6;
        const base$6 = _State_6._5;
        const preview$5 = _State_6._4;
        const request$5 = _State_6._3;
        const api$5 = _State_6._2;
        const root$2 = _State_6._1;
        const _bind$11 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "rm"), [file$2, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }], 1))]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS994(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__5(_cont_param$2, root$2, api$5, request$5, preview$5, base$6, file$2, _cont$6, _err_cont$6));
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
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__5(_payload, root$2, api$5, request$5, preview$5, base$6, file$2, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _$42$for_7 = _state$2;
        const _err_cont$7 = _$42$for_7._10;
        const _cont$7 = _$42$for_7._9;
        const _bind$12 = _$42$for_7._8;
        const _bind$13 = _$42$for_7._7;
        const file$3 = _$42$for_7._6;
        const base$7 = _$42$for_7._5;
        const preview$6 = _$42$for_7._4;
        const request$6 = _$42$for_7._3;
        const api$6 = _$42$for_7._2;
        const root$3 = _$42$for_7._1;
        const _$3 = _$42$for_7._0;
        if (_$3 < _bind$12) {
          const action = _bind$13[_$3];
          const _bind$14 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
            const _p$4 = () => _M0FP46vectie8moonproj7browser4host4call(api$6, "act", [action, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), request$6, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview$6, "execution_digest") }], 1))])]);
            const _tmp$10 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
            const _p$5 = "pending native preparation";
            const _p$6 = "";
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "rejects", [_p$4, _M0FP46vectie8moonproj7browser4host4make(_tmp$10, [_p$5, _p$6])]);
          }, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$15 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS994(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__8(_cont_param$2, root$3, api$6, request$6, preview$6, base$7, file$3, _$3, _bind$13, _bind$12, _cont$7, _err_cont$7));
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
                _cont$7(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$7(_err);
          }, _err_cont$7);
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__8(_payload, root$3, api$6, request$6, preview$6, base$7, file$3, _$3, _bind$13, _bind$12, _cont$7, _err_cont$7);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__6(undefined, root$3, api$6, request$6, preview$6, base$7, file$3, _cont$7, _err_cont$7);
          continue _L;
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._11;
        const _cont$8 = _State_8._10;
        const _bind$14 = _State_8._9;
        const _bind$15 = _State_8._8;
        const _$4 = _State_8._7;
        const file$4 = _State_8._6;
        const base$8 = _State_8._5;
        const preview$7 = _State_8._4;
        const request$7 = _State_8._3;
        const api$7 = _State_8._2;
        const root$4 = _State_8._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339_2afor__7(_$4 + 1 | 0, root$4, api$7, request$7, preview$7, base$8, file$4, _bind$15, _bind$14, _cont$8, _err_cont$8);
        continue _L;
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._8;
        const _cont$9 = _State_9._7;
        const file$5 = _State_9._6;
        const base$9 = _State_9._5;
        const preview$8 = _State_9._4;
        const request$8 = _State_9._3;
        const api$8 = _State_9._2;
        const root$5 = _State_9._1;
        const _p$4 = "source-assignment-preview";
        const _p$5 = "source-assignment";
        const _bind$16 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$4, _p$5]));
        const _bind$17 = _bind$16.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339_2afor__7(0, root$5, api$8, request$8, preview$8, base$9, file$5, _bind$16, _bind$17, _cont$9, _err_cont$9);
        continue _L;
      }
      case 10: {
        const _State_10 = _state$2;
        const _err_cont$10 = _State_10._8;
        const _cont$10 = _State_10._7;
        const file$6 = _State_10._6;
        const base$10 = _State_10._5;
        const preview$9 = _State_10._4;
        const request$9 = _State_10._3;
        const api$9 = _State_10._2;
        const root$6 = _State_10._1;
        const _bind$18 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "mkdir"), [file$6]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$19 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS994(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__9(_cont_param$2, root$6, api$9, request$9, preview$9, base$10, file$6, _cont$10, _err_cont$10));
            let _tmp$9;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$19;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$10 = _tmp$9;
            if (_tmp$10.$tag === 1) {
              const _Some = _tmp$10;
              const _payload = _Some._0;
              _cont$10(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$10(_err);
        }, _err_cont$10);
        let _tmp$9;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$9 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9338State__9(_payload, root$6, api$9, request$9, preview$9, base$10, file$6, _cont$10, _err_cont$10);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 11: {
        const _State_11 = _state$2;
        const _err_cont$11 = _State_11._8;
        const _cont$11 = _State_11._7;
        const file$7 = _State_11._6;
        const base$11 = _State_11._5;
        const preview$10 = _State_11._4;
        const request$10 = _State_11._3;
        const api$10 = _State_11._2;
        const root$7 = _State_11._1;
        const _bind$19 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "rm"), [file$7]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$20 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS994(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__10(_cont_param$2, root$7, api$10, request$10, preview$10, base$11, file$7, _cont$11, _err_cont$11));
            let _tmp$11;
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _tmp$11 = _ok._0;
            } else {
              const _err$2 = _bind$20;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$12 = _tmp$11;
            if (_tmp$12.$tag === 1) {
              const _Some = _tmp$12;
              const _payload = _Some._0;
              _cont$11(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$11(_err);
        }, _err_cont$11);
        let _tmp$11;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$11 = _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__10(_payload, root$7, api$10, request$10, preview$10, base$11, file$7, _cont$11, _err_cont$11);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 12: {
        const _$42$for_12 = _state$2;
        const _err_cont$12 = _$42$for_12._12;
        const _cont$12 = _$42$for_12._11;
        const _bind$20 = _$42$for_12._10;
        const _bind$21 = _$42$for_12._9;
        const original = _$42$for_12._8;
        const file$8 = _$42$for_12._7;
        const run = _$42$for_12._6;
        const base$12 = _$42$for_12._5;
        const preview$11 = _$42$for_12._4;
        const request$11 = _$42$for_12._3;
        const api$11 = _$42$for_12._2;
        const root$8 = _$42$for_12._1;
        const _$5 = _$42$for_12._0;
        if (_$5 < _bind$20) {
          const content = _bind$21[_$5];
          const _bind$22 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "writeFile"), [file$8, content]), (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$23 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS994(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__19(_cont_param$2, root$8, api$11, request$11, preview$11, base$12, run, file$8, original, content, _$5, _bind$21, _bind$20, _cont$12, _err_cont$12));
              let _tmp$13;
              if (_bind$23.$tag === 1) {
                const _ok = _bind$23;
                _tmp$13 = _ok._0;
              } else {
                const _err$2 = _bind$23;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$14 = _tmp$13;
              if (_tmp$14.$tag === 1) {
                const _Some = _tmp$14;
                const _payload = _Some._0;
                _cont$12(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$12(_err);
          }, _err_cont$12);
          let _tmp$13;
          if (_bind$22.$tag === 1) {
            const _ok = _bind$22;
            _tmp$13 = _ok._0;
          } else {
            return _bind$22;
          }
          const _tmp$14 = _tmp$13;
          if (_tmp$14.$tag === 1) {
            const _Some = _tmp$14;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__19(_payload, root$8, api$11, request$11, preview$11, base$12, run, file$8, original, content, _$5, _bind$21, _bind$20, _cont$12, _err_cont$12);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__11(undefined, root$8, api$11, request$11, preview$11, base$12, file$8, _cont$12, _err_cont$12);
          continue _L;
        }
      }
      case 13: {
        const _State_13 = _state$2;
        const _arg$3 = _State_13._15;
        const _err_cont$13 = _State_13._14;
        const _cont$13 = _State_13._13;
        const _bind$22 = _State_13._12;
        const _bind$23 = _State_13._11;
        const _$6 = _State_13._10;
        const content = _State_13._9;
        const original$2 = _State_13._8;
        const file$9 = _State_13._7;
        const run$2 = _State_13._6;
        const base$13 = _State_13._5;
        const preview$12 = _State_13._4;
        const request$12 = _State_13._3;
        const api$12 = _State_13._2;
        const root$9 = _State_13._1;
        const _cont_param$2 = _State_13._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$3, "equal", [_cont_param$2, content]);
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS93310_2afor__12(_$6 + 1 | 0, root$9, api$12, request$12, preview$12, base$13, run$2, file$9, original$2, _bind$23, _bind$22, _cont$13, _err_cont$13);
        continue _L;
      }
      case 14: {
        const _State_14 = _state$2;
        const _arg$4 = _State_14._15;
        const _err_cont$14 = _State_14._14;
        const _cont$14 = _State_14._13;
        const _bind$24 = _State_14._12;
        const _bind$25 = _State_14._11;
        const _$7 = _State_14._10;
        const content$2 = _State_14._9;
        const original$3 = _State_14._8;
        const file$10 = _State_14._7;
        const run$3 = _State_14._6;
        const base$14 = _State_14._5;
        const preview$13 = _State_14._4;
        const request$13 = _State_14._3;
        const api$13 = _State_14._2;
        const root$10 = _State_14._1;
        const _cont_param$3 = _State_14._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$4, "deepEqual", [_cont_param$3, original$3]);
        const _arg$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
        const _bind$26 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "readFile");
          const _p$6 = "utf8";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$13, [file$10, _p$6]);
        }, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$27 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS994(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__13(_cont_param$4, root$10, api$13, request$13, preview$13, base$14, run$3, file$10, original$3, content$2, _$7, _bind$25, _bind$24, _cont$14, _err_cont$14, _arg$5));
            let _tmp$13;
            if (_bind$27.$tag === 1) {
              const _ok = _bind$27;
              _tmp$13 = _ok._0;
            } else {
              const _err$2 = _bind$27;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$14 = _tmp$13;
            if (_tmp$14.$tag === 1) {
              const _Some = _tmp$14;
              const _payload = _Some._0;
              _cont$14(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$14(_err);
        }, _err_cont$14);
        let _tmp$13;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$13 = _ok._0;
        } else {
          return _bind$26;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__13(_payload, root$10, api$13, request$13, preview$13, base$14, run$3, file$10, original$3, content$2, _$7, _bind$25, _bind$24, _cont$14, _err_cont$14, _arg$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 15: {
        const _State_15 = _state$2;
        const _arg$6 = _State_15._15;
        const _err_cont$15 = _State_15._14;
        const _cont$15 = _State_15._13;
        const _bind$27 = _State_15._12;
        const _bind$28 = _State_15._11;
        const _$8 = _State_15._10;
        const content$3 = _State_15._9;
        const original$4 = _State_15._8;
        const file$11 = _State_15._7;
        const run$4 = _State_15._6;
        const base$15 = _State_15._5;
        const preview$14 = _State_15._4;
        const request$14 = _State_15._3;
        const api$14 = _State_15._2;
        const root$11 = _State_15._1;
        const _cont_param$4 = _State_15._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$6, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$4, "length"), 2]);
        const _arg$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
        const _bind$29 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "readFile");
          const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default");
          const _p$6 = "handoff.json";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$15, [_M0FP46vectie8moonproj7browser4host4call(_tmp$16, "join", [run$4, _p$6])]);
        }, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$30 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS994(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__14(_cont_param$5, root$11, api$14, request$14, preview$14, base$15, run$4, file$11, original$4, content$3, _$8, _bind$28, _bind$27, _cont$15, _err_cont$15, _arg$7));
            let _tmp$15;
            if (_bind$30.$tag === 1) {
              const _ok = _bind$30;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$30;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$16 = _tmp$15;
            if (_tmp$16.$tag === 1) {
              const _Some = _tmp$16;
              const _payload = _Some._0;
              _cont$15(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$15(_err);
        }, _err_cont$15);
        let _tmp$15;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$15 = _ok._0;
        } else {
          return _bind$29;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__14(_payload, root$11, api$14, request$14, preview$14, base$15, run$4, file$11, original$4, content$3, _$8, _bind$28, _bind$27, _cont$15, _err_cont$15, _arg$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 16: {
        const _State_16 = _state$2;
        const _err_cont$16 = _State_16._14;
        const _cont$16 = _State_16._13;
        const _bind$30 = _State_16._12;
        const _bind$31 = _State_16._11;
        const _$9 = _State_16._10;
        const content$4 = _State_16._9;
        const original$5 = _State_16._8;
        const file$12 = _State_16._7;
        const run$5 = _State_16._6;
        const base$16 = _State_16._5;
        const preview$15 = _State_16._4;
        const request$15 = _State_16._3;
        const api$15 = _State_16._2;
        const root$12 = _State_16._1;
        const _arg$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
        const _bind$32 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "readdir"), [base$16]), (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$33 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS994(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__15(_cont_param$5, root$12, api$15, request$15, preview$15, base$16, run$5, file$12, original$5, content$4, _$9, _bind$31, _bind$30, _cont$16, _err_cont$16, _arg$8));
            let _tmp$17;
            if (_bind$33.$tag === 1) {
              const _ok = _bind$33;
              _tmp$17 = _ok._0;
            } else {
              const _err$2 = _bind$33;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$18 = _tmp$17;
            if (_tmp$18.$tag === 1) {
              const _Some = _tmp$18;
              const _payload = _Some._0;
              _cont$16(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$16(_err);
        }, _err_cont$16);
        let _tmp$17;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$17 = _ok._0;
        } else {
          return _bind$32;
        }
        const _tmp$18 = _tmp$17;
        if (_tmp$18.$tag === 1) {
          const _Some = _tmp$18;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__15(_payload, root$12, api$15, request$15, preview$15, base$16, run$5, file$12, original$5, content$4, _$9, _bind$31, _bind$30, _cont$16, _err_cont$16, _arg$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 17: {
        const _$42$for_17 = _state$2;
        const _err_cont$17 = _$42$for_17._16;
        const _cont$17 = _$42$for_17._15;
        const _bind$33 = _$42$for_17._14;
        const _bind$34 = _$42$for_17._13;
        const _bind$35 = _$42$for_17._12;
        const _bind$36 = _$42$for_17._11;
        const _$10 = _$42$for_17._10;
        const content$5 = _$42$for_17._9;
        const original$6 = _$42$for_17._8;
        const file$13 = _$42$for_17._7;
        const run$6 = _$42$for_17._6;
        const base$17 = _$42$for_17._5;
        const preview$16 = _$42$for_17._4;
        const request$16 = _$42$for_17._3;
        const api$16 = _$42$for_17._2;
        const root$13 = _$42$for_17._1;
        const _$11 = _$42$for_17._0;
        if (_$11 < _bind$34) {
          const action = _bind$35[_$11];
          const _bind$37 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$19 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
            const _p$6 = () => _M0FP46vectie8moonproj7browser4host4call(api$16, "act", [action, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), request$16, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview$16, "execution_digest") }], 1))])]);
            const _tmp$20 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
            const _p$7 = "pending native preparation";
            const _p$8 = "";
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$19, "rejects", [_p$6, _M0FP46vectie8moonproj7browser4host4make(_tmp$20, [_p$7, _p$8])]);
          }, (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$38 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS994(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__18(_cont_param$5, root$13, api$16, request$16, preview$16, base$17, run$6, file$13, original$6, content$5, _$10, _bind$36, _$11, _bind$35, _bind$34, _bind$33, _cont$17, _err_cont$17));
              let _tmp$19;
              if (_bind$38.$tag === 1) {
                const _ok = _bind$38;
                _tmp$19 = _ok._0;
              } else {
                const _err$2 = _bind$38;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$20 = _tmp$19;
              if (_tmp$20.$tag === 1) {
                const _Some = _tmp$20;
                const _payload = _Some._0;
                _cont$17(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$17(_err);
          }, _err_cont$17);
          let _tmp$19;
          if (_bind$37.$tag === 1) {
            const _ok = _bind$37;
            _tmp$19 = _ok._0;
          } else {
            return _bind$37;
          }
          const _tmp$20 = _tmp$19;
          if (_tmp$20.$tag === 1) {
            const _Some = _tmp$20;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__18(_payload, root$13, api$16, request$16, preview$16, base$17, run$6, file$13, original$6, content$5, _$10, _bind$36, _$11, _bind$35, _bind$34, _bind$33, _cont$17, _err_cont$17);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__16(undefined, root$13, api$16, request$16, preview$16, base$17, run$6, file$13, original$6, content$5, _$10, _bind$36, _bind$33, _cont$17, _err_cont$17);
          continue _L;
        }
      }
      case 18: {
        const _State_18 = _state$2;
        const _err_cont$18 = _State_18._17;
        const _cont$18 = _State_18._16;
        const _bind$37 = _State_18._15;
        const _bind$38 = _State_18._14;
        const _bind$39 = _State_18._13;
        const _$12 = _State_18._12;
        const _bind$40 = _State_18._11;
        const _$13 = _State_18._10;
        const content$6 = _State_18._9;
        const original$7 = _State_18._8;
        const file$14 = _State_18._7;
        const run$7 = _State_18._6;
        const base$18 = _State_18._5;
        const preview$17 = _State_18._4;
        const request$17 = _State_18._3;
        const api$17 = _State_18._2;
        const root$14 = _State_18._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS93310_2afor__17(_$12 + 1 | 0, root$14, api$17, request$17, preview$17, base$18, run$7, file$14, original$7, content$6, _$13, _bind$40, _bind$39, _bind$38, _bind$37, _cont$18, _err_cont$18);
        continue _L;
      }
      case 19: {
        const _State_19 = _state$2;
        const _err_cont$19 = _State_19._14;
        const _cont$19 = _State_19._13;
        const _bind$41 = _State_19._12;
        const _bind$42 = _State_19._11;
        const _$14 = _State_19._10;
        const content$7 = _State_19._9;
        const original$8 = _State_19._8;
        const file$15 = _State_19._7;
        const run$8 = _State_19._6;
        const base$19 = _State_19._5;
        const preview$18 = _State_19._4;
        const request$18 = _State_19._3;
        const api$18 = _State_19._2;
        const root$15 = _State_19._1;
        const _p$6 = "source-assignment-preview";
        const _p$7 = "source-assignment";
        const _bind$43 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$6, _p$7]));
        const _bind$44 = _bind$43.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS93310_2afor__17(0, root$15, api$18, request$18, preview$18, base$19, run$8, file$15, original$8, content$7, _$14, _bind$42, _bind$43, _bind$44, _bind$41, _cont$19, _err_cont$19);
        continue _L;
      }
      case 20: {
        const _State_20 = _state$2;
        const _err_cont$20 = _State_20._10;
        const _cont$20 = _State_20._9;
        const original$9 = _State_20._8;
        const file$16 = _State_20._7;
        const run$9 = _State_20._6;
        const base$20 = _State_20._5;
        const preview$19 = _State_20._4;
        const request$19 = _State_20._3;
        const api$19 = _State_20._2;
        const root$16 = _State_20._1;
        const _p$8 = "null\n";
        const _p$9 = "false\n";
        const _p$10 = "0\n";
        const _p$11 = "\"\"\n";
        const _p$12 = "";
        const _p$13 = "{broken";
        const _bind$45 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$8, _p$9, _p$10, _p$11, _p$12, _p$13]));
        const _bind$46 = _bind$45.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS93310_2afor__12(0, root$16, api$19, request$19, preview$19, base$20, run$9, file$16, original$9, _bind$45, _bind$46, _cont$20, _err_cont$20);
        continue _L;
      }
      case 21: {
        const _State_21 = _state$2;
        const _err_cont$21 = _State_21._9;
        const _cont$21 = _State_21._8;
        const file$17 = _State_21._7;
        const run$10 = _State_21._6;
        const base$21 = _State_21._5;
        const preview$20 = _State_21._4;
        const request$20 = _State_21._3;
        const api$20 = _State_21._2;
        const root$17 = _State_21._1;
        const _cont_param$5 = _State_21._0;
        const _bind$47 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "mkdir"), [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default"), "dirname", [file$17]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }], 1))]), (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$48 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS994(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__20(_cont_param$6, root$17, api$20, request$20, preview$20, base$21, run$10, file$17, _cont_param$5, _cont$21, _err_cont$21));
            let _tmp$19;
            if (_bind$48.$tag === 1) {
              const _ok = _bind$48;
              _tmp$19 = _ok._0;
            } else {
              const _err$2 = _bind$48;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$20 = _tmp$19;
            if (_tmp$20.$tag === 1) {
              const _Some = _tmp$20;
              const _payload = _Some._0;
              _cont$21(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$21(_err);
        }, _err_cont$21);
        let _tmp$19;
        if (_bind$47.$tag === 1) {
          const _ok = _bind$47;
          _tmp$19 = _ok._0;
        } else {
          return _bind$47;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__20(_payload, root$17, api$20, request$20, preview$20, base$21, run$10, file$17, _cont_param$5, _cont$21, _err_cont$21);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_22 = _state$2;
        const _err_cont$22 = _State_22._7;
        const _cont$22 = _State_22._6;
        const request$21 = _State_22._5;
        const board = _State_22._4;
        const api$21 = _State_22._3;
        const root$18 = _State_22._2;
        const marker = _State_22._1;
        const _cont_param$6 = _State_22._0;
        const _bind$48 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$21 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default");
          const _p$14 = "data/deliverables";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$21, "join", [root$18, _p$14]);
        });
        let base$22;
        if (_bind$48.$tag === 1) {
          const _ok = _bind$48;
          base$22 = _ok._0;
        } else {
          return _bind$48;
        }
        const _bind$49 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default"), "join", [base$22, _M0FP46vectie8moonproj7browser4host4prop(board, "id")]));
        let run$11;
        if (_bind$49.$tag === 1) {
          const _ok = _bind$49;
          run$11 = _ok._0;
        } else {
          return _bind$49;
        }
        let ref_value;
        const _p$14 = "projection";
        const _p$15 = _M0FP46vectie8moonproj7browser4host4same(marker, _p$14);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$15)) {
          const _p$16 = `.moonsuite/products/moonflow/runs/${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(board, "id"))}/projection.json`;
          ref_value = _p$16;
        } else {
          const _p$16 = "runtime/prepare-intent.json";
          ref_value = _p$16;
        }
        const _bind$50 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default"), "join", [run$11, ref_value]));
        let file$18;
        if (_bind$50.$tag === 1) {
          const _ok = _bind$50;
          file$18 = _ok._0;
        } else {
          return _bind$50;
        }
        const _bind$51 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$21 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "readFile");
          const _tmp$22 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default");
          const _p$16 = "handoff.json";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$21, [_M0FP46vectie8moonproj7browser4host4call(_tmp$22, "join", [run$11, _p$16])]);
        }, (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$52 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS994(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__21(_cont_param$7, root$18, api$21, request$21, _cont_param$6, base$22, run$11, file$18, _cont$22, _err_cont$22));
            let _tmp$21;
            if (_bind$52.$tag === 1) {
              const _ok = _bind$52;
              _tmp$21 = _ok._0;
            } else {
              const _err$2 = _bind$52;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$22 = _tmp$21;
            if (_tmp$22.$tag === 1) {
              const _Some = _tmp$22;
              const _payload = _Some._0;
              _cont$22(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$22(_err);
        }, _err_cont$22);
        let _tmp$21;
        if (_bind$51.$tag === 1) {
          const _ok = _bind$51;
          _tmp$21 = _ok._0;
        } else {
          return _bind$51;
        }
        const _tmp$22 = _tmp$21;
        if (_tmp$22.$tag === 1) {
          const _Some = _tmp$22;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__21(_payload, root$18, api$21, request$21, _cont_param$6, base$22, run$11, file$18, _cont$22, _err_cont$22);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS995(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._1;
        const _cont_param = _State_0._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "length"), 2]);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const base = _State_1._1;
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "readdir"), [base]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS995(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__0(_cont_param$2, _arg$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__0(_payload, _arg$2);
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
        const base$2 = _$42$for_2._4;
        const preview = _$42$for_2._3;
        const board = _$42$for_2._2;
        const api = _$42$for_2._1;
        const _ = _$42$for_2._0;
        if (_ < _bind$4) {
          const action = _bind$5[_];
          const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
            const _p$2 = () => _M0FP46vectie8moonproj7browser4host4call(api, "act", [action, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4body.val, [board]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview, "execution_digest") }], 1))])]);
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "rejects", [_p$2]);
          }, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$7 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS995(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__3(_cont_param$2, api, board, preview, base$2, _, _bind$5, _bind$4, _cont$2, _err_cont$2));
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__3(_payload, api, board, preview, base$2, _, _bind$5, _bind$4, _cont$2, _err_cont$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__1(undefined, base$2, _cont$2, _err_cont$2);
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
        const base$3 = _State_3._4;
        const preview$2 = _State_3._3;
        const board$2 = _State_3._2;
        const api$2 = _State_3._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13219_2afor__2(_$2 + 1 | 0, api$2, board$2, preview$2, base$3, _bind$7, _bind$6, _cont$3, _err_cont$3);
        continue _L;
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$4 = _State_4._5;
        const base$4 = _State_4._4;
        const preview$3 = _State_4._3;
        const board$3 = _State_4._2;
        const api$3 = _State_4._1;
        const _p$2 = "source-assignment-preview";
        const _p$3 = "source-assignment";
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$2, _p$3]));
        const _bind$9 = _bind$8.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13219_2afor__2(0, api$3, board$3, preview$3, base$4, _bind$8, _bind$9, _cont$4, _err_cont$4);
        continue _L;
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._6;
        const _cont$5 = _State_5._5;
        const base$5 = _State_5._4;
        const preview$4 = _State_5._3;
        const board$4 = _State_5._2;
        const api$4 = _State_5._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__4(undefined, api$4, board$4, preview$4, base$5, _cont$5, _err_cont$5);
        continue _L;
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._6;
        const _cont$6 = _State_6._5;
        const base$6 = _State_6._4;
        const preview$5 = _State_6._3;
        const board$5 = _State_6._2;
        const api$5 = _State_6._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__4(undefined, api$5, board$5, preview$5, base$6, _cont$6, _err_cont$6);
        continue _L;
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._8;
        const _cont$7 = _State_7._7;
        const other = _State_7._6;
        const file = _State_7._5;
        const base$7 = _State_7._4;
        const preview$6 = _State_7._3;
        const board$6 = _State_7._2;
        const api$6 = _State_7._1;
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "symlink"), [other, file]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS995(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__6(_cont_param$2, api$6, board$6, preview$6, base$7, _cont$7, _err_cont$7));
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
              _cont$7(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__6(_payload, api$6, board$6, preview$6, base$7, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._10;
        const _cont$8 = _State_8._9;
        const content = _State_8._8;
        const file$2 = _State_8._7;
        const base$8 = _State_8._6;
        const preview$7 = _State_8._5;
        const board$7 = _State_8._4;
        const api$7 = _State_8._3;
        const root = _State_8._2;
        const fault = _State_8._1;
        const _p$4 = "symlink";
        const _p$5 = _M0FP46vectie8moonproj7browser4host4same(fault, _p$4);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$5)) {
          const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default");
            const _p$6 = "replacement";
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "join", [root, _p$6]);
          });
          let other$2;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            other$2 = _ok._0;
          } else {
            return _bind$11;
          }
          const _bind$12 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "writeFile"), [other$2, content]), (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$13 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS995(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__7(_cont_param$2, api$7, board$7, preview$7, base$8, file$2, other$2, _cont$8, _err_cont$8));
              let _tmp$7;
              if (_bind$13.$tag === 1) {
                const _ok = _bind$13;
                _tmp$7 = _ok._0;
              } else {
                const _err$2 = _bind$13;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$8 = _tmp$7;
              if (_tmp$8.$tag === 1) {
                const _Some = _tmp$8;
                const _payload = _Some._0;
                _cont$8(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$8(_err);
          }, _err_cont$8);
          let _tmp$7;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$7 = _ok._0;
          } else {
            return _bind$12;
          }
          const _tmp$8 = _tmp$7;
          if (_tmp$8.$tag === 1) {
            const _Some = _tmp$8;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__7(_payload, api$7, board$7, preview$7, base$8, file$2, other$2, _cont$8, _err_cont$8);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__4(undefined, api$7, board$7, preview$7, base$8, _cont$8, _err_cont$8);
          continue _L;
        }
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._9;
        const _cont$9 = _State_9._8;
        const file$3 = _State_9._7;
        const base$9 = _State_9._6;
        const preview$8 = _State_9._5;
        const board$8 = _State_9._4;
        const api$8 = _State_9._3;
        const root$2 = _State_9._2;
        const fault$2 = _State_9._1;
        const _cont_param$2 = _State_9._0;
        const _bind$11 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "rm"), [file$3]), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS995(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__8(_cont_param$3, fault$2, root$2, api$8, board$8, preview$8, base$9, file$3, _cont_param$2, _cont$9, _err_cont$9));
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
              _cont$9(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__8(_payload, fault$2, root$2, api$8, board$8, preview$8, base$9, file$3, _cont_param$2, _cont$9, _err_cont$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_10 = _state$2;
        const _err_cont$10 = _State_10._7;
        const _cont$10 = _State_10._6;
        const board$9 = _State_10._5;
        const api$9 = _State_10._4;
        const root$3 = _State_10._3;
        const fault$3 = _State_10._2;
        const target = _State_10._1;
        const _cont_param$3 = _State_10._0;
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default");
          const _p$6 = "data/deliverables";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "join", [root$3, _p$6]);
        });
        let base$10;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          base$10 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$6 = "source-plan.json";
          const _p$7 = _M0FP46vectie8moonproj7browser4host4same(target, _p$6);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$7)) {
            return target;
          } else {
            const _tmp$9 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4refs.val, [board$9]);
            let _tmp$10;
            const _p$8 = "selected-evidence";
            const _p$9 = _M0FP46vectie8moonproj7browser4host4same(target, _p$8);
            if (_M0FP46vectie8moonproj7browser4host6truthy(_p$9)) {
              _tmp$10 = 0;
            } else {
              _tmp$10 = 1;
            }
            return _M0FP46vectie8moonproj7browser4host6lookup(_tmp$9, _tmp$10);
          }
        });
        let ref_value;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          ref_value = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default"), "join", [base$10, _M0FP46vectie8moonproj7browser4host4prop(board$9, "id"), ref_value]));
        let file$4;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          file$4 = _ok._0;
        } else {
          return _bind$14;
        }
        const _p$6 = "changed";
        const _p$7 = _M0FP46vectie8moonproj7browser4host4same(fault$3, _p$6);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$7)) {
          const _bind$15 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "writeFile");
            const _p$8 = "Changed";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$9, [file$4, _p$8]);
          }, (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$16 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS995(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__5(_cont_param$4, api$9, board$9, _cont_param$3, base$10, _cont$10, _err_cont$10));
              let _tmp$9;
              if (_bind$16.$tag === 1) {
                const _ok = _bind$16;
                _tmp$9 = _ok._0;
              } else {
                const _err$2 = _bind$16;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$10 = _tmp$9;
              if (_tmp$10.$tag === 1) {
                const _Some = _tmp$10;
                const _payload = _Some._0;
                _cont$10(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$10(_err);
          }, _err_cont$10);
          let _tmp$9;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$9 = _ok._0;
          } else {
            return _bind$15;
          }
          const _tmp$10 = _tmp$9;
          if (_tmp$10.$tag === 1) {
            const _Some = _tmp$10;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__5(_payload, api$9, board$9, _cont_param$3, base$10, _cont$10, _err_cont$10);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          const _bind$15 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "readFile"), [file$4]), (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$16 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS995(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__9(_cont_param$4, fault$3, root$3, api$9, board$9, _cont_param$3, base$10, file$4, _cont$10, _err_cont$10));
              let _tmp$9;
              if (_bind$16.$tag === 1) {
                const _ok = _bind$16;
                _tmp$9 = _ok._0;
              } else {
                const _err$2 = _bind$16;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$10 = _tmp$9;
              if (_tmp$10.$tag === 1) {
                const _Some = _tmp$10;
                const _payload = _Some._0;
                _cont$10(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$10(_err);
          }, _err_cont$10);
          let _tmp$9;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$9 = _ok._0;
          } else {
            return _bind$15;
          }
          const _tmp$10 = _tmp$9;
          if (_tmp$10.$tag === 1) {
            const _Some = _tmp$10;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13218State__9(_payload, fault$3, root$3, api$9, board$9, _cont_param$3, base$10, file$4, _cont$10, _err_cont$10);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS996(_state) {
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
function _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS997(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "deliverables", _1: _cont_param }], 1))));
}
function _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS998(_state) {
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
function _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS999(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._2;
        const h = _State_0._1;
        const _cont_param = _State_0._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "length"), 3]);
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(h, "host"), "innerHTML");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Source assignment history";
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
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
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
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api, "list", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS999(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__0(_cont_param$2, h$2, _arg$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__0(_payload, h$2, _arg$2);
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
          const _p$2 = "source-assignment";
          return _M0FP46vectie8moonproj7browser4host4call(h$3, "click", [_p$2]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS999(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__1(_cont_param$2, api$2, h$3, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__1(_payload, api$2, h$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._5;
        const _cont$3 = _State_3._4;
        const h$4 = _State_3._3;
        const board = _State_3._2;
        const api$3 = _State_3._1;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser26deliverable__sources__test13select__value.val;
          const _p$2 = "[data-source-task]";
          const _p$3 = "alternatives";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [h$4, _p$2, _p$3]);
        });
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
          const _p$2 = "[data-action=\"source-assignment\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h$4, "get", [_p$2]), "disabled"), true]);
        });
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4fill.val, [h$4, board]));
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "source-assignment-preview";
          return _M0FP46vectie8moonproj7browser4host4call(h$4, "click", [_p$2]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS999(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__2(_cont_param$2, api$3, h$4, _cont$3, _err_cont$3));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__2(_payload, api$3, h$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._5;
        const _cont$4 = _State_4._4;
        const h$5 = _State_4._3;
        const board$2 = _State_4._2;
        const api$4 = _State_4._1;
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(h$5, "host"), "innerHTML");
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "&lt;script&gt;new reason&lt;\\/script&gt;";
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
          const _p$2 = `[data-source-ref=\"${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4refs.val, [board$2]), 1))}\"]`;
          return _M0FP46vectie8moonproj7browser4host4call(h$5, "check", [_p$2]);
        });
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
          const _p$2 = "[data-action=\"source-assignment\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h$5, "get", [_p$2]), "disabled"), true]);
        });
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "source-assignment-preview";
          return _M0FP46vectie8moonproj7browser4host4call(h$5, "click", [_p$2]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS999(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__3(_cont_param$2, api$4, board$2, h$5, _cont$4, _err_cont$4));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__3(_payload, api$4, board$2, h$5, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _arg$3 = _State_5._6;
        const _err_cont$5 = _State_5._5;
        const _cont$5 = _State_5._4;
        const h$6 = _State_5._3;
        const board$3 = _State_5._2;
        const api$5 = _State_5._1;
        const _cont_param$2 = _State_5._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg$3, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "length"), 2]);
        const _bind$15 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "source-assignment-preview";
          return _M0FP46vectie8moonproj7browser4host4call(h$6, "click", [_p$2]);
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS999(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__4(_cont_param$3, api$5, board$3, h$6, _cont$5, _err_cont$5));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__4(_payload, api$5, board$3, h$6, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._5;
        const _cont$6 = _State_6._4;
        const h$7 = _State_6._3;
        const board$4 = _State_6._2;
        const api$6 = _State_6._1;
        const _arg$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
        const _bind$16 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api$6, "list", []), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS999(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__5(_cont_param$3, api$6, board$4, h$7, _cont$6, _err_cont$6, _arg$4));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__5(_payload, api$6, board$4, h$7, _cont$6, _err_cont$6, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._5;
        const _cont$7 = _State_7._4;
        const h$8 = _State_7._3;
        const board$5 = _State_7._2;
        const api$7 = _State_7._1;
        const _bind$17 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
          const _p$2 = "[data-action=\"source-assignment\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h$8, "get", [_p$2]), "disabled"), false]);
        });
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
          const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(h$8, "host"), "innerHTML");
          const _tmp$17 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$2 = "Added sources: facts.md";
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
          const _p$2 = "[data-action=\"source-assignment\"]";
          return _M0FP46vectie8moonproj7browser4host4call(h$8, "get", [_p$2]);
        });
        let stale_save;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          stale_save = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "sourceReason";
          const _p$3 = "<script>new reason</script>";
          return _M0FP46vectie8moonproj7browser4host4call(h$8, "input", [_p$2, _p$3]);
        });
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(stale_save, "events"), "click", []), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$22 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS999(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__6(_cont_param$3, api$7, board$5, h$8, _cont$7, _err_cont$7));
            let _tmp$15;
            if (_bind$22.$tag === 1) {
              const _ok = _bind$22;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$22;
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
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$15 = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__6(_payload, api$7, board$5, h$8, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._5;
        const _cont$8 = _State_8._4;
        const h$9 = _State_8._3;
        const board$6 = _State_8._2;
        const api$8 = _State_8._1;
        const _bind$22 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$17 = _M0FP46vectie8moonproj7browser26deliverable__sources__test13select__value.val;
          const _p$2 = "[data-select]";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$17, [h$9, _p$2, _M0FP46vectie8moonproj7browser4host4prop(board$6, "id")]);
        });
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4fill.val, [h$9, board$6]));
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "source-assignment-preview";
          return _M0FP46vectie8moonproj7browser4host4call(h$9, "click", [_p$2]);
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$25 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS999(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__7(_cont_param$3, api$8, board$6, h$9, _cont$8, _err_cont$8));
            let _tmp$17;
            if (_bind$25.$tag === 1) {
              const _ok = _bind$25;
              _tmp$17 = _ok._0;
            } else {
              const _err$2 = _bind$25;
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
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$17 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$18 = _tmp$17;
        if (_tmp$18.$tag === 1) {
          const _Some = _tmp$18;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__7(_payload, api$8, board$6, h$9, _cont$8, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1000(_state) {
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
function _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1001(_state) {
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
        const stale_file = _State_1._3;
        const h = _State_1._2;
        const api = _State_1._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(stale_file, "checked", false));
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(stale_file, "events"), "change", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "target", _1: stale_file }], 1))]));
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
          const _p$2 = "[data-action=\"source-assignment\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h, "get", [_p$2]), "disabled"), true]);
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
        const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api, "list", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1001(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16638State__0(_cont_param$2, _arg$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16638State__0(_payload, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const h$2 = _State_2._4;
        const original = _State_2._3;
        const board = _State_2._2;
        const api$2 = _State_2._1;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "[data-action=\"source-assignment\"]";
          return _M0FP46vectie8moonproj7browser4host4call(h$2, "get", [_p$2]);
        });
        let stale_save;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          stale_save = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = `[data-source-ref=\"${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4refs.val, [board]), 0))}\"]`;
          return _M0FP46vectie8moonproj7browser4host4call(h$2, "get", [_p$2]);
        });
        let stale_file$2;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          stale_file$2 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser26deliverable__sources__test13select__value.val;
          const _p$2 = "[data-select]";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [h$2, _p$2, _M0FP46vectie8moonproj7browser4host4prop(original, "id")]);
        });
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(stale_save, "events"), "click", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1001(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16638State__1(_cont_param$2, api$2, h$2, stale_file$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16638State__1(_payload, api$2, h$2, stale_file$2, _cont$2, _err_cont$2);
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
        const original$2 = _State_3._3;
        const board$2 = _State_3._2;
        const api$3 = _State_3._1;
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser26deliverable__sources__test13select__value.val;
          const _p$2 = "[data-select]";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [h$3, _p$2, _M0FP46vectie8moonproj7browser4host4prop(board$2, "id")]);
        });
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4fill.val, [h$3, board$2]));
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "source-assignment-preview";
          return _M0FP46vectie8moonproj7browser4host4call(h$3, "click", [_p$2]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1001(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16638State__2(_cont_param$2, api$3, board$2, original$2, h$3, _cont$3, _err_cont$3));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16638State__2(_payload, api$3, board$2, original$2, h$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1002(_state) {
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
function _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1003(_state) {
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17388State__0(undefined, response$2);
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
          const _p$2 = "/source-assignment-preview";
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
              const _bind$5 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1003(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17388State__1(_cont_param$2, _cont_param));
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17388State__1(_payload, _cont_param);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17388State__0(undefined, _cont_param);
          continue _L;
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1004(_state) {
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
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const after = _State_1._4;
        const h = _State_1._3;
        const api = _State_1._2;
        const cancel = _State_1._1;
        const _p$2 = "dispose";
        const _p$3 = _M0FP46vectie8moonproj7browser4host4same(cancel, _p$2);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
          const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(h, "host"), "innerHTML"), after]));
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
        } else {
          const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
            const _p$4 = "[data-action=\"source-assignment\"]";
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h, "get", [_p$4]), "disabled"), true]);
          });
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
            const _p$4 = "[data-field=\"sourceReason\"]";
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
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api, "list", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1004(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__0(_cont_param$2, _arg$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__0(_payload, _arg$2);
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
            const _bind$6 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1004(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__1(_cont_param$2, cancel$2, api$2, h$2, after$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__1(_payload, cancel$2, api$2, h$2, after$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._8;
        const _cont$3 = _State_3._7;
        const pending$2 = _State_3._6;
        const release$2 = _State_3._5;
        const h$3 = _State_3._4;
        const board = _State_3._3;
        const api$3 = _State_3._2;
        const cancel$3 = _State_3._1;
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4fill.val, [h$3, board]));
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$4 = "sourceReason";
          const _p$5 = "Newer draft";
          return _M0FP46vectie8moonproj7browser4host4call(h$3, "input", [_p$4, _p$5]);
        });
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__2(undefined, cancel$3, api$3, h$3, release$2, pending$2, _cont$3, _err_cont$3);
        continue _L;
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._9;
        const _cont$4 = _State_4._8;
        const pending$3 = _State_4._7;
        const dispose = _State_4._6;
        const release$3 = _State_4._5;
        const h$4 = _State_4._4;
        const board$2 = _State_4._3;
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__2(undefined, cancel$4, api$4, h$4, release$3, pending$3, _cont$4, _err_cont$4);
          continue _L;
        } else {
          const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(h$4, "click", [cancel$4]), (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$9 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1004(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__3(_cont_param$2, cancel$4, api$4, board$2, h$4, release$3, pending$3, _cont$4, _err_cont$4));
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__3(_payload, cancel$4, api$4, board$2, h$4, release$3, pending$3, _cont$4, _err_cont$4);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._8;
        const _cont$5 = _State_5._7;
        const dispose$2 = _State_5._6;
        const release$4 = _State_5._5;
        const h$5 = _State_5._4;
        const board$3 = _State_5._3;
        const api$5 = _State_5._2;
        const cancel$5 = _State_5._1;
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser26deliverable__sources__test13select__value.val;
          const _p$6 = "[data-select]";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [h$5, _p$6, _M0FP46vectie8moonproj7browser4host4prop(board$3, "id")]);
        });
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4fill.val, [h$5, board$3]));
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$6 = "source-assignment-preview";
          return _M0FP46vectie8moonproj7browser4host4call(h$5, "click", [_p$6]);
        });
        let pending$4;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          pending$4 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4turn.val, []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1004(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__4(_cont_param$2, cancel$5, api$5, board$3, h$5, release$4, dispose$2, pending$4, _cont$5, _err_cont$5));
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
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__4(_payload, cancel$5, api$5, board$3, h$5, release$4, dispose$2, pending$4, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1005(_state) {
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
function _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1006(_state) {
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
      _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18778State__0(undefined, base, url, opts);
      continue;
    }
  }
}
function _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1007(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._1;
        const _cont_param = _State_0._0;
        _M0FP46vectie8moonproj7browser4host4call(_arg, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "length"), 3]);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const api = _State_1._1;
        const _arg$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api, "list", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1007(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__0(_cont_param$2, _arg$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__0(_payload, _arg$2);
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "equal", [saves.val, 1]));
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
            const _bind$7 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1007(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__1(_cont_param$2, api$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__1(_payload, api$2, _cont$2, _err_cont$2);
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
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
          const _p$2 = "[data-action=\"source-assignment-cancel\"]";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(h, "get", [_p$2]), "disabled"), true]);
        });
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "source-assignment-cancel";
          return _M0FP46vectie8moonproj7browser4host4call(h, "click", [_p$2]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1007(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__2(_cont_param$2, api$3, release$2, saves$2, pending$2, _cont$3, _err_cont$3));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__2(_payload, api$3, release$2, saves$2, pending$2, _cont$3, _err_cont$3);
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
          const _p$2 = "[data-action=\"source-assignment\"]";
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
            const _bind$12 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1007(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__3(_cont_param$2, api$4, h$2, release$3, saves$3, pending$3, _cont$4, _err_cont$4));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__3(_payload, api$4, h$2, release$3, saves$3, pending$3, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._7;
        const _cont$5 = _State_5._6;
        const saves$4 = _State_5._5;
        const release$4 = _State_5._4;
        const h$3 = _State_5._3;
        const board = _State_5._2;
        const api$5 = _State_5._1;
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$11 = _M0FP46vectie8moonproj7browser26deliverable__sources__test13select__value.val;
          const _p$2 = "[data-select]";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$11, [h$3, _p$2, _M0FP46vectie8moonproj7browser4host4prop(board, "id")]);
        });
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4fill.val, [h$3, board]));
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "source-assignment-preview";
          return _M0FP46vectie8moonproj7browser4host4call(h$3, "click", [_p$2]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1007(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__4(_cont_param$2, api$5, h$3, release$4, saves$4, _cont$5, _err_cont$5));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__4(_payload, api$5, h$3, release$4, saves$4, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser26deliverable__sources__test10initialize(bindings) {
  _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, bindings]);
  const _p$2 = "2026-10-13T00:00:00Z";
  _M0FP46vectie8moonproj7browser26deliverable__sources__test3now.val = _p$2;
  const _p$3 = "moonproj.project-plan-artifact.v1";
  const _tmp$2 = { _0: "contract_id", _1: _p$3 };
  const _p$4 = "source-assignment-fixture";
  const _tmp$3 = { _0: "project", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "project_id", _1: _p$4 }], 1)) };
  const _p$5 = "pending_review";
  const _tmp$4 = { _0: "workflow", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$5 }, { _0: "accepted", _1: false }], 2)) };
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Object");
  const _p$6 = "spend_authorized";
  const _p$7 = "accounting_posted";
  const _p$8 = "payment_released";
  const _p$9 = "contract_signed";
  const _p$10 = "work_executed";
  const _tmp$6 = _M0FP46vectie8moonproj7browser4host8sequence([_p$6, _p$7, _p$8, _p$9, _p$10]);
  const _p$11 = (key) => _M0FP46vectie8moonproj7browser4host8sequence([key, false]);
  const _tmp$7 = { _0: "authority_effects", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "fromEntries", [_M0FP46vectie8moonproj7browser4host4call(_tmp$6, "map", [_p$11])]) };
  const _p$12 = "a";
  const _tmp$8 = { _0: "owner_id", _1: _p$12 };
  const _p$13 = "Ari";
  const _tmp$9 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "display_name", _1: _p$13 }], 2));
  const _p$14 = "b";
  const _tmp$10 = { _0: "owner_id", _1: _p$14 };
  const _p$15 = "Bo";
  const _tmp$11 = { _0: "owners", _1: _M0FP46vectie8moonproj7browser4host8sequence([_tmp$9, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, { _0: "display_name", _1: _p$15 }], 2))]) };
  const _p$16 = "draft";
  const _p$17 = "review";
  const _tmp$12 = _M0FP46vectie8moonproj7browser4host8sequence([_p$16, _p$17]);
  const _p$18 = (task_id, index) => {
    const _tmp$13 = { _0: "task_id", _1: task_id };
    const _p$19 = "Same display name";
    const _tmp$14 = { _0: "name", _1: _p$19 };
    let _tmp$15;
    if (_M0FP46vectie8moonproj7browser4host6truthy(index)) {
      const _p$20 = "b";
      _tmp$15 = _p$20;
    } else {
      const _p$20 = "a";
      _tmp$15 = _p$20;
    }
    const _tmp$16 = { _0: "owner_id", _1: _tmp$15 };
    let _tmp$17;
    if (_M0FP46vectie8moonproj7browser4host6truthy(index)) {
      const _p$20 = "draft";
      _tmp$17 = _M0FP46vectie8moonproj7browser4host8sequence([_p$20]);
    } else {
      _tmp$17 = _M0FP46vectie8moonproj7browser4host8sequence([]);
    }
    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$14, _tmp$16, { _0: "dependencies", _1: _tmp$17 }, { _0: "acceptance_gate_ids", _1: _M0FP46vectie8moonproj7browser4host8sequence([task_id]) }], 5));
  };
  const _tmp$13 = { _0: "tasks", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "map", [_p$18]) };
  const _p$19 = "draft";
  const _p$20 = "review";
  const _tmp$14 = _M0FP46vectie8moonproj7browser4host8sequence([_p$19, _p$20]);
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
  _M0FP46vectie8moonproj7browser26deliverable__sources__test4plan.val = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$7, _tmp$11, _tmp$13, { _0: "acceptance_gates", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "map", [_p$21]) }], 7));
  const _tmp$15 = _M0FP46vectie8moonproj7browser4host13global__value("Buffer");
  const _p$22 = "﻿Synthetic source A\r\nExact bytes.\r\n";
  const _tmp$16 = _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "from", [_p$22]);
  const _tmp$17 = _M0FP46vectie8moonproj7browser4host13global__value("Buffer");
  const _p$23 = "Synthetic source B\n";
  _M0FP46vectie8moonproj7browser26deliverable__sources__test5bytes.val = _M0FP46vectie8moonproj7browser4host8sequence([_tmp$16, _M0FP46vectie8moonproj7browser4host4call(_tmp$17, "from", [_p$23])]);
  const _tmp$18 = { _0: "planText", _1: _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "json"), [_M0FP46vectie8moonproj7browser26deliverable__sources__test4plan.val]) };
  const _p$24 = "Source-backed delegated brief";
  const _tmp$19 = { _0: "outcome", _1: _p$24 };
  const _p$25 = "/tmp/fixture";
  const _tmp$20 = { _0: "workspaceRoot", _1: _p$25 };
  const _p$26 = "moongate/model";
  const _tmp$21 = { _0: "modelSelector", _1: _p$26 };
  const _p$27 = "/tmp/fixture/data/deliverables";
  const _tmp$22 = { _0: "artifactRoot", _1: _p$27 };
  const _tmp$23 = { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser26deliverable__sources__test3now.val };
  const _tmp$24 = _M0FP46vectie8moonproj7browser26deliverable__sources__test5bytes.val;
  const _p$28 = (content, index) => {
    let _tmp$25;
    if (_M0FP46vectie8moonproj7browser4host6truthy(index)) {
      const _p$29 = "other.md";
      _tmp$25 = _p$29;
    } else {
      const _p$29 = "facts.md";
      _tmp$25 = _p$29;
    }
    const _tmp$26 = { _0: "name", _1: _tmp$25 };
    const _p$29 = "base64";
    const _tmp$27 = { _0: "content_base64", _1: _M0FP46vectie8moonproj7browser4host4call(content, "toString", [_p$29]) };
    const _p$30 = "draft";
    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, _tmp$27, { _0: "task_ids", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$30]) }], 3));
  };
  _M0FP46vectie8moonproj7browser26deliverable__sources__test7options.val = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$18, _tmp$19, _tmp$20, _tmp$21, _tmp$22, _tmp$23, { _0: "evidenceFiles", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$24, "map", [_p$28]) }], 7));
  const _p$29 = "facts";
  const _p$30 = "alternatives";
  const _tmp$25 = _M0FP46vectie8moonproj7browser4host8sequence([_p$29, _p$30]);
  const _p$31 = (task_id) => {
    const _tmp$26 = { _0: "task_id", _1: task_id };
    const _tmp$27 = { _0: "name", _1: task_id };
    const _p$32 = "b";
    const _tmp$28 = { _0: "owner_id", _1: _p$32 };
    const _p$33 = "Check the assigned source";
    const _tmp$29 = { _0: "acceptance_criteria", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$33]) };
    const _p$34 = "Source-backed findings";
    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, _tmp$27, _tmp$28, _tmp$29, { _0: "required_evidence", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$34]) }], 5));
  };
  _M0FP46vectie8moonproj7browser26deliverable__sources__test5specs.val = _M0FP46vectie8moonproj7browser4host4call(_tmp$25, "map", [_p$31]);
  const _p$32 = (handoff) => {
    const _tmp$26 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "proposeSpecialists");
    const _tmp$27 = { _0: "handoff", _1: handoff };
    const _p$33 = "draft";
    return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$26, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$27, { _0: "taskId", _1: _p$33 }, { _0: "specialists", _1: _M0FP46vectie8moonproj7browser26deliverable__sources__test5specs.val }, { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser26deliverable__sources__test3now.val }], 4))]);
  };
  _M0FP46vectie8moonproj7browser26deliverable__sources__test5split.val = _p$32;
  const _p$33 = (handoff) => {
    const _tmp$26 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "source"), "local_evidence"), "files");
    const _p$34 = (file) => _M0FP46vectie8moonproj7browser4host4prop(file, "artifact_ref");
    return _M0FP46vectie8moonproj7browser4host4call(_tmp$26, "map", [_p$34]);
  };
  _M0FP46vectie8moonproj7browser26deliverable__sources__test4refs.val = _p$33;
  const _p$34 = (handoff) => {
    const _tmp$26 = { _0: "handoff", _1: handoff };
    const _tmp$27 = { _0: "executionDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(handoff, "execution_digest") };
    const _p$35 = "facts";
    const _tmp$28 = { _0: "taskId", _1: _p$35 };
    const _tmp$29 = { _0: "artifactRefs", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4refs.val, [handoff]), 0)]) };
    const _p$36 = "Verify the source claims";
    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, _tmp$27, _tmp$28, _tmp$29, { _0: "reason", _1: _p$36 }, { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser26deliverable__sources__test3now.val }], 6));
  };
  _M0FP46vectie8moonproj7browser26deliverable__sources__test5input.val = _p$34;
  const _p$35 = (handoff, arg_1) => {
    const changes = _M0FP46vectie8moonproj7browser4host14default__value(arg_1, () => _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    return _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "proposeEvidenceAssignment"), [_M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test5input.val, [handoff]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), changes, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))])]);
  };
  _M0FP46vectie8moonproj7browser26deliverable__sources__test7propose.val = _p$35;
  const _p$36 = (board) => {
    const _tmp$26 = { _0: "id", _1: _M0FP46vectie8moonproj7browser4host4prop(board, "id") };
    const _tmp$27 = { _0: "executionDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(board, "execution_digest") };
    const _p$37 = "facts";
    const _tmp$28 = { _0: "taskId", _1: _p$37 };
    const _tmp$29 = { _0: "artifactRefs", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4refs.val, [board]), 0)]) };
    const _p$38 = "Verify the source claims";
    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, _tmp$27, _tmp$28, _tmp$29, { _0: "reason", _1: _p$38 }], 5));
  };
  _M0FP46vectie8moonproj7browser26deliverable__sources__test4body.val = _p$36;
  const _tmp$26 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_0"), "default");
  const _p$37 = "portable demonstration files support distinct specialist assignments and owner output";
  const _p$38 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _p$39 = "interview-notes.md";
    const _p$40 = "alternatives.csv";
    const names = _M0FP46vectie8moonproj7browser4host8sequence([_p$39, _p$40]);
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
      const _tmp$27 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
      const _p$41 = (name) => {
        const _tmp$28 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "readFile");
        const _tmp$29 = _M0FP46vectie8moonproj7browser4host13global__value("URL");
        const _p$42 = `../docs/examples/source-assignment/${_M0FP46vectie8moonproj7browser4host6string(name)}`;
        return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$28, [_M0FP46vectie8moonproj7browser4host4make(_tmp$29, [_p$42, _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "meta"), "url")])]);
      };
      return _M0FP46vectie8moonproj7browser4host4call(_tmp$27, "all", [_M0FP46vectie8moonproj7browser4host4call(names, "map", [_p$41])]);
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS991(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4498State__0(_cont_param, names));
        let _tmp$27;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$27 = _ok._0;
        } else {
          const _err$2 = _bind$4;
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
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$27 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$28 = _tmp$27;
    if (_tmp$28.$tag === 1) {
      const _Some = _tmp$28;
      const _payload = _Some._0;
      return _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS991(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4498State__0(_payload, names));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$26, [_p$37, _p$38]);
  const _tmp$27 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_0"), "default");
  const _p$39 = "specialist receives explicit exact-byte inputs; graph gates, owners and all other assignments survive";
  const _p$40 = () => {
    const original = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "compileDeliverable"), [_M0FP46vectie8moonproj7browser26deliverable__sources__test7options.val]);
    const parent = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test5split.val, [original]);
    const before = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "json"), [parent]);
    const child = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test7propose.val, [parent]);
    const group_4369 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4refs.val, [child]);
    const ref_value = _M0FP46vectie8moonproj7browser4host3opt(group_4369, "0");
    const other = _M0FP46vectie8moonproj7browser4host3opt(group_4369, "1");
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "json"), [parent]), before]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "notEqual", [_M0FP46vectie8moonproj7browser4host4prop(child, "id"), _M0FP46vectie8moonproj7browser4host4prop(parent, "id")]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "deepEqual", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "source"), "tasks"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(parent, "source"), "tasks")]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "deepEqual", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "source"), "specialists"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(parent, "source"), "specialists")]);
    const _tmp$28 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$29 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "graph"), "items");
    const _p$41 = (item) => _M0FP46vectie8moonproj7browser4host4prop(item, "depends_on");
    const _tmp$30 = _M0FP46vectie8moonproj7browser4host4call(_tmp$29, "map", [_p$41]);
    const _tmp$31 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(parent, "graph"), "items");
    const _p$42 = (item) => _M0FP46vectie8moonproj7browser4host4prop(item, "depends_on");
    _M0FP46vectie8moonproj7browser4host4call(_tmp$28, "deepEqual", [_tmp$30, _M0FP46vectie8moonproj7browser4host4call(_tmp$31, "map", [_p$42])]);
    const _tmp$32 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$33 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "source"), "local_evidence"), "files");
    const _p$43 = (arg_0) => {
      _M0FP46vectie8moonproj7browser4host4prop(arg_0, "task_ids");
      return _M0FP46vectie8moonproj7browser4host7without(arg_0, new _M0TPB5ArrayGsE(["task_ids"], 1));
    };
    const _tmp$34 = _M0FP46vectie8moonproj7browser4host4call(_tmp$33, "map", [_p$43]);
    const _tmp$35 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(parent, "source"), "local_evidence"), "files");
    const _p$44 = (arg_0) => {
      _M0FP46vectie8moonproj7browser4host4prop(arg_0, "task_ids");
      return _M0FP46vectie8moonproj7browser4host7without(arg_0, new _M0TPB5ArrayGsE(["task_ids"], 1));
    };
    _M0FP46vectie8moonproj7browser4host4call(_tmp$32, "deepEqual", [_tmp$34, _M0FP46vectie8moonproj7browser4host4call(_tmp$35, "map", [_p$44])]);
    const _tmp$36 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$37 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "source"), "local_evidence"), "files"), 0), "task_ids");
    const _p$45 = "facts";
    const _p$46 = "draft";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$36, "deepEqual", [_tmp$37, _M0FP46vectie8moonproj7browser4host8sequence([_p$45, _p$46])]);
    const _tmp$38 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$39 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "source"), "local_evidence"), "files"), 1), "task_ids");
    const _p$47 = "draft";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$38, "deepEqual", [_tmp$39, _M0FP46vectie8moonproj7browser4host8sequence([_p$47])]);
    const _tmp$40 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$41 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "graph"), "items");
    const _p$48 = (item) => {
      const _tmp$42 = _M0FP46vectie8moonproj7browser4host4prop(item, "work_item_id");
      const _p$49 = "facts";
      const _p$50 = _M0FP46vectie8moonproj7browser4host4same(_tmp$42, _p$49);
      return _p$50;
    };
    _M0FP46vectie8moonproj7browser4host4call(_tmp$40, "ok", [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$41, "find", [_p$48]), "input_artifacts"), "includes", [ref_value])]);
    const _tmp$42 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$43 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "graph"), "items");
    const _p$49 = (item) => {
      const _tmp$44 = _M0FP46vectie8moonproj7browser4host4prop(item, "work_item_id");
      const _p$50 = "facts";
      const _p$51 = _M0FP46vectie8moonproj7browser4host4same(_tmp$44, _p$50);
      return _p$51;
    };
    const _p$50 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$43, "find", [_p$49]), "input_artifacts"), "includes", [other]));
    _M0FP46vectie8moonproj7browser4host4call(_tmp$42, "ok", [_p$50]);
    const _tmp$44 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$45 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "graph"), "items");
    const _p$51 = (item) => {
      const _tmp$46 = _M0FP46vectie8moonproj7browser4host4prop(item, "work_item_id");
      const _p$52 = "alternatives";
      const _p$53 = _M0FP46vectie8moonproj7browser4host4same(_tmp$46, _p$52);
      return _p$53;
    };
    const _p$52 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$45, "find", [_p$51]), "input_artifacts"), "includes", [ref_value]));
    _M0FP46vectie8moonproj7browser4host4call(_tmp$44, "ok", [_p$52]);
    const _tmp$46 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$47 = _M0FP46vectie8moonproj7browser4host4prop(child, "requests");
    const _p$53 = "inputs/facts.json";
    const _tmp$48 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_tmp$47, _p$53), "profile"), "instructions");
    const _p$54 = "\n";
    const _tmp$49 = _M0FP46vectie8moonproj7browser4host4call(_tmp$48, "join", [_p$54]);
    const _tmp$50 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$55 = "untrusted source material";
    const _p$56 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$46, "match", [_tmp$49, _M0FP46vectie8moonproj7browser4host4make(_tmp$50, [_p$55, _p$56])]);
    const _tmp$51 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$52 = _M0FP46vectie8moonproj7browser4host4prop(child, "requests");
    const _p$57 = "inputs/facts.json";
    const _tmp$53 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_tmp$52, _p$57), "profile"), "instructions");
    const _p$58 = "\n";
    const _tmp$54 = _M0FP46vectie8moonproj7browser4host4call(_tmp$53, "join", [_p$58]);
    const _tmp$55 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$59 = ".";
    const _p$60 = "\\.";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$51, "match", [_tmp$54, _M0FP46vectie8moonproj7browser4host4make(_tmp$55, [_M0FP46vectie8moonproj7browser4host4call(ref_value, "replaceAll", [_p$59, _p$60])])]);
    const _tmp$56 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$57 = _M0FP46vectie8moonproj7browser4host4prop(child, "requests");
    const _p$61 = "inputs/alternatives.json";
    const _tmp$58 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_tmp$57, _p$61), "profile"), "instructions");
    const _p$62 = "\n";
    const _tmp$59 = _M0FP46vectie8moonproj7browser4host4call(_tmp$58, "join", [_p$62]);
    const _tmp$60 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$63 = "Source assignments were explicitly revised";
    const _p$64 = "i";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$56, "match", [_tmp$59, _M0FP46vectie8moonproj7browser4host4make(_tmp$60, [_p$63, _p$64])]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "source"), "plan_digest"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(original, "source"), "plan_digest")]);
    const _tmp$61 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _p$65 = () => {
      const _tmp$62 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "verifyApproval");
      const _p$66 = "moonproj.deliverable-review.v1";
      const _tmp$63 = { _0: "contract_id", _1: _p$66 };
      const _p$67 = "approved";
      const _tmp$64 = { _0: "decision", _1: _p$67 };
      const _tmp$65 = { _0: "execution_digest", _1: _M0FP46vectie8moonproj7browser4host4prop(parent, "execution_digest") };
      const _p$68 = "operator";
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$62, [child, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$63, _tmp$64, _tmp$65, { _0: "reviewer_id", _1: _p$68 }, { _0: "reviewed_at", _1: _M0FP46vectie8moonproj7browser26deliverable__sources__test3now.val }], 5))]);
    };
    const _tmp$62 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$66 = "exact named";
    const _p$67 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$61, "throws", [_p$65, _M0FP46vectie8moonproj7browser4host4make(_tmp$62, [_p$66, _p$67])]);
    const change = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child, "source"), "evidence_assignments"), 0);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(change, "parent_id"), _M0FP46vectie8moonproj7browser4host4prop(parent, "id")]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host4prop(change, "parent_execution_digest"), _M0FP46vectie8moonproj7browser4host4prop(parent, "execution_digest")]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "deepEqual", [_M0FP46vectie8moonproj7browser4host4prop(change, "previous_artifact_refs"), _M0FP46vectie8moonproj7browser4host8sequence([])]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "deepEqual", [_M0FP46vectie8moonproj7browser4host4prop(change, "next_artifact_refs"), _M0FP46vectie8moonproj7browser4host8sequence([ref_value])]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "deepEqual", [_M0FP46vectie8moonproj7browser4host4prop(change, "added_artifact_refs"), _M0FP46vectie8moonproj7browser4host8sequence([ref_value])]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "deepEqual", [_M0FP46vectie8moonproj7browser4host4prop(change, "removed_artifact_refs"), _M0FP46vectie8moonproj7browser4host8sequence([])]);
    const _tmp$63 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_6"), "delegationBrief");
    const _tmp$64 = { _0: "handoff", _1: child };
    const _p$68 = "b";
    const _tmp$65 = { _0: "ownerId", _1: _p$68 };
    const _tmp$66 = { _0: "executionDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(child, "execution_digest") };
    const _tmp$67 = { _0: "includeSourceText", _1: true };
    const _tmp$68 = _M0FP46vectie8moonproj7browser4host13global__value("Map");
    const _tmp$69 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4refs.val, [child]);
    const _p$69 = (ref_value$2, i) => _M0FP46vectie8moonproj7browser4host8sequence([ref_value$2, _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser26deliverable__sources__test5bytes.val, i)]);
    const brief = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$63, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$64, _tmp$65, _tmp$66, _tmp$67, { _0: "evidenceBytes", _1: _M0FP46vectie8moonproj7browser4host4make(_tmp$68, [_M0FP46vectie8moonproj7browser4host4call(_tmp$69, "map", [_p$69])]) }], 5))]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "deepEqual", [_M0FP46vectie8moonproj7browser4host4prop(brief, "source_refs"), _M0FP46vectie8moonproj7browser4host8sequence([ref_value])]);
    const _tmp$70 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$71 = _M0FP46vectie8moonproj7browser4host4prop(brief, "text");
    const _tmp$72 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$70 = "Source assignment history";
    const _p$71 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$70, "match", [_tmp$71, _M0FP46vectie8moonproj7browser4host4make(_tmp$72, [_p$70, _p$71])]);
    const _tmp$73 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$74 = _M0FP46vectie8moonproj7browser4host4prop(brief, "text");
    const _tmp$75 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$72 = "Synthetic source A";
    const _p$73 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$73, "match", [_tmp$74, _M0FP46vectie8moonproj7browser4host4make(_tmp$75, [_p$72, _p$73])]);
    const _tmp$76 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$77 = _M0FP46vectie8moonproj7browser4host4prop(brief, "text");
    const _tmp$78 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$74 = "Synthetic source B";
    const _p$75 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$76, "doesNotMatch", [_tmp$77, _M0FP46vectie8moonproj7browser4host4make(_tmp$78, [_p$74, _p$75])]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$27, [_p$39, _p$40]);
  const _tmp$28 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_0"), "default");
  const _p$41 = "canonical selection, assignment removal, 32-entry history and capacity/owner/prerequisite composition";
  const _p$42 = () => {
    const original = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "compileDeliverable"), [_M0FP46vectie8moonproj7browser26deliverable__sources__test7options.val]);
    const parent = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test5split.val, [original]);
    const child = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test7propose.val, [parent, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "artifactRefs", _1: _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4refs.val, [parent]), "toReversed", []) }], 1))]);
    const _tmp$29 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$30 = _M0FP46vectie8moonproj7browser4host4prop(child, "id");
    const _tmp$31 = _M0FP46vectie8moonproj7browser26deliverable__sources__test7propose.val;
    const _tmp$32 = { _0: "artifactRefs", _1: _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4refs.val, [parent]) };
    const _p$43 = "2026-10-14T00:00:00Z";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$29, "equal", [_tmp$30, _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$31, [parent, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$32, { _0: "recordedAt", _1: _p$43 }], 2))]), "id")]);
    const removed = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test7propose.val, [child, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "artifactRefs", _1: _M0FP46vectie8moonproj7browser4host8sequence([]) }], 1))]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "deepEqual", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(removed, "source"), "evidence_assignments"), 1), "removed_artifact_refs"), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4refs.val, [child])]);
    const _tmp$33 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$34 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(removed, "graph"), "items");
    const _p$44 = (item) => {
      const _tmp$35 = _M0FP46vectie8moonproj7browser4host4prop(item, "work_item_id");
      const _p$45 = "facts";
      const _p$46 = _M0FP46vectie8moonproj7browser4host4same(_tmp$35, _p$45);
      return _p$46;
    };
    const _p$45 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$34, "find", [_p$44]), "input_artifacts"), "includes", [_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4refs.val, [child]), 0)]));
    _M0FP46vectie8moonproj7browser4host4call(_tmp$33, "ok", [_p$45]);
    const capacity = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "proposeCapacity"), [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "handoff", _1: parent }, { _0: "ownerLimits", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "a", _1: 1 }, { _0: "b", _1: 1 }], 2)) }, { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser26deliverable__sources__test3now.val }], 3))]);
    const assigned = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test7propose.val, [capacity]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "deepEqual", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(assigned, "source"), "capacity"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(capacity, "source"), "capacity")]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "deepEqual", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(assigned, "source"), "tasks"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(capacity, "source"), "tasks")]);
    const capacity_after = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "proposeCapacity"), [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "handoff", _1: _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test7propose.val, [parent]) }, { _0: "ownerLimits", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "a", _1: 1 }, { _0: "b", _1: 1 }], 2)) }, { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser26deliverable__sources__test3now.val }], 3))]);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "deepEqual", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(capacity_after, "source"), "evidence_assignments"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test7propose.val, [parent]), "source"), "evidence_assignments")]);
    const _tmp$35 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "proposeOwnerHandoff");
    const _tmp$36 = { _0: "handoff", _1: original };
    const _p$46 = "draft";
    const _tmp$37 = { _0: "taskId", _1: _p$46 };
    const _p$47 = "b";
    const _tmp$38 = { _0: "ownerId", _1: _p$47 };
    const _p$48 = "Available owner";
    const owner = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$35, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$36, _tmp$37, _tmp$38, { _0: "reason", _1: _p$48 }, { _0: "planText", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test7options.val, "planText") }, { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser26deliverable__sources__test3now.val }], 6))]);
    const _tmp$39 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$40 = _M0FP46vectie8moonproj7browser26deliverable__sources__test7propose.val;
    const _p$49 = "review";
    const _tmp$41 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$40, [owner, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "taskId", _1: _p$49 }], 1))]), "source"), "tasks"), 0), "owner_id");
    const _p$50 = "b";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$39, "equal", [_tmp$41, _p$50]);
    const _tmp$42 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "proposeDependencyRevision");
    const _tmp$43 = { _0: "handoff", _1: original };
    const _p$51 = "review";
    const _tmp$44 = { _0: "taskId", _1: _p$51 };
    const _tmp$45 = { _0: "dependencies", _1: _M0FP46vectie8moonproj7browser4host8sequence([]) };
    const _p$52 = "Independent review preparation";
    const dependencies = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$42, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$43, _tmp$44, _tmp$45, { _0: "reason", _1: _p$52 }, { _0: "executionDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(original, "execution_digest") }, { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser26deliverable__sources__test3now.val }], 6))]);
    const _tmp$46 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _tmp$47 = _M0FP46vectie8moonproj7browser26deliverable__sources__test7propose.val;
    const _p$53 = "review";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$46, "deepEqual", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$47, [dependencies, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "taskId", _1: _p$53 }], 1))]), "source"), "dependency_revisions"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(dependencies, "source"), "dependency_revisions")]);
    const revision = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(parent);
    let _tmp$48 = 0;
    while (true) {
      const i = _tmp$48;
      const _p$54 = _M0FP46vectie8moonproj7browser4host6number(i) < 32;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$54)) {
        const _tmp$49 = _M0FP46vectie8moonproj7browser26deliverable__sources__test7propose.val;
        const _tmp$50 = revision.val;
        let _tmp$51;
        const _p$55 = _M0IPC16double6DoublePB3Mod3mod(_M0FP46vectie8moonproj7browser4host6number(i), 2);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$55)) {
          _tmp$51 = _M0FP46vectie8moonproj7browser4host8sequence([]);
        } else {
          _tmp$51 = _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4refs.val, [parent]), 0)]);
        }
        revision.val = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$49, [_tmp$50, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "artifactRefs", _1: _tmp$51 }], 1))]);
        revision.val;
        const _p$56 = _M0FP46vectie8moonproj7browser4host6number(i) + 1;
        _tmp$48 = _p$56;
        continue;
      } else {
        break;
      }
    }
    const _tmp$49 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _p$54 = () => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test7propose.val, [revision.val]);
    const _tmp$50 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$55 = "32 revisions";
    const _p$56 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$49, "throws", [_p$54, _M0FP46vectie8moonproj7browser4host4make(_tmp$50, [_p$55, _p$56])]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$28, [_p$41, _p$42]);
  const _tmp$29 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_0"), "default");
  const _p$43 = "no-op, orphaned sources, unknown paths/task, malformed/stale scope, no sources and rework reject unchanged";
  const _p$44 = () => {
    const parent = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test5split.val, [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "compileDeliverable"), [_M0FP46vectie8moonproj7browser26deliverable__sources__test7options.val])]);
    const before = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "json"), [parent]);
    const _tmp$30 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "artifactRefs", _1: _M0FP46vectie8moonproj7browser4host8sequence([]) }], 1));
    const _tmp$31 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "artifactRefs", _1: _M0FP46vectie8moonproj7browser4host6absent }], 1));
    const _p$45 = "facts.md";
    const _tmp$32 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "artifactRefs", _1: _p$45 }], 1));
    const _tmp$33 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "artifactRefs", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host6absent]) }], 1));
    const _p$46 = "../secret";
    const _tmp$34 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "artifactRefs", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$46]) }], 1));
    const _p$47 = "/tmp/secret";
    const _tmp$35 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "artifactRefs", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$47]) }], 1));
    const _tmp$36 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "artifactRefs", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4refs.val, [parent]), 0), _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4refs.val, [parent]), 0)]) }], 1));
    const _p$48 = "missing";
    const _tmp$37 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "taskId", _1: _p$48 }], 1));
    const _p$49 = "";
    const _tmp$38 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "reason", _1: _p$49 }], 1));
    const _p$50 = " ";
    const _tmp$39 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "reason", _1: _p$50 }], 1));
    const _p$51 = "x";
    const _tmp$40 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "reason", _1: _M0FP46vectie8moonproj7browser4host4call(_p$51, "repeat", [4097]) }], 1));
    const _tmp$41 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "executionDigest", _1: _M0FP46vectie8moonproj7browser4host5undef() }], 1));
    const _p$52 = "stale";
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_tmp$30, _tmp$31, _tmp$32, _tmp$33, _tmp$34, _tmp$35, _tmp$36, _tmp$37, _tmp$38, _tmp$39, _tmp$40, _tmp$41, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "executionDigest", _1: _p$52 }], 1))]));
    const _bind$4 = _bind$3.length;
    let _tmp$42 = 0;
    while (true) {
      const _ = _tmp$42;
      if (_ < _bind$4) {
        const changes = _bind$3[_];
        const _tmp$43 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
        const _p$53 = () => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test7propose.val, [parent, changes]);
        _M0FP46vectie8moonproj7browser4host4call(_tmp$43, "throws", [_p$53]);
        _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default"), "equal", [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "json"), [parent]), before]);
        _tmp$42 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$43 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _p$53 = () => {
      const _tmp$44 = _M0FP46vectie8moonproj7browser26deliverable__sources__test7propose.val;
      const _p$54 = "draft";
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$44, [parent, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "taskId", _1: _p$54 }, { _0: "artifactRefs", _1: _M0FP46vectie8moonproj7browser4host8sequence([]) }], 2))]);
    };
    const _tmp$44 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$54 = "last assignment";
    const _p$55 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$43, "throws", [_p$53, _M0FP46vectie8moonproj7browser4host4make(_tmp$44, [_p$54, _p$55])]);
    const no_sources = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "compileDeliverable"), [_M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser26deliverable__sources__test7options.val, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "evidenceFiles", _1: _M0FP46vectie8moonproj7browser4host8sequence([]) }], 1))])]);
    const _tmp$45 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _p$56 = () => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "proposeEvidenceAssignment"), [_M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test5input.val, [parent]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "handoff", _1: no_sources }, { _0: "executionDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(no_sources, "execution_digest") }], 2))])]);
    const _tmp$46 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$57 = "no saved local evidence";
    const _p$58 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$45, "throws", [_p$56, _M0FP46vectie8moonproj7browser4host4make(_tmp$46, [_p$57, _p$58])]);
    const simple = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "compileDeliverable"), [_M0FP46vectie8moonproj7browser26deliverable__sources__test7options.val]);
    const _tmp$47 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "proposeRework");
    const _tmp$48 = { _0: "handoff", _1: simple };
    const _tmp$49 = { _0: "projection", _1: _M0FP46vectie8moonproj7browser4host6absent };
    const _p$59 = "draft";
    const _tmp$50 = { _0: "taskId", _1: _p$59 };
    const _p$60 = "Redo all";
    const rework = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$47, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$48, _tmp$49, _tmp$50, { _0: "reason", _1: _p$60 }, { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser26deliverable__sources__test3now.val }], 5))]);
    const _tmp$51 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
    const _p$61 = () => {
      const _tmp$52 = _M0FP46vectie8moonproj7browser26deliverable__sources__test7propose.val;
      const _p$62 = "review";
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$52, [rework, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "taskId", _1: _p$62 }], 1))]);
    };
    const _tmp$52 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$62 = "rework scope";
    const _p$63 = "";
    _M0FP46vectie8moonproj7browser4host4call(_tmp$51, "throws", [_p$61, _M0FP46vectie8moonproj7browser4host4make(_tmp$52, [_p$62, _p$63])]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$29, [_p$43, _p$44]);
  const _tmp$30 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_0"), "default");
  const _p$45 = "no-write preview, exact save, restarted retry and interrupted materialization preserve original bytes";
  const _p$46 = () => {
    const _p$47 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const root = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "root");
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
      const config = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "config");
      const tick = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "tick");
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$31 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_4"), "default");
        const _p$48 = "data/deliverables";
        return _M0FP46vectie8moonproj7browser4host4call(_tmp$31, "join", [root, _p$48]);
      });
      let base;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        base = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_2"), "readdir"), [base, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }], 1))]), (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS992(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__18(_cont_param, api, board, config, tick, base, _cont, _err_cont));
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
        return _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS992(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS4649State__18(_payload, api, board, config, tick, base, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    return _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixture(_p$47);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$30, [_p$45, _p$46]);
  const _tmp$31 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_0"), "default");
  const _p$47 = "imported and pending-preparation parents reject both preview and save without native calls";
  const _p$48 = () => {
    const _p$49 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const root = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "root");
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4body.val, [board]));
      let request;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        request = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _p$50 = "source-assignment-preview";
        return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$50, request]);
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS993(_cont, new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7759State__11(_cont_param, root, api, board, request, _cont, _err_cont));
          let _tmp$32;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$32 = _ok._0;
          } else {
            const _err$2 = _bind$5;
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
      let _tmp$32;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$32 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$33 = _tmp$32;
      if (_tmp$33.$tag === 1) {
        const _Some = _tmp$33;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS993(_cont, new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS7759State__11(_payload, root, api, board, request, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    return _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixture(_p$49);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$31, [_p$47, _p$48]);
  const _p$49 = "projection";
  const _p$50 = "prepare-intent";
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$49, _p$50]));
  const _bind$4 = _bind$3.length;
  let _tmp$32 = 0;
  while (true) {
    const _ = _tmp$32;
    if (_ < _bind$4) {
      const marker = _bind$3[_];
      const _tmp$33 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_0"), "default");
      const _p$51 = `present corrupt ${_M0FP46vectie8moonproj7browser4host6string(marker)} never masquerades as absent native state after preview`;
      const _p$52 = () => {
        const _p$53 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
          const root = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "root");
          const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
          const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
          const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4body.val, [board]));
          let request;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            request = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _p$54 = "source-assignment-preview";
            return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$54, request]);
          }, (_cont_param) => {
            let _err;
            _L: {
              const _bind$7 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS994(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__22(_cont_param, marker, root, api, board, request, _cont, _err_cont));
              let _tmp$34;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$34 = _ok._0;
              } else {
                const _err$2 = _bind$7;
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
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$34 = _ok._0;
          } else {
            return _bind$6;
          }
          const _tmp$35 = _tmp$34;
          if (_tmp$35.$tag === 1) {
            const _Some = _tmp$35;
            const _payload = _Some._0;
            return _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS994(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS9339State__22(_payload, marker, root, api, board, request, _cont, _err_cont));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        });
        return _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixture(_p$53);
      };
      _M0FP46vectie8moonproj7browser4host6invoke(_tmp$33, [_p$51, _p$52]);
      _tmp$32 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$51 = "source-plan.json";
  const _p$52 = "selected-evidence";
  const _p$53 = "unselected-evidence";
  const _bind$5 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$51, _p$52, _p$53]));
  const _bind$6 = _bind$5.length;
  let _tmp$33 = 0;
  while (true) {
    const _ = _tmp$33;
    if (_ < _bind$6) {
      const target = _bind$5[_];
      const _p$54 = "changed";
      const _p$55 = "missing";
      const _p$56 = "symlink";
      const _bind$7 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$54, _p$55, _p$56]));
      const _bind$8 = _bind$7.length;
      let _tmp$34 = 0;
      while (true) {
        const _$2 = _tmp$34;
        if (_$2 < _bind$8) {
          const fault = _bind$7[_$2];
          const _tmp$35 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_0"), "default");
          const _p$57 = `${_M0FP46vectie8moonproj7browser4host6string(fault)} ${_M0FP46vectie8moonproj7browser4host6string(target)} blocks preview/save without a child`;
          const _p$58 = () => {
            const _p$59 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
              const root = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "root");
              const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
              const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
              const _bind$9 = _M0FP46vectie8moonproj7browser4host4wait(() => {
                const _p$60 = "source-assignment-preview";
                return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_p$60, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4body.val, [board])]);
              }, (_cont_param) => {
                let _err;
                _L: {
                  const _bind$10 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS995(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13219State__10(_cont_param, target, fault, root, api, board, _cont, _err_cont));
                  let _tmp$36;
                  if (_bind$10.$tag === 1) {
                    const _ok = _bind$10;
                    _tmp$36 = _ok._0;
                  } else {
                    const _err$2 = _bind$10;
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
              let _tmp$36;
              if (_bind$9.$tag === 1) {
                const _ok = _bind$9;
                _tmp$36 = _ok._0;
              } else {
                return _bind$9;
              }
              const _tmp$37 = _tmp$36;
              if (_tmp$37.$tag === 1) {
                const _Some = _tmp$37;
                const _payload = _Some._0;
                return _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS995(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS13219State__10(_payload, target, fault, root, api, board, _cont, _err_cont));
              } else {
                return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
              }
            });
            return _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixture(_p$59);
          };
          _M0FP46vectie8moonproj7browser4host6invoke(_tmp$35, [_p$57, _p$58]);
          _tmp$34 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$33 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$54 = () => {
    const _tmp$34 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
    const _p$55 = (resolve) => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("setTimeout"), [resolve, 0]);
    return _M0FP46vectie8moonproj7browser4host4make(_tmp$34, [_p$55]);
  };
  _M0FP46vectie8moonproj7browser26deliverable__sources__test4turn.val = _p$54;
  const _p$55 = (h, selector, value) => {
    const field = _M0FP46vectie8moonproj7browser4host4call(h, "get", [selector]);
    _M0FP46vectie8moonproj7browser4host3put(field, "value", value);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(field, "events"), "change", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "target", _1: field }], 1))]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser26deliverable__sources__test13select__value.val = _p$55;
  const _p$56 = (h, board) => {
    const _tmp$34 = _M0FP46vectie8moonproj7browser26deliverable__sources__test13select__value.val;
    const _p$57 = "[data-source-task]";
    const _p$58 = "facts";
    _M0FP46vectie8moonproj7browser4host6invoke(_tmp$34, [h, _p$57, _p$58]);
    const _p$59 = `[data-source-ref=\"${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test4refs.val, [board]), 0))}\"]`;
    _M0FP46vectie8moonproj7browser4host4call(h, "check", [_p$59]);
    const _p$60 = "sourceReason";
    const _p$61 = "Verify selected facts";
    _M0FP46vectie8moonproj7browser4host4call(h, "input", [_p$60, _p$61]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser26deliverable__sources__test4fill.val = _p$56;
  const _p$57 = (api) => {
    const _p$58 = (url, opts) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const _bind$7 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const _tmp$34 = { _0: "ok", _1: true };
        const _p$59 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont$3, _err_cont$3) => {
          if (_M0FP46vectie8moonproj7browser4host6truthy(opts)) {
            return _M0FP46vectie8moonproj7browser4host4wait(() => {
              const _p$60 = "/";
              return _M0FP46vectie8moonproj7browser4host4call(api, "act", [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(url, "split", [_p$60]), "at", [-1]), _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "parse", [_M0FP46vectie8moonproj7browser4host4prop(opts, "body")])]);
            }, _cont$3, _err_cont$3);
          } else {
            const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(api, "list", []), (_cont_param) => {
              let _err;
              _L: {
                const _bind$9 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS997(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS14858State__0(_cont_param));
                let _tmp$35;
                if (_bind$9.$tag === 1) {
                  const _ok = _bind$9;
                  _tmp$35 = _ok._0;
                } else {
                  const _err$2 = _bind$9;
                  _err = _err$2._0;
                  break _L;
                }
                const _tmp$36 = _tmp$35;
                if (_tmp$36.$tag === 1) {
                  const _Some = _tmp$36;
                  const _payload = _Some._0;
                  _cont$3(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$3(_err);
            }, _err_cont$3);
            let _tmp$35;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$35 = _ok._0;
            } else {
              return _bind$8;
            }
            const _tmp$36 = _tmp$35;
            if (_tmp$36.$tag === 1) {
              const _Some = _tmp$36;
              const _payload = _Some._0;
              return _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS997(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS14858State__0(_payload));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          }
        });
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$34, { _0: "json", _1: _p$59 }], 2))));
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$8 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS996(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS14778State__0(_cont_param));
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
        return _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS996(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS14778State__0(_payload));
      }
    });
    return _p$58;
  };
  _M0FP46vectie8moonproj7browser26deliverable__sources__test12local__fetch.val = _p$57;
  const _tmp$34 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_0"), "default");
  const _p$58 = "mounted source editor previews actual task mapping, invalidates changed reason/selection, and saves";
  const _p$59 = () => {
    const _p$60 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
      const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_9"), "harness"), []));
      let h;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        h = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_8"), "mountDeliverablePanel"), [_M0FP46vectie8moonproj7browser4host4prop(h, "host"), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test12local__fetch.val, [api]) }], 1))]));
      let dispose;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        dispose = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$35 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
          const _p$61 = (resolve) => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("setTimeout"), [resolve, 20]);
          return _M0FP46vectie8moonproj7browser4host4make(_tmp$35, [_p$61]);
        }, (_cont_param) => {
          let _err;
          _L: {
            const _bind$11 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS999(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__8(_cont_param, api, board, h, _cont$2, _err_cont$2));
            let _tmp$35;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$35 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$36 = _tmp$35;
            if (_tmp$36.$tag === 1) {
              const _Some = _tmp$36;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$35;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$35 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$36 = _tmp$35;
        if (_tmp$36.$tag === 1) {
          const _Some = _tmp$36;
          const _payload = _Some._0;
          return _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS999(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15198State__8(_payload, api, board, h, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS998(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15158State__0(_cont_param, dispose));
          let _tmp$35;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$35 = _ok._0;
          } else {
            const _err$2 = _bind$10;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$36 = _tmp$35;
          if (_tmp$36.$tag === 1) {
            const _Some = _tmp$36;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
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
        return _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS998(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS15158State__0(_payload, dispose));
      }
    });
    return _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixture(_p$60);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$34, [_p$58, _p$59]);
  const _tmp$35 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_0"), "default");
  const _p$60 = "board switch and detached controls cannot apply previous task sources";
  const _p$61 = () => {
    const _p$62 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
      const original = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "original");
      const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_9"), "harness"), []));
      let h;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        h = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_8"), "mountDeliverablePanel"), [_M0FP46vectie8moonproj7browser4host4prop(h, "host"), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test12local__fetch.val, [api]) }], 1))]));
      let dispose;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        dispose = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$36 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
          const _p$63 = (resolve) => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("setTimeout"), [resolve, 20]);
          return _M0FP46vectie8moonproj7browser4host4make(_tmp$36, [_p$63]);
        }, (_cont_param) => {
          let _err;
          _L: {
            const _bind$11 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1001(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16638State__3(_cont_param, api, board, original, h, _cont$2, _err_cont$2));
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
          return _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1001(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16638State__3(_payload, api, board, original, h, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1000(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16598State__0(_cont_param, dispose));
          let _tmp$36;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$36 = _ok._0;
          } else {
            const _err$2 = _bind$10;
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
        return _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1000(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS16598State__0(_payload, dispose));
      }
    });
    return _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixture(_p$62);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$35, [_p$60, _p$61]);
  const _p$62 = "source-assignment-cancel";
  const _p$63 = "cancel-draft";
  const _p$64 = "dispose";
  const _bind$7 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$62, _p$63, _p$64]));
  const _bind$8 = _bind$7.length;
  let _tmp$36 = 0;
  while (true) {
    const _ = _tmp$36;
    if (_ < _bind$8) {
      const cancel = _bind$7[_];
      const _tmp$37 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_0"), "default");
      const _p$65 = `${_M0FP46vectie8moonproj7browser4host6string(cancel)} prevents a late source preview from restoring discarded state`;
      const _p$66 = () => {
        const _p$67 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
          const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
          const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
          const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_9"), "harness"), []));
          let h;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            h = _ok._0;
          } else {
            return _bind$9;
          }
          const release = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
          const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$38 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
            const _p$68 = (resolve) => {
              release.val = resolve;
              release.val;
              return _M0FP46vectie8moonproj7browser4host5undef();
            };
            return _M0FP46vectie8moonproj7browser4host4make(_tmp$38, [_p$68]);
          });
          let hold;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            hold = _ok._0;
          } else {
            return _bind$10;
          }
          const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test12local__fetch.val, [api]));
          let base;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            base = _ok._0;
          } else {
            return _bind$11;
          }
          const _p$68 = (url, opts) => _M0FP46vectie8moonproj7browser4host7promise((_cont$2, _err_cont$2) => {
            const _bind$12 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(base, [url, opts]), (_cont_param) => {
              let _err;
              _L: {
                const _bind$13 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1003(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17388State__2(_cont_param, hold, url, _cont$2, _err_cont$2));
                let _tmp$38;
                if (_bind$13.$tag === 1) {
                  const _ok = _bind$13;
                  _tmp$38 = _ok._0;
                } else {
                  const _err$2 = _bind$13;
                  _err = _err$2._0;
                  break _L;
                }
                const _tmp$39 = _tmp$38;
                if (_tmp$39.$tag === 1) {
                  const _Some = _tmp$39;
                  const _payload = _Some._0;
                  _cont$2(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$2(_err);
            }, _err_cont$2);
            let _tmp$38;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$38 = _ok._0;
            } else {
              return _bind$12;
            }
            const _tmp$39 = _tmp$38;
            if (_tmp$39.$tag === 1) {
              const _Some = _tmp$39;
              const _payload = _Some._0;
              return _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1003(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17388State__2(_payload, hold, url, _cont$2, _err_cont$2));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          });
          const fetcher = _p$68;
          const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_8"), "mountDeliverablePanel"), [_M0FP46vectie8moonproj7browser4host4prop(h, "host"), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: fetcher }], 1))]));
          let dispose;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            dispose = _ok._0;
          } else {
            return _bind$12;
          }
          const _bind$13 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
            const _bind$14 = _M0FP46vectie8moonproj7browser4host4wait(() => {
              const _tmp$38 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
              const _p$69 = (resolve) => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("setTimeout"), [resolve, 20]);
              return _M0FP46vectie8moonproj7browser4host4make(_tmp$38, [_p$69]);
            }, (_cont_param) => {
              let _err;
              _L: {
                const _bind$15 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1004(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__5(_cont_param, cancel, api, board, h, release, dispose, _cont$2, _err_cont$2));
                let _tmp$38;
                if (_bind$15.$tag === 1) {
                  const _ok = _bind$15;
                  _tmp$38 = _ok._0;
                } else {
                  const _err$2 = _bind$15;
                  _err = _err$2._0;
                  break _L;
                }
                const _tmp$39 = _tmp$38;
                if (_tmp$39.$tag === 1) {
                  const _Some = _tmp$39;
                  const _payload = _Some._0;
                  _cont$2(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$2(_err);
            }, _err_cont$2);
            let _tmp$38;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _tmp$38 = _ok._0;
            } else {
              return _bind$14;
            }
            const _tmp$39 = _tmp$38;
            if (_tmp$39.$tag === 1) {
              const _Some = _tmp$39;
              const _payload = _Some._0;
              return _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1004(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17698State__5(_payload, cancel, api, board, h, release, dispose, _cont$2, _err_cont$2));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          }, (_cont_param) => {
            let _err;
            _L: {
              const _bind$14 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1002(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17348State__0(_cont_param, release, dispose));
              let _tmp$38;
              if (_bind$14.$tag === 1) {
                const _ok = _bind$14;
                _tmp$38 = _ok._0;
              } else {
                const _err$2 = _bind$14;
                _err = _err$2._0;
                break _L;
              }
              const _tmp$39 = _tmp$38;
              if (_tmp$39.$tag === 1) {
                const _Some = _tmp$39;
                const _payload = _Some._0;
                _cont(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _bind$14;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _bind$14 = _ok._0;
          } else {
            return _bind$13;
          }
          if (_bind$14 === undefined) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          } else {
            const _Some = _bind$14;
            const _payload = _Some;
            return _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1002(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS17348State__0(_payload, release, dispose));
          }
        });
        return _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixture(_p$67);
      };
      _M0FP46vectie8moonproj7browser4host6invoke(_tmp$37, [_p$65, _p$66]);
      _tmp$36 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$37 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_0"), "default");
  const _p$65 = "repeated saves serialize; save cannot be cancelled as if no child exists";
  const _p$66 = () => {
    const _p$67 = (arg_0) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const api = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "api");
      const board = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "board");
      const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_9"), "harness"), []));
      let h;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        h = _ok._0;
      } else {
        return _bind$9;
      }
      const release = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
      const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$38 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
        const _p$68 = (resolve) => {
          release.val = resolve;
          release.val;
          return _M0FP46vectie8moonproj7browser4host5undef();
        };
        return _M0FP46vectie8moonproj7browser4host4make(_tmp$38, [_p$68]);
      });
      let hold;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        hold = _ok._0;
      } else {
        return _bind$10;
      }
      const saves = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
      const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser26deliverable__sources__test12local__fetch.val, [api]));
      let base;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        base = _ok._0;
      } else {
        return _bind$11;
      }
      const _p$68 = (url, opts) => _M0FP46vectie8moonproj7browser4host7promise((_cont$2, _err_cont$2) => {
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$69 = "/source-assignment";
          return _M0FP46vectie8moonproj7browser4host4call(url, "endsWith", [_p$69]);
        });
        let _tmp$38;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$38 = _ok._0;
        } else {
          return _bind$12;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$38)) {
          saves.val = _M0FP46vectie8moonproj7browser4host7combine(saves.val, 1);
          saves.val;
          const _bind$13 = _M0FP46vectie8moonproj7browser4host4wait(() => hold, (_cont_param) => {
            let _err;
            _L: {
              const _bind$14 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1006(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18778State__1(_cont_param, base, url, opts));
              let _tmp$39;
              if (_bind$14.$tag === 1) {
                const _ok = _bind$14;
                _tmp$39 = _ok._0;
              } else {
                const _err$2 = _bind$14;
                _err = _err$2._0;
                break _L;
              }
              const _tmp$40 = _tmp$39;
              if (_tmp$40.$tag === 1) {
                const _Some = _tmp$40;
                const _payload = _Some._0;
                _cont$2(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _tmp$39;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$39 = _ok._0;
          } else {
            return _bind$13;
          }
          const _tmp$40 = _tmp$39;
          if (_tmp$40.$tag === 1) {
            const _Some = _tmp$40;
            const _payload = _Some._0;
            return _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1006(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18778State__1(_payload, base, url, opts));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          return _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1006(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18778State__0(undefined, base, url, opts));
        }
      });
      const fetcher = _p$68;
      const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_8"), "mountDeliverablePanel"), [_M0FP46vectie8moonproj7browser4host4prop(h, "host"), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: fetcher }], 1))]));
      let dispose;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        dispose = _ok._0;
      } else {
        return _bind$12;
      }
      const _bind$13 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const _bind$14 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$38 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
          const _p$69 = (resolve) => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("setTimeout"), [resolve, 20]);
          return _M0FP46vectie8moonproj7browser4host4make(_tmp$38, [_p$69]);
        }, (_cont_param) => {
          let _err;
          _L: {
            const _bind$15 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1007(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__5(_cont_param, api, board, h, release, saves, _cont$2, _err_cont$2));
            let _tmp$38;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$38 = _ok._0;
            } else {
              const _err$2 = _bind$15;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$39 = _tmp$38;
            if (_tmp$39.$tag === 1) {
              const _Some = _tmp$39;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$38;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$38 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$39 = _tmp$38;
        if (_tmp$39.$tag === 1) {
          const _Some = _tmp$39;
          const _payload = _Some._0;
          return _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1007(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18998State__5(_payload, api, board, h, release, saves, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$14 = _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1005(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18738State__0(_cont_param, release, dispose));
          let _tmp$38;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$38 = _ok._0;
          } else {
            const _err$2 = _bind$14;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$39 = _tmp$38;
          if (_tmp$39.$tag === 1) {
            const _Some = _tmp$39;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _bind$14;
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _bind$14 = _ok._0;
      } else {
        return _bind$13;
      }
      if (_bind$14 === undefined) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$14;
        const _payload = _Some;
        return _M0FP46vectie8moonproj7browser26deliverable__sources__test10initializeN16_2aasync__driverS1005(new _M0DTP46vectie8moonproj7browser26deliverable__sources__test72_24vectie_2fmoonproj_2fbrowser_2fdeliverable__sources__test_2einitializeL5StateS18738State__0(_payload, release, dispose));
      }
    });
    return _M0FP46vectie8moonproj7browser26deliverable__sources__test7fixture(_p$67);
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$37, [_p$65, _p$66]);
  const _tmp$38 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_0"), "default");
  const _p$67 = "editor is absent on boards without sources, imported boards and rework scopes";
  const _p$68 = () => {
    const original = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_5"), "compileDeliverable"), [_M0FP46vectie8moonproj7browser26deliverable__sources__test7options.val]);
    const base = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "entries", _1: _M0FP46vectie8moonproj7browser4host8sequence([]) }, { _0: "selected", _1: _M0FP46vectie8moonproj7browser4host4prop(original, "id") }, { _0: "draft", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)) }, { _0: "busy", _1: false }], 4));
    const _tmp$39 = { _0: "id", _1: _M0FP46vectie8moonproj7browser4host4prop(original, "id") };
    const _tmp$40 = { _0: "source", _1: _M0FP46vectie8moonproj7browser4host4prop(original, "source") };
    const _tmp$41 = { _0: "tasks", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(original, "source"), "tasks") };
    const _p$69 = "in_progress";
    const _tmp$42 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$39, _tmp$40, _tmp$41, { _0: "status", _1: _p$69 }], 4));
    const _tmp$43 = { _0: "id", _1: _M0FP46vectie8moonproj7browser4host4prop(original, "id") };
    const _tmp$44 = { _0: "source", _1: _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host4prop(original, "source"), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "local_evidence", _1: _M0FP46vectie8moonproj7browser4host5undef() }], 1))]) };
    const _tmp$45 = { _0: "tasks", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(original, "source"), "tasks") };
    const _p$70 = "awaiting_import";
    const _tmp$46 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$43, _tmp$44, _tmp$45, { _0: "status", _1: _p$70 }], 4));
    const _tmp$47 = { _0: "id", _1: _M0FP46vectie8moonproj7browser4host4prop(original, "id") };
    const _tmp$48 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$49 = _M0FP46vectie8moonproj7browser4host4prop(original, "source");
    const _p$71 = "draft";
    const _tmp$50 = { _0: "source", _1: _M0FP46vectie8moonproj7browser4host5merge([_tmp$48, _tmp$49, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "rework", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "invalidated_task_ids", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$71]) }, { _0: "retained", _1: _M0FP46vectie8moonproj7browser4host8sequence([]) }], 2)) }], 1))]) };
    const _tmp$51 = { _0: "tasks", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(original, "source"), "tasks") };
    const _p$72 = "awaiting_import";
    const _bind$9 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_tmp$42, _tmp$46, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$47, _tmp$50, _tmp$51, { _0: "status", _1: _p$72 }], 4))]));
    const _bind$10 = _bind$9.length;
    let _tmp$52 = 0;
    while (true) {
      const _ = _tmp$52;
      if (_ < _bind$10) {
        const item = _bind$9[_];
        const _tmp$53 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_1"), "default");
        const _tmp$54 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser26deliverable__sources__test13api__bindings, "dependency_8"), "renderDeliverablePanel"), [_M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), base, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "entries", _1: _M0FP46vectie8moonproj7browser4host8sequence([item]) }], 1))])]);
        const _tmp$55 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
        const _p$73 = "data-source-task";
        const _p$74 = "";
        _M0FP46vectie8moonproj7browser4host4call(_tmp$53, "doesNotMatch", [_tmp$54, _M0FP46vectie8moonproj7browser4host4make(_tmp$55, [_p$73, _p$74])]);
        _tmp$52 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$38, [_p$67, _p$68]);
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}
_M0FP46vectie8moonproj7browser26deliverable__sources__test10initialize({meta:import.meta,dependency_0,dependency_1,dependency_2,dependency_3,dependency_4,dependency_5,dependency_6,dependency_7,dependency_8,dependency_9});
