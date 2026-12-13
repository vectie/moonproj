// Generated from browser/portfolio_host by moon run scripts/build_platform.mbtx
import * as dependency_0 from "node:http";
import * as dependency_1 from "node:fs/promises";
import * as dependency_2 from "node:crypto";
import * as dependency_3 from "node:child_process";
import * as dependency_4 from "node:path";
import * as dependency_5 from "node:os";
import * as dependency_6 from "node:util";
import * as dependency_7 from "./deliverable_host.mjs";
import * as dependency_8 from "./portfolio_execution.mjs";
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol = (n) => Object.is(typeof n, "symbol");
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
function _M0DTP46vectie8moonproj7browser15portfolio__host55_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2esaveL5StateS3168State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser15portfolio__host55_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2esaveL5StateS3168State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__host55_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2esaveL5StateS3168State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__host55_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2esaveL5StateS3168State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15portfolio__host71_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eread__operator__jsonL5StateS3428State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser15portfolio__host71_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eread__operator__jsonL5StateS3428State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__host71_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eread__operator__jsonL5StateS3428State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__host71_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eread__operator__jsonL5StateS3428State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15portfolio__host71_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eread__operator__jsonL5StateS3428State__2(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__host71_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eread__operator__jsonL5StateS3428State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser15portfolio__host71_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eread__operator__jsonL5StateS3428State__3(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__host71_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eread__operator__jsonL5StateS3428State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser15portfolio__host68_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__configL5StateS3878State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser15portfolio__host68_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__configL5StateS3878State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__host64_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2erun__moonflowL5StateS4018State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser15portfolio__host64_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2erun__moonflowL5StateS4018State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__host64_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2erun__moonflowL5StateS4018State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser15portfolio__host64_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2erun__moonflowL5StateS4018State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15portfolio__host64_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2erun__moonflowL5StateS4018State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser15portfolio__host64_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2erun__moonflowL5StateS4018State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser15portfolio__host64_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2erun__moonflowL5StateS4018State__3(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser15portfolio__host64_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2erun__moonflowL5StateS4018State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser15portfolio__host63_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2ehandoff__forL5StateS4478State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__host63_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2ehandoff__forL5StateS4478State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__host63_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2ehandoff__forL5StateS4478State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser15portfolio__host63_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2ehandoff__forL5StateS4478State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15portfolio__host63_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2ehandoff__forL5StateS4478State__2(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__host63_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2ehandoff__forL5StateS4478State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__3(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__4(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__5(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__6(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__7(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__7.prototype.$tag = 7;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP46vectie8moonproj7browser15portfolio__host67_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eportfolio__stateL5StateS6008State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser15portfolio__host67_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eportfolio__stateL5StateS6008State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__host67_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eportfolio__stateL5StateS5958State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser15portfolio__host67_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eportfolio__stateL5StateS5958State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__host67_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eportfolio__stateL5StateS5959_2afor__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host67_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eportfolio__stateL5StateS5959_2afor__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15portfolio__host67_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eportfolio__stateL5StateS5958State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser15portfolio__host67_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eportfolio__stateL5StateS5958State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6648State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6648State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6648State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6648State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6688State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6688State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6688State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6688State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6508State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6508State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__5(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__6(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__7(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__7.prototype.$tag = 7;
function _M0DTP46vectie8moonproj7browser15portfolio__host59_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eshutdownL5StateS8318State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser15portfolio__host59_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eshutdownL5StateS8318State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__host59_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eshutdownL5StateS8318State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__host59_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eshutdownL5StateS8318State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15portfolio__host59_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eshutdownL5StateS8319_2afor__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser15portfolio__host59_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eshutdownL5StateS8319_2afor__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser15portfolio__host59_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eshutdownL5StateS8318State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser15portfolio__host59_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eshutdownL5StateS8318State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__2(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__3(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__4(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__5(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__6(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__7(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__7.prototype.$tag = 7;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__8(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__8.prototype.$tag = 8;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__9(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__9.prototype.$tag = 9;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__10(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__10.prototype.$tag = 10;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__11(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__11.prototype.$tag = 11;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__12(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__12.prototype.$tag = 12;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__13(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__13.prototype.$tag = 13;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__14(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__14.prototype.$tag = 14;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__15(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__15.prototype.$tag = 15;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__16(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__16.prototype.$tag = 16;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__17(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__17.prototype.$tag = 17;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__18(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__18.prototype.$tag = 18;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__19(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__19.prototype.$tag = 19;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__20(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__20.prototype.$tag = 20;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__21(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__21.prototype.$tag = 21;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__22(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__22.prototype.$tag = 22;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__23(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__23.prototype.$tag = 23;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__24(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__24.prototype.$tag = 24;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__25(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__25.prototype.$tag = 25;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__26(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__26.prototype.$tag = 26;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__27(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__27.prototype.$tag = 27;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__28(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__28.prototype.$tag = 28;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__29(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__29.prototype.$tag = 29;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__30(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__30.prototype.$tag = 30;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__31(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__31.prototype.$tag = 31;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__32(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__32.prototype.$tag = 32;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__33(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__33.prototype.$tag = 33;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__34(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__34.prototype.$tag = 34;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__35(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__35.prototype.$tag = 35;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__36(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__36.prototype.$tag = 36;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__37(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__37.prototype.$tag = 37;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__38(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__38.prototype.$tag = 38;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__39(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__39.prototype.$tag = 39;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__40(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__40.prototype.$tag = 40;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__41(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__41.prototype.$tag = 41;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__42(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__42.prototype.$tag = 42;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__43(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__43.prototype.$tag = 43;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__44(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__44.prototype.$tag = 44;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__45(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__45.prototype.$tag = 45;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__46(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__46.prototype.$tag = 46;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS90310_2afor__47(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS90310_2afor__47.prototype.$tag = 47;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__48(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__48.prototype.$tag = 48;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__49(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__49.prototype.$tag = 49;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__50(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__50.prototype.$tag = 50;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__51(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__51.prototype.$tag = 51;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__52(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__52.prototype.$tag = 52;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__53(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__53.prototype.$tag = 53;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__54(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__54.prototype.$tag = 54;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__55(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__55.prototype.$tag = 55;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__56(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__56.prototype.$tag = 56;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__57(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__57.prototype.$tag = 57;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__58(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__58.prototype.$tag = 58;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__59(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__59.prototype.$tag = 59;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__60(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__60.prototype.$tag = 60;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__61(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__61.prototype.$tag = 61;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS10758State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS10758State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS12138State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS12138State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8998State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8998State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8748State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8748State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8748State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8748State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8748State__2(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8748State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8748State__3(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8748State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8818State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8818State__0.prototype.$tag = 0;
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
var _M0FP46vectie8moonproj7browser15portfolio__host17exec__file__async = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15portfolio__host4data = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15portfolio__host11state__path = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP46vectie8moonproj7browser4host6absent = _p;
var _M0FP46vectie8moonproj7browser15portfolio__host4repo = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser4host7thrower = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15portfolio__host13api__bindings = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
var _M0FP46vectie8moonproj7browser15portfolio__host23execution__config__path = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS413 = 1;
var _M0FP46vectie8moonproj7browser15portfolio__host7catalog = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15portfolio__host5state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15portfolio__host3sha = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15portfolio__host6active = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15portfolio__host12deliverables = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15portfolio__host8key__for = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15portfolio__host4dist = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15portfolio__host4port = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15portfolio__host11clean__time = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15portfolio__host11save__chain = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15portfolio__host6server = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15portfolio__host4send = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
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
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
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
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS413;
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
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS419(_state) {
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
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS419(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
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
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS419(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS433(_state) {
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
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS433(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS433(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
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
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS433(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS433(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS473GuE(_state) {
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS473GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS473GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS473GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS473GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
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
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS473GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS473GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS515GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS515GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS515GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS515GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS515GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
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
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS538GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(_state) {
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS538GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS538GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f95(_cont_param, _controller, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS538GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS538GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS538GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS538GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f94(_cont_param, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS538GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS538GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueEE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS604GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS604GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS604GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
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
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS604GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS604GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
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
function _M0FP46vectie8moonproj7browser4host8sequence(items) {
  return items;
}
function _M0FP46vectie8moonproj7browser4host8fallback(item, other) {
  return _M0FP46vectie8moonproj7browser4host6truthy(item) ? item : other();
}
function _M0FP46vectie8moonproj7browser4host11then__value(item, next) {
  return _M0FP46vectie8moonproj7browser4host6truthy(item) ? next() : item;
}
function _M0FP46vectie8moonproj7browser4host14default__value(item, other) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? other() : item;
}
function _M0FP46vectie8moonproj7browser4host16optional__method(target, key, args) {
  return _M0FP46vectie8moonproj7browser4host6exists(_M0FP46vectie8moonproj7browser4host3opt(target, key)) ? _M0FP46vectie8moonproj7browser4host4call(target, key, args) : _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser4host10type__name(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? "number" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? "boolean" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? "string" : _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? "undefined" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol(item) ? "symbol" : !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(item) && _M0FP46vectie8moonproj7browser4host6exists(_M0FP46vectie8moonproj7browser4host3opt(item, "call")) ? "function" : "object";
}
function _M0FP46vectie8moonproj7browser4host7checked(op) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, undefined);
}
function _M0FP46vectie8moonproj7browser4host6create(name, args) {
  return _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value(name), args);
}
function _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS797(_state) {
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
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS797(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS797(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
}
function _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS819(_state) {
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
      const _bind$5 = _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS819(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS819(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_payload));
  }
}
function _M0FP46vectie8moonproj7browser4host6scalar(target, key) {
  return _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(target, key));
}
function _M0FP46vectie8moonproj7browser4host12throw__value(err) {
  return _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host7thrower.val, [err]);
}
function _M0FP46vectie8moonproj7browser4host15wrap__exception(op) {
  let _try_err;
  _L: {
    const _bind$3 = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, undefined);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      const _err = _bind$3;
      _try_err = _err._0;
      break _L;
    }
    return new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(_tmp$2);
  }
  const _Error_ = _try_err;
  const _err = _Error_._0;
  return new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_err);
}
function _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS850(_state) {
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS850(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_cont_param));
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS850(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_cont_param));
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
      return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS850(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS850(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_err));
}
function _M0FP46vectie8moonproj7browser4host6reject(reason) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP46vectie8moonproj7browser4host12BrowserErrorE3Err(new _M0DTPC15error5Error64vectie_2fmoonproj_2fbrowser_2fhost_2eBrowserError_2eBrowserError(reason));
}
function _M0FP46vectie8moonproj7browser15portfolio__host4saveN16_2aasync__driverS880(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const temp = _State_1._1;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "rename"), [temp, _M0FP46vectie8moonproj7browser15portfolio__host11state__path.val]), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser15portfolio__host4saveN16_2aasync__driverS880(new _M0DTP46vectie8moonproj7browser15portfolio__host55_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2esaveL5StateS3168State__0(_cont_param));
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host55_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2esaveL5StateS3168State__0(_payload);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15portfolio__host4save() {
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [_M0FP46vectie8moonproj7browser15portfolio__host5state.val, _M0FP46vectie8moonproj7browser4host6absent, 2]);
  const _p$2 = "\n";
  const snapshot = _M0FP46vectie8moonproj7browser4host7combine(_tmp$2, _p$2);
  const _tmp$3 = _M0FP46vectie8moonproj7browser15portfolio__host11save__chain.val;
  const _p$3 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _p$4 = `${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser15portfolio__host11state__path.val)}.${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("process"), "pid"))}.tmp`;
    const temp = _p$4;
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "writeFile"), [temp, snapshot, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "mode", _1: 384 }], 1))]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser15portfolio__host4saveN16_2aasync__driverS880(new _M0DTP46vectie8moonproj7browser15portfolio__host55_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2esaveL5StateS3168State__1(_cont_param, temp, _cont, _err_cont));
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          const _err$2 = _bind$4;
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
      return _M0FP46vectie8moonproj7browser15portfolio__host4saveN16_2aasync__driverS880(new _M0DTP46vectie8moonproj7browser15portfolio__host55_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2esaveL5StateS3168State__1(_payload, temp, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP46vectie8moonproj7browser15portfolio__host11save__chain.val = _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "then", [_p$3]);
  _M0FP46vectie8moonproj7browser15portfolio__host11save__chain.val;
  return _M0FP46vectie8moonproj7browser15portfolio__host11save__chain.val;
}
function _M0FP46vectie8moonproj7browser15portfolio__host20read__operator__jsonN16_2aasync__driverS906(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._1;
        const _cont_param = _State_0._0;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host4call(_arg, "parse", [_cont_param])));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const file = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_cont_param$2, "isFile", []));
          return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$2, () => {
            const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "uid"), _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("process"), "getuid", []));
            return _p$3;
          }), () => {
            const _p$3 = _M0MPC16double6Double7to__int(_M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "mode"))) & _M0MPC16double6Double7to__int(_M0FP46vectie8moonproj7browser4host6number(63));
            const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_p$3, 0);
            return _p$4;
          });
        });
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$3)) {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$2 = "Operator file must be owner-only and regular";
          const _bind$4 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$2]));
          let _tmp$5;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$5 = _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
        }
        const _arg$2 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
          const _p$2 = "utf8";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [file, _p$2]);
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP46vectie8moonproj7browser15portfolio__host20read__operator__jsonN16_2aasync__driverS906(new _M0DTP46vectie8moonproj7browser15portfolio__host71_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eread__operator__jsonL5StateS3428State__0(_cont_param$3, _arg$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host71_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eread__operator__jsonL5StateS3428State__0(_payload, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._3;
        const _cont$2 = _State_2._2;
        const file$2 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$3)) {
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$2 = "Operator file must have a canonical absolute path";
          const _bind$5 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$6, [_p$2]));
          let _tmp$7;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$7 = _ok._0;
          } else {
            return _bind$5;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$7));
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "lstat"), [file$2]), (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser15portfolio__host20read__operator__jsonN16_2aasync__driverS906(new _M0DTP46vectie8moonproj7browser15portfolio__host71_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eread__operator__jsonL5StateS3428State__1(_cont_param$4, file$2, _cont$2, _err_cont$2));
            let _tmp$6;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$6 = _ok._0;
            } else {
              const _err$2 = _bind$6;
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
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$6 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$7 = _tmp$6;
        if (_tmp$7.$tag === 1) {
          const _Some = _tmp$7;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host71_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eread__operator__jsonL5StateS3428State__1(_payload, file$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._3;
        const _cont$3 = _State_3._2;
        const file$3 = _State_3._1;
        const _cont_param$4 = _State_3._0;
        const _p$2 = !_M0FP46vectie8moonproj7browser4host4same(_cont_param$4, file$3);
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host71_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eread__operator__jsonL5StateS3428State__2(_p$2, file$3, _cont$3, _err_cont$3);
        continue _L;
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15portfolio__host20read__operator__json(file) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default"), "isAbsolute", [file]));
    const condition = _p$2;
    if (_M0FP46vectie8moonproj7browser4host6truthy(condition)) {
      return _M0FP46vectie8moonproj7browser15portfolio__host20read__operator__jsonN16_2aasync__driverS906(new _M0DTP46vectie8moonproj7browser15portfolio__host71_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eread__operator__jsonL5StateS3428State__2(condition, file, _cont, _err_cont));
    } else {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "realpath"), [file]), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser15portfolio__host20read__operator__jsonN16_2aasync__driverS906(new _M0DTP46vectie8moonproj7browser15portfolio__host71_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eread__operator__jsonL5StateS3428State__3(_cont_param, file, _cont, _err_cont));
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
        return _M0FP46vectie8moonproj7browser15portfolio__host20read__operator__jsonN16_2aasync__driverS906(new _M0DTP46vectie8moonproj7browser15portfolio__host71_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eread__operator__jsonL5StateS3428State__3(_payload, file, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  });
}
function _M0FP46vectie8moonproj7browser15portfolio__host17execution__configN16_2aasync__driverS954(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "contract_id");
    const _p$2 = "moonproj.portfolio-execution-config.v1";
    const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$2, _p$2);
    return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$3, () => {
      const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default"), "isAbsolute", [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "workspace_root"), () => {
        const _p$5 = "";
        return _p$5;
      })]));
      return _p$4;
    }), () => {
      const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default"), "isAbsolute", [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "review_file"), () => {
        const _p$5 = "";
        return _p$5;
      })]));
      return _p$4;
    }), () => {
      const _p$4 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "model_selector"));
      const _p$5 = "string";
      const _p$6 = !_M0FP46vectie8moonproj7browser4host4same(_p$4, _p$5);
      return _p$6;
    });
  });
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$2)) {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$2 = "Invalid portfolio execution configuration";
    const _bind$4 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$2]));
    let _tmp$4;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$4 = _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_cont_param));
}
function _M0FP46vectie8moonproj7browser15portfolio__host17execution__config() {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser15portfolio__host23execution__config__path.val);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host6absent));
    }
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host20read__operator__json(_M0FP46vectie8moonproj7browser15portfolio__host23execution__config__path.val), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser15portfolio__host17execution__configN16_2aasync__driverS954(new _M0DTP46vectie8moonproj7browser15portfolio__host68_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__configL5StateS3878State__0(_cont_param));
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
      return _M0FP46vectie8moonproj7browser15portfolio__host17execution__configN16_2aasync__driverS954(new _M0DTP46vectie8moonproj7browser15portfolio__host68_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__configL5StateS3878State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}
function _M0FP46vectie8moonproj7browser15portfolio__host13run__moonflowN16_2aasync__driverS967(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _cont_param = _State_0._0;
        const stdout = _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "stdout");
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "parse", [stdout]));
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const args = _State_1._2;
        const binary = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_cont_param$2, "isFile", []));
          return _M0FP46vectie8moonproj7browser4host8fallback(_p$2, () => {
            const _p$3 = _M0MPC16double6Double7to__int(_M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "mode"))) & _M0MPC16double6Double7to__int(_M0FP46vectie8moonproj7browser4host6number(73));
            const _p$4 = _M0FP46vectie8moonproj7browser4host4same(_p$3, 0);
            return _p$4;
          });
        });
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$4)) {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$2 = "Configured MoonFlow binary is not executable";
          const _bind$5 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_p$2]));
          let _tmp$6;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$6 = _ok._0;
          } else {
            return _bind$5;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host17exec__file__async.val, [binary, args, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "cwd", _1: _M0FP46vectie8moonproj7browser15portfolio__host4repo.val }, { _0: "timeout", _1: 30000 }, { _0: "maxBuffer", _1: 1000000 }], 3))]), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser15portfolio__host13run__moonflowN16_2aasync__driverS967(new _M0DTP46vectie8moonproj7browser15portfolio__host64_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2erun__moonflowL5StateS4018State__0(_cont_param$3));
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
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host64_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2erun__moonflowL5StateS4018State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _cont$2 = _State_2._3;
        const args$2 = _State_2._2;
        const binary$2 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$3)) {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$2 = "MoonFlow binary must be a canonical absolute path";
          const _bind$6 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [_p$2]));
          let _tmp$8;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$8 = _ok._0;
          } else {
            return _bind$6;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$8));
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "lstat"), [binary$2]), (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser15portfolio__host13run__moonflowN16_2aasync__driverS967(new _M0DTP46vectie8moonproj7browser15portfolio__host64_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2erun__moonflowL5StateS4018State__1(_cont_param$4, binary$2, args$2, _cont$2, _err_cont$2));
            let _tmp$7;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$7;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$7 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host64_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2erun__moonflowL5StateS4018State__1(_payload, binary$2, args$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._4;
        const _cont$3 = _State_3._3;
        const args$3 = _State_3._2;
        const binary$3 = _State_3._1;
        const _cont_param$4 = _State_3._0;
        const _p$2 = !_M0FP46vectie8moonproj7browser4host4same(_cont_param$4, binary$3);
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host64_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2erun__moonflowL5StateS4018State__2(_p$2, binary$3, args$3, _cont$3, _err_cont$3);
        continue _L;
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15portfolio__host13run__moonflow(binary, args) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default"), "isAbsolute", [binary]));
    const condition = _p$2;
    if (_M0FP46vectie8moonproj7browser4host6truthy(condition)) {
      return _M0FP46vectie8moonproj7browser15portfolio__host13run__moonflowN16_2aasync__driverS967(new _M0DTP46vectie8moonproj7browser15portfolio__host64_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2erun__moonflowL5StateS4018State__2(condition, binary, args, _cont, _err_cont));
    } else {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "realpath"), [binary]), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser15portfolio__host13run__moonflowN16_2aasync__driverS967(new _M0DTP46vectie8moonproj7browser15portfolio__host64_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2erun__moonflowL5StateS4018State__3(_cont_param, binary, args, _cont, _err_cont));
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
        return _M0FP46vectie8moonproj7browser15portfolio__host13run__moonflowN16_2aasync__driverS967(new _M0DTP46vectie8moonproj7browser15portfolio__host64_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2erun__moonflowL5StateS4018State__3(_payload, binary, args, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  });
}
function _M0FP46vectie8moonproj7browser15portfolio__host8selected(product_id, requirement_id) {
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host7catalog.val, "products");
  const _p$2 = (item) => {
    const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(item, "id"), product_id);
    return _M0FP46vectie8moonproj7browser4host11then__value(_p$3, () => {
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(item, "lifecycle");
      const _p$4 = "active";
      const _p$5 = _M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$4);
      return _p$5;
    });
  };
  const product = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "find", [_p$2]);
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host3opt(product, "requirements");
  const _p$3 = (item) => {
    const _p$4 = "Requirement ID";
    const _p$5 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6lookup(item, _p$4), requirement_id);
    return _p$5;
  };
  const row = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$3, "find", [_p$3]);
  const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(product);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$4, () => {
    const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(row);
    return _p$5;
  }))) {
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$5 = "Unknown active product or requirement";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$5]));
  }
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "product", _1: product }, { _0: "row", _1: row }], 2));
}
function _M0FP46vectie8moonproj7browser15portfolio__host12handoff__forN16_2aasync__driverS1024(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const handoff = _State_0._3;
        const run_root = _State_0._2;
        const job = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_8"), "verifyPlanReview"), [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "review", _1: _cont_param }, { _0: "handoff", _1: handoff }, { _0: "job", _1: job }], 3))]));
        let approval;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          approval = _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "handoff", _1: handoff }, { _0: "approval", _1: approval }, { _0: "runRoot", _1: run_root }], 3))));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const run_root$2 = _State_1._4;
        const row = _State_1._3;
        const config = _State_1._2;
        const job$2 = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_8"), "createExecutionHandoff"), [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "job", _1: job$2 }, { _0: "planText", _1: _cont_param$2 }, { _0: "requirement", _1: row }, { _0: "workspaceRoot", _1: _M0FP46vectie8moonproj7browser4host4prop(config, "workspace_root") }, { _0: "modelSelector", _1: _M0FP46vectie8moonproj7browser4host4prop(config, "model_selector") }, { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser4host4prop(job$2, "updatedAt") }], 6))]));
        let handoff$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          handoff$2 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host20read__operator__json(_M0FP46vectie8moonproj7browser4host4prop(config, "review_file")), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser15portfolio__host12handoff__forN16_2aasync__driverS1024(new _M0DTP46vectie8moonproj7browser15portfolio__host63_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2ehandoff__forL5StateS4478State__0(_cont_param$3, job$2, run_root$2, handoff$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host63_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2ehandoff__forL5StateS4478State__0(_payload, job$2, run_root$2, handoff$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._3;
        const _cont$2 = _State_2._2;
        const job$3 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$3);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$3 = "Implementation handoff is not configured";
          const _bind$6 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_p$3]));
          let _tmp$6;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$6 = _ok._0;
          } else {
            return _bind$6;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser15portfolio__host8selected(_M0FP46vectie8moonproj7browser4host4prop(job$3, "productId"), _M0FP46vectie8moonproj7browser4host4prop(job$3, "requirementId")));
        let group_4815;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          group_4815 = _ok._0;
        } else {
          return _bind$6;
        }
        const row$2 = _M0FP46vectie8moonproj7browser4host4prop(group_4815, "row");
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
          const _tmp$6 = _M0FP46vectie8moonproj7browser15portfolio__host4data.val;
          const _p$3 = "runs";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "join", [_tmp$6, _p$3, _M0FP46vectie8moonproj7browser4host4prop(job$3, "runId")]);
        });
        let run_root$3;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          run_root$3 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default"), "join", [run_root$3, _M0FP46vectie8moonproj7browser4host4prop(job$3, "artifactRef")]);
          const _p$3 = "utf8";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_tmp$6, _p$3]);
        }, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP46vectie8moonproj7browser15portfolio__host12handoff__forN16_2aasync__driverS1024(new _M0DTP46vectie8moonproj7browser15portfolio__host63_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2ehandoff__forL5StateS4478State__1(_cont_param$4, job$3, _cont_param$3, row$2, run_root$3, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host63_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2ehandoff__forL5StateS4478State__1(_payload, job$3, _cont_param$3, row$2, run_root$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15portfolio__host12handoff__for(job) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host17execution__config(), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser15portfolio__host12handoff__forN16_2aasync__driverS1024(new _M0DTP46vectie8moonproj7browser15portfolio__host63_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2ehandoff__forL5StateS4478State__2(_cont_param, job, _cont, _err_cont));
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
      return _M0FP46vectie8moonproj7browser15portfolio__host12handoff__forN16_2aasync__driverS1024(new _M0DTP46vectie8moonproj7browser15portfolio__host63_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2ehandoff__forL5StateS4478State__2(_payload, job, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}
function _M0FP46vectie8moonproj7browser15portfolio__host14execution__forN16_2aasync__driverS1075(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const execution = _State_0._1;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(execution));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg = _State_1._2;
        const execution$2 = _State_1._1;
        const _cont_param = _State_1._0;
        const invocation = _M0FP46vectie8moonproj7browser4host4call(_arg, "parse", [_cont_param]);
        const _p$2 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(invocation, "request"), "request_id"), _M0FP46vectie8moonproj7browser4host4prop(execution$2, "requestId"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$3 = "Stored invocation does not match the MoonFlow attempt";
          const _bind$3 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$3]));
          let _tmp$4;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$4 = _ok._0;
          } else {
            return _bind$3;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
        }
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(execution$2, "invocationPrepared", true));
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(invocation, "config"), "provider_calls_forbidden"), false);
          return _M0FP46vectie8moonproj7browser4host3put(execution$2, "providerCallsForbidden", _p$3);
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__0(undefined, execution$2);
        continue _L;
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont = _State_2._4;
        const _cont = _State_2._3;
        const invocation_path = _State_2._2;
        const execution$3 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$2)) {
          const _arg$2 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
          const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
            const _p$3 = "utf8";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [invocation_path, _p$3]);
          }, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$6 = _M0FP46vectie8moonproj7browser15portfolio__host14execution__forN16_2aasync__driverS1075(new _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__1(_cont_param$3, execution$3, _arg$2));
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__1(_payload, execution$3, _arg$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__0(undefined, execution$3);
          continue _L;
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg$2 = _State_3._5;
        const _err_cont$2 = _State_3._4;
        const _cont$2 = _State_3._3;
        const handoff = _State_3._2;
        const run_root = _State_3._1;
        const _cont_param$3 = _State_3._0;
        const arguments$$ = [handoff, _M0FP46vectie8moonproj7browser4host4call(_arg$2, "parse", [_cont_param$3])];
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_8"), "projectExecution"), arguments$$));
        let execution$4;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          execution$4 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
          const _p$3 = "runtime";
          const _p$4 = "capability-invocation.json";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "join", [run_root, _p$3, _p$4]);
        });
        let invocation_path$2;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          invocation_path$2 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "access"), [invocation_path$2]);
          const _p$3 = () => true;
          const _p$4 = (error_value) => {
            const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(error_value, "code");
            const _p$5 = "ENOENT";
            const _p$6 = _M0FP46vectie8moonproj7browser4host4same(_tmp$4, _p$5);
            if (_M0FP46vectie8moonproj7browser4host6truthy(_p$6)) {
              return false;
            }
            return _M0FP46vectie8moonproj7browser4host12throw__value(error_value);
          };
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "then", [_p$3, _p$4]);
        }, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP46vectie8moonproj7browser15portfolio__host14execution__forN16_2aasync__driverS1075(new _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__2(_cont_param$4, execution$4, invocation_path$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__2(_payload, execution$4, invocation_path$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$3 = _State_4._5;
        const _cont$3 = _State_4._4;
        const projection_path = _State_4._3;
        const handoff$2 = _State_4._2;
        const run_root$2 = _State_4._1;
        const _cont_param$4 = _State_4._0;
        const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$4);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
          const _p$4 = "ready_for_moonflow";
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$4 }, { _0: "runId", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$2, "identity"), "runId") }, { _0: "sessionId", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$2, "identity"), "sessionId") }, { _0: "goalId", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$2, "identity"), "goalId") }, { _0: "accepted", _1: false }], 5))));
        }
        const _arg$3 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
        const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
          const _p$4 = "utf8";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [projection_path, _p$4]);
        }, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP46vectie8moonproj7browser15portfolio__host14execution__forN16_2aasync__driverS1075(new _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__3(_cont_param$5, run_root$2, handoff$2, _cont$3, _err_cont$3, _arg$3));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__3(_payload, run_root$2, handoff$2, _cont$3, _err_cont$3, _arg$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$4 = _State_5._4;
        const _cont$4 = _State_5._3;
        const manifest = _State_5._2;
        const run_root$3 = _State_5._1;
        const _cont_param$5 = _State_5._0;
        const handoff$3 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$5, "handoff");
        const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(manifest, "contract_id");
        const _p$4 = "moonproj.portfolio-execution-handoff.v1";
        const _p$5 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$7, _p$4);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$5, () => {
          const _p$6 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(manifest, "plan_digest"), _M0FP46vectie8moonproj7browser4host4prop(handoff$3, "planDigest"));
          return _p$6;
        }), () => {
          const _p$6 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(manifest, "run_id"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$3, "identity"), "runId"));
          return _p$6;
        }))) {
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$6 = "Stored handoff no longer matches the approved plan";
          const _bind$9 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$8, [_p$6]));
          let _tmp$9;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$9 = _ok._0;
          } else {
            return _bind$9;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$9));
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
          const _p$6 = ".moonsuite";
          const _p$7 = "products";
          const _p$8 = "moonflow";
          const _p$9 = "runs";
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$3, "identity"), "runId");
          const _p$10 = "projection.json";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$8, "join", [run_root$3, _p$6, _p$7, _p$8, _p$9, _tmp$9, _p$10]);
        });
        let projection_path$2;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          projection_path$2 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "access"), [projection_path$2]);
          const _p$6 = () => true;
          const _p$7 = (error_value) => {
            const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(error_value, "code");
            const _p$8 = "ENOENT";
            const _p$9 = _M0FP46vectie8moonproj7browser4host4same(_tmp$9, _p$8);
            if (_M0FP46vectie8moonproj7browser4host6truthy(_p$9)) {
              return false;
            }
            return _M0FP46vectie8moonproj7browser4host12throw__value(error_value);
          };
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$8, "then", [_p$6, _p$7]);
        }, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser15portfolio__host14execution__forN16_2aasync__driverS1075(new _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__4(_cont_param$6, run_root$3, handoff$3, projection_path$2, _cont$4, _err_cont$4));
            let _tmp$8;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$8 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$9 = _tmp$8;
            if (_tmp$9.$tag === 1) {
              const _Some = _tmp$9;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$8;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$8 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__4(_payload, run_root$3, handoff$3, projection_path$2, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _arg$4 = _State_6._5;
        const _err_cont$5 = _State_6._4;
        const _cont$5 = _State_6._3;
        const run_root$4 = _State_6._2;
        const job = _State_6._1;
        const _cont_param$6 = _State_6._0;
        const manifest$2 = _M0FP46vectie8moonproj7browser4host4call(_arg$4, "parse", [_cont_param$6]);
        const _bind$11 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host12handoff__for(job), (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP46vectie8moonproj7browser15portfolio__host14execution__forN16_2aasync__driverS1075(new _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__5(_cont_param$7, run_root$4, manifest$2, _cont$5, _err_cont$5));
            let _tmp$10;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$10 = _ok._0;
            } else {
              const _err$2 = _bind$12;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$11 = _tmp$10;
            if (_tmp$11.$tag === 1) {
              const _Some = _tmp$11;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$10;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$10 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$11 = _tmp$10;
        if (_tmp$11.$tag === 1) {
          const _Some = _tmp$11;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__5(_payload, run_root$4, manifest$2, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_7 = _state$2;
        const _err_cont$6 = _State_7._5;
        const _cont$6 = _State_7._4;
        const manifest_path = _State_7._3;
        const run_root$5 = _State_7._2;
        const job$2 = _State_7._1;
        const _cont_param$7 = _State_7._0;
        const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$7);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$6)) {
          const _p$7 = "awaiting_approved_handoff";
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$7 }, { _0: "accepted", _1: false }], 2))));
        }
        const _arg$5 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
        const _bind$12 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
          const _p$7 = "utf8";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$12, [manifest_path, _p$7]);
        }, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP46vectie8moonproj7browser15portfolio__host14execution__forN16_2aasync__driverS1075(new _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__6(_cont_param$8, job$2, run_root$5, _cont$6, _err_cont$6, _arg$5));
            let _tmp$12;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$12 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$13 = _tmp$12;
            if (_tmp$13.$tag === 1) {
              const _Some = _tmp$13;
              const _payload = _Some._0;
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$12;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$12 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__6(_payload, job$2, run_root$5, _cont$6, _err_cont$6, _arg$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15portfolio__host14execution__for(job) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(job, "status");
    const _p$2 = "produced";
    const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$2, _p$2);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host6absent));
    }
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
      const _tmp$4 = _M0FP46vectie8moonproj7browser15portfolio__host4data.val;
      const _p$4 = "runs";
      return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "join", [_tmp$4, _p$4, _M0FP46vectie8moonproj7browser4host4prop(job, "runId")]);
    });
    let run_root;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      run_root = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
      const _p$4 = "runtime";
      const _p$5 = "execution-handoff.json";
      return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "join", [run_root, _p$4, _p$5]);
    });
    let manifest_path;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      manifest_path = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "access"), [manifest_path]);
      const _p$4 = () => true;
      const _p$5 = (error_value) => {
        const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(error_value, "code");
        const _p$6 = "ENOENT";
        const _p$7 = _M0FP46vectie8moonproj7browser4host4same(_tmp$4, _p$6);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$7)) {
          return false;
        }
        return _M0FP46vectie8moonproj7browser4host12throw__value(error_value);
      };
      return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "then", [_p$4, _p$5]);
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP46vectie8moonproj7browser15portfolio__host14execution__forN16_2aasync__driverS1075(new _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__7(_cont_param, job, run_root, manifest_path, _cont, _err_cont));
        let _tmp$3;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$3 = _ok._0;
        } else {
          const _err$2 = _bind$6;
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
      return _M0FP46vectie8moonproj7browser15portfolio__host14execution__forN16_2aasync__driverS1075(new _M0DTP46vectie8moonproj7browser15portfolio__host65_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eexecution__forL5StateS4918State__7(_payload, job, run_root, manifest_path, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}
function _M0FP46vectie8moonproj7browser15portfolio__host16portfolio__stateN16_2aasync__driverS1192(_state) {
  const _State_0 = _state;
  const implementation = _State_0._1;
  const _cont_param = _State_0._0;
  implementation.val = _cont_param;
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
}
function _M0FP46vectie8moonproj7browser15portfolio__host16portfolio__stateN16_2aasync__driverS1193(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const jobs = _State_0._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = { _0: "schema", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host5state.val, "schema") };
          const _tmp$4 = { _0: "jobs", _1: jobs };
          const _tmp$5 = { _0: "executionConfigured", _1: _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("Boolean"), [_M0FP46vectie8moonproj7browser15portfolio__host23execution__config__path.val]) };
          let _tmp$6;
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser15portfolio__host23execution__config__path.val)) {
            const _p$2 = "MoonFlow work handoff requires an exact named plan review; MoonClaw and MoonGate calls remain separately gated";
            _tmp$6 = _p$2;
          } else {
            const _p$2 = "MoonClaw/MoonFlow handoff disconnected; MoonProj local plan adapter available by explicit click";
            _tmp$6 = _p$2;
          }
          return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, { _0: "execution", _1: _tmp$6 }], 4));
        });
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._5;
        const _cont = _$42$for_1._4;
        const _bind$4 = _$42$for_1._3;
        const _bind$5 = _$42$for_1._2;
        const jobs$2 = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const job = _bind$5[_];
          const implementation = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
          const _bind$6 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
            const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host14execution__for(job), (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$8 = _M0FP46vectie8moonproj7browser15portfolio__host16portfolio__stateN16_2aasync__driverS1192(new _M0DTP46vectie8moonproj7browser15portfolio__host67_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eportfolio__stateL5StateS6008State__0(_cont_param, implementation));
                let _tmp$4;
                if (_bind$8.$tag === 1) {
                  const _ok = _bind$8;
                  _tmp$4 = _ok._0;
                } else {
                  const _err$2 = _bind$8;
                  _err = _err$2._0;
                  break _L$2;
                }
                const _tmp$5 = _tmp$4;
                if (_tmp$5.$tag === 1) {
                  const _Some = _tmp$5;
                  const _payload = _Some._0;
                  _cont$2(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$2(_err);
            }, _err_cont$2);
            let _tmp$4;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$4 = _ok._0;
            } else {
              return _bind$7;
            }
            const _tmp$5 = _tmp$4;
            if (_tmp$5.$tag === 1) {
              const _Some = _tmp$5;
              const _payload = _Some._0;
              return _M0FP46vectie8moonproj7browser15portfolio__host16portfolio__stateN16_2aasync__driverS1192(new _M0DTP46vectie8moonproj7browser15portfolio__host67_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eportfolio__stateL5StateS6008State__0(_payload, implementation));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          }, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$7 = _M0FP46vectie8moonproj7browser15portfolio__host16portfolio__stateN16_2aasync__driverS1193(new _M0DTP46vectie8moonproj7browser15portfolio__host67_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eportfolio__stateL5StateS5958State__2(_cont_param, jobs$2, job, implementation, _, _bind$5, _bind$4, _cont, _err_cont));
              let _tmp$4;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$4 = _ok._0;
              } else {
                const _err$2 = _bind$7;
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host67_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eportfolio__stateL5StateS5958State__2(_payload, jobs$2, job, implementation, _, _bind$5, _bind$4, _cont, _err_cont);
            continue _L;
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host67_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eportfolio__stateL5StateS5958State__0(undefined, jobs$2);
          continue _L;
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const _bind$6 = _State_2._6;
        const _bind$7 = _State_2._5;
        const _$2 = _State_2._4;
        const implementation = _State_2._3;
        const job = _State_2._2;
        const jobs$3 = _State_2._1;
        const _cont_param = _State_2._0;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _value = _Ok._0;
          if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
          }
        } else {
          const _Err = _cont_param;
          const _thrown = _Err._0;
          const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$2 = "verification_blocked";
            implementation.val = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$2 }, { _0: "accepted", _1: false }, { _0: "blocker", _1: _M0FP46vectie8moonproj7browser4host4prop(_thrown, "message") }], 3));
            return implementation.val;
          });
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(jobs$3, "push", [_M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), job, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "implementation", _1: implementation.val }], 1))])]));
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host67_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eportfolio__stateL5StateS5959_2afor__1(_$2 + 1 | 0, jobs$3, _bind$7, _bind$6, _cont$2, _err_cont$2);
        continue _L;
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15portfolio__host16portfolio__state() {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const jobs = _M0FP46vectie8moonproj7browser4host8sequence([]);
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "values", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host5state.val, "jobs")]);
    const _p$2 = (a, b) => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(b, "updatedAt"), "localeCompare", [_M0FP46vectie8moonproj7browser4host4prop(a, "updatedAt")]);
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(_tmp$2, "sort", [_p$2]));
    const _bind$4 = _bind$3.length;
    return _M0FP46vectie8moonproj7browser15portfolio__host16portfolio__stateN16_2aasync__driverS1193(new _M0DTP46vectie8moonproj7browser15portfolio__host67_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eportfolio__stateL5StateS5959_2afor__1(0, jobs, _bind$3, _bind$4, _cont, _err_cont));
  });
}
function _M0FP46vectie8moonproj7browser15portfolio__host12make__inputs(product, row, job) {
  const _p$2 = "Requirement ID";
  const id = _M0FP46vectie8moonproj7browser4host6lookup(row, _p$2);
  const now = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host11clean__time.val, []);
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(product, "name"));
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host6string(id);
  const _p$3 = "Requirement title";
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6lookup(row, _p$3));
  const _p$4 = "Requirement statement";
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6lookup(row, _p$4));
  const _p$5 = "Acceptance criteria";
  const _tmp$6 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6lookup(row, _p$5));
  const _p$6 = "Evidence and sources";
  const _p$7 = `Source assessment from the bundled OPC OS PRD. This is not fresh runtime verification.\nProduct: ${_tmp$2}\nRequirement: ${_tmp$3} ${_tmp$4}\nStatement: ${_tmp$5}\nAcceptance: ${_tmp$6}\nEvidence and sources: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6lookup(row, _p$6))}\n`;
  const evidence = _p$7;
  const _p$8 = "inputs/requirement.txt";
  const evidence_ref = _p$8;
  const _p$9 = "inputs/project-plan-request.json";
  const request_ref = _p$9;
  const _p$10 = "Acceptance criteria";
  const acceptance = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host6lookup(row, _p$10), "trim", []);
  const _p$11 = "moonproj.project-plan-request.v1";
  const _tmp$7 = { _0: "contract_id", _1: _p$11 };
  const _p$12 = "moonproj/project.plan.prepare@0.1.0";
  const _tmp$8 = { _0: "operation_ref", _1: _p$12 };
  const _p$13 = `plan-${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(id, "toLowerCase", []))}`;
  const _tmp$9 = { _0: "plan_request_id", _1: _p$13 };
  const _p$14 = `portfolio-${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(product, "id"))}`;
  const _tmp$10 = { _0: "project_id", _1: _p$14 };
  const _p$15 = "local-founder-review";
  const _tmp$11 = { _0: "principal_id", _1: _p$15 };
  const _tmp$12 = { _0: "code", _1: _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(product, "id"), "toUpperCase", []) };
  const _p$16 = `${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(product, "name"))} improvement`;
  const _tmp$13 = { _0: "project", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, _tmp$12, { _0: "name", _1: _p$16 }], 4)) };
  const _p$17 = "founder-review";
  const _tmp$14 = { _0: "prepared_by", _1: _p$17 };
  const _tmp$15 = { _0: "prepared_at", _1: now };
  const _p$18 = "founder-review";
  const _tmp$16 = { _0: "owner_id", _1: _p$18 };
  const _p$19 = "Accountable founder";
  const _tmp$17 = { _0: "display_name", _1: _p$19 };
  const _p$20 = "plan-owner-and-reviewer";
  const _tmp$18 = { _0: "owners", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, _tmp$17, { _0: "role", _1: _p$20 }], 3))]) };
  const _p$21 = "USD";
  const _tmp$19 = { _0: "currency", _1: _p$21 };
  const _p$22 = "0";
  const _tmp$20 = { _0: "limit_minor", _1: _p$22 };
  const _p$23 = "0";
  const _tmp$21 = { _0: "budget_envelope", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$19, _tmp$20, { _0: "contingency_minor", _1: _p$23 }], 3)) };
  const _p$24 = `work-${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(id, "toLowerCase", []))}`;
  const _tmp$22 = { _0: "task_id", _1: _p$24 };
  const _p$25 = "Requirement title";
  const _tmp$23 = { _0: "name", _1: _M0FP46vectie8moonproj7browser4host6lookup(row, _p$25) };
  const _p$26 = "founder-review";
  const _tmp$24 = { _0: "owner_id", _1: _p$26 };
  const _p$27 = "milestone-review";
  const _tmp$25 = { _0: "milestone_id", _1: _p$27 };
  const _p$28 = "0";
  const _tmp$26 = { _0: "planned_cost_minor", _1: _p$28 };
  const _tmp$27 = { _0: "dependencies", _1: _M0FP46vectie8moonproj7browser4host8sequence([]) };
  const _p$29 = "gate-founder-review";
  const _tmp$28 = { _0: "tasks", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$22, _tmp$23, _tmp$24, _tmp$25, _tmp$26, _tmp$27, { _0: "acceptance_gate_ids", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$29]) }, { _0: "source_evidence_refs", _1: _M0FP46vectie8moonproj7browser4host8sequence([evidence_ref]) }], 8))]) };
  const _p$30 = "milestone-review";
  const _tmp$29 = { _0: "milestone_id", _1: _p$30 };
  const _p$31 = "Review produced work against requirement";
  const _tmp$30 = { _0: "name", _1: _p$31 };
  const _p$32 = "founder-review";
  const _tmp$31 = { _0: "owner_id", _1: _p$32 };
  const _tmp$32 = { _0: "target_date", _1: _M0FP46vectie8moonproj7browser4host4call(now, "slice", [0, 10]) };
  const _p$33 = `work-${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(id, "toLowerCase", []))}`;
  const _tmp$33 = { _0: "task_ids", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$33]) };
  const _p$34 = "gate-founder-review";
  const _tmp$34 = { _0: "milestones", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$29, _tmp$30, _tmp$31, _tmp$32, _tmp$33, { _0: "acceptance_gate_ids", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$34]) }], 6))]) };
  const _p$35 = "risk-source-status";
  const _tmp$35 = { _0: "risk_id", _1: _p$35 };
  const _p$36 = "Imported source assessment is not fresh independent verification";
  const _tmp$36 = { _0: "summary", _1: _p$36 };
  const _p$37 = "medium";
  const _tmp$37 = { _0: "severity", _1: _p$37 };
  const _p$38 = "founder-review";
  const _tmp$38 = { _0: "owner_id", _1: _p$38 };
  const _p$39 = "Review actual output and source freshness before acceptance";
  const _tmp$39 = { _0: "mitigation", _1: _p$39 };
  const _p$40 = `work-${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(id, "toLowerCase", []))}`;
  const _tmp$40 = { _0: "risks", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$35, _tmp$36, _tmp$37, _tmp$38, _tmp$39, { _0: "related_task_ids", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$40]) }, { _0: "source_evidence_refs", _1: _M0FP46vectie8moonproj7browser4host8sequence([evidence_ref]) }], 7))]) };
  const _p$41 = "gate-founder-review";
  const _tmp$41 = { _0: "gate_id", _1: _p$41 };
  const _p$42 = "Founder accepts result";
  const _tmp$42 = { _0: "name", _1: _p$42 };
  const _p$43 = "founder-review";
  const _tmp$43 = { _0: "owner_id", _1: _p$43 };
  const _p$44 = "milestone";
  const _tmp$44 = { _0: "scope_type", _1: _p$44 };
  const _p$45 = "milestone-review";
  const _tmp$45 = { _0: "scope_id", _1: _p$45 };
  const _tmp$46 = { _0: "criteria", _1: _M0FP46vectie8moonproj7browser4host8sequence([acceptance]) };
  const _p$46 = "Produced artifact and named founder review";
  const _tmp$47 = { _0: "acceptance_gates", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$41, _tmp$42, _tmp$43, _tmp$44, _tmp$45, _tmp$46, { _0: "required_evidence", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$46]) }], 7))]) };
  const _tmp$48 = { _0: "artifact_ref", _1: evidence_ref };
  const _tmp$49 = { _0: "digest", _1: _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host3sha.val, [evidence]) };
  const _tmp$50 = { _0: "observed_at", _1: now };
  const _p$47 = "prd-source-assessment-unverified";
  const request = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, _tmp$9, _tmp$13, _tmp$14, _tmp$15, _tmp$18, _tmp$21, _tmp$28, _tmp$34, _tmp$40, _tmp$47, { _0: "source_evidence", _1: _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$48, _tmp$49, _tmp$50, { _0: "kind", _1: _p$47 }], 4))]) }], 13));
  const _tmp$51 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [request, _M0FP46vectie8moonproj7browser4host6absent, 2]);
  const _p$48 = "\n";
  const request_text = _M0FP46vectie8moonproj7browser4host7combine(_tmp$51, _p$48);
  const artifacts = _M0FP46vectie8moonproj7browser4host8sequence([request_ref, evidence_ref]);
  const _tmp$52 = _M0FP46vectie8moonproj7browser15portfolio__host3sha.val;
  const _p$49 = (ref_value) => {
    const _tmp$53 = _M0FP46vectie8moonproj7browser4host6string(ref_value);
    const _tmp$54 = _M0FP46vectie8moonproj7browser15portfolio__host3sha.val;
    let _tmp$55;
    const _p$50 = _M0FP46vectie8moonproj7browser4host4same(ref_value, request_ref);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$50)) {
      _tmp$55 = request_text;
    } else {
      _tmp$55 = evidence;
    }
    const _p$51 = `${_tmp$53}|${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$54, [_tmp$55]))}`;
    return _p$51;
  };
  const _tmp$53 = _M0FP46vectie8moonproj7browser4host4call(artifacts, "map", [_p$49]);
  const _p$50 = "\n";
  const digest = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$52, [_M0FP46vectie8moonproj7browser4host4call(_tmp$53, "join", [_p$50])]);
  const _p$51 = `portfolio-${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(product, "id"))}-${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(id, "toLowerCase", []))}`;
  const attempt = _p$51;
  const _p$52 = `request-${_M0FP46vectie8moonproj7browser4host6string(attempt)}`;
  const _tmp$54 = { _0: "request_id", _1: _p$52 };
  const _p$53 = `portfolio-${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(product, "id"))}`;
  const _tmp$55 = { _0: "run_id", _1: _p$53 };
  const _p$54 = "moonproj-portfolio";
  const _tmp$56 = { _0: "book_id", _1: _p$54 };
  const _p$55 = `work-${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(id, "toLowerCase", []))}`;
  const _tmp$57 = { _0: "work_item_id", _1: _p$55 };
  const _p$56 = `plan-${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(id, "toLowerCase", []))}`;
  const _tmp$58 = { _0: "declaration_id", _1: _p$56 };
  const _tmp$59 = { _0: "attempt_id", _1: attempt };
  const _p$57 = `${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(product, "id"))}/${_M0FP46vectie8moonproj7browser4host6string(id)}/${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(job, "sourceDigest"))}`;
  const _tmp$60 = { _0: "idempotency_key", _1: _p$57 };
  const _p$58 = "moonproj";
  const _tmp$61 = { _0: "product_id", _1: _p$58 };
  const _p$59 = "moonproj/project.plan.prepare@0.1.0";
  const _tmp$62 = { _0: "operation", _1: _p$59 };
  const _p$60 = "workspace-mutation";
  const _tmp$63 = { _0: "requested_authority", _1: _p$60 };
  const _tmp$64 = { _0: "acceptance_criteria", _1: _M0FP46vectie8moonproj7browser4host8sequence([acceptance]) };
  const _p$61 = "moonproj/project-plan-request@1.0.0";
  const _tmp$65 = { _0: "input_contracts", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$61]) };
  const _p$62 = "moonproj/project-plan-artifact@1.0.0";
  const _tmp$66 = { _0: "output_contracts", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$62]) };
  const _p$63 = "digital-artifact";
  const flow = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$54, _tmp$55, _tmp$56, _tmp$57, _tmp$58, _tmp$59, _tmp$60, _tmp$61, _tmp$62, _tmp$63, _tmp$64, _tmp$65, _tmp$66, { _0: "required_claim", _1: _p$63 }, { _0: "input_digest", _1: digest }, { _0: "input_artifacts", _1: artifacts }, { _0: "timeout_ms", _1: 120000 }, { _0: "created_at", _1: now }], 18));
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "evidence", _1: evidence }, { _0: "requestText", _1: request_text }, { _0: "flow", _1: flow }], 3));
}
function _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1265(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1266(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const job = _State_1._1;
      const _cont_param = _State_1._0;
      if (_cont_param.$tag === 1) {
        const _Ok = _cont_param;
        const _value = _Ok._0;
        if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
        }
      } else {
        const _Err = _cont_param;
        const _thrown = _Err._0;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "failed";
          return _M0FP46vectie8moonproj7browser4host3put(job, "status", _p$2);
        });
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(job, "message", _M0FP46vectie8moonproj7browser4host4prop(_thrown, "message")));
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(job, "updatedAt", _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host11clean__time.val, [])));
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host4save(), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1266(new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6648State__0(_cont_param$2));
          let _tmp$3;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$5;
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6648State__0(_payload);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1267(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const _arg = _State_0._3;
      const rel = _State_0._2;
      const job = _State_0._1;
      const _cont_param = _State_0._0;
      const artifact = _M0FP46vectie8moonproj7browser4host4call(_arg, "parse", [_cont_param]);
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(artifact, "contract_id");
      const _p$2 = "moonproj.project-plan-artifact.v1";
      const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$2);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$3, () => {
        const _tmp$4 = _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(artifact, "workflow"), "status");
        const _p$4 = "pending_review";
        const _p$5 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$4, _p$4);
        return _p$5;
      }))) {
        const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$4 = "Unexpected plan artifact";
        const _bind$3 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$4]));
        let _tmp$5;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$5 = _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
      }
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$4 = "produced";
        return _M0FP46vectie8moonproj7browser4host3put(job, "status", _p$4);
      });
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(job, "artifactRef", rel));
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$4 = "Review-pending project plan artifact produced by MoonProj adapter; implementation work is still pending.";
        return _M0FP46vectie8moonproj7browser4host3put(job, "message", _p$4);
      });
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
    } else {
      const _State_1 = _state$2;
      const _arg = _State_1._5;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const work = _State_1._2;
      const job = _State_1._1;
      const _cont_param = _State_1._0;
      const result_value = _M0FP46vectie8moonproj7browser4host4call(_arg, "parse", [_cont_param]);
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(result_value, "status");
        const _p$2 = "succeeded";
        const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$2);
        return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$3, () => {
          const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [_M0FP46vectie8moonproj7browser4host4prop(result_value, "output_artifacts")]));
          return _p$4;
        }), () => {
          const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(result_value, "output_artifacts"), "length"), 1);
          return _p$4;
        });
      });
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$3)) {
        const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$2 = "Adapter returned no successful artifact receipt";
        const _bind$4 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$2]));
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
      }
      const rel = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(result_value, "output_artifacts"), 0);
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
        const _p$2 = "^\\.moonsuite\\/products\\/moonproj\\/adapter-attempts\\/[a-zA-Z0-9_.-]+\\/[a-zA-Z0-9_./-]+\\.json$";
        const _p$3 = "";
        const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$4, [_p$2, _p$3]), "test", [rel]));
        return _M0FP46vectie8moonproj7browser4host8fallback(_p$4, () => {
          const _p$5 = "..";
          return _M0FP46vectie8moonproj7browser4host4call(rel, "includes", [_p$5]);
        });
      });
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$4)) {
        const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$2 = "Unsafe artifact reference";
        const _bind$5 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_p$2]));
        let _tmp$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$6 = _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
      }
      const _arg$2 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
      const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
        const _tmp$6 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default"), "join", [work, rel]);
        const _p$2 = "utf8";
        return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_tmp$6, _p$2]);
      }, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1267(new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6688State__0(_cont_param$2, job, rel, _arg$2));
          let _tmp$5;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$5 = _ok._0;
          } else {
            const _err$2 = _bind$6;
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6688State__0(_payload, job, rel, _arg$2);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1268(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const work = _State_0._2;
        const job = _State_0._1;
        const _cont_param = _State_0._0;
        const _p$2 = "run";
        const _p$3 = "--strip";
        const _p$4 = "--target";
        const _p$5 = "native";
        const _p$6 = "-j";
        const _p$7 = "2";
        const _p$8 = "cmd/moonflow_project_plan_adapter";
        let _tmp$3;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_cont_param)) {
          const _p$9 = "reconcile";
          _tmp$3 = _p$9;
        } else {
          const _p$9 = "execute";
          _tmp$3 = _p$9;
        }
        const _tmp$4 = _tmp$3;
        const _p$9 = "--workspace";
        const _p$10 = "--request";
        const _p$11 = "runtime/request.json";
        const _p$12 = "--result";
        const _p$13 = "runtime/result.json";
        const args = _M0FP46vectie8moonproj7browser4host8sequence([_p$2, _p$3, _p$4, _p$5, _p$6, _p$7, _p$8, _tmp$4, _p$9, work, _p$10, _p$11, _p$12, _p$13]);
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_3"), "spawn");
          const _p$14 = "moon";
          const _tmp$6 = { _0: "cwd", _1: _M0FP46vectie8moonproj7browser15portfolio__host4repo.val };
          const _p$15 = "ignore";
          const _p$16 = "pipe";
          const _p$17 = "pipe";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_p$14, args, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, { _0: "stdio", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$15, _p$16, _p$17]) }, { _0: "detached", _1: true }], 3))]);
        });
        let child;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          child = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser15portfolio__host6active.val, "set", [_M0FP46vectie8moonproj7browser4host4prop(job, "id"), child]));
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _p$14 = "";
        const output = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$14);
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host4prop(child, "stdout"), _M0FP46vectie8moonproj7browser4host4prop(child, "stderr")]));
        const _bind$6 = _bind$5.length;
        let _tmp$5 = 0;
        while (true) {
          const _ = _tmp$5;
          if (_ < _bind$6) {
            const stream = _bind$5[_];
            const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              const _p$15 = "data";
              const _p$16 = (chunk) => {
                output.val = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host7combine(output.val, _M0FP46vectie8moonproj7browser4host4call(chunk, "toString", [])), "slice", [-12000]);
                output.val;
                return _M0FP46vectie8moonproj7browser4host5undef();
              };
              return _M0FP46vectie8moonproj7browser4host4call(stream, "on", [_p$15, _p$16]);
            });
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _ok._0;
            } else {
              return _bind$7;
            }
            _tmp$5 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$15 = "error";
        const _p$16 = (error_value) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
          const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser15portfolio__host6active.val, "delete", [_M0FP46vectie8moonproj7browser4host4prop(job, "id")]));
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$17 = "failed";
            return _M0FP46vectie8moonproj7browser4host3put(job, "status", _p$17);
          });
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(job, "message", _M0FP46vectie8moonproj7browser4host4prop(error_value, "message")));
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(job, "updatedAt", _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host11clean__time.val, [])));
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _ok._0;
          } else {
            return _bind$10;
          }
          const _bind$11 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host4save(), (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$12 = _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1265(new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6508State__0(_cont_param$2));
              let _tmp$6;
              if (_bind$12.$tag === 1) {
                const _ok = _bind$12;
                _tmp$6 = _ok._0;
              } else {
                const _err$2 = _bind$12;
                _err = _err$2._0;
                break _L$2;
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
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$6 = _ok._0;
          } else {
            return _bind$11;
          }
          const _tmp$7 = _tmp$6;
          if (_tmp$7.$tag === 1) {
            const _Some = _tmp$7;
            const _payload = _Some._0;
            return _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1265(new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6508State__0(_payload));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        });
        _M0FP46vectie8moonproj7browser4host4call(child, "on", [_p$15, _p$16]);
        const _p$17 = "close";
        const _p$18 = (code) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
          const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser15portfolio__host6active.val, "delete", [_M0FP46vectie8moonproj7browser4host4prop(job, "id")]));
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(job, "status");
          const _p$19 = "cancelled";
          const _p$20 = _M0FP46vectie8moonproj7browser4host4same(_tmp$6, _p$19);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$20, () => {
            const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(job, "status");
            const _p$21 = "interrupted";
            const _p$22 = _M0FP46vectie8moonproj7browser4host4same(_tmp$7, _p$21);
            return _p$22;
          }))) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
          }
          const _bind$8 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
            const _p$21 = !_M0FP46vectie8moonproj7browser4host4same(code, 0);
            if (_M0FP46vectie8moonproj7browser4host6truthy(_p$21)) {
              const _tmp$7 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
              const _p$22 = `Adapter exit ${_M0FP46vectie8moonproj7browser4host6string(code)}: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(output.val, "slice", [-500]))}`;
              const _bind$9 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [_p$22]));
              let _tmp$8;
              if (_bind$9.$tag === 1) {
                const _ok = _bind$9;
                _tmp$8 = _ok._0;
              } else {
                return _bind$9;
              }
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$8));
            }
            const _arg = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
            const _bind$9 = _M0FP46vectie8moonproj7browser4host4wait(() => {
              const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
              const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
              const _p$22 = "runtime/result.json";
              const _tmp$9 = _M0FP46vectie8moonproj7browser4host4call(_tmp$8, "join", [work, _p$22]);
              const _p$23 = "utf8";
              return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [_tmp$9, _p$23]);
            }, (_cont_param$2) => {
              let _err;
              _L$2: {
                const _bind$10 = _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1267(new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6688State__1(_cont_param$2, job, work, _cont$2, _err_cont$2, _arg));
                let _tmp$7;
                if (_bind$10.$tag === 1) {
                  const _ok = _bind$10;
                  _tmp$7 = _ok._0;
                } else {
                  const _err$2 = _bind$10;
                  _err = _err$2._0;
                  break _L$2;
                }
                const _tmp$8 = _tmp$7;
                if (_tmp$8.$tag === 1) {
                  const _Some = _tmp$8;
                  const _payload = _Some._0;
                  _cont$2(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$2(_err);
            }, _err_cont$2);
            let _tmp$7;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$7 = _ok._0;
            } else {
              return _bind$9;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              return _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1267(new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6688State__1(_payload, job, work, _cont$2, _err_cont$2, _arg));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          }, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$9 = _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1266(new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6648State__1(_cont_param$2, job, _cont, _err_cont));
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
            return _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1266(new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6648State__1(_payload, job, _cont, _err_cont));
          }
        });
        _M0FP46vectie8moonproj7browser4host4call(child, "on", [_p$17, _p$18]);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const flow = _State_1._4;
        const work$2 = _State_1._3;
        const retry_value = _State_1._2;
        const job$2 = _State_1._1;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
          const _p$19 = ".moonsuite";
          const _p$20 = "products";
          const _p$21 = "moonproj";
          const _p$22 = "adapter-attempts";
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(flow, "attempt_id");
          const _p$23 = "intent.json";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "join", [work$2, _p$19, _p$20, _p$21, _p$22, _tmp$7, _p$23]);
        });
        let intent;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          intent = _ok._0;
        } else {
          return _bind$7;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(retry_value)) {
          const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$6 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "access"), [intent]);
            const _p$19 = () => true;
            const _p$20 = (error_value) => {
              const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(error_value, "code");
              const _p$21 = "ENOENT";
              const _p$22 = _M0FP46vectie8moonproj7browser4host4same(_tmp$7, _p$21);
              if (_M0FP46vectie8moonproj7browser4host6truthy(_p$22)) {
                return false;
              }
              return _M0FP46vectie8moonproj7browser4host12throw__value(error_value);
            };
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "then", [_p$19, _p$20]);
          }, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$9 = _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1268(new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__0(_cont_param$2, job$2, work$2));
              let _tmp$6;
              if (_bind$9.$tag === 1) {
                const _ok = _bind$9;
                _tmp$6 = _ok._0;
              } else {
                const _err$2 = _bind$9;
                _err = _err$2._0;
                break _L$2;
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
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$6 = _ok._0;
          } else {
            return _bind$8;
          }
          const _tmp$7 = _tmp$6;
          if (_tmp$7.$tag === 1) {
            const _Some = _tmp$7;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__0(_payload, job$2, work$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__0(retry_value, job$2, work$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const flow$2 = _State_2._4;
        const work$3 = _State_2._3;
        const retry_value$2 = _State_2._2;
        const job$3 = _State_2._1;
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$19 = "running";
          return _M0FP46vectie8moonproj7browser4host3put(job$3, "status", _p$19);
        });
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$19 = "MoonProj project.plan.prepare is running locally";
          return _M0FP46vectie8moonproj7browser4host3put(job$3, "message", _p$19);
        });
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(job$3, "updatedAt", _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host11clean__time.val, [])));
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host4save(), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1268(new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__1(_cont_param$2, job$3, retry_value$2, work$3, flow$2, _cont$2, _err_cont$2));
            let _tmp$6;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$6 = _ok._0;
            } else {
              const _err$2 = _bind$12;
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
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$6 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$7 = _tmp$6;
        if (_tmp$7.$tag === 1) {
          const _Some = _tmp$7;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__1(_payload, job$3, retry_value$2, work$3, flow$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const flow$3 = _State_3._4;
        const work$4 = _State_3._3;
        const retry_value$3 = _State_3._2;
        const job$4 = _State_3._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__2(undefined, job$4, retry_value$3, work$4, flow$3, _cont$3, _err_cont$3);
        continue _L;
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$4 = _State_4._5;
        const flow$4 = _State_4._4;
        const work$5 = _State_4._3;
        const retry_value$4 = _State_4._2;
        const job$5 = _State_4._1;
        const _bind$12 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "writeFile");
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
          const _p$19 = "runtime/request.json";
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "join", [work$5, _p$19]);
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [flow$4, _M0FP46vectie8moonproj7browser4host6absent, 2]);
          const _p$20 = "\n";
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host7combine(_tmp$11, _p$20);
          const _p$21 = "wx";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$8, [_tmp$10, _tmp$12, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "flag", _1: _p$21 }, { _0: "mode", _1: 384 }], 2))]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1268(new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__3(_cont_param$2, job$5, retry_value$4, work$5, flow$4, _cont$4, _err_cont$4));
            let _tmp$8;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$8 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$9 = _tmp$8;
            if (_tmp$9.$tag === 1) {
              const _Some = _tmp$9;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$8;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$8 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__3(_payload, job$5, retry_value$4, work$5, flow$4, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._7;
        const _cont$5 = _State_5._6;
        const flow$5 = _State_5._5;
        const request_text = _State_5._4;
        const work$6 = _State_5._3;
        const retry_value$5 = _State_5._2;
        const job$6 = _State_5._1;
        const _bind$13 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "writeFile");
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
          const _p$19 = "inputs/project-plan-request.json";
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "join", [work$6, _p$19]);
          const _p$20 = "wx";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$10, [_tmp$12, request_text, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "flag", _1: _p$20 }, { _0: "mode", _1: 384 }], 2))]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1268(new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__4(_cont_param$2, job$6, retry_value$5, work$6, flow$5, _cont$5, _err_cont$5));
            let _tmp$10;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _tmp$10 = _ok._0;
            } else {
              const _err$2 = _bind$14;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$11 = _tmp$10;
            if (_tmp$11.$tag === 1) {
              const _Some = _tmp$11;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$10;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$10 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$11 = _tmp$10;
        if (_tmp$11.$tag === 1) {
          const _Some = _tmp$11;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__4(_payload, job$6, retry_value$5, work$6, flow$5, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._7;
        const _cont$6 = _State_6._6;
        const work$7 = _State_6._5;
        const row = _State_6._4;
        const product = _State_6._3;
        const retry_value$6 = _State_6._2;
        const job$7 = _State_6._1;
        const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser15portfolio__host12make__inputs(product, row, job$7));
        let group_12204;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          group_12204 = _ok._0;
        } else {
          return _bind$14;
        }
        const evidence = _M0FP46vectie8moonproj7browser4host4prop(group_12204, "evidence");
        const request_text$2 = _M0FP46vectie8moonproj7browser4host4prop(group_12204, "requestText");
        const flow$6 = _M0FP46vectie8moonproj7browser4host4prop(group_12204, "flow");
        const _p$19 = !_M0FP46vectie8moonproj7browser4host6truthy(retry_value$6);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$19)) {
          const _bind$15 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "writeFile");
            const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
            const _p$20 = "inputs/requirement.txt";
            const _tmp$14 = _M0FP46vectie8moonproj7browser4host4call(_tmp$13, "join", [work$7, _p$20]);
            const _p$21 = "wx";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$12, [_tmp$14, evidence, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "flag", _1: _p$21 }, { _0: "mode", _1: 384 }], 2))]);
          }, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$16 = _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1268(new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__5(_cont_param$2, job$7, retry_value$6, work$7, request_text$2, flow$6, _cont$6, _err_cont$6));
              let _tmp$12;
              if (_bind$16.$tag === 1) {
                const _ok = _bind$16;
                _tmp$12 = _ok._0;
              } else {
                const _err$2 = _bind$16;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$13 = _tmp$12;
              if (_tmp$13.$tag === 1) {
                const _Some = _tmp$13;
                const _payload = _Some._0;
                _cont$6(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$6(_err);
          }, _err_cont$6);
          let _tmp$12;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$12 = _ok._0;
          } else {
            return _bind$15;
          }
          const _tmp$13 = _tmp$12;
          if (_tmp$13.$tag === 1) {
            const _Some = _tmp$13;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__5(_payload, job$7, retry_value$6, work$7, request_text$2, flow$6, _cont$6, _err_cont$6);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__2(undefined, job$7, retry_value$6, work$7, flow$6, _cont$6, _err_cont$6);
          continue _L;
        }
      }
      default: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._7;
        const _cont$7 = _State_7._6;
        const work$8 = _State_7._5;
        const row$2 = _State_7._4;
        const product$2 = _State_7._3;
        const retry_value$7 = _State_7._2;
        const job$8 = _State_7._1;
        const _bind$15 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "mkdir");
          const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
          const _p$20 = "runtime";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$12, [_M0FP46vectie8moonproj7browser4host4call(_tmp$13, "join", [work$8, _p$20]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }, { _0: "mode", _1: 448 }], 2))]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1268(new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__6(_cont_param$2, job$8, retry_value$7, product$2, row$2, work$8, _cont$7, _err_cont$7));
            let _tmp$12;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$12 = _ok._0;
            } else {
              const _err$2 = _bind$16;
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
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$12 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__6(_payload, job$8, retry_value$7, product$2, row$2, work$8, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15portfolio__host5start(job, arg_1) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const retry_value = _M0FP46vectie8moonproj7browser4host14default__value(arg_1, () => false);
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser15portfolio__host8selected(_M0FP46vectie8moonproj7browser4host4prop(job, "productId"), _M0FP46vectie8moonproj7browser4host4prop(job, "requirementId")));
    let group_11929;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      group_11929 = _ok._0;
    } else {
      return _bind$3;
    }
    const product = _M0FP46vectie8moonproj7browser4host4prop(group_11929, "product");
    const row = _M0FP46vectie8moonproj7browser4host4prop(group_11929, "row");
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
      const _tmp$3 = _M0FP46vectie8moonproj7browser15portfolio__host4data.val;
      const _p$2 = "runs";
      return _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "join", [_tmp$3, _p$2, _M0FP46vectie8moonproj7browser4host4prop(job, "runId")]);
    });
    let work;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      work = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "mkdir");
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
      const _p$2 = "inputs";
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "join", [work, _p$2]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }, { _0: "mode", _1: 448 }], 2))]);
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1268(new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__7(_cont_param, job, retry_value, product, row, work, _cont, _err_cont));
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
    let _tmp$2;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$2 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return _M0FP46vectie8moonproj7browser15portfolio__host5startN16_2aasync__driverS1268(new _M0DTP46vectie8moonproj7browser15portfolio__host56_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2estartL5StateS6418State__7(_payload, job, retry_value, product, row, work, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}
function _M0FP46vectie8moonproj7browser15portfolio__host10read__body(req, arg_1) {
  const limit = _M0FP46vectie8moonproj7browser4host14default__value(arg_1, () => 10000);
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Promise");
  const _p$2 = (resolve, reject) => {
    const _p$3 = "";
    const raw_value = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$3);
    const _p$4 = "data";
    const _p$5 = (chunk) => {
      raw_value.val = _M0FP46vectie8moonproj7browser4host7combine(raw_value.val, chunk);
      raw_value.val;
      const _p$6 = _M0FP46vectie8moonproj7browser4host6scalar(raw_value.val, "length") > _M0FP46vectie8moonproj7browser4host6number(limit);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$6)) {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$7 = "Body too large";
        _M0FP46vectie8moonproj7browser4host6invoke(reject, [_M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$7])]);
        _M0FP46vectie8moonproj7browser4host4call(req, "destroy", []);
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host4call(req, "on", [_p$4, _p$5]);
    const _p$6 = "end";
    const _p$7 = () => {
      const attempted = _M0FP46vectie8moonproj7browser4host15wrap__exception(() => {
        _M0FP46vectie8moonproj7browser4host6invoke(resolve, [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "parse", [raw_value.val])]);
        return _M0FP46vectie8moonproj7browser4host11fallthrough;
      });
      if (attempted.$tag === 1) {
        const _Ok = attempted;
        const _value = _Ok._0;
        if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
          return _value;
        }
      } else {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$8 = "Invalid JSON";
        _M0FP46vectie8moonproj7browser4host6invoke(reject, [_M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$8])]);
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host4call(req, "on", [_p$6, _p$7]);
    const _p$8 = "error";
    _M0FP46vectie8moonproj7browser4host4call(req, "on", [_p$8, reject]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  return _M0FP46vectie8moonproj7browser4host4make(_tmp$2, [_p$2]);
}
function _M0FP46vectie8moonproj7browser15portfolio__host8shutdownN16_2aasync__driverS1488(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser15portfolio__host6server.val, "close", []));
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
        const _err_cont = _State_1._2;
        const _cont = _State_1._1;
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host4save(), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP46vectie8moonproj7browser15portfolio__host8shutdownN16_2aasync__driverS1488(new _M0DTP46vectie8moonproj7browser15portfolio__host59_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eshutdownL5StateS8318State__0(_cont_param));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host59_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eshutdownL5StateS8318State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _$42$for_2 = _state$2;
        const _err_cont$2 = _$42$for_2._4;
        const _cont$2 = _$42$for_2._3;
        const _bind$5 = _$42$for_2._2;
        const _bind$6 = _$42$for_2._1;
        const _ = _$42$for_2._0;
        if (_ < _bind$5) {
          const element_28089 = _bind$6[_];
          const id = _M0FP46vectie8moonproj7browser4host3opt(element_28089, "0");
          const child = _M0FP46vectie8moonproj7browser4host3opt(element_28089, "1");
          const job = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host5state.val, "jobs"), id);
          const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$2 = "interrupted";
            return _M0FP46vectie8moonproj7browser4host3put(job, "status", _p$2);
          });
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$2 = "Local host stopped before completion; retry resumes the same adapter attempt.";
            return _M0FP46vectie8moonproj7browser4host3put(job, "message", _p$2);
          });
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(job, "updatedAt", _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host11clean__time.val, [])));
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$3, _err_cont$3) => {
            const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("process");
              const _p$2 = -_M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(child, "pid"));
              const _p$3 = "SIGTERM";
              return _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "kill", [_p$2, _p$3]);
            });
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _ok._0;
            } else {
              return _bind$11;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
          }, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$11 = _M0FP46vectie8moonproj7browser15portfolio__host8shutdownN16_2aasync__driverS1488(new _M0DTP46vectie8moonproj7browser15portfolio__host59_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eshutdownL5StateS8318State__3(_cont_param, child, _, _bind$6, _bind$5, _cont$2, _err_cont$2));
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
          let _bind$11;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _bind$11 = _ok._0;
          } else {
            return _bind$10;
          }
          if (_bind$11 === undefined) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          } else {
            const _Some = _bind$11;
            const _payload = _Some;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host59_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eshutdownL5StateS8318State__3(_payload, child, _, _bind$6, _bind$5, _cont$2, _err_cont$2);
            continue _L;
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host59_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eshutdownL5StateS8318State__1(undefined, _cont$2, _err_cont$2);
          continue _L;
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const _bind$7 = _State_3._4;
        const _bind$8 = _State_3._3;
        const _$2 = _State_3._2;
        const child = _State_3._1;
        const _cont_param = _State_3._0;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _value = _Ok._0;
          if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
          }
        } else {
          const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$2 = "SIGTERM";
            return _M0FP46vectie8moonproj7browser4host4call(child, "kill", [_p$2]);
          });
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
        }
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host59_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eshutdownL5StateS8319_2afor__2(_$2 + 1 | 0, _bind$8, _bind$7, _cont$3, _err_cont$3);
        continue _L;
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15portfolio__host8shutdown() {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser15portfolio__host6active.val);
    const _bind$4 = _bind$3.length;
    return _M0FP46vectie8moonproj7browser15portfolio__host8shutdownN16_2aasync__driverS1488(new _M0DTP46vectie8moonproj7browser15portfolio__host59_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2eshutdownL5StateS8319_2afor__2(0, _bind$3, _bind$4, _cont, _err_cont));
  });
}
function _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1535(_state) {
  const _State_0 = _state;
  const res = _State_0._1;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _value = _Ok._0;
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
  } else {
    const _Err = _cont_param;
    const _thrown = _Err._0;
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
      let _tmp$3;
      const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_thrown, "code");
      const _p$2 = "ENOENT";
      const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_tmp$4, _p$2);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
        _tmp$3 = 404;
      } else {
        _tmp$3 = 400;
      }
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [res, _tmp$3, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _M0FP46vectie8moonproj7browser4host4prop(_thrown, "message") }], 1))]);
    });
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
}
function _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1536(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
}
function _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1537(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
}
function _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._3;
        const type_value = _State_0._2;
        const res = _State_0._1;
        const _cont_param = _State_0._0;
        const arguments$$ = [res, _arg, _cont_param, type_value];
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host4send.val, arguments$$));
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const url = _State_1._3;
        const res$2 = _State_1._2;
        const req = _State_1._1;
        const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(req, "method");
        const _p$2 = "GET";
        const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$4, _p$2);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$5 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
            const _p$4 = "Unsupported method";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [res$2, 405, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$4 }], 1))]);
          });
          let _tmp$5;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$5 = _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("decodeURIComponent"), [_M0FP46vectie8moonproj7browser4host4prop(url, "pathname")]));
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const pathname = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_tmp$5);
        const _tmp$6 = pathname.val;
        const _p$4 = "/";
        const _p$5 = _M0FP46vectie8moonproj7browser4host4same(_tmp$6, _p$4);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$5)) {
          const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$6 = "/index.html";
            pathname.val = _p$6;
            return pathname.val;
          });
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$6 = "^\\/[A-Za-z0-9_./-]+$";
          const _p$7 = "";
          const _p$8 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$7, [_p$6, _p$7]), "test", [pathname.val]));
          return _M0FP46vectie8moonproj7browser4host8fallback(_p$8, () => {
            const _tmp$8 = pathname.val;
            const _p$9 = "..";
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$8, "includes", [_p$9]);
          });
        });
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$7)) {
          const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$8 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
            const _p$6 = "Invalid static path";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$8, [res$2, 400, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$6 }], 1))]);
          });
          let _tmp$8;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$8 = _ok._0;
          } else {
            return _bind$6;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$8));
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default"), "join", [_M0FP46vectie8moonproj7browser15portfolio__host4dist.val, pathname.val]));
        let target;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          target = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$8 = pathname.val;
          const _p$6 = ".js";
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$8, "endsWith", [_p$6]))) {
            const _p$7 = "text/javascript; charset=utf-8";
            return _p$7;
          } else {
            const _tmp$9 = pathname.val;
            const _p$7 = ".css";
            if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$9, "endsWith", [_p$7]))) {
              const _p$8 = "text/css; charset=utf-8";
              return _p$8;
            } else {
              const _tmp$10 = pathname.val;
              const _p$8 = ".json";
              if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$10, "endsWith", [_p$8]))) {
                const _p$9 = "application/json; charset=utf-8";
                return _p$9;
              } else {
                const _tmp$11 = pathname.val;
                const _p$9 = ".svg";
                if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$11, "endsWith", [_p$9]))) {
                  const _p$10 = "image/svg+xml";
                  return _p$10;
                } else {
                  const _p$10 = "text/html; charset=utf-8";
                  return _p$10;
                }
              }
            }
          }
        });
        let type_value$2;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          type_value$2 = _ok._0;
        } else {
          return _bind$7;
        }
        const _arg$2 = 200;
        const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
          const _p$6 = "utf8";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$8, [target, _p$6]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__0(_cont_param$2, res$2, type_value$2, _arg$2));
            let _tmp$8;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$8 = _ok._0;
            } else {
              const _err$2 = _bind$9;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$8 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__0(_payload, res$2, type_value$2, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg$3 = _State_2._2;
        const res$3 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _p$6 = "application/json; charset=utf-8";
        const arguments$2 = [res$3, _arg$3, _cont_param$2, _p$6];
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host4send.val, arguments$2));
        let _tmp$10;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$10 = _ok._0;
        } else {
          return _bind$9;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$10));
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$2 = _State_3._5;
        const _cont$2 = _State_3._4;
        const url$2 = _State_3._3;
        const res$4 = _State_3._2;
        const req$2 = _State_3._1;
        const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(url$2, "pathname");
          const _p$7 = "/api/portfolio/artifact/";
          return _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4call(_tmp$11, "startsWith", [_p$7]), () => {
            const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(req$2, "method");
            const _p$8 = "GET";
            const _p$9 = _M0FP46vectie8moonproj7browser4host4same(_tmp$12, _p$8);
            return _p$9;
          });
        });
        let _tmp$11;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$11 = _ok._0;
        } else {
          return _bind$10;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$11)) {
          const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$12 = _M0FP46vectie8moonproj7browser4host13global__value("decodeURIComponent");
            const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(url$2, "pathname");
            const _p$7 = "/api/portfolio/artifact/";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$12, [_M0FP46vectie8moonproj7browser4host4call(_tmp$13, "slice", [_M0FP46vectie8moonproj7browser4host4prop(_p$7, "length")])]);
          });
          let id;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            id = _ok._0;
          } else {
            return _bind$11;
          }
          const job = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host5state.val, "jobs"), id);
          const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(job);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$7, () => {
            const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(job, "status");
            const _p$8 = "produced";
            const _p$9 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$12, _p$8);
            return _p$9;
          }), () => {
            const _p$8 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(job, "artifactRef"));
            return _p$8;
          }))) {
            const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              const _tmp$12 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
              const _p$8 = "No produced artifact";
              return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$12, [res$4, 404, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$8 }], 1))]);
            });
            let _tmp$12;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$12 = _ok._0;
            } else {
              return _bind$12;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$12));
          }
          const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
            const _tmp$13 = _M0FP46vectie8moonproj7browser15portfolio__host4data.val;
            const _p$8 = "runs";
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "join", [_tmp$13, _p$8, _M0FP46vectie8moonproj7browser4host4prop(job, "runId"), _M0FP46vectie8moonproj7browser4host4prop(job, "artifactRef")]);
          });
          let target$2;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            target$2 = _ok._0;
          } else {
            return _bind$12;
          }
          const _arg$4 = 200;
          const _bind$13 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
            const _p$8 = "utf8";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$12, [target$2, _p$8]);
          }, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$14 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__2(_cont_param$3, res$4, _arg$4));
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
                _cont$2(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__2(_payload, res$4, _arg$4);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__1(undefined, req$2, res$4, url$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const child = _State_4._3;
        const job = _State_4._2;
        const res$5 = _State_4._1;
        const _cont_param$3 = _State_4._0;
        if (_cont_param$3.$tag === 1) {
          const _Ok = _cont_param$3;
          const _value = _Ok._0;
          if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
          }
        } else {
          const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$7 = "SIGTERM";
            return _M0FP46vectie8moonproj7browser4host4call(child, "kill", [_p$7]);
          });
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _ok._0;
          } else {
            return _bind$11;
          }
        }
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host4send.val, [res$5, 200, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "job", _1: job }], 1))]));
        let _tmp$12;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$12 = _ok._0;
        } else {
          return _bind$11;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$12));
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$3 = _State_5._5;
        const _cont$3 = _State_5._4;
        const child$2 = _State_5._3;
        const job$2 = _State_5._2;
        const res$6 = _State_5._1;
        const _bind$12 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$4, _err_cont$4) => {
          const _bind$13 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$13 = _M0FP46vectie8moonproj7browser4host13global__value("process");
            const _p$7 = -_M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(child$2, "pid"));
            const _p$8 = "SIGTERM";
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$13, "kill", [_p$7, _p$8]);
          });
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _ok._0;
          } else {
            return _bind$13;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
        }, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__4(_cont_param$4, res$6, job$2, child$2));
            let _tmp$13;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$13 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$14 = _tmp$13;
            if (_tmp$14.$tag === 1) {
              const _Some = _tmp$14;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _bind$13;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _bind$13 = _ok._0;
        } else {
          return _bind$12;
        }
        if (_bind$13 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$13;
          const _payload = _Some;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__4(_payload, res$6, job$2, child$2);
          continue _L;
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$4 = _State_6._3;
        const _cont$4 = _State_6._2;
        const res$7 = _State_6._1;
        const _cont_param$4 = _State_6._0;
        const job$3 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host5state.val, "jobs"), _M0FP46vectie8moonproj7browser4host4prop(_cont_param$4, "id"));
        const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser15portfolio__host6active.val, "get", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$4, "id")]));
        let child$3;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          child$3 = _ok._0;
        } else {
          return _bind$14;
        }
        const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(job$3);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$7, () => {
          const _p$8 = !_M0FP46vectie8moonproj7browser4host6truthy(child$3);
          return _p$8;
        }))) {
          const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$13 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
            const _p$8 = "No running job with this ID";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$13, [res$7, 409, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$8 }], 1))]);
          });
          let _tmp$13;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$13 = _ok._0;
          } else {
            return _bind$15;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$13));
        }
        const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$8 = "cancelled";
          return _M0FP46vectie8moonproj7browser4host3put(job$3, "status", _p$8);
        });
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$8 = "Local adapter process cancelled. Retry resumes the same attempt, reconciling durable intent when present.";
          return _M0FP46vectie8moonproj7browser4host3put(job$3, "message", _p$8);
        });
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(job$3, "updatedAt", _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host11clean__time.val, [])));
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host4save(), (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$19 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__5(_cont_param$5, res$7, job$3, child$3, _cont$4, _err_cont$4));
            let _tmp$13;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$13 = _ok._0;
            } else {
              const _err$2 = _bind$19;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$14 = _tmp$13;
            if (_tmp$14.$tag === 1) {
              const _Some = _tmp$14;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$13;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$13 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__5(_payload, res$7, job$3, child$3, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$5 = _State_7._5;
        const _cont$5 = _State_7._4;
        const url$3 = _State_7._3;
        const res$8 = _State_7._2;
        const req$3 = _State_7._1;
        const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(url$3, "pathname");
        const _p$8 = "/api/portfolio/cancel";
        const _p$9 = _M0FP46vectie8moonproj7browser4host4same(_tmp$15, _p$8);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$9, () => {
          const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(req$3, "method");
          const _p$10 = "POST";
          const _p$11 = _M0FP46vectie8moonproj7browser4host4same(_tmp$16, _p$10);
          return _p$11;
        }))) {
          const _bind$19 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host10read__body(req$3, _M0FP46vectie8moonproj7browser4host5undef()), (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$20 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__6(_cont_param$5, res$8, _cont$5, _err_cont$5));
              let _tmp$16;
              if (_bind$20.$tag === 1) {
                const _ok = _bind$20;
                _tmp$16 = _ok._0;
              } else {
                const _err$2 = _bind$20;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$17 = _tmp$16;
              if (_tmp$17.$tag === 1) {
                const _Some = _tmp$17;
                const _payload = _Some._0;
                _cont$5(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$5(_err);
          }, _err_cont$5);
          let _tmp$16;
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            _tmp$16 = _ok._0;
          } else {
            return _bind$19;
          }
          const _tmp$17 = _tmp$16;
          if (_tmp$17.$tag === 1) {
            const _Some = _tmp$17;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__6(_payload, res$8, _cont$5, _err_cont$5);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__3(undefined, req$3, res$8, url$3, _cont$5, _err_cont$5);
          continue _L;
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const job$4 = _State_8._2;
        const res$9 = _State_8._1;
        const _bind$19 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host4send.val, [res$9, 202, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "job", _1: job$4.val }, { _0: "duplicate", _1: false }], 2))]));
        let _tmp$16;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$16 = _ok._0;
        } else {
          return _bind$19;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$16));
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$6 = _State_9._5;
        const _cont$6 = _State_9._4;
        const retry_value = _State_9._3;
        const job$5 = _State_9._2;
        const res$10 = _State_9._1;
        const _bind$20 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser15portfolio__host6active.val, "has", [_M0FP46vectie8moonproj7browser4host4prop(job$5.val, "id")]));
        let _tmp$17;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$17 = _ok._0;
        } else {
          return _bind$20;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$17)) {
          const _bind$21 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host4send.val, [res$10, 200, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "job", _1: job$5.val }, { _0: "duplicate", _1: true }], 2))]));
          let _tmp$18;
          if (_bind$21.$tag === 1) {
            const _ok = _bind$21;
            _tmp$18 = _ok._0;
          } else {
            return _bind$21;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$18));
        }
        const _bind$21 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host5start(job$5.val, retry_value), (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$22 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__8(_cont_param$5, res$10, job$5));
            let _tmp$18;
            if (_bind$22.$tag === 1) {
              const _ok = _bind$22;
              _tmp$18 = _ok._0;
            } else {
              const _err$2 = _bind$22;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$19 = _tmp$18;
            if (_tmp$19.$tag === 1) {
              const _Some = _tmp$19;
              const _payload = _Some._0;
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$18;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$18 = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$19 = _tmp$18;
        if (_tmp$19.$tag === 1) {
          const _Some = _tmp$19;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__8(_payload, res$10, job$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 10: {
        const _State_10 = _state$2;
        const _err_cont$7 = _State_10._5;
        const _cont$7 = _State_10._4;
        const retry_value$2 = _State_10._3;
        const job$6 = _State_10._2;
        const res$11 = _State_10._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__9(undefined, res$11, job$6, retry_value$2, _cont$7, _err_cont$7);
        continue _L;
      }
      case 11: {
        const _State_11 = _state$2;
        const _err_cont$8 = _State_11._3;
        const _cont$8 = _State_11._2;
        const res$12 = _State_11._1;
        const _cont_param$5 = _State_11._0;
        const _bind$22 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$20 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "keys", [_cont_param$5]), "sort", []);
          const _p$10 = ",";
          const _tmp$21 = _M0FP46vectie8moonproj7browser4host4call(_tmp$20, "join", [_p$10]);
          const _p$11 = "productId,requirementId";
          const _p$12 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$21, _p$11);
          return _p$12;
        });
        let _tmp$20;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$20 = _ok._0;
        } else {
          return _bind$22;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$20)) {
          const _bind$23 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$21 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
            const _p$10 = "Expected productId and requirementId only";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$21, [res$12, 400, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$10 }], 1))]);
          });
          let _tmp$21;
          if (_bind$23.$tag === 1) {
            const _ok = _bind$23;
            _tmp$21 = _ok._0;
          } else {
            return _bind$23;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$21));
        }
        const _bind$23 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser15portfolio__host8selected(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$5, "productId"), _M0FP46vectie8moonproj7browser4host4prop(_cont_param$5, "requirementId")));
        let group_24811;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          group_24811 = _ok._0;
        } else {
          return _bind$23;
        }
        const product = _M0FP46vectie8moonproj7browser4host4prop(group_24811, "product");
        const row = _M0FP46vectie8moonproj7browser4host4prop(group_24811, "row");
        const _bind$24 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host3sha.val, [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [row])]));
        let source_digest;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          source_digest = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$21 = _M0FP46vectie8moonproj7browser15portfolio__host8key__for.val;
          const _tmp$22 = _M0FP46vectie8moonproj7browser4host4prop(product, "id");
          const _p$10 = "Requirement ID";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$21, [_tmp$22, _M0FP46vectie8moonproj7browser4host6lookup(row, _p$10)]);
        });
        let key;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          key = _ok._0;
        } else {
          return _bind$25;
        }
        const job$7 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host5state.val, "jobs"), key));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(job$7.val, () => {
          const _p$10 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(job$7.val, "sourceDigest"), source_digest);
          return _p$10;
        }))) {
          const _bind$26 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$21 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
            const _p$10 = "Requirement changed; existing run is retained. Explicit version reconciliation is needed.";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$21, [res$12, 409, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$10 }], 1))]);
          });
          let _tmp$21;
          if (_bind$26.$tag === 1) {
            const _ok = _bind$26;
            _tmp$21 = _ok._0;
          } else {
            return _bind$26;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$21));
        }
        const _bind$26 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host11then__value(job$7.val, () => {
          const _p$10 = "queued";
          const _p$11 = "failed";
          const _p$12 = "cancelled";
          const _p$13 = "interrupted";
          const _p$14 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8sequence([_p$10, _p$11, _p$12, _p$13]), "includes", [_M0FP46vectie8moonproj7browser4host4prop(job$7.val, "status")]));
          return _p$14;
        }));
        let _tmp$21;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$21 = _ok._0;
        } else {
          return _bind$26;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$21)) {
          const _bind$27 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host4send.val, [res$12, 200, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "job", _1: job$7.val }, { _0: "duplicate", _1: true }], 2))]));
          let _tmp$22;
          if (_bind$27.$tag === 1) {
            const _ok = _bind$27;
            _tmp$22 = _ok._0;
          } else {
            return _bind$27;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$22));
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host6active.val, "size"))) {
          const _bind$27 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$22 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
            const _p$10 = "Another local adapter run is active; wait or cancel it before starting a second build.";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$22, [res$12, 409, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$10 }], 1))]);
          });
          let _tmp$22;
          if (_bind$27.$tag === 1) {
            const _ok = _bind$27;
            _tmp$22 = _ok._0;
          } else {
            return _bind$27;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$22));
        }
        const _bind$27 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("Boolean"), [job$7.val]));
        let retry_value$3;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          retry_value$3 = _ok._0;
        } else {
          return _bind$27;
        }
        const _p$10 = !_M0FP46vectie8moonproj7browser4host6truthy(job$7.val);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$10)) {
          const _bind$28 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$22 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_2"), "createHash");
            const _p$11 = "sha256";
            const _tmp$23 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$22, [_p$11]), "update", [_M0FP46vectie8moonproj7browser4host7combine(key, source_digest)]);
            const _p$12 = "hex";
            return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(_tmp$23, "digest", [_p$12]), "slice", [0, 20]);
          });
          let run_id;
          if (_bind$28.$tag === 1) {
            const _ok = _bind$28;
            run_id = _ok._0;
          } else {
            return _bind$28;
          }
          const _bind$29 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$22 = { _0: "id", _1: key };
            const _tmp$23 = { _0: "productId", _1: _M0FP46vectie8moonproj7browser4host4prop(product, "id") };
            const _p$11 = "Requirement ID";
            const _tmp$24 = { _0: "requirementId", _1: _M0FP46vectie8moonproj7browser4host6lookup(row, _p$11) };
            const _tmp$25 = { _0: "sourceDigest", _1: source_digest };
            const _tmp$26 = { _0: "runId", _1: run_id };
            const _p$12 = "queued";
            const _tmp$27 = { _0: "status", _1: _p$12 };
            const _p$13 = "";
            const _tmp$28 = { _0: "artifactRef", _1: _p$13 };
            const _p$14 = "";
            job$7.val = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$22, _tmp$23, _tmp$24, _tmp$25, _tmp$26, _tmp$27, _tmp$28, { _0: "message", _1: _p$14 }, { _0: "updatedAt", _1: _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host11clean__time.val, []) }], 9));
            return job$7.val;
          });
          if (_bind$29.$tag === 1) {
            const _ok = _bind$29;
            _ok._0;
          } else {
            return _bind$29;
          }
          const _bind$30 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host5state.val, "jobs"), _M0FP46vectie8moonproj7browser4host6string(key), job$7.val));
          if (_bind$30.$tag === 1) {
            const _ok = _bind$30;
            _ok._0;
          } else {
            return _bind$30;
          }
          const _bind$31 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host4save(), (_cont_param$6) => {
            let _err;
            _L$2: {
              const _bind$32 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__10(_cont_param$6, res$12, job$7, retry_value$3, _cont$8, _err_cont$8));
              let _tmp$22;
              if (_bind$32.$tag === 1) {
                const _ok = _bind$32;
                _tmp$22 = _ok._0;
              } else {
                const _err$2 = _bind$32;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$23 = _tmp$22;
              if (_tmp$23.$tag === 1) {
                const _Some = _tmp$23;
                const _payload = _Some._0;
                _cont$8(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$8(_err);
          }, _err_cont$8);
          let _tmp$22;
          if (_bind$31.$tag === 1) {
            const _ok = _bind$31;
            _tmp$22 = _ok._0;
          } else {
            return _bind$31;
          }
          const _tmp$23 = _tmp$22;
          if (_tmp$23.$tag === 1) {
            const _Some = _tmp$23;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__10(_payload, res$12, job$7, retry_value$3, _cont$8, _err_cont$8);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__9(undefined, res$12, job$7, retry_value$3, _cont$8, _err_cont$8);
          continue _L;
        }
      }
      case 12: {
        const _State_12 = _state$2;
        const _err_cont$9 = _State_12._5;
        const _cont$9 = _State_12._4;
        const url$4 = _State_12._3;
        const res$13 = _State_12._2;
        const req$4 = _State_12._1;
        const _tmp$22 = _M0FP46vectie8moonproj7browser4host4prop(url$4, "pathname");
        const _p$11 = "/api/portfolio/plan";
        const _p$12 = _M0FP46vectie8moonproj7browser4host4same(_tmp$22, _p$11);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$12, () => {
          const _tmp$23 = _M0FP46vectie8moonproj7browser4host4prop(req$4, "method");
          const _p$13 = "POST";
          const _p$14 = _M0FP46vectie8moonproj7browser4host4same(_tmp$23, _p$13);
          return _p$14;
        }))) {
          const _bind$28 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host10read__body(req$4, _M0FP46vectie8moonproj7browser4host5undef()), (_cont_param$6) => {
            let _err;
            _L$2: {
              const _bind$29 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__11(_cont_param$6, res$13, _cont$9, _err_cont$9));
              let _tmp$23;
              if (_bind$29.$tag === 1) {
                const _ok = _bind$29;
                _tmp$23 = _ok._0;
              } else {
                const _err$2 = _bind$29;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$24 = _tmp$23;
              if (_tmp$24.$tag === 1) {
                const _Some = _tmp$24;
                const _payload = _Some._0;
                _cont$9(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$9(_err);
          }, _err_cont$9);
          let _tmp$23;
          if (_bind$28.$tag === 1) {
            const _ok = _bind$28;
            _tmp$23 = _ok._0;
          } else {
            return _bind$28;
          }
          const _tmp$24 = _tmp$23;
          if (_tmp$24.$tag === 1) {
            const _Some = _tmp$24;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__11(_payload, res$13, _cont$9, _err_cont$9);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9038State__7(undefined, req$4, res$13, url$4, _cont$9, _err_cont$9);
          continue _L;
        }
      }
      case 13: {
        const _State_13 = _state$2;
        const _arg$4 = _State_13._2;
        const res$14 = _State_13._1;
        const _cont_param$6 = _State_13._0;
        const _p$13 = "application/json; charset=utf-8";
        const arguments$3 = [res$14, _arg$4, _cont_param$6, _p$13];
        const _bind$28 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host4send.val, arguments$3));
        let _tmp$23;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$23 = _ok._0;
        } else {
          return _bind$28;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$23));
      }
      case 14: {
        const _State_14 = _state$2;
        const _err_cont$10 = _State_14._5;
        const _cont$10 = _State_14._4;
        const url$5 = _State_14._3;
        const res$15 = _State_14._2;
        const req$5 = _State_14._1;
        const _bind$29 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$24 = _M0FP46vectie8moonproj7browser4host4prop(url$5, "pathname");
          const _p$14 = "/api/portfolio/invocation/";
          return _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4call(_tmp$24, "startsWith", [_p$14]), () => {
            const _tmp$25 = _M0FP46vectie8moonproj7browser4host4prop(req$5, "method");
            const _p$15 = "GET";
            const _p$16 = _M0FP46vectie8moonproj7browser4host4same(_tmp$25, _p$15);
            return _p$16;
          });
        });
        let _tmp$24;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$24 = _ok._0;
        } else {
          return _bind$29;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$24)) {
          const _bind$30 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$25 = _M0FP46vectie8moonproj7browser4host13global__value("decodeURIComponent");
            const _tmp$26 = _M0FP46vectie8moonproj7browser4host4prop(url$5, "pathname");
            const _p$14 = "/api/portfolio/invocation/";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$25, [_M0FP46vectie8moonproj7browser4host4call(_tmp$26, "slice", [_M0FP46vectie8moonproj7browser4host4prop(_p$14, "length")])]);
          });
          let id;
          if (_bind$30.$tag === 1) {
            const _ok = _bind$30;
            id = _ok._0;
          } else {
            return _bind$30;
          }
          const job$8 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host5state.val, "jobs"), id);
          const _p$14 = !_M0FP46vectie8moonproj7browser4host6truthy(job$8);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$14, () => {
            const _tmp$25 = _M0FP46vectie8moonproj7browser4host4prop(job$8, "status");
            const _p$15 = "produced";
            const _p$16 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$25, _p$15);
            return _p$16;
          }))) {
            const _bind$31 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              const _tmp$25 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
              const _p$15 = "No produced plan";
              return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$25, [res$15, 404, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$15 }], 1))]);
            });
            let _tmp$25;
            if (_bind$31.$tag === 1) {
              const _ok = _bind$31;
              _tmp$25 = _ok._0;
            } else {
              return _bind$31;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$25));
          }
          const _arg$5 = 200;
          const _bind$31 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$25 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
            const _tmp$26 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
            const _tmp$27 = _M0FP46vectie8moonproj7browser15portfolio__host4data.val;
            const _p$15 = "runs";
            const _tmp$28 = _M0FP46vectie8moonproj7browser4host4prop(job$8, "runId");
            const _p$16 = "runtime";
            const _p$17 = "capability-invocation.json";
            const _tmp$29 = _M0FP46vectie8moonproj7browser4host4call(_tmp$26, "join", [_tmp$27, _p$15, _tmp$28, _p$16, _p$17]);
            const _p$18 = "utf8";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$25, [_tmp$29, _p$18]);
          }, (_cont_param$7) => {
            let _err;
            _L$2: {
              const _bind$32 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__13(_cont_param$7, res$15, _arg$5));
              let _tmp$25;
              if (_bind$32.$tag === 1) {
                const _ok = _bind$32;
                _tmp$25 = _ok._0;
              } else {
                const _err$2 = _bind$32;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$26 = _tmp$25;
              if (_tmp$26.$tag === 1) {
                const _Some = _tmp$26;
                const _payload = _Some._0;
                _cont$10(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$10(_err);
          }, _err_cont$10);
          let _tmp$25;
          if (_bind$31.$tag === 1) {
            const _ok = _bind$31;
            _tmp$25 = _ok._0;
          } else {
            return _bind$31;
          }
          const _tmp$26 = _tmp$25;
          if (_tmp$26.$tag === 1) {
            const _Some = _tmp$26;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__13(_payload, res$15, _arg$5);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__12(undefined, req$5, res$15, url$5, _cont$10, _err_cont$10);
          continue _L;
        }
      }
      case 15: {
        const _State_15 = _state$2;
        const invocation = _State_15._2;
        const res$16 = _State_15._1;
        const _bind$30 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$25 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
          const _p$14 = "prepared";
          const _tmp$26 = { _0: "status", _1: _p$14 };
          const _p$15 = "runtime/capability-invocation.json";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$25, [res$16, 200, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, { _0: "invocationRef", _1: _p$15 }, { _0: "providerCallsForbidden", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(invocation, "config"), "provider_calls_forbidden") }, { _0: "duplicate", _1: false }], 4))]);
        });
        let _tmp$25;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$25 = _ok._0;
        } else {
          return _bind$30;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$25));
      }
      case 16: {
        const _State_16 = _state$2;
        const _err_cont$11 = _State_16._7;
        const _cont$11 = _State_16._6;
        const target$2 = _State_16._5;
        const config = _State_16._4;
        const prepared_request = _State_16._3;
        const handoff = _State_16._2;
        const res$17 = _State_16._1;
        const _bind$31 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$26 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_8"), "createCapabilityInvocation");
          const _tmp$27 = { _0: "handoff", _1: handoff };
          const _tmp$28 = { _0: "preparedRequest", _1: prepared_request };
          const _p$14 = "moonclaw-agent-goal-v1";
          const _tmp$29 = { _0: "adapterId", _1: _p$14 };
          const _tmp$30 = { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host11clean__time.val, []) };
          const _p$15 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(config, "provider_calls_approved"), true);
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$26, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$27, _tmp$28, _tmp$29, _tmp$30, { _0: "allowProviderCalls", _1: _p$15 }], 5))]);
        });
        let invocation$2;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          invocation$2 = _ok._0;
        } else {
          return _bind$31;
        }
        const _bind$32 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$26 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "writeFile");
          const _tmp$27 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [invocation$2, _M0FP46vectie8moonproj7browser4host6absent, 2]);
          const _p$14 = "\n";
          const _tmp$28 = _M0FP46vectie8moonproj7browser4host7combine(_tmp$27, _p$14);
          const _p$15 = "wx";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$26, [target$2, _tmp$28, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "flag", _1: _p$15 }, { _0: "mode", _1: 384 }], 2))]);
        }, (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$33 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__15(_cont_param$7, res$17, invocation$2));
            let _tmp$26;
            if (_bind$33.$tag === 1) {
              const _ok = _bind$33;
              _tmp$26 = _ok._0;
            } else {
              const _err$2 = _bind$33;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$27 = _tmp$26;
            if (_tmp$27.$tag === 1) {
              const _Some = _tmp$27;
              const _payload = _Some._0;
              _cont$11(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$11(_err);
        }, _err_cont$11);
        let _tmp$26;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$26 = _ok._0;
        } else {
          return _bind$32;
        }
        const _tmp$27 = _tmp$26;
        if (_tmp$27.$tag === 1) {
          const _Some = _tmp$27;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__15(_payload, res$17, invocation$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 17: {
        const _State_17 = _state$2;
        const _arg$5 = _State_17._4;
        const prepared_request$2 = _State_17._3;
        const correlated = _State_17._2;
        const res$18 = _State_17._1;
        const _cont_param$7 = _State_17._0;
        const invocation$3 = _M0FP46vectie8moonproj7browser4host4call(_arg$5, "parse", [_cont_param$7]);
        const _p$14 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(invocation$3, "request"), "request_id"), _M0FP46vectie8moonproj7browser4host4prop(correlated, "requestId"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$14, () => {
          const _p$15 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(invocation$3, "request"), "idempotency_key"), _M0FP46vectie8moonproj7browser4host4prop(prepared_request$2, "idempotency_key"));
          return _p$15;
        }))) {
          const _tmp$28 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$15 = "Existing invocation belongs to another attempt";
          const _bind$33 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$28, [_p$15]));
          let _tmp$29;
          if (_bind$33.$tag === 1) {
            const _ok = _bind$33;
            _tmp$29 = _ok._0;
          } else {
            return _bind$33;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$29));
        }
        const _bind$33 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$28 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
          const _p$15 = "prepared";
          const _tmp$29 = { _0: "status", _1: _p$15 };
          const _p$16 = "runtime/capability-invocation.json";
          const _tmp$30 = { _0: "invocationRef", _1: _p$16 };
          const _p$17 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(invocation$3, "config"), "provider_calls_forbidden"), false);
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$28, [res$18, 200, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$29, _tmp$30, { _0: "providerCallsForbidden", _1: _p$17 }, { _0: "duplicate", _1: true }], 4))]);
        });
        let _tmp$28;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$28 = _ok._0;
        } else {
          return _bind$33;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$28));
      }
      case 18: {
        const _State_18 = _state$2;
        const _err_cont$12 = _State_18._8;
        const _cont$12 = _State_18._7;
        const target$3 = _State_18._6;
        const config$2 = _State_18._5;
        const prepared_request$3 = _State_18._4;
        const correlated$2 = _State_18._3;
        const handoff$2 = _State_18._2;
        const res$19 = _State_18._1;
        const _cont_param$8 = _State_18._0;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$8)) {
          const _arg$6 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
          const _bind$34 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$29 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
            const _p$15 = "utf8";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$29, [target$3, _p$15]);
          }, (_cont_param$9) => {
            let _err;
            _L$2: {
              const _bind$35 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__17(_cont_param$9, res$19, correlated$2, prepared_request$3, _arg$6));
              let _tmp$29;
              if (_bind$35.$tag === 1) {
                const _ok = _bind$35;
                _tmp$29 = _ok._0;
              } else {
                const _err$2 = _bind$35;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$30 = _tmp$29;
              if (_tmp$30.$tag === 1) {
                const _Some = _tmp$30;
                const _payload = _Some._0;
                _cont$12(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$12(_err);
          }, _err_cont$12);
          let _tmp$29;
          if (_bind$34.$tag === 1) {
            const _ok = _bind$34;
            _tmp$29 = _ok._0;
          } else {
            return _bind$34;
          }
          const _tmp$30 = _tmp$29;
          if (_tmp$30.$tag === 1) {
            const _Some = _tmp$30;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__17(_payload, res$19, correlated$2, prepared_request$3, _arg$6);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__16(undefined, res$19, handoff$2, prepared_request$3, config$2, target$3, _cont$12, _err_cont$12);
          continue _L;
        }
      }
      case 19: {
        const _State_19 = _state$2;
        const _err_cont$13 = _State_19._7;
        const _cont$13 = _State_19._6;
        const prepared_request$4 = _State_19._5;
        const correlated$3 = _State_19._4;
        const run_root = _State_19._3;
        const handoff$3 = _State_19._2;
        const res$20 = _State_19._1;
        const _cont_param$9 = _State_19._0;
        const _bind$34 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$29 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
          const _p$15 = "runtime";
          const _p$16 = "capability-invocation.json";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$29, "join", [run_root, _p$15, _p$16]);
        });
        let target$4;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          target$4 = _ok._0;
        } else {
          return _bind$34;
        }
        const _bind$35 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$29 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "access"), [target$4]);
          const _p$15 = () => true;
          const _p$16 = (error_value) => {
            const _tmp$30 = _M0FP46vectie8moonproj7browser4host4prop(error_value, "code");
            const _p$17 = "ENOENT";
            const _p$18 = _M0FP46vectie8moonproj7browser4host4same(_tmp$30, _p$17);
            if (_M0FP46vectie8moonproj7browser4host6truthy(_p$18)) {
              return false;
            }
            return _M0FP46vectie8moonproj7browser4host12throw__value(error_value);
          };
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$29, "then", [_p$15, _p$16]);
        }, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$36 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__18(_cont_param$10, res$20, handoff$3, correlated$3, prepared_request$4, _cont_param$9, target$4, _cont$13, _err_cont$13));
            let _tmp$29;
            if (_bind$36.$tag === 1) {
              const _ok = _bind$36;
              _tmp$29 = _ok._0;
            } else {
              const _err$2 = _bind$36;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$30 = _tmp$29;
            if (_tmp$30.$tag === 1) {
              const _Some = _tmp$30;
              const _payload = _Some._0;
              _cont$13(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$13(_err);
        }, _err_cont$13);
        let _tmp$29;
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _tmp$29 = _ok._0;
        } else {
          return _bind$35;
        }
        const _tmp$30 = _tmp$29;
        if (_tmp$30.$tag === 1) {
          const _Some = _tmp$30;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__18(_payload, res$20, handoff$3, correlated$3, prepared_request$4, _cont_param$9, target$4, _cont$13, _err_cont$13);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 20: {
        const _State_20 = _state$2;
        const _arg$6 = _State_20._7;
        const _err_cont$14 = _State_20._6;
        const _cont$14 = _State_20._5;
        const correlated$4 = _State_20._4;
        const run_root$2 = _State_20._3;
        const handoff$4 = _State_20._2;
        const res$21 = _State_20._1;
        const _cont_param$10 = _State_20._0;
        const prepared_request$5 = _M0FP46vectie8moonproj7browser4host4call(_arg$6, "parse", [_cont_param$10]);
        const _bind$36 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host17execution__config(), (_cont_param$11) => {
          let _err;
          _L$2: {
            const _bind$37 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__19(_cont_param$11, res$21, handoff$4, run_root$2, correlated$4, prepared_request$5, _cont$14, _err_cont$14));
            let _tmp$31;
            if (_bind$37.$tag === 1) {
              const _ok = _bind$37;
              _tmp$31 = _ok._0;
            } else {
              const _err$2 = _bind$37;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$32 = _tmp$31;
            if (_tmp$32.$tag === 1) {
              const _Some = _tmp$32;
              const _payload = _Some._0;
              _cont$14(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$14(_err);
        }, _err_cont$14);
        let _tmp$31;
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _tmp$31 = _ok._0;
        } else {
          return _bind$36;
        }
        const _tmp$32 = _tmp$31;
        if (_tmp$32.$tag === 1) {
          const _Some = _tmp$32;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__19(_payload, res$21, handoff$4, run_root$2, correlated$4, prepared_request$5, _cont$14, _err_cont$14);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 21: {
        const _State_21 = _state$2;
        const _arg$7 = _State_21._6;
        const _err_cont$15 = _State_21._5;
        const _cont$15 = _State_21._4;
        const run_root$3 = _State_21._3;
        const handoff$5 = _State_21._2;
        const res$22 = _State_21._1;
        const _cont_param$11 = _State_21._0;
        const projection = _M0FP46vectie8moonproj7browser4host4call(_arg$7, "parse", [_cont_param$11]);
        const _bind$37 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_8"), "projectExecution"), [handoff$5, projection]));
        let correlated$5;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          correlated$5 = _ok._0;
        } else {
          return _bind$37;
        }
        const _bind$38 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$15 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(correlated$5, "requestId"));
          return _M0FP46vectie8moonproj7browser4host8fallback(_p$15, () => {
            const _tmp$33 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
            const _p$16 = "^[A-Za-z0-9._-]{1,128}$";
            const _p$17 = "";
            const _p$18 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$33, [_p$16, _p$17]), "test", [_M0FP46vectie8moonproj7browser4host4prop(correlated$5, "requestId")]));
            return _p$18;
          });
        });
        let _tmp$33;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _tmp$33 = _ok._0;
        } else {
          return _bind$38;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$33)) {
          const _bind$39 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$34 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
            const _p$15 = "MoonFlow has not prepared an exact attempt";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$34, [res$22, 409, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$15 }], 1))]);
          });
          let _tmp$34;
          if (_bind$39.$tag === 1) {
            const _ok = _bind$39;
            _tmp$34 = _ok._0;
          } else {
            return _bind$39;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$34));
        }
        const _arg$8 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
        const _bind$39 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$34 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
          const _tmp$35 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
          const _p$15 = ".moonsuite";
          const _p$16 = "products";
          const _p$17 = "moonflow";
          const _p$18 = "runs";
          const _tmp$36 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$5, "identity"), "runId");
          const _p$19 = "dispatch";
          const _p$20 = `${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(correlated$5, "requestId"))}.request.json`;
          const _tmp$37 = _M0FP46vectie8moonproj7browser4host4call(_tmp$35, "join", [run_root$3, _p$15, _p$16, _p$17, _p$18, _tmp$36, _p$19, _p$20]);
          const _p$21 = "utf8";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$34, [_tmp$37, _p$21]);
        }, (_cont_param$12) => {
          let _err;
          _L$2: {
            const _bind$40 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__20(_cont_param$12, res$22, handoff$5, run_root$3, correlated$5, _cont$15, _err_cont$15, _arg$8));
            let _tmp$34;
            if (_bind$40.$tag === 1) {
              const _ok = _bind$40;
              _tmp$34 = _ok._0;
            } else {
              const _err$2 = _bind$40;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$35 = _tmp$34;
            if (_tmp$35.$tag === 1) {
              const _Some = _tmp$35;
              const _payload = _Some._0;
              _cont$15(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$15(_err);
        }, _err_cont$15);
        let _tmp$34;
        if (_bind$39.$tag === 1) {
          const _ok = _bind$39;
          _tmp$34 = _ok._0;
        } else {
          return _bind$39;
        }
        const _tmp$35 = _tmp$34;
        if (_tmp$35.$tag === 1) {
          const _Some = _tmp$35;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__20(_payload, res$22, handoff$5, run_root$3, correlated$5, _cont$15, _err_cont$15, _arg$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 22: {
        const _State_22 = _state$2;
        const _err_cont$16 = _State_22._3;
        const _cont$16 = _State_22._2;
        const res$23 = _State_22._1;
        const _cont_param$12 = _State_22._0;
        const handoff$6 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$12, "handoff");
        const run_root$4 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$12, "runRoot");
        const _arg$9 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
        const _bind$40 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$36 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
          const _tmp$37 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
          const _p$15 = ".moonsuite";
          const _p$16 = "products";
          const _p$17 = "moonflow";
          const _p$18 = "runs";
          const _tmp$38 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$6, "identity"), "runId");
          const _p$19 = "projection.json";
          const _tmp$39 = _M0FP46vectie8moonproj7browser4host4call(_tmp$37, "join", [run_root$4, _p$15, _p$16, _p$17, _p$18, _tmp$38, _p$19]);
          const _p$20 = "utf8";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$36, [_tmp$39, _p$20]);
        }, (_cont_param$13) => {
          let _err;
          _L$2: {
            const _bind$41 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__21(_cont_param$13, res$23, handoff$6, run_root$4, _cont$16, _err_cont$16, _arg$9));
            let _tmp$36;
            if (_bind$41.$tag === 1) {
              const _ok = _bind$41;
              _tmp$36 = _ok._0;
            } else {
              const _err$2 = _bind$41;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$37 = _tmp$36;
            if (_tmp$37.$tag === 1) {
              const _Some = _tmp$37;
              const _payload = _Some._0;
              _cont$16(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$16(_err);
        }, _err_cont$16);
        let _tmp$36;
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          _tmp$36 = _ok._0;
        } else {
          return _bind$40;
        }
        const _tmp$37 = _tmp$36;
        if (_tmp$37.$tag === 1) {
          const _Some = _tmp$37;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__21(_payload, res$23, handoff$6, run_root$4, _cont$16, _err_cont$16, _arg$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 23: {
        const _State_23 = _state$2;
        const _err_cont$17 = _State_23._3;
        const _cont$17 = _State_23._2;
        const res$24 = _State_23._1;
        const _cont_param$13 = _State_23._0;
        const _bind$41 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$38 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "keys", [_cont_param$13]);
          const _p$15 = ",";
          const _tmp$39 = _M0FP46vectie8moonproj7browser4host4call(_tmp$38, "join", [_p$15]);
          const _p$16 = "id";
          const _p$17 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$39, _p$16);
          return _M0FP46vectie8moonproj7browser4host8fallback(_p$17, () => {
            const _p$18 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$13, "id"));
            const _p$19 = "string";
            const _p$20 = !_M0FP46vectie8moonproj7browser4host4same(_p$18, _p$19);
            return _p$20;
          });
        });
        let _tmp$38;
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          _tmp$38 = _ok._0;
        } else {
          return _bind$41;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$38)) {
          const _bind$42 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$39 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
            const _p$15 = "Expected an exact job id";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$39, [res$24, 400, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$15 }], 1))]);
          });
          let _tmp$39;
          if (_bind$42.$tag === 1) {
            const _ok = _bind$42;
            _tmp$39 = _ok._0;
          } else {
            return _bind$42;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$39));
        }
        const job$8 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host5state.val, "jobs"), _M0FP46vectie8moonproj7browser4host4prop(_cont_param$13, "id"));
        const _p$15 = !_M0FP46vectie8moonproj7browser4host6truthy(job$8);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$15, () => {
          const _tmp$39 = _M0FP46vectie8moonproj7browser4host4prop(job$8, "status");
          const _p$16 = "produced";
          const _p$17 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$39, _p$16);
          return _p$17;
        }))) {
          const _bind$42 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$39 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
            const _p$16 = "A produced plan is required";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$39, [res$24, 409, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$16 }], 1))]);
          });
          let _tmp$39;
          if (_bind$42.$tag === 1) {
            const _ok = _bind$42;
            _tmp$39 = _ok._0;
          } else {
            return _bind$42;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$39));
        }
        const _bind$42 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host12handoff__for(job$8), (_cont_param$14) => {
          let _err;
          _L$2: {
            const _bind$43 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__22(_cont_param$14, res$24, _cont$17, _err_cont$17));
            let _tmp$39;
            if (_bind$43.$tag === 1) {
              const _ok = _bind$43;
              _tmp$39 = _ok._0;
            } else {
              const _err$2 = _bind$43;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$40 = _tmp$39;
            if (_tmp$40.$tag === 1) {
              const _Some = _tmp$40;
              const _payload = _Some._0;
              _cont$17(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$17(_err);
        }, _err_cont$17);
        let _tmp$39;
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _tmp$39 = _ok._0;
        } else {
          return _bind$42;
        }
        const _tmp$40 = _tmp$39;
        if (_tmp$40.$tag === 1) {
          const _Some = _tmp$40;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__22(_payload, res$24, _cont$17, _err_cont$17);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 24: {
        const _State_24 = _state$2;
        const _err_cont$18 = _State_24._5;
        const _cont$18 = _State_24._4;
        const url$6 = _State_24._3;
        const res$25 = _State_24._2;
        const req$6 = _State_24._1;
        const _tmp$41 = _M0FP46vectie8moonproj7browser4host4prop(url$6, "pathname");
        const _p$16 = "/api/portfolio/invocation";
        const _p$17 = _M0FP46vectie8moonproj7browser4host4same(_tmp$41, _p$16);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$17, () => {
          const _tmp$42 = _M0FP46vectie8moonproj7browser4host4prop(req$6, "method");
          const _p$18 = "POST";
          const _p$19 = _M0FP46vectie8moonproj7browser4host4same(_tmp$42, _p$18);
          return _p$19;
        }))) {
          const _bind$43 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host10read__body(req$6, _M0FP46vectie8moonproj7browser4host5undef()), (_cont_param$14) => {
            let _err;
            _L$2: {
              const _bind$44 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__23(_cont_param$14, res$25, _cont$18, _err_cont$18));
              let _tmp$42;
              if (_bind$44.$tag === 1) {
                const _ok = _bind$44;
                _tmp$42 = _ok._0;
              } else {
                const _err$2 = _bind$44;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$43 = _tmp$42;
              if (_tmp$43.$tag === 1) {
                const _Some = _tmp$43;
                const _payload = _Some._0;
                _cont$18(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$18(_err);
          }, _err_cont$18);
          let _tmp$42;
          if (_bind$43.$tag === 1) {
            const _ok = _bind$43;
            _tmp$42 = _ok._0;
          } else {
            return _bind$43;
          }
          const _tmp$43 = _tmp$42;
          if (_tmp$43.$tag === 1) {
            const _Some = _tmp$43;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__23(_payload, res$25, _cont$18, _err_cont$18);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__14(undefined, req$6, res$25, url$6, _cont$18, _err_cont$18);
          continue _L;
        }
      }
      case 25: {
        const _State_25 = _state$2;
        const _arg$10 = _State_25._3;
        const handoff$7 = _State_25._2;
        const res$26 = _State_25._1;
        const _cont_param$14 = _State_25._0;
        const arguments$4 = [handoff$7, _M0FP46vectie8moonproj7browser4host4call(_arg$10, "parse", [_cont_param$14])];
        const _bind$43 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_8"), "projectExecution"), arguments$4));
        let execution;
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          execution = _ok._0;
        } else {
          return _bind$43;
        }
        const _bind$44 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$42 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
          const _tmp$43 = { _0: "status", _1: _M0FP46vectie8moonproj7browser4host4prop(execution, "status") };
          const _tmp$44 = { _0: "runId", _1: _M0FP46vectie8moonproj7browser4host4prop(execution, "runId") };
          const _tmp$45 = { _0: "requestId", _1: _M0FP46vectie8moonproj7browser4host4prop(execution, "requestId") };
          const _tmp$46 = { _0: "attemptId", _1: _M0FP46vectie8moonproj7browser4host4prop(execution, "attemptId") };
          const _p$18 = "not invoked";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$42, [res$26, 200, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$43, _tmp$44, _tmp$45, _tmp$46, { _0: "providerCalls", _1: _p$18 }], 5))]);
        });
        let _tmp$42;
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _tmp$42 = _ok._0;
        } else {
          return _bind$44;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$42));
      }
      case 26: {
        const _State_26 = _state$2;
        const _err_cont$19 = _State_26._5;
        const _cont$19 = _State_26._4;
        const projection_path = _State_26._3;
        const handoff$8 = _State_26._2;
        const res$27 = _State_26._1;
        const _arg$11 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
        const _bind$45 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$43 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
          const _p$18 = "utf8";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$43, [projection_path, _p$18]);
        }, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$46 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__25(_cont_param$15, res$27, handoff$8, _arg$11));
            let _tmp$43;
            if (_bind$46.$tag === 1) {
              const _ok = _bind$46;
              _tmp$43 = _ok._0;
            } else {
              const _err$2 = _bind$46;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$44 = _tmp$43;
            if (_tmp$44.$tag === 1) {
              const _Some = _tmp$44;
              const _payload = _Some._0;
              _cont$19(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$19(_err);
        }, _err_cont$19);
        let _tmp$43;
        if (_bind$45.$tag === 1) {
          const _ok = _bind$45;
          _tmp$43 = _ok._0;
        } else {
          return _bind$45;
        }
        const _tmp$44 = _tmp$43;
        if (_tmp$44.$tag === 1) {
          const _Some = _tmp$44;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__25(_payload, res$27, handoff$8, _arg$11);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 27: {
        const _State_27 = _state$2;
        const _err_cont$20 = _State_27._5;
        const _cont$20 = _State_27._4;
        const projection_path$2 = _State_27._3;
        const handoff$9 = _State_27._2;
        const res$28 = _State_27._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__26(undefined, res$28, handoff$9, projection_path$2, _cont$20, _err_cont$20);
        continue _L;
      }
      case 28: {
        const _State_28 = _state$2;
        const _arg$12 = _State_28._8;
        const _err_cont$21 = _State_28._7;
        const _cont$21 = _State_28._6;
        const projection_path$3 = _State_28._5;
        const config$3 = _State_28._4;
        const run_root$5 = _State_28._3;
        const handoff$10 = _State_28._2;
        const res$29 = _State_28._1;
        const _cont_param$15 = _State_28._0;
        const arguments$5 = [handoff$10, _M0FP46vectie8moonproj7browser4host4call(_arg$12, "parse", [_cont_param$15])];
        const _bind$46 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_8"), "projectExecution"), arguments$5));
        let before;
        if (_bind$46.$tag === 1) {
          const _ok = _bind$46;
          before = _ok._0;
        } else {
          return _bind$46;
        }
        const _p$18 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(before, "requestId"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$18)) {
          const _bind$47 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$45 = _M0FP46vectie8moonproj7browser4host4prop(config$3, "moonflow_binary");
            const _p$19 = "prepare-next";
            const _tmp$46 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$10, "identity"), "runId");
            const _p$20 = "flow/capability-catalog.json";
            return _M0FP46vectie8moonproj7browser15portfolio__host13run__moonflow(_tmp$45, _M0FP46vectie8moonproj7browser4host8sequence([_p$19, run_root$5, _tmp$46, _p$20, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host11clean__time.val, [])]));
          }, (_cont_param$16) => {
            let _err;
            _L$2: {
              const _bind$48 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__27(_cont_param$16, res$29, handoff$10, projection_path$3, _cont$21, _err_cont$21));
              let _tmp$45;
              if (_bind$48.$tag === 1) {
                const _ok = _bind$48;
                _tmp$45 = _ok._0;
              } else {
                const _err$2 = _bind$48;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$46 = _tmp$45;
              if (_tmp$46.$tag === 1) {
                const _Some = _tmp$46;
                const _payload = _Some._0;
                _cont$21(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$21(_err);
          }, _err_cont$21);
          let _tmp$45;
          if (_bind$47.$tag === 1) {
            const _ok = _bind$47;
            _tmp$45 = _ok._0;
          } else {
            return _bind$47;
          }
          const _tmp$46 = _tmp$45;
          if (_tmp$46.$tag === 1) {
            const _Some = _tmp$46;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__27(_payload, res$29, handoff$10, projection_path$3, _cont$21, _err_cont$21);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__26(undefined, res$29, handoff$10, projection_path$3, _cont$21, _err_cont$21);
          continue _L;
        }
      }
      case 29: {
        const _State_29 = _state$2;
        const _err_cont$22 = _State_29._7;
        const _cont$22 = _State_29._6;
        const projection_path$4 = _State_29._5;
        const config$4 = _State_29._4;
        const run_root$6 = _State_29._3;
        const handoff$11 = _State_29._2;
        const res$30 = _State_29._1;
        const _arg$13 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
        const _bind$47 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$45 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
          const _p$19 = "utf8";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$45, [projection_path$4, _p$19]);
        }, (_cont_param$16) => {
          let _err;
          _L$2: {
            const _bind$48 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__28(_cont_param$16, res$30, handoff$11, run_root$6, config$4, projection_path$4, _cont$22, _err_cont$22, _arg$13));
            let _tmp$45;
            if (_bind$48.$tag === 1) {
              const _ok = _bind$48;
              _tmp$45 = _ok._0;
            } else {
              const _err$2 = _bind$48;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$46 = _tmp$45;
            if (_tmp$46.$tag === 1) {
              const _Some = _tmp$46;
              const _payload = _Some._0;
              _cont$22(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$22(_err);
        }, _err_cont$22);
        let _tmp$45;
        if (_bind$47.$tag === 1) {
          const _ok = _bind$47;
          _tmp$45 = _ok._0;
        } else {
          return _bind$47;
        }
        const _tmp$46 = _tmp$45;
        if (_tmp$46.$tag === 1) {
          const _Some = _tmp$46;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__28(_payload, res$30, handoff$11, run_root$6, config$4, projection_path$4, _cont$22, _err_cont$22, _arg$13);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 30: {
        const _State_30 = _state$2;
        const _err_cont$23 = _State_30._7;
        const _cont$23 = _State_30._6;
        const projection_path$5 = _State_30._5;
        const config$5 = _State_30._4;
        const run_root$7 = _State_30._3;
        const handoff$12 = _State_30._2;
        const res$31 = _State_30._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__29(undefined, res$31, handoff$12, run_root$7, config$5, projection_path$5, _cont$23, _err_cont$23);
        continue _L;
      }
      case 31: {
        const _State_31 = _state$2;
        const _err_cont$24 = _State_31._8;
        const _cont$24 = _State_31._7;
        const projection_path$6 = _State_31._6;
        const catalog_target = _State_31._5;
        const config$6 = _State_31._4;
        const run_root$8 = _State_31._3;
        const handoff$13 = _State_31._2;
        const res$32 = _State_31._1;
        const _cont_param$16 = _State_31._0;
        const _p$19 = !_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$16);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$19)) {
          const _bind$48 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$47 = _M0FP46vectie8moonproj7browser4host4prop(config$6, "moonflow_binary");
            const _p$20 = "import-conformant-graph";
            const _tmp$48 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
            const _p$21 = "flow";
            const _p$22 = "work-graph.json";
            return _M0FP46vectie8moonproj7browser15portfolio__host13run__moonflow(_tmp$47, _M0FP46vectie8moonproj7browser4host8sequence([_p$20, run_root$8, _M0FP46vectie8moonproj7browser4host4call(_tmp$48, "join", [run_root$8, _p$21, _p$22]), catalog_target, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host11clean__time.val, [])]));
          }, (_cont_param$17) => {
            let _err;
            _L$2: {
              const _bind$49 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__30(_cont_param$17, res$32, handoff$13, run_root$8, config$6, projection_path$6, _cont$24, _err_cont$24));
              let _tmp$47;
              if (_bind$49.$tag === 1) {
                const _ok = _bind$49;
                _tmp$47 = _ok._0;
              } else {
                const _err$2 = _bind$49;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$48 = _tmp$47;
              if (_tmp$48.$tag === 1) {
                const _Some = _tmp$48;
                const _payload = _Some._0;
                _cont$24(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$24(_err);
          }, _err_cont$24);
          let _tmp$47;
          if (_bind$48.$tag === 1) {
            const _ok = _bind$48;
            _tmp$47 = _ok._0;
          } else {
            return _bind$48;
          }
          const _tmp$48 = _tmp$47;
          if (_tmp$48.$tag === 1) {
            const _Some = _tmp$48;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__30(_payload, res$32, handoff$13, run_root$8, config$6, projection_path$6, _cont$24, _err_cont$24);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__29(undefined, res$32, handoff$13, run_root$8, config$6, projection_path$6, _cont$24, _err_cont$24);
          continue _L;
        }
      }
      case 32: {
        const _State_32 = _state$2;
        const _err_cont$25 = _State_32._7;
        const _cont$25 = _State_32._6;
        const catalog_target$2 = _State_32._5;
        const config$7 = _State_32._4;
        const run_root$9 = _State_32._3;
        const handoff$14 = _State_32._2;
        const res$33 = _State_32._1;
        const _bind$48 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$47 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
          const _p$20 = ".moonsuite";
          const _p$21 = "products";
          const _p$22 = "moonflow";
          const _p$23 = "runs";
          const _tmp$48 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$14, "identity"), "runId");
          const _p$24 = "projection.json";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$47, "join", [run_root$9, _p$20, _p$21, _p$22, _p$23, _tmp$48, _p$24]);
        });
        let projection_path$7;
        if (_bind$48.$tag === 1) {
          const _ok = _bind$48;
          projection_path$7 = _ok._0;
        } else {
          return _bind$48;
        }
        const _bind$49 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$47 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "access"), [projection_path$7]);
          const _p$20 = () => true;
          const _p$21 = (error_value) => {
            const _tmp$48 = _M0FP46vectie8moonproj7browser4host4prop(error_value, "code");
            const _p$22 = "ENOENT";
            const _p$23 = _M0FP46vectie8moonproj7browser4host4same(_tmp$48, _p$22);
            if (_M0FP46vectie8moonproj7browser4host6truthy(_p$23)) {
              return false;
            }
            return _M0FP46vectie8moonproj7browser4host12throw__value(error_value);
          };
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$47, "then", [_p$20, _p$21]);
        }, (_cont_param$17) => {
          let _err;
          _L$2: {
            const _bind$50 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__31(_cont_param$17, res$33, handoff$14, run_root$9, config$7, catalog_target$2, projection_path$7, _cont$25, _err_cont$25));
            let _tmp$47;
            if (_bind$50.$tag === 1) {
              const _ok = _bind$50;
              _tmp$47 = _ok._0;
            } else {
              const _err$2 = _bind$50;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$48 = _tmp$47;
            if (_tmp$48.$tag === 1) {
              const _Some = _tmp$48;
              const _payload = _Some._0;
              _cont$25(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$25(_err);
        }, _err_cont$25);
        let _tmp$47;
        if (_bind$49.$tag === 1) {
          const _ok = _bind$49;
          _tmp$47 = _ok._0;
        } else {
          return _bind$49;
        }
        const _tmp$48 = _tmp$47;
        if (_tmp$48.$tag === 1) {
          const _Some = _tmp$48;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__31(_payload, res$33, handoff$14, run_root$9, config$7, catalog_target$2, projection_path$7, _cont$25, _err_cont$25);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 33: {
        const _State_33 = _state$2;
        const _err_cont$26 = _State_33._7;
        const _cont$26 = _State_33._6;
        const catalog_target$3 = _State_33._5;
        const config$8 = _State_33._4;
        const run_root$10 = _State_33._3;
        const handoff$15 = _State_33._2;
        const res$34 = _State_33._1;
        const _cont_param$17 = _State_33._0;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$17)) {
          const _tmp$49 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$20 = "Capability catalog changed during this run";
          const _bind$50 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$49, [_p$20]));
          let _tmp$50;
          if (_bind$50.$tag === 1) {
            const _ok = _bind$50;
            _tmp$50 = _ok._0;
          } else {
            return _bind$50;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$50));
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__32(undefined, res$34, handoff$15, run_root$10, config$8, catalog_target$3, _cont$26, _err_cont$26);
          continue _L;
        }
      }
      case 34: {
        const _State_34 = _state$2;
        const _err_cont$27 = _State_34._8;
        const _cont$27 = _State_34._7;
        const catalog_target$4 = _State_34._6;
        const catalog_text = _State_34._5;
        const config$9 = _State_34._4;
        const run_root$11 = _State_34._3;
        const handoff$16 = _State_34._2;
        const res$35 = _State_34._1;
        const _cont_param$18 = _State_34._0;
        const _p$20 = !_M0FP46vectie8moonproj7browser4host4same(_cont_param$18, catalog_text);
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__33(_p$20, res$35, handoff$16, run_root$11, config$9, catalog_target$4, _cont$27, _err_cont$27);
        continue _L;
      }
      case 35: {
        const _State_35 = _state$2;
        const _err_cont$28 = _State_35._8;
        const _cont$28 = _State_35._7;
        const catalog_target$5 = _State_35._6;
        const catalog_text$2 = _State_35._5;
        const config$10 = _State_35._4;
        const run_root$12 = _State_35._3;
        const handoff$17 = _State_35._2;
        const res$36 = _State_35._1;
        const _cont_param$19 = _State_35._0;
        if (_cont_param$19.$tag === 1) {
          const _Ok = _cont_param$19;
          const _value = _Ok._0;
          if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
          } else {
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__32(undefined, res$36, handoff$17, run_root$12, config$10, catalog_target$5, _cont$28, _err_cont$28);
            continue _L;
          }
        } else {
          const _Err = _cont_param$19;
          const _thrown = _Err._0;
          const _tmp$49 = _M0FP46vectie8moonproj7browser4host4prop(_thrown, "code");
          const _p$21 = "EEXIST";
          const _p$22 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$49, _p$21);
          const condition = _p$22;
          if (_M0FP46vectie8moonproj7browser4host6truthy(condition)) {
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__33(condition, res$36, handoff$17, run_root$12, config$10, catalog_target$5, _cont$28, _err_cont$28);
            continue _L;
          } else {
            const _bind$50 = _M0FP46vectie8moonproj7browser4host4wait(() => {
              const _tmp$50 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
              const _p$23 = "utf8";
              return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$50, [catalog_target$5, _p$23]);
            }, (_cont_param$20) => {
              let _err;
              _L$2: {
                const _bind$51 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__34(_cont_param$20, res$36, handoff$17, run_root$12, config$10, catalog_text$2, catalog_target$5, _cont$28, _err_cont$28));
                let _tmp$50;
                if (_bind$51.$tag === 1) {
                  const _ok = _bind$51;
                  _tmp$50 = _ok._0;
                } else {
                  const _err$2 = _bind$51;
                  _err = _err$2._0;
                  break _L$2;
                }
                const _tmp$51 = _tmp$50;
                if (_tmp$51.$tag === 1) {
                  const _Some = _tmp$51;
                  const _payload = _Some._0;
                  _cont$28(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$28(_err);
            }, _err_cont$28);
            let _tmp$50;
            if (_bind$50.$tag === 1) {
              const _ok = _bind$50;
              _tmp$50 = _ok._0;
            } else {
              return _bind$50;
            }
            const _tmp$51 = _tmp$50;
            if (_tmp$51.$tag === 1) {
              const _Some = _tmp$51;
              const _payload = _Some._0;
              _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__34(_payload, res$36, handoff$17, run_root$12, config$10, catalog_text$2, catalog_target$5, _cont$28, _err_cont$28);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          }
        }
      }
      case 36: {
        const _State_36 = _state$2;
        const _err_cont$29 = _State_36._6;
        const _cont$29 = _State_36._5;
        const config$11 = _State_36._4;
        const run_root$13 = _State_36._3;
        const handoff$18 = _State_36._2;
        const res$37 = _State_36._1;
        const _cont_param$20 = _State_36._0;
        const _bind$50 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$49 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
          const _p$21 = "flow";
          const _p$22 = "capability-catalog.json";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$49, "join", [run_root$13, _p$21, _p$22]);
        });
        let catalog_target$6;
        if (_bind$50.$tag === 1) {
          const _ok = _bind$50;
          catalog_target$6 = _ok._0;
        } else {
          return _bind$50;
        }
        const _bind$51 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$30, _err_cont$30) => {
          const _bind$52 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$49 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "writeFile");
            const _p$21 = "wx";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$49, [catalog_target$6, _cont_param$20, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "flag", _1: _p$21 }, { _0: "mode", _1: 384 }], 2))]);
          }, (_cont_param$21) => {
            let _err;
            _L$2: {
              const _bind$53 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1536(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS10758State__0(_cont_param$21));
              let _tmp$49;
              if (_bind$53.$tag === 1) {
                const _ok = _bind$53;
                _tmp$49 = _ok._0;
              } else {
                const _err$2 = _bind$53;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$50 = _tmp$49;
              if (_tmp$50.$tag === 1) {
                const _Some = _tmp$50;
                const _payload = _Some._0;
                _cont$30(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$30(_err);
          }, _err_cont$30);
          let _tmp$49;
          if (_bind$52.$tag === 1) {
            const _ok = _bind$52;
            _tmp$49 = _ok._0;
          } else {
            return _bind$52;
          }
          const _tmp$50 = _tmp$49;
          if (_tmp$50.$tag === 1) {
            const _Some = _tmp$50;
            const _payload = _Some._0;
            return _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1536(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS10758State__0(_payload));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }, (_cont_param$21) => {
          let _err;
          _L$2: {
            const _bind$52 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__35(_cont_param$21, res$37, handoff$18, run_root$13, config$11, _cont_param$20, catalog_target$6, _cont$29, _err_cont$29));
            let _tmp$49;
            if (_bind$52.$tag === 1) {
              const _ok = _bind$52;
              _tmp$49 = _ok._0;
            } else {
              const _err$2 = _bind$52;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$50 = _tmp$49;
            if (_tmp$50.$tag === 1) {
              const _Some = _tmp$50;
              const _payload = _Some._0;
              _cont$29(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$29(_err);
        }, _err_cont$29);
        let _bind$52;
        if (_bind$51.$tag === 1) {
          const _ok = _bind$51;
          _bind$52 = _ok._0;
        } else {
          return _bind$51;
        }
        if (_bind$52 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$52;
          const _payload = _Some;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__35(_payload, res$37, handoff$18, run_root$13, config$11, _cont_param$20, catalog_target$6, _cont$29, _err_cont$29);
          continue _L;
        }
      }
      case 37: {
        const _State_37 = _state$2;
        const _err_cont$30 = _State_37._6;
        const _cont$30 = _State_37._5;
        const config$12 = _State_37._4;
        const run_root$14 = _State_37._3;
        const handoff$19 = _State_37._2;
        const res$38 = _State_37._1;
        const _cont_param$21 = _State_37._0;
        const _bind$53 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$21 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_cont_param$21, "isFile", []));
          return _M0FP46vectie8moonproj7browser4host8fallback(_p$21, () => {
            const _p$22 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$21, "size")) > 1000000;
            return _p$22;
          });
        });
        let _tmp$49;
        if (_bind$53.$tag === 1) {
          const _ok = _bind$53;
          _tmp$49 = _ok._0;
        } else {
          return _bind$53;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$49)) {
          const _tmp$50 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$21 = "MoonFlow catalog is unavailable or too large";
          const _bind$54 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$50, [_p$21]));
          let _tmp$51;
          if (_bind$54.$tag === 1) {
            const _ok = _bind$54;
            _tmp$51 = _ok._0;
          } else {
            return _bind$54;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$51));
        }
        const _bind$54 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$50 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
          const _tmp$51 = _M0FP46vectie8moonproj7browser4host4prop(config$12, "catalog_file");
          const _p$21 = "utf8";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$50, [_tmp$51, _p$21]);
        }, (_cont_param$22) => {
          let _err;
          _L$2: {
            const _bind$55 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__36(_cont_param$22, res$38, handoff$19, run_root$14, config$12, _cont$30, _err_cont$30));
            let _tmp$50;
            if (_bind$55.$tag === 1) {
              const _ok = _bind$55;
              _tmp$50 = _ok._0;
            } else {
              const _err$2 = _bind$55;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$51 = _tmp$50;
            if (_tmp$51.$tag === 1) {
              const _Some = _tmp$51;
              const _payload = _Some._0;
              _cont$30(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$30(_err);
        }, _err_cont$30);
        let _tmp$50;
        if (_bind$54.$tag === 1) {
          const _ok = _bind$54;
          _tmp$50 = _ok._0;
        } else {
          return _bind$54;
        }
        const _tmp$51 = _tmp$50;
        if (_tmp$51.$tag === 1) {
          const _Some = _tmp$51;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__36(_payload, res$38, handoff$19, run_root$14, config$12, _cont$30, _err_cont$30);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 38: {
        const _State_38 = _state$2;
        const _err_cont$31 = _State_38._6;
        const _cont$31 = _State_38._5;
        const config$13 = _State_38._4;
        const run_root$15 = _State_38._3;
        const handoff$20 = _State_38._2;
        const res$39 = _State_38._1;
        const _cont_param$22 = _State_38._0;
        const _p$21 = !_M0FP46vectie8moonproj7browser4host4same(_cont_param$22, _M0FP46vectie8moonproj7browser4host4prop(config$13, "catalog_file"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$21)) {
          const _tmp$52 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$22 = "MoonFlow catalog path must be canonical";
          const _bind$55 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$52, [_p$22]));
          let _tmp$53;
          if (_bind$55.$tag === 1) {
            const _ok = _bind$55;
            _tmp$53 = _ok._0;
          } else {
            return _bind$55;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$53));
        }
        const _bind$55 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "lstat"), [_M0FP46vectie8moonproj7browser4host4prop(config$13, "catalog_file")]), (_cont_param$23) => {
          let _err;
          _L$2: {
            const _bind$56 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__37(_cont_param$23, res$39, handoff$20, run_root$15, config$13, _cont$31, _err_cont$31));
            let _tmp$52;
            if (_bind$56.$tag === 1) {
              const _ok = _bind$56;
              _tmp$52 = _ok._0;
            } else {
              const _err$2 = _bind$56;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$53 = _tmp$52;
            if (_tmp$53.$tag === 1) {
              const _Some = _tmp$53;
              const _payload = _Some._0;
              _cont$31(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$31(_err);
        }, _err_cont$31);
        let _tmp$52;
        if (_bind$55.$tag === 1) {
          const _ok = _bind$55;
          _tmp$52 = _ok._0;
        } else {
          return _bind$55;
        }
        const _tmp$53 = _tmp$52;
        if (_tmp$53.$tag === 1) {
          const _Some = _tmp$53;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__37(_payload, res$39, handoff$20, run_root$15, config$13, _cont$31, _err_cont$31);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 39: {
        const _State_39 = _state$2;
        const _err_cont$32 = _State_39._5;
        const _cont$32 = _State_39._4;
        const run_root$16 = _State_39._3;
        const handoff$21 = _State_39._2;
        const res$40 = _State_39._1;
        const _cont_param$23 = _State_39._0;
        const _bind$56 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$22 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default"), "isAbsolute", [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$23, "moonflow_binary"), () => {
            const _p$23 = "";
            return _p$23;
          })]));
          return _M0FP46vectie8moonproj7browser4host8fallback(_p$22, () => {
            const _p$23 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default"), "isAbsolute", [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$23, "catalog_file"), () => {
              const _p$24 = "";
              return _p$24;
            })]));
            return _p$23;
          });
        });
        let _tmp$54;
        if (_bind$56.$tag === 1) {
          const _ok = _bind$56;
          _tmp$54 = _ok._0;
        } else {
          return _bind$56;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$54)) {
          const _tmp$55 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$22 = "MoonFlow binary and catalog are not configured";
          const _bind$57 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$55, [_p$22]));
          let _tmp$56;
          if (_bind$57.$tag === 1) {
            const _ok = _bind$57;
            _tmp$56 = _ok._0;
          } else {
            return _bind$57;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$56));
        }
        const _bind$57 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "realpath"), [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$23, "catalog_file")]), (_cont_param$24) => {
          let _err;
          _L$2: {
            const _bind$58 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__38(_cont_param$24, res$40, handoff$21, run_root$16, _cont_param$23, _cont$32, _err_cont$32));
            let _tmp$55;
            if (_bind$58.$tag === 1) {
              const _ok = _bind$58;
              _tmp$55 = _ok._0;
            } else {
              const _err$2 = _bind$58;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$56 = _tmp$55;
            if (_tmp$56.$tag === 1) {
              const _Some = _tmp$56;
              const _payload = _Some._0;
              _cont$32(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$32(_err);
        }, _err_cont$32);
        let _tmp$55;
        if (_bind$57.$tag === 1) {
          const _ok = _bind$57;
          _tmp$55 = _ok._0;
        } else {
          return _bind$57;
        }
        const _tmp$56 = _tmp$55;
        if (_tmp$56.$tag === 1) {
          const _Some = _tmp$56;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__38(_payload, res$40, handoff$21, run_root$16, _cont_param$23, _cont$32, _err_cont$32);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 40: {
        const _State_40 = _state$2;
        const _arg$14 = _State_40._6;
        const _err_cont$33 = _State_40._5;
        const _cont$33 = _State_40._4;
        const run_root$17 = _State_40._3;
        const handoff$22 = _State_40._2;
        const res$41 = _State_40._1;
        const _cont_param$24 = _State_40._0;
        const manifest = _M0FP46vectie8moonproj7browser4host4call(_arg$14, "parse", [_cont_param$24]);
        const _p$22 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(manifest, "plan_digest"), _M0FP46vectie8moonproj7browser4host4prop(handoff$22, "planDigest"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$22, () => {
          const _p$23 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(manifest, "run_id"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$22, "identity"), "runId"));
          return _p$23;
        }))) {
          const _tmp$57 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$23 = "Approved handoff changed";
          const _bind$58 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$57, [_p$23]));
          let _tmp$58;
          if (_bind$58.$tag === 1) {
            const _ok = _bind$58;
            _tmp$58 = _ok._0;
          } else {
            return _bind$58;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$58));
        }
        const _bind$58 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host17execution__config(), (_cont_param$25) => {
          let _err;
          _L$2: {
            const _bind$59 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__39(_cont_param$25, res$41, handoff$22, run_root$17, _cont$33, _err_cont$33));
            let _tmp$57;
            if (_bind$59.$tag === 1) {
              const _ok = _bind$59;
              _tmp$57 = _ok._0;
            } else {
              const _err$2 = _bind$59;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$58 = _tmp$57;
            if (_tmp$58.$tag === 1) {
              const _Some = _tmp$58;
              const _payload = _Some._0;
              _cont$33(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$33(_err);
        }, _err_cont$33);
        let _tmp$57;
        if (_bind$58.$tag === 1) {
          const _ok = _bind$58;
          _tmp$57 = _ok._0;
        } else {
          return _bind$58;
        }
        const _tmp$58 = _tmp$57;
        if (_tmp$58.$tag === 1) {
          const _Some = _tmp$58;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__39(_payload, res$41, handoff$22, run_root$17, _cont$33, _err_cont$33);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 41: {
        const _State_41 = _state$2;
        const _err_cont$34 = _State_41._3;
        const _cont$34 = _State_41._2;
        const res$42 = _State_41._1;
        const _cont_param$25 = _State_41._0;
        const handoff$23 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$25, "handoff");
        const run_root$18 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$25, "runRoot");
        const _arg$15 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
        const _bind$59 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$59 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
          const _tmp$60 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
          const _p$23 = "runtime";
          const _p$24 = "execution-handoff.json";
          const _tmp$61 = _M0FP46vectie8moonproj7browser4host4call(_tmp$60, "join", [run_root$18, _p$23, _p$24]);
          const _p$25 = "utf8";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$59, [_tmp$61, _p$25]);
        }, (_cont_param$26) => {
          let _err;
          _L$2: {
            const _bind$60 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__40(_cont_param$26, res$42, handoff$23, run_root$18, _cont$34, _err_cont$34, _arg$15));
            let _tmp$59;
            if (_bind$60.$tag === 1) {
              const _ok = _bind$60;
              _tmp$59 = _ok._0;
            } else {
              const _err$2 = _bind$60;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$60 = _tmp$59;
            if (_tmp$60.$tag === 1) {
              const _Some = _tmp$60;
              const _payload = _Some._0;
              _cont$34(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$34(_err);
        }, _err_cont$34);
        let _tmp$59;
        if (_bind$59.$tag === 1) {
          const _ok = _bind$59;
          _tmp$59 = _ok._0;
        } else {
          return _bind$59;
        }
        const _tmp$60 = _tmp$59;
        if (_tmp$60.$tag === 1) {
          const _Some = _tmp$60;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__40(_payload, res$42, handoff$23, run_root$18, _cont$34, _err_cont$34, _arg$15);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 42: {
        const _State_42 = _state$2;
        const _err_cont$35 = _State_42._3;
        const _cont$35 = _State_42._2;
        const res$43 = _State_42._1;
        const _cont_param$26 = _State_42._0;
        const _bind$60 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$61 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "keys", [_cont_param$26]);
          const _p$23 = ",";
          const _tmp$62 = _M0FP46vectie8moonproj7browser4host4call(_tmp$61, "join", [_p$23]);
          const _p$24 = "id";
          const _p$25 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$62, _p$24);
          return _M0FP46vectie8moonproj7browser4host8fallback(_p$25, () => {
            const _p$26 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$26, "id"));
            const _p$27 = "string";
            const _p$28 = !_M0FP46vectie8moonproj7browser4host4same(_p$26, _p$27);
            return _p$28;
          });
        });
        let _tmp$61;
        if (_bind$60.$tag === 1) {
          const _ok = _bind$60;
          _tmp$61 = _ok._0;
        } else {
          return _bind$60;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$61)) {
          const _bind$61 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$62 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
            const _p$23 = "Expected an exact job id";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$62, [res$43, 400, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$23 }], 1))]);
          });
          let _tmp$62;
          if (_bind$61.$tag === 1) {
            const _ok = _bind$61;
            _tmp$62 = _ok._0;
          } else {
            return _bind$61;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$62));
        }
        const job$9 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host5state.val, "jobs"), _M0FP46vectie8moonproj7browser4host4prop(_cont_param$26, "id"));
        const _p$23 = !_M0FP46vectie8moonproj7browser4host6truthy(job$9);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$23, () => {
          const _tmp$62 = _M0FP46vectie8moonproj7browser4host4prop(job$9, "status");
          const _p$24 = "produced";
          const _p$25 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$62, _p$24);
          return _p$25;
        }))) {
          const _bind$61 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$62 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
            const _p$24 = "A produced plan is required";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$62, [res$43, 409, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$24 }], 1))]);
          });
          let _tmp$62;
          if (_bind$61.$tag === 1) {
            const _ok = _bind$61;
            _tmp$62 = _ok._0;
          } else {
            return _bind$61;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$62));
        }
        const _bind$61 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host12handoff__for(job$9), (_cont_param$27) => {
          let _err;
          _L$2: {
            const _bind$62 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__41(_cont_param$27, res$43, _cont$35, _err_cont$35));
            let _tmp$62;
            if (_bind$62.$tag === 1) {
              const _ok = _bind$62;
              _tmp$62 = _ok._0;
            } else {
              const _err$2 = _bind$62;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$63 = _tmp$62;
            if (_tmp$63.$tag === 1) {
              const _Some = _tmp$63;
              const _payload = _Some._0;
              _cont$35(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$35(_err);
        }, _err_cont$35);
        let _tmp$62;
        if (_bind$61.$tag === 1) {
          const _ok = _bind$61;
          _tmp$62 = _ok._0;
        } else {
          return _bind$61;
        }
        const _tmp$63 = _tmp$62;
        if (_tmp$63.$tag === 1) {
          const _Some = _tmp$63;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__41(_payload, res$43, _cont$35, _err_cont$35);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 43: {
        const _State_43 = _state$2;
        const _err_cont$36 = _State_43._5;
        const _cont$36 = _State_43._4;
        const url$7 = _State_43._3;
        const res$44 = _State_43._2;
        const req$7 = _State_43._1;
        const _tmp$64 = _M0FP46vectie8moonproj7browser4host4prop(url$7, "pathname");
        const _p$24 = "/api/portfolio/flow";
        const _p$25 = _M0FP46vectie8moonproj7browser4host4same(_tmp$64, _p$24);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$25, () => {
          const _tmp$65 = _M0FP46vectie8moonproj7browser4host4prop(req$7, "method");
          const _p$26 = "POST";
          const _p$27 = _M0FP46vectie8moonproj7browser4host4same(_tmp$65, _p$26);
          return _p$27;
        }))) {
          const _bind$62 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host10read__body(req$7, _M0FP46vectie8moonproj7browser4host5undef()), (_cont_param$27) => {
            let _err;
            _L$2: {
              const _bind$63 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__42(_cont_param$27, res$44, _cont$36, _err_cont$36));
              let _tmp$65;
              if (_bind$63.$tag === 1) {
                const _ok = _bind$63;
                _tmp$65 = _ok._0;
              } else {
                const _err$2 = _bind$63;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$66 = _tmp$65;
              if (_tmp$66.$tag === 1) {
                const _Some = _tmp$66;
                const _payload = _Some._0;
                _cont$36(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$36(_err);
          }, _err_cont$36);
          let _tmp$65;
          if (_bind$62.$tag === 1) {
            const _ok = _bind$62;
            _tmp$65 = _ok._0;
          } else {
            return _bind$62;
          }
          const _tmp$66 = _tmp$65;
          if (_tmp$66.$tag === 1) {
            const _Some = _tmp$66;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__42(_payload, res$44, _cont$36, _err_cont$36);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__24(undefined, req$7, res$44, url$7, _cont$36, _err_cont$36);
          continue _L;
        }
      }
      case 44: {
        const _State_44 = _state$2;
        const _arg$16 = _State_44._2;
        const res$45 = _State_44._1;
        const _cont_param$27 = _State_44._0;
        const _p$26 = "application/json; charset=utf-8";
        const arguments$6 = [res$45, _arg$16, _cont_param$27, _p$26];
        const _bind$62 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host4send.val, arguments$6));
        let _tmp$65;
        if (_bind$62.$tag === 1) {
          const _ok = _bind$62;
          _tmp$65 = _ok._0;
        } else {
          return _bind$62;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$65));
      }
      case 45: {
        const _State_45 = _state$2;
        const _err_cont$37 = _State_45._5;
        const _cont$37 = _State_45._4;
        const url$8 = _State_45._3;
        const res$46 = _State_45._2;
        const req$8 = _State_45._1;
        const _bind$63 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$66 = _M0FP46vectie8moonproj7browser4host4prop(url$8, "pathname");
          const _p$27 = "/api/portfolio/handoff/";
          return _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4call(_tmp$66, "startsWith", [_p$27]), () => {
            const _tmp$67 = _M0FP46vectie8moonproj7browser4host4prop(req$8, "method");
            const _p$28 = "GET";
            const _p$29 = _M0FP46vectie8moonproj7browser4host4same(_tmp$67, _p$28);
            return _p$29;
          });
        });
        let _tmp$66;
        if (_bind$63.$tag === 1) {
          const _ok = _bind$63;
          _tmp$66 = _ok._0;
        } else {
          return _bind$63;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$66)) {
          const _bind$64 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$67 = _M0FP46vectie8moonproj7browser4host13global__value("decodeURIComponent");
            const _tmp$68 = _M0FP46vectie8moonproj7browser4host4prop(url$8, "pathname");
            const _p$27 = "/api/portfolio/handoff/";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$67, [_M0FP46vectie8moonproj7browser4host4call(_tmp$68, "slice", [_M0FP46vectie8moonproj7browser4host4prop(_p$27, "length")])]);
          });
          let id;
          if (_bind$64.$tag === 1) {
            const _ok = _bind$64;
            id = _ok._0;
          } else {
            return _bind$64;
          }
          const job$10 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host5state.val, "jobs"), id);
          const _p$27 = !_M0FP46vectie8moonproj7browser4host6truthy(job$10);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$27, () => {
            const _tmp$67 = _M0FP46vectie8moonproj7browser4host4prop(job$10, "status");
            const _p$28 = "produced";
            const _p$29 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$67, _p$28);
            return _p$29;
          }))) {
            const _bind$65 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              const _tmp$67 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
              const _p$28 = "No produced plan";
              return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$67, [res$46, 404, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$28 }], 1))]);
            });
            let _tmp$67;
            if (_bind$65.$tag === 1) {
              const _ok = _bind$65;
              _tmp$67 = _ok._0;
            } else {
              return _bind$65;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$67));
          }
          const _bind$65 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$67 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
            const _tmp$68 = _M0FP46vectie8moonproj7browser15portfolio__host4data.val;
            const _p$28 = "runs";
            const _tmp$69 = _M0FP46vectie8moonproj7browser4host4prop(job$10, "runId");
            const _p$29 = "runtime";
            const _p$30 = "execution-handoff.json";
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$67, "join", [_tmp$68, _p$28, _tmp$69, _p$29, _p$30]);
          });
          let manifest$2;
          if (_bind$65.$tag === 1) {
            const _ok = _bind$65;
            manifest$2 = _ok._0;
          } else {
            return _bind$65;
          }
          const _arg$17 = 200;
          const _bind$66 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$67 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
            const _p$28 = "utf8";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$67, [manifest$2, _p$28]);
          }, (_cont_param$28) => {
            let _err;
            _L$2: {
              const _bind$67 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__44(_cont_param$28, res$46, _arg$17));
              let _tmp$67;
              if (_bind$67.$tag === 1) {
                const _ok = _bind$67;
                _tmp$67 = _ok._0;
              } else {
                const _err$2 = _bind$67;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$68 = _tmp$67;
              if (_tmp$68.$tag === 1) {
                const _Some = _tmp$68;
                const _payload = _Some._0;
                _cont$37(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$37(_err);
          }, _err_cont$37);
          let _tmp$67;
          if (_bind$66.$tag === 1) {
            const _ok = _bind$66;
            _tmp$67 = _ok._0;
          } else {
            return _bind$66;
          }
          const _tmp$68 = _tmp$67;
          if (_tmp$68.$tag === 1) {
            const _Some = _tmp$68;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__44(_payload, res$46, _arg$17);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__43(undefined, req$8, res$46, url$8, _cont$37, _err_cont$37);
          continue _L;
        }
      }
      case 46: {
        const _State_46 = _state$2;
        const handoff$24 = _State_46._2;
        const res$47 = _State_46._1;
        const _bind$64 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$67 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
          const _p$27 = "ready_for_moonflow";
          const _tmp$68 = { _0: "status", _1: _p$27 };
          const _tmp$69 = { _0: "runId", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$24, "identity"), "runId") };
          const _tmp$70 = { _0: "sessionId", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$24, "identity"), "sessionId") };
          const _tmp$71 = { _0: "goalId", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$24, "identity"), "goalId") };
          const _p$28 = "flow/work-graph.json";
          const _tmp$72 = { _0: "graphRef", _1: _p$28 };
          const _p$29 = "inputs/agent-goal-execution-request.json";
          const _tmp$73 = { _0: "requestRef", _1: _p$29 };
          const _p$30 = "forbidden until separately approved";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$67, [res$47, 200, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$68, _tmp$69, _tmp$70, _tmp$71, _tmp$72, _tmp$73, { _0: "providerCalls", _1: _p$30 }], 7))]);
        });
        let _tmp$67;
        if (_bind$64.$tag === 1) {
          const _ok = _bind$64;
          _tmp$67 = _ok._0;
        } else {
          return _bind$64;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$67));
      }
      case 47: {
        const _$42$for_47 = _state$2;
        const _err_cont$38 = _$42$for_47._7;
        const _cont$38 = _$42$for_47._6;
        const _bind$65 = _$42$for_47._5;
        const _bind$66 = _$42$for_47._4;
        const run_root$19 = _$42$for_47._3;
        const handoff$25 = _$42$for_47._2;
        const res$48 = _$42$for_47._1;
        const _ = _$42$for_47._0;
        if (_ < _bind$65) {
          const element_17719 = _bind$66[_];
          const ref_value = _M0FP46vectie8moonproj7browser4host3opt(element_17719, "0");
          const value = _M0FP46vectie8moonproj7browser4host3opt(element_17719, "1");
          const _bind$67 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default"), "join", [run_root$19, ref_value]));
          let target$5;
          if (_bind$67.$tag === 1) {
            const _ok = _bind$67;
            target$5 = _ok._0;
          } else {
            return _bind$67;
          }
          const _bind$68 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "mkdir"), [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default"), "dirname", [target$5]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }, { _0: "mode", _1: 448 }], 2))]), (_cont_param$28) => {
            let _err;
            _L$2: {
              const _bind$69 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__52(_cont_param$28, res$48, handoff$25, run_root$19, value, target$5, _, _bind$66, _bind$65, _cont$38, _err_cont$38));
              let _tmp$68;
              if (_bind$69.$tag === 1) {
                const _ok = _bind$69;
                _tmp$68 = _ok._0;
              } else {
                const _err$2 = _bind$69;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$69 = _tmp$68;
              if (_tmp$69.$tag === 1) {
                const _Some = _tmp$69;
                const _payload = _Some._0;
                _cont$38(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$38(_err);
          }, _err_cont$38);
          let _tmp$68;
          if (_bind$68.$tag === 1) {
            const _ok = _bind$68;
            _tmp$68 = _ok._0;
          } else {
            return _bind$68;
          }
          const _tmp$69 = _tmp$68;
          if (_tmp$69.$tag === 1) {
            const _Some = _tmp$69;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__52(_payload, res$48, handoff$25, run_root$19, value, target$5, _, _bind$66, _bind$65, _cont$38, _err_cont$38);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__46(undefined, res$48, handoff$25);
          continue _L;
        }
      }
      case 48: {
        const _State_48 = _state$2;
        const _err_cont$39 = _State_48._8;
        const _cont$39 = _State_48._7;
        const _bind$67 = _State_48._6;
        const _bind$68 = _State_48._5;
        const _$2 = _State_48._4;
        const run_root$20 = _State_48._3;
        const handoff$26 = _State_48._2;
        const res$49 = _State_48._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS90310_2afor__47(_$2 + 1 | 0, res$49, handoff$26, run_root$20, _bind$68, _bind$67, _cont$39, _err_cont$39);
        continue _L;
      }
      case 49: {
        const _State_49 = _state$2;
        const _err_cont$40 = _State_49._8;
        const _cont$40 = _State_49._7;
        const _bind$69 = _State_49._6;
        const _bind$70 = _State_49._5;
        const _$3 = _State_49._4;
        const run_root$21 = _State_49._3;
        const handoff$27 = _State_49._2;
        const res$50 = _State_49._1;
        const _cont_param$28 = _State_49._0;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$28)) {
          const _tmp$68 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$27 = "Existing handoff differs; reconcile exact plan before retry";
          const _bind$71 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$68, [_p$27]));
          let _tmp$69;
          if (_bind$71.$tag === 1) {
            const _ok = _bind$71;
            _tmp$69 = _ok._0;
          } else {
            return _bind$71;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$69));
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__48(undefined, res$50, handoff$27, run_root$21, _$3, _bind$70, _bind$69, _cont$40, _err_cont$40);
          continue _L;
        }
      }
      case 50: {
        const _State_50 = _state$2;
        const _err_cont$41 = _State_50._9;
        const _cont$41 = _State_50._8;
        const _bind$71 = _State_50._7;
        const _bind$72 = _State_50._6;
        const _$4 = _State_50._5;
        const text = _State_50._4;
        const run_root$22 = _State_50._3;
        const handoff$28 = _State_50._2;
        const res$51 = _State_50._1;
        const _cont_param$29 = _State_50._0;
        const _p$27 = !_M0FP46vectie8moonproj7browser4host4same(_cont_param$29, text);
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__49(_p$27, res$51, handoff$28, run_root$22, _$4, _bind$72, _bind$71, _cont$41, _err_cont$41);
        continue _L;
      }
      case 51: {
        const _State_51 = _state$2;
        const _err_cont$42 = _State_51._10;
        const _cont$42 = _State_51._9;
        const _bind$73 = _State_51._8;
        const _bind$74 = _State_51._7;
        const _$5 = _State_51._6;
        const text$2 = _State_51._5;
        const target$5 = _State_51._4;
        const run_root$23 = _State_51._3;
        const handoff$29 = _State_51._2;
        const res$52 = _State_51._1;
        const _cont_param$30 = _State_51._0;
        if (_cont_param$30.$tag === 1) {
          const _Ok = _cont_param$30;
          const _value = _Ok._0;
          if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
          } else {
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__48(undefined, res$52, handoff$29, run_root$23, _$5, _bind$74, _bind$73, _cont$42, _err_cont$42);
            continue _L;
          }
        } else {
          const _Err = _cont_param$30;
          const _thrown = _Err._0;
          const _tmp$68 = _M0FP46vectie8moonproj7browser4host4prop(_thrown, "code");
          const _p$28 = "EEXIST";
          const _p$29 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$68, _p$28);
          const condition = _p$29;
          if (_M0FP46vectie8moonproj7browser4host6truthy(condition)) {
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__49(condition, res$52, handoff$29, run_root$23, _$5, _bind$74, _bind$73, _cont$42, _err_cont$42);
            continue _L;
          } else {
            const _bind$75 = _M0FP46vectie8moonproj7browser4host4wait(() => {
              const _tmp$69 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
              const _p$30 = "utf8";
              return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$69, [target$5, _p$30]);
            }, (_cont_param$31) => {
              let _err;
              _L$2: {
                const _bind$76 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__50(_cont_param$31, res$52, handoff$29, run_root$23, text$2, _$5, _bind$74, _bind$73, _cont$42, _err_cont$42));
                let _tmp$69;
                if (_bind$76.$tag === 1) {
                  const _ok = _bind$76;
                  _tmp$69 = _ok._0;
                } else {
                  const _err$2 = _bind$76;
                  _err = _err$2._0;
                  break _L$2;
                }
                const _tmp$70 = _tmp$69;
                if (_tmp$70.$tag === 1) {
                  const _Some = _tmp$70;
                  const _payload = _Some._0;
                  _cont$42(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$42(_err);
            }, _err_cont$42);
            let _tmp$69;
            if (_bind$75.$tag === 1) {
              const _ok = _bind$75;
              _tmp$69 = _ok._0;
            } else {
              return _bind$75;
            }
            const _tmp$70 = _tmp$69;
            if (_tmp$70.$tag === 1) {
              const _Some = _tmp$70;
              const _payload = _Some._0;
              _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__50(_payload, res$52, handoff$29, run_root$23, text$2, _$5, _bind$74, _bind$73, _cont$42, _err_cont$42);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          }
        }
      }
      case 52: {
        const _State_52 = _state$2;
        const _err_cont$43 = _State_52._10;
        const _cont$43 = _State_52._9;
        const _bind$75 = _State_52._8;
        const _bind$76 = _State_52._7;
        const _$6 = _State_52._6;
        const target$6 = _State_52._5;
        const value = _State_52._4;
        const run_root$24 = _State_52._3;
        const handoff$30 = _State_52._2;
        const res$53 = _State_52._1;
        const _bind$77 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$68 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [value, _M0FP46vectie8moonproj7browser4host6absent, 2]);
          const _p$28 = "\n";
          return _M0FP46vectie8moonproj7browser4host7combine(_tmp$68, _p$28);
        });
        let text$3;
        if (_bind$77.$tag === 1) {
          const _ok = _bind$77;
          text$3 = _ok._0;
        } else {
          return _bind$77;
        }
        const _bind$78 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$44, _err_cont$44) => {
          const _bind$79 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$68 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "writeFile");
            const _p$28 = "wx";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$68, [target$6, text$3, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "flag", _1: _p$28 }, { _0: "mode", _1: 384 }], 2))]);
          }, (_cont_param$31) => {
            let _err;
            _L$2: {
              const _bind$80 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1537(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS12138State__0(_cont_param$31));
              let _tmp$68;
              if (_bind$80.$tag === 1) {
                const _ok = _bind$80;
                _tmp$68 = _ok._0;
              } else {
                const _err$2 = _bind$80;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$69 = _tmp$68;
              if (_tmp$69.$tag === 1) {
                const _Some = _tmp$69;
                const _payload = _Some._0;
                _cont$44(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$44(_err);
          }, _err_cont$44);
          let _tmp$68;
          if (_bind$79.$tag === 1) {
            const _ok = _bind$79;
            _tmp$68 = _ok._0;
          } else {
            return _bind$79;
          }
          const _tmp$69 = _tmp$68;
          if (_tmp$69.$tag === 1) {
            const _Some = _tmp$69;
            const _payload = _Some._0;
            return _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1537(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS12138State__0(_payload));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }, (_cont_param$31) => {
          let _err;
          _L$2: {
            const _bind$79 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__51(_cont_param$31, res$53, handoff$30, run_root$24, target$6, text$3, _$6, _bind$76, _bind$75, _cont$43, _err_cont$43));
            let _tmp$68;
            if (_bind$79.$tag === 1) {
              const _ok = _bind$79;
              _tmp$68 = _ok._0;
            } else {
              const _err$2 = _bind$79;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$69 = _tmp$68;
            if (_tmp$69.$tag === 1) {
              const _Some = _tmp$69;
              const _payload = _Some._0;
              _cont$43(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$43(_err);
        }, _err_cont$43);
        let _bind$79;
        if (_bind$78.$tag === 1) {
          const _ok = _bind$78;
          _bind$79 = _ok._0;
        } else {
          return _bind$78;
        }
        if (_bind$79 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$79;
          const _payload = _Some;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__51(_payload, res$53, handoff$30, run_root$24, target$6, text$3, _$6, _bind$76, _bind$75, _cont$43, _err_cont$43);
          continue _L;
        }
      }
      case 53: {
        const _State_53 = _state$2;
        const _err_cont$44 = _State_53._4;
        const _cont$44 = _State_53._3;
        const job$10 = _State_53._2;
        const res$54 = _State_53._1;
        const _cont_param$31 = _State_53._0;
        const handoff$31 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$31, "handoff");
        const approval = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$31, "approval");
        const run_root$25 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$31, "runRoot");
        const _p$28 = "inputs/agent-goal-execution-request.json";
        const _tmp$68 = _M0FP46vectie8moonproj7browser4host8sequence([_p$28, _M0FP46vectie8moonproj7browser4host4prop(handoff$31, "request")]);
        const _p$29 = "flow/work-graph.json";
        const _tmp$69 = _M0FP46vectie8moonproj7browser4host8sequence([_p$29, _M0FP46vectie8moonproj7browser4host4prop(handoff$31, "graph")]);
        const _p$30 = "runtime/execution-handoff.json";
        const _p$31 = "moonproj.portfolio-execution-handoff.v1";
        const _tmp$70 = { _0: "contract_id", _1: _p$31 };
        const _tmp$71 = { _0: "run_id", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$31, "identity"), "runId") };
        const _tmp$72 = { _0: "plan_digest", _1: _M0FP46vectie8moonproj7browser4host4prop(handoff$31, "planDigest") };
        const _tmp$73 = { _0: "source_digest", _1: _M0FP46vectie8moonproj7browser4host4prop(job$10, "sourceDigest") };
        const _tmp$74 = { _0: "approval", _1: approval };
        const _tmp$75 = { _0: "session_id", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$31, "identity"), "sessionId") };
        const _tmp$76 = { _0: "goal_id", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$31, "identity"), "goalId") };
        const _p$32 = "ready_for_moonflow";
        const files = _M0FP46vectie8moonproj7browser4host8sequence([_tmp$68, _tmp$69, _M0FP46vectie8moonproj7browser4host8sequence([_p$30, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$70, _tmp$71, _tmp$72, _tmp$73, _tmp$74, _tmp$75, _tmp$76, { _0: "status", _1: _p$32 }], 8))])]);
        const _bind$80 = _M0FP46vectie8moonproj7browser4host7entries(files);
        const _bind$81 = _bind$80.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS90310_2afor__47(0, res$54, handoff$31, run_root$25, _bind$80, _bind$81, _cont$44, _err_cont$44);
        continue _L;
      }
      case 54: {
        const _State_54 = _state$2;
        const _err_cont$45 = _State_54._3;
        const _cont$45 = _State_54._2;
        const res$55 = _State_54._1;
        const _cont_param$32 = _State_54._0;
        const _bind$82 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$77 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "keys", [_cont_param$32]);
          const _p$33 = ",";
          const _tmp$78 = _M0FP46vectie8moonproj7browser4host4call(_tmp$77, "join", [_p$33]);
          const _p$34 = "id";
          const _p$35 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$78, _p$34);
          return _M0FP46vectie8moonproj7browser4host8fallback(_p$35, () => {
            const _p$36 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$32, "id"));
            const _p$37 = "string";
            const _p$38 = !_M0FP46vectie8moonproj7browser4host4same(_p$36, _p$37);
            return _p$38;
          });
        });
        let _tmp$77;
        if (_bind$82.$tag === 1) {
          const _ok = _bind$82;
          _tmp$77 = _ok._0;
        } else {
          return _bind$82;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$77)) {
          const _bind$83 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$78 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
            const _p$33 = "Expected an exact job id";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$78, [res$55, 400, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$33 }], 1))]);
          });
          let _tmp$78;
          if (_bind$83.$tag === 1) {
            const _ok = _bind$83;
            _tmp$78 = _ok._0;
          } else {
            return _bind$83;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$78));
        }
        const job$11 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host5state.val, "jobs"), _M0FP46vectie8moonproj7browser4host4prop(_cont_param$32, "id"));
        const _p$33 = !_M0FP46vectie8moonproj7browser4host6truthy(job$11);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$33, () => {
          const _tmp$78 = _M0FP46vectie8moonproj7browser4host4prop(job$11, "status");
          const _p$34 = "produced";
          const _p$35 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$78, _p$34);
          return _p$35;
        }))) {
          const _bind$83 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$78 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
            const _p$34 = "A produced plan is required";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$78, [res$55, 409, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$34 }], 1))]);
          });
          let _tmp$78;
          if (_bind$83.$tag === 1) {
            const _ok = _bind$83;
            _tmp$78 = _ok._0;
          } else {
            return _bind$83;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$78));
        }
        const _bind$83 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host12handoff__for(job$11), (_cont_param$33) => {
          let _err;
          _L$2: {
            const _bind$84 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__53(_cont_param$33, res$55, job$11, _cont$45, _err_cont$45));
            let _tmp$78;
            if (_bind$84.$tag === 1) {
              const _ok = _bind$84;
              _tmp$78 = _ok._0;
            } else {
              const _err$2 = _bind$84;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$79 = _tmp$78;
            if (_tmp$79.$tag === 1) {
              const _Some = _tmp$79;
              const _payload = _Some._0;
              _cont$45(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$45(_err);
        }, _err_cont$45);
        let _tmp$78;
        if (_bind$83.$tag === 1) {
          const _ok = _bind$83;
          _tmp$78 = _ok._0;
        } else {
          return _bind$83;
        }
        const _tmp$79 = _tmp$78;
        if (_tmp$79.$tag === 1) {
          const _Some = _tmp$79;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__53(_payload, res$55, job$11, _cont$45, _err_cont$45);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 55: {
        const _State_55 = _state$2;
        const _err_cont$46 = _State_55._5;
        const _cont$46 = _State_55._4;
        const url$9 = _State_55._3;
        const res$56 = _State_55._2;
        const req$9 = _State_55._1;
        const _tmp$80 = _M0FP46vectie8moonproj7browser4host4prop(url$9, "pathname");
        const _p$34 = "/api/portfolio/handoff";
        const _p$35 = _M0FP46vectie8moonproj7browser4host4same(_tmp$80, _p$34);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$35, () => {
          const _tmp$81 = _M0FP46vectie8moonproj7browser4host4prop(req$9, "method");
          const _p$36 = "POST";
          const _p$37 = _M0FP46vectie8moonproj7browser4host4same(_tmp$81, _p$36);
          return _p$37;
        }))) {
          const _bind$84 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host10read__body(req$9, _M0FP46vectie8moonproj7browser4host5undef()), (_cont_param$33) => {
            let _err;
            _L$2: {
              const _bind$85 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__54(_cont_param$33, res$56, _cont$46, _err_cont$46));
              let _tmp$81;
              if (_bind$85.$tag === 1) {
                const _ok = _bind$85;
                _tmp$81 = _ok._0;
              } else {
                const _err$2 = _bind$85;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$82 = _tmp$81;
              if (_tmp$82.$tag === 1) {
                const _Some = _tmp$82;
                const _payload = _Some._0;
                _cont$46(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$46(_err);
          }, _err_cont$46);
          let _tmp$81;
          if (_bind$84.$tag === 1) {
            const _ok = _bind$84;
            _tmp$81 = _ok._0;
          } else {
            return _bind$84;
          }
          const _tmp$82 = _tmp$81;
          if (_tmp$82.$tag === 1) {
            const _Some = _tmp$82;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__54(_payload, res$56, _cont$46, _err_cont$46);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__45(undefined, req$9, res$56, url$9, _cont$46, _err_cont$46);
          continue _L;
        }
      }
      case 56: {
        const _State_56 = _state$2;
        const _arg$17 = _State_56._2;
        const res$57 = _State_56._1;
        const _cont_param$33 = _State_56._0;
        const arguments$7 = [res$57, _arg$17, _cont_param$33];
        const _bind$84 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host4send.val, arguments$7));
        let _tmp$81;
        if (_bind$84.$tag === 1) {
          const _ok = _bind$84;
          _tmp$81 = _ok._0;
        } else {
          return _bind$84;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$81));
      }
      case 57: {
        const _State_57 = _state$2;
        const _err_cont$47 = _State_57._5;
        const _cont$47 = _State_57._4;
        const url$10 = _State_57._3;
        const res$58 = _State_57._2;
        const req$10 = _State_57._1;
        const _tmp$82 = _M0FP46vectie8moonproj7browser4host4prop(url$10, "pathname");
        const _p$36 = "/api/portfolio/state";
        const _p$37 = _M0FP46vectie8moonproj7browser4host4same(_tmp$82, _p$36);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$37, () => {
          const _tmp$83 = _M0FP46vectie8moonproj7browser4host4prop(req$10, "method");
          const _p$38 = "GET";
          const _p$39 = _M0FP46vectie8moonproj7browser4host4same(_tmp$83, _p$38);
          return _p$39;
        }))) {
          const _arg$18 = 200;
          const _bind$85 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host16portfolio__state(), (_cont_param$34) => {
            let _err;
            _L$2: {
              const _bind$86 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__56(_cont_param$34, res$58, _arg$18));
              let _tmp$83;
              if (_bind$86.$tag === 1) {
                const _ok = _bind$86;
                _tmp$83 = _ok._0;
              } else {
                const _err$2 = _bind$86;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$84 = _tmp$83;
              if (_tmp$84.$tag === 1) {
                const _Some = _tmp$84;
                const _payload = _Some._0;
                _cont$47(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$47(_err);
          }, _err_cont$47);
          let _tmp$83;
          if (_bind$85.$tag === 1) {
            const _ok = _bind$85;
            _tmp$83 = _ok._0;
          } else {
            return _bind$85;
          }
          const _tmp$84 = _tmp$83;
          if (_tmp$84.$tag === 1) {
            const _Some = _tmp$84;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__56(_payload, res$58, _arg$18);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__55(undefined, req$10, res$58, url$10, _cont$47, _err_cont$47);
          continue _L;
        }
      }
      case 58: {
        const _State_58 = _state$2;
        const _arg$18 = _State_58._2;
        const res$59 = _State_58._1;
        const _cont_param$34 = _State_58._0;
        const arguments$8 = [res$59, _arg$18, _cont_param$34];
        const _bind$85 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host4send.val, arguments$8));
        let _tmp$83;
        if (_bind$85.$tag === 1) {
          const _ok = _bind$85;
          _tmp$83 = _ok._0;
        } else {
          return _bind$85;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$83));
      }
      case 59: {
        const _State_59 = _state$2;
        const _err_cont$48 = _State_59._4;
        const _cont$48 = _State_59._3;
        const url$11 = _State_59._2;
        const res$60 = _State_59._1;
        const _cont_param$35 = _State_59._0;
        const _arg$19 = 200;
        const _bind$86 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$84 = _M0FP46vectie8moonproj7browser15portfolio__host12deliverables.val;
          const _tmp$85 = _M0FP46vectie8moonproj7browser4host4prop(url$11, "pathname");
          const _p$38 = "/";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$84, "act", [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(_tmp$85, "split", [_p$38]), "at", [-1]), _cont_param$35]);
        }, (_cont_param$36) => {
          let _err;
          _L$2: {
            const _bind$87 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__58(_cont_param$36, res$60, _arg$19));
            let _tmp$84;
            if (_bind$87.$tag === 1) {
              const _ok = _bind$87;
              _tmp$84 = _ok._0;
            } else {
              const _err$2 = _bind$87;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$85 = _tmp$84;
            if (_tmp$85.$tag === 1) {
              const _Some = _tmp$85;
              const _payload = _Some._0;
              _cont$48(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$48(_err);
        }, _err_cont$48);
        let _tmp$84;
        if (_bind$86.$tag === 1) {
          const _ok = _bind$86;
          _tmp$84 = _ok._0;
        } else {
          return _bind$86;
        }
        const _tmp$85 = _tmp$84;
        if (_tmp$85.$tag === 1) {
          const _Some = _tmp$85;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__58(_payload, res$60, _arg$19);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 60: {
        const _State_60 = _state$2;
        const _err_cont$49 = _State_60._5;
        const _cont$49 = _State_60._4;
        const url$12 = _State_60._3;
        const res$61 = _State_60._2;
        const req$11 = _State_60._1;
        const _bind$87 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$86 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$38 = "^\\/api\\/deliverables\\/(create|preview|inspect-evidence|delegation-brief|prepare|dispatch|assemble|rework|capacity|specialists|owner-handoff-preview|owner-handoff|prerequisites-preview|prerequisites|source-assignment-preview|source-assignment)$";
          const _p$39 = "";
          return _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$86, [_p$38, _p$39]), "test", [_M0FP46vectie8moonproj7browser4host4prop(url$12, "pathname")]), () => {
            const _tmp$87 = _M0FP46vectie8moonproj7browser4host4prop(req$11, "method");
            const _p$40 = "POST";
            const _p$41 = _M0FP46vectie8moonproj7browser4host4same(_tmp$87, _p$40);
            return _p$41;
          });
        });
        let _tmp$86;
        if (_bind$87.$tag === 1) {
          const _ok = _bind$87;
          _tmp$86 = _ok._0;
        } else {
          return _bind$87;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$86)) {
          const _bind$88 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host10read__body(req$11, 1000000), (_cont_param$36) => {
            let _err;
            _L$2: {
              const _bind$89 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__59(_cont_param$36, res$61, url$12, _cont$49, _err_cont$49));
              let _tmp$87;
              if (_bind$89.$tag === 1) {
                const _ok = _bind$89;
                _tmp$87 = _ok._0;
              } else {
                const _err$2 = _bind$89;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$88 = _tmp$87;
              if (_tmp$88.$tag === 1) {
                const _Some = _tmp$88;
                const _payload = _Some._0;
                _cont$49(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$49(_err);
          }, _err_cont$49);
          let _tmp$87;
          if (_bind$88.$tag === 1) {
            const _ok = _bind$88;
            _tmp$87 = _ok._0;
          } else {
            return _bind$88;
          }
          const _tmp$88 = _tmp$87;
          if (_tmp$88.$tag === 1) {
            const _Some = _tmp$88;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__59(_payload, res$61, url$12, _cont$49, _err_cont$49);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__57(undefined, req$11, res$61, url$12, _cont$49, _err_cont$49);
          continue _L;
        }
      }
      default: {
        const _State_61 = _state$2;
        const _arg$20 = _State_61._2;
        const res$62 = _State_61._1;
        const _cont_param$36 = _State_61._0;
        const arguments$9 = [res$62, _arg$20, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "deliverables", _1: _cont_param$36 }], 1))];
        const _bind$88 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__host4send.val, arguments$9));
        let _tmp$87;
        if (_bind$88.$tag === 1) {
          const _ok = _bind$88;
          _tmp$87 = _ok._0;
        } else {
          return _bind$88;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$87));
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1539(_state) {
  const _State_0 = _state;
  const _arg = _State_0._1;
  const _cont_param = _State_0._0;
  _M0FP46vectie8moonproj7browser15portfolio__host5state.val = _M0FP46vectie8moonproj7browser4host4call(_arg, "parse", [_cont_param]);
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
}
function _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1540(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Map"), []));
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        _M0FP46vectie8moonproj7browser15portfolio__host6active.val = _tmp$3;
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_6"), "promisify"), [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_3"), "execFile")]));
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0FP46vectie8moonproj7browser15portfolio__host17exec__file__async.val = _tmp$4;
        _M0FP46vectie8moonproj7browser15portfolio__host23execution__config__path.val = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("process"), "env"), "MOONPROJ_EXECUTION_CONFIG"), () => {
          const _p$2 = "";
          return _p$2;
        });
        const _p$2 = (text) => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_2"), "createHash");
          const _p$3 = "sha256";
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_p$3]), "update", [text]);
          const _p$4 = "hex";
          const _p$5 = `sha256:${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$6, "digest", [_p$4]))}`;
          return _p$5;
        };
        _M0FP46vectie8moonproj7browser15portfolio__host3sha.val = _p$2;
        const _p$3 = () => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Date"), []), "toISOString", []);
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$4 = "\\.\\d{3}Z$";
          const _p$5 = "";
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_p$4, _p$5]);
          const _p$6 = "Z";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "replace", [_tmp$7, _p$6]);
        };
        _M0FP46vectie8moonproj7browser15portfolio__host11clean__time.val = _p$3;
        const _p$4 = (res, status, body, arg_3) => {
          const type_value = _M0FP46vectie8moonproj7browser4host14default__value(arg_3, () => {
            const _p$5 = "application/json; charset=utf-8";
            return _p$5;
          });
          let text;
          const _p$5 = _M0FP46vectie8moonproj7browser4host10type__name(body);
          const _p$6 = "string";
          const _p$7 = _M0FP46vectie8moonproj7browser4host4same(_p$5, _p$6);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$7)) {
            text = body;
          } else {
            text = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [body]);
          }
          const _tmp$5 = { _0: "Content-Type", _1: type_value };
          const _p$8 = "no-store";
          const _tmp$6 = { _0: "Cache-Control", _1: _p$8 };
          const _p$9 = "nosniff";
          _M0FP46vectie8moonproj7browser4host4call(res, "writeHead", [status, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, { _0: "X-Content-Type-Options", _1: _p$9 }], 3))]);
          _M0FP46vectie8moonproj7browser4host4call(res, "end", [text]);
          return _M0FP46vectie8moonproj7browser4host5undef();
        };
        _M0FP46vectie8moonproj7browser15portfolio__host4send.val = _p$4;
        const _p$5 = (product, req) => {
          const _p$6 = `${_M0FP46vectie8moonproj7browser4host6string(product)}:${_M0FP46vectie8moonproj7browser4host6string(req)}`;
          return _p$6;
        };
        _M0FP46vectie8moonproj7browser15portfolio__host8key__for.val = _p$5;
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_7"), "createDeliverableHost"), [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "data", _1: _M0FP46vectie8moonproj7browser15portfolio__host4data.val }, { _0: "config", _1: _M0FP46vectie8moonproj7browser15portfolio__host17execution__config }, { _0: "readOperatorJson", _1: _M0FP46vectie8moonproj7browser15portfolio__host20read__operator__json }, { _0: "runMoonflow", _1: _M0FP46vectie8moonproj7browser15portfolio__host13run__moonflow }], 4))]));
        let _tmp$5;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$5 = _ok._0;
        } else {
          return _bind$5;
        }
        _M0FP46vectie8moonproj7browser15portfolio__host12deliverables.val = _tmp$5;
        const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_0"), "default");
        const _p$6 = (req, res) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
          const _bind$6 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
            const host = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(req, "headers"), "host"), () => {
              const _p$7 = "";
              return _p$7;
            });
            const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              const _p$7 = `127.0.0.1:${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser15portfolio__host4port.val)}`;
              const _p$8 = `localhost:${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser15portfolio__host4port.val)}`;
              const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8sequence([_p$7, _p$8]), "includes", [host]));
              return _p$9;
            });
            let _tmp$7;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$7 = _ok._0;
            } else {
              return _bind$7;
            }
            if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$7)) {
              const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
                const _tmp$8 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
                const _p$7 = "Loopback host required";
                return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$8, [res, 403, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$7 }], 1))]);
              });
              let _tmp$8;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _tmp$8 = _ok._0;
              } else {
                return _bind$8;
              }
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$8));
            }
            const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(req, "method");
              const _p$7 = "GET";
              const _p$8 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$8, _p$7);
              return _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_p$8, () => _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(req, "headers"), "origin")), () => {
                const _p$9 = `http://127.0.0.1:${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser15portfolio__host4port.val)}`;
                const _p$10 = `http://localhost:${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser15portfolio__host4port.val)}`;
                const _p$11 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8sequence([_p$9, _p$10]), "includes", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(req, "headers"), "origin")]));
                return _p$11;
              });
            });
            let _tmp$8;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$8 = _ok._0;
            } else {
              return _bind$8;
            }
            if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$8)) {
              const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
                const _tmp$9 = _M0FP46vectie8moonproj7browser15portfolio__host4send.val;
                const _p$7 = "Cross-origin write denied";
                return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$9, [res, 403, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "error", _1: _p$7 }], 1))]);
              });
              let _tmp$9;
              if (_bind$9.$tag === 1) {
                const _ok = _bind$9;
                _tmp$9 = _ok._0;
              } else {
                return _bind$9;
              }
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$9));
            }
            const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("URL");
              const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(req, "url");
              const _p$7 = `http://${_M0FP46vectie8moonproj7browser4host6string(host)}`;
              return _M0FP46vectie8moonproj7browser4host4make(_tmp$9, [_tmp$10, _p$7]);
            });
            let url;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              url = _ok._0;
            } else {
              return _bind$9;
            }
            const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(url, "pathname");
            const _p$7 = "/api/deliverables";
            const _p$8 = _M0FP46vectie8moonproj7browser4host4same(_tmp$9, _p$7);
            if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$8, () => {
              const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(req, "method");
              const _p$9 = "GET";
              const _p$10 = _M0FP46vectie8moonproj7browser4host4same(_tmp$10, _p$9);
              return _p$10;
            }))) {
              const _arg = 200;
              const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser15portfolio__host12deliverables.val, "list", []), (_cont_param) => {
                let _err;
                _L$2: {
                  const _bind$11 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__61(_cont_param, res, _arg));
                  let _tmp$10;
                  if (_bind$11.$tag === 1) {
                    const _ok = _bind$11;
                    _tmp$10 = _ok._0;
                  } else {
                    const _err$2 = _bind$11;
                    _err = _err$2._0;
                    break _L$2;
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
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                _tmp$10 = _ok._0;
              } else {
                return _bind$10;
              }
              const _tmp$11 = _tmp$10;
              if (_tmp$11.$tag === 1) {
                const _Some = _tmp$11;
                const _payload = _Some._0;
                return _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__61(_payload, res, _arg));
              } else {
                return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
              }
            } else {
              return _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1538(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS9039State__60(undefined, req, res, url, _cont$2, _err_cont$2));
            }
          }, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$7 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1535(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8998State__0(_cont_param, res));
              let _tmp$7;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$7 = _ok._0;
              } else {
                const _err$2 = _bind$7;
                _err = _err$2._0;
                break _L$2;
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
            return _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1535(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8998State__0(_payload, res));
          }
        });
        _M0FP46vectie8moonproj7browser15portfolio__host6server.val = _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "createServer", [_p$6]);
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser15portfolio__host6server.val;
          const _tmp$8 = _M0FP46vectie8moonproj7browser15portfolio__host4port.val;
          const _p$7 = "127.0.0.1";
          const _p$8 = () => {
            const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("console");
            const _p$9 = `MoonProj portfolio: http://127.0.0.1:${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser15portfolio__host4port.val)}/ (data: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser15portfolio__host4data.val)})`;
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "log", [_p$9]);
          };
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "listen", [_tmp$8, _p$7, _p$8]);
        });
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host13global__value("process");
          const _p$7 = "SIGINT";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "once", [_p$7, _M0FP46vectie8moonproj7browser15portfolio__host8shutdown]);
        });
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host13global__value("process");
          const _p$7 = "SIGTERM";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "once", [_p$7, _M0FP46vectie8moonproj7browser15portfolio__host8shutdown]);
        });
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._2;
        const _cont = _State_1._1;
        const _cont_param = _State_1._0;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _value = _Ok._0;
          if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
          }
        } else {
          const _Err = _cont_param;
          const _thrown = _Err._0;
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_thrown, "code");
          const _p$7 = "ENOENT";
          const _p$8 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$7, _p$7);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$8)) {
            const _bind$9 = _M0FP46vectie8moonproj7browser4host6reject(_thrown);
            let _tmp$8;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$8 = _ok._0;
            } else {
              return _bind$9;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$8));
          }
          const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$9 = "moonproj.portfolio.runs.v1";
            _M0FP46vectie8moonproj7browser15portfolio__host5state.val = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "schema", _1: _p$9 }, { _0: "jobs", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)) }], 2));
            return _M0FP46vectie8moonproj7browser15portfolio__host5state.val;
          });
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
        }
        const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host5state.val, "schema");
        const _p$7 = "moonproj.portfolio.runs.v1";
        const _p$8 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$7, _p$7);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$8, () => {
          const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host5state.val, "jobs"));
          return _p$9;
        }), () => {
          const _p$9 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host5state.val, "jobs"));
          const _p$10 = "object";
          const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_p$9, _p$10);
          return _p$11;
        }))) {
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$9 = "Invalid durable portfolio state; preserve and inspect the file";
          const _bind$9 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$8, [_p$9]));
          let _tmp$9;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$9 = _ok._0;
          } else {
            return _bind$9;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$9));
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "entries", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host5state.val, "jobs")]));
        const _bind$10 = _bind$9.length;
        let _tmp$8 = 0;
        while (true) {
          const _ = _tmp$8;
          if (_ < _bind$10) {
            const element_1601 = _bind$9[_];
            const key = _M0FP46vectie8moonproj7browser4host3opt(element_1601, "0");
            const job = _M0FP46vectie8moonproj7browser4host3opt(element_1601, "1");
            const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(job);
              return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$9, () => {
                const _p$10 = _M0FP46vectie8moonproj7browser4host10type__name(job);
                const _p$11 = "object";
                const _p$12 = !_M0FP46vectie8moonproj7browser4host4same(_p$10, _p$11);
                return _p$12;
              }), () => {
                const _p$10 = !_M0FP46vectie8moonproj7browser4host4same(key, _M0FP46vectie8moonproj7browser4host4prop(job, "id"));
                return _p$10;
              }), () => {
                const _p$10 = `${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(job, "productId"))}:${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(job, "requirementId"))}`;
                const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(key, _p$10);
                return _p$11;
              }), () => {
                const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
                const _p$10 = "^[a-f0-9]{20}$";
                const _p$11 = "";
                const _p$12 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$9, [_p$10, _p$11]), "test", [_M0FP46vectie8moonproj7browser4host4prop(job, "runId")]));
                return _p$12;
              }), () => {
                const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
                const _p$10 = "^sha256:[a-f0-9]{64}$";
                const _p$11 = "";
                const _p$12 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$9, [_p$10, _p$11]), "test", [_M0FP46vectie8moonproj7browser4host4prop(job, "sourceDigest")]));
                return _p$12;
              }), () => {
                const _p$10 = "queued";
                const _p$11 = "running";
                const _p$12 = "interrupted";
                const _p$13 = "failed";
                const _p$14 = "cancelled";
                const _p$15 = "produced";
                const _p$16 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8sequence([_p$10, _p$11, _p$12, _p$13, _p$14, _p$15]), "includes", [_M0FP46vectie8moonproj7browser4host4prop(job, "status")]));
                return _p$16;
              }), () => _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(job, "artifactRef"), () => {
                const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
                const _p$10 = "^\\.moonsuite\\/products\\/moonproj\\/adapter-attempts\\/[a-zA-Z0-9_.-]+\\/[a-zA-Z0-9_./-]+\\.json$";
                const _p$11 = "";
                const _p$12 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$9, [_p$10, _p$11]), "test", [_M0FP46vectie8moonproj7browser4host4prop(job, "artifactRef")]));
                return _M0FP46vectie8moonproj7browser4host8fallback(_p$12, () => {
                  const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(job, "artifactRef");
                  const _p$13 = "..";
                  return _M0FP46vectie8moonproj7browser4host4call(_tmp$10, "includes", [_p$13]);
                });
              }));
            });
            let _tmp$9;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$9 = _ok._0;
            } else {
              return _bind$11;
            }
            if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$9)) {
              const _tmp$10 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
              const _p$9 = `Invalid durable job ${_M0FP46vectie8moonproj7browser4host6string(key)}; preserve and inspect the file`;
              const _bind$12 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$10, [_p$9]));
              let _tmp$11;
              if (_bind$12.$tag === 1) {
                const _ok = _bind$12;
                _tmp$11 = _ok._0;
              } else {
                return _bind$12;
              }
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$11));
            }
            _tmp$8 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "values", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host5state.val, "jobs")]));
        const _bind$12 = _bind$11.length;
        let _tmp$9 = 0;
        while (true) {
          const _ = _tmp$9;
          if (_ < _bind$12) {
            const job = _bind$11[_];
            const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(job, "status");
            const _p$9 = "running";
            const _p$10 = _M0FP46vectie8moonproj7browser4host4same(_tmp$10, _p$9);
            if (_M0FP46vectie8moonproj7browser4host6truthy(_p$10)) {
              const _bind$13 = _M0FP46vectie8moonproj7browser4host7checked(() => {
                const _p$11 = "interrupted";
                return _M0FP46vectie8moonproj7browser4host3put(job, "status", _p$11);
              });
              if (_bind$13.$tag === 1) {
                const _ok = _bind$13;
                _ok._0;
              } else {
                return _bind$13;
              }
              const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => {
                const _p$11 = "Host restarted before an execution result was recorded; retry the same request to reconcile.";
                return _M0FP46vectie8moonproj7browser4host3put(job, "message", _p$11);
              });
              if (_bind$14.$tag === 1) {
                const _ok = _bind$14;
                _ok._0;
              } else {
                return _bind$14;
              }
            }
            _tmp$9 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$13 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Promise"), "resolve", []));
        let _tmp$10;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$10 = _ok._0;
        } else {
          return _bind$13;
        }
        _M0FP46vectie8moonproj7browser15portfolio__host11save__chain.val = _tmp$10;
        const _bind$14 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15portfolio__host4save(), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1540(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8748State__0(_cont_param$2));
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
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8748State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._2;
        const _cont$2 = _State_2._1;
        const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
          const _tmp$14 = _M0FP46vectie8moonproj7browser15portfolio__host4data.val;
          const _p$9 = "state.json";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$13, "join", [_tmp$14, _p$9]);
        });
        let _tmp$13;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$13 = _ok._0;
        } else {
          return _bind$15;
        }
        _M0FP46vectie8moonproj7browser15portfolio__host11state__path.val = _tmp$13;
        const _bind$16 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$3, _err_cont$3) => {
          const _arg = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
          const _bind$17 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
            const _tmp$15 = _M0FP46vectie8moonproj7browser15portfolio__host11state__path.val;
            const _p$9 = "utf8";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$14, [_tmp$15, _p$9]);
          }, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$18 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1539(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8818State__0(_cont_param$2, _arg));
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
                _cont$3(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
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
            return _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1539(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8818State__0(_payload, _arg));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1540(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8748State__1(_cont_param$2, _cont$2, _err_cont$2));
            let _tmp$14;
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _tmp$14 = _ok._0;
            } else {
              const _err$2 = _bind$17;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$15 = _tmp$14;
            if (_tmp$15.$tag === 1) {
              const _Some = _tmp$15;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _bind$17;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _bind$17 = _ok._0;
        } else {
          return _bind$16;
        }
        if (_bind$17 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$17;
          const _payload = _Some;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8748State__1(_payload, _cont$2, _err_cont$2);
          continue _L;
        }
      }
      default: {
        const _State_3 = _state$2;
        const _arg = _State_3._3;
        const _err_cont$3 = _State_3._2;
        const _cont$3 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        _M0FP46vectie8moonproj7browser15portfolio__host7catalog.val = _M0FP46vectie8moonproj7browser4host4call(_arg, "parse", [_cont_param$2]);
        const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host7catalog.val, "schema");
        const _p$9 = "moonproj.portfolio.catalog.v1";
        const _p$10 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$14, _p$9);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$10, () => {
          const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host7catalog.val, "products"), "length"), 26);
          return _p$11;
        }))) {
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$11 = "Invalid bundled portfolio catalog";
          const _bind$18 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$15, [_p$11]));
          let _tmp$16;
          if (_bind$18.$tag === 1) {
            const _ok = _bind$18;
            _tmp$16 = _ok._0;
          } else {
            return _bind$18;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$16));
        }
        const _bind$18 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "mkdir"), [_M0FP46vectie8moonproj7browser15portfolio__host4data.val, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }, { _0: "mode", _1: 448 }], 2))]), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$19 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1540(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8748State__2(_cont_param$3, _cont$3, _err_cont$3));
            let _tmp$15;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$19;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$16 = _tmp$15;
            if (_tmp$16.$tag === 1) {
              const _Some = _tmp$16;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$15;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$15 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8748State__2(_payload, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15portfolio__host10initialize(bindings) {
  _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, bindings]);
  const _p$2 = _M0FP46vectie8moonproj7browser4host4prop(bindings, "throwValue");
  _M0FP46vectie8moonproj7browser4host7thrower.val = _p$2;
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "meta"), "dirname");
      const _p$3 = "..";
      return _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "resolve", [_tmp$3, _p$3]);
    });
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP46vectie8moonproj7browser15portfolio__host4repo.val = _tmp$2;
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default"), "resolve", [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("process"), "env"), "MOONPROJ_DIST"), () => {
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
      const _tmp$4 = _M0FP46vectie8moonproj7browser15portfolio__host4repo.val;
      const _p$3 = "dist/opc";
      return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "join", [_tmp$4, _p$3]);
    })]));
    let _tmp$3;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$3 = _ok._0;
    } else {
      return _bind$4;
    }
    _M0FP46vectie8moonproj7browser15portfolio__host4dist.val = _tmp$3;
    const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default"), "resolve", [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("process"), "env"), "MOONPROJ_PORTFOLIO_DATA"), () => {
      const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
      const _tmp$5 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_5"), "default"), "homedir", []);
      const _p$3 = "Library/Application Support/MoonProj/portfolio-workspace";
      return _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "join", [_tmp$5, _p$3]);
    })]));
    let _tmp$4;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$4 = _ok._0;
    } else {
      return _bind$5;
    }
    _M0FP46vectie8moonproj7browser15portfolio__host4data.val = _tmp$4;
    const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("Number"), [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("process"), "env"), "MOONPROJ_PORT"), () => 4310)]));
    let _tmp$5;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$5 = _ok._0;
    } else {
      return _bind$6;
    }
    _M0FP46vectie8moonproj7browser15portfolio__host4port.val = _tmp$5;
    const _arg = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
    const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => {
      const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_1"), "readFile");
      const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15portfolio__host13api__bindings, "dependency_4"), "default");
      const _tmp$8 = _M0FP46vectie8moonproj7browser15portfolio__host4repo.val;
      const _p$3 = "frontend/opc_public/portfolio_catalog.json";
      const _tmp$9 = _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "join", [_tmp$8, _p$3]);
      const _p$4 = "utf8";
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$6, [_tmp$9, _p$4]);
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$8 = _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1540(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8748State__3(_cont_param, _cont, _err_cont, _arg));
        let _tmp$6;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$6 = _ok._0;
        } else {
          const _err$2 = _bind$8;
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
      return _M0FP46vectie8moonproj7browser15portfolio__host10initializeN16_2aasync__driverS1540(new _M0DTP46vectie8moonproj7browser15portfolio__host61_24vectie_2fmoonproj_2fbrowser_2fportfolio__host_2einitializeL5StateS8748State__3(_payload, _cont, _err_cont, _arg));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}
await _M0FP46vectie8moonproj7browser15portfolio__host10initialize({meta:import.meta,throwValue(error){throw error},dependency_0,dependency_1,dependency_2,dependency_3,dependency_4,dependency_5,dependency_6,dependency_7,dependency_8});
