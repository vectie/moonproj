// Generated from browser/deliverable_host by moon run scripts/build_platform.mbtx
import * as dependency_0 from "node:path";
import * as dependency_1 from "./delegation_brief.mjs";
import * as dependency_2 from "node:fs/promises";
import * as dependency_3 from "./deliverable_workflow.mjs";
import * as dependency_4 from "./portfolio_dispatch.mjs";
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
function _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__1(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__2(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__3(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__4(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4198State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4198State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host65_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eatomic__jsonL5StateS4778State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser17deliverable__host65_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eatomic__jsonL5StateS4778State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host65_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eatomic__jsonL5StateS4778State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser17deliverable__host65_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eatomic__jsonL5StateS4778State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser17deliverable__host65_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eatomic__jsonL5StateS4778State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser17deliverable__host65_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eatomic__jsonL5StateS4778State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser17deliverable__host63_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eread__jsonL5StateS5218State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser17deliverable__host63_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eread__jsonL5StateS5218State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host63_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eread__jsonL5StateS5178State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser17deliverable__host63_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eread__jsonL5StateS5178State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ebytes__atL5StateS5488State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ebytes__atL5StateS5488State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ebytes__atL5StateS5488State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ebytes__atL5StateS5488State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ebytes__atL5StateS5488State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ebytes__atL5StateS5488State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser17deliverable__host71_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ehas__native__stateL5StateS5958State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser17deliverable__host71_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ehas__native__stateL5StateS5958State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host71_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ehas__native__stateL5StateS5908State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser17deliverable__host71_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ehas__native__stateL5StateS5908State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host71_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ehas__native__stateL5StateS5909_2afor__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser17deliverable__host71_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ehas__native__stateL5StateS5909_2afor__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser17deliverable__host71_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ehas__native__stateL5StateS5908State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser17deliverable__host71_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ehas__native__stateL5StateS5908State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329_2afor__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329_2afor__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329_2afor__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS63217_2acontinue_2f299(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS63217_2acontinue_2f299.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329_2afor__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
}
_M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329_2afor__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23) {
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
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
}
_M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__7.prototype.$tag = 7;
function _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
  this._18 = param18;
  this._19 = param19;
}
_M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__8.prototype.$tag = 8;
function _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__9.prototype.$tag = 9;
function _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329State__10(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329State__10.prototype.$tag = 10;
function _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS63210_2afor__11(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS63210_2afor__11.prototype.$tag = 11;
function _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329State__12(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
  this._18 = param18;
}
_M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329State__12.prototype.$tag = 12;
function _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329State__13(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
}
_M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329State__13.prototype.$tag = 13;
function _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329State__14(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329State__14.prototype.$tag = 14;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9548State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9548State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9548State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9548State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9549_2afor__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9549_2afor__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9548State__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9548State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9548State__4(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9548State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9548State__5(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9548State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser17deliverable__host126_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytesL5StateS10248State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser17deliverable__host126_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytesL5StateS10248State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host126_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytesL5StateS10249_2afor__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser17deliverable__host126_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytesL5StateS10249_2afor__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser17deliverable__host126_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytesL5StateS10248State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host126_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytesL5StateS10248State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10658State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10658State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569_2afor__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569_2afor__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__4(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569_2afor__5(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569_2afor__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__7.prototype.$tag = 7;
function _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__8.prototype.$tag = 8;
function _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__9.prototype.$tag = 9;
function _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569State__10(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569State__10.prototype.$tag = 10;
function _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569State__11(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569State__11.prototype.$tag = 11;
function _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569State__12(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569State__12.prototype.$tag = 12;
function _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10958State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10958State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host157_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapprovalL5StateS12608State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser17deliverable__host157_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapprovalL5StateS12608State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host157_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapprovalL5StateS12608State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser17deliverable__host157_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapprovalL5StateS12608State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser17deliverable__host177_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshotL5StateS12928State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser17deliverable__host177_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshotL5StateS12928State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host177_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshotL5StateS12928State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host177_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshotL5StateS12928State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser17deliverable__host177_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshotL5StateS12928State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser17deliverable__host177_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshotL5StateS12928State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13469_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13469_2afor__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__5(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__6(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__7(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__7.prototype.$tag = 7;
function _M0DTP46vectie8moonproj7browser17deliverable__host207_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estateL5StateS14498State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser17deliverable__host207_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estateL5StateS14498State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host207_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estateL5StateS14498State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser17deliverable__host207_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estateL5StateS14498State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser17deliverable__host207_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estateL5StateS14498State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser17deliverable__host207_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estateL5StateS14498State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser17deliverable__host207_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estateL5StateS14498State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser17deliverable__host207_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estateL5StateS14498State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15258State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15258State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15179_2afor__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15179_2afor__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__4(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__5(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049_2afor__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049_2afor__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__7.prototype.$tag = 7;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__8.prototype.$tag = 8;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__9.prototype.$tag = 9;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__10(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__10.prototype.$tag = 10;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__11(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__11.prototype.$tag = 11;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS160410_2afor__12(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS160410_2afor__12.prototype.$tag = 12;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__13(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__13.prototype.$tag = 13;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__14(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__14.prototype.$tag = 14;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__15(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__15.prototype.$tag = 15;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__16(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__16.prototype.$tag = 16;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__17(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__17.prototype.$tag = 17;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__18(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__18.prototype.$tag = 18;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__19(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__19.prototype.$tag = 19;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__20(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__20.prototype.$tag = 20;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__21(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__21.prototype.$tag = 21;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__22(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__22.prototype.$tag = 22;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__23(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__23.prototype.$tag = 23;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__24(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__24.prototype.$tag = 24;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__25(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__25.prototype.$tag = 25;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__26(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__26.prototype.$tag = 26;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__27(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__27.prototype.$tag = 27;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__28(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__28.prototype.$tag = 28;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__29(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__29.prototype.$tag = 29;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__30(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__30.prototype.$tag = 30;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__31(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__31.prototype.$tag = 31;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__32(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__32.prototype.$tag = 32;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__33(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__33.prototype.$tag = 33;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__34(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__34.prototype.$tag = 34;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__35(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__35.prototype.$tag = 35;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__36(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__36.prototype.$tag = 36;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS160410_2afor__37(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS160410_2afor__37.prototype.$tag = 37;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__38(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__38.prototype.$tag = 38;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__39(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__39.prototype.$tag = 39;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__40(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__40.prototype.$tag = 40;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__41(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__41.prototype.$tag = 41;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__42(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__42.prototype.$tag = 42;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__43(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__43.prototype.$tag = 43;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__44(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__44.prototype.$tag = 44;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__45(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
  this._18 = param18;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__45.prototype.$tag = 45;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__46(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
  this._18 = param18;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__46.prototype.$tag = 46;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__47(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
  this._18 = param18;
  this._19 = param19;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__47.prototype.$tag = 47;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__48(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
  this._18 = param18;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__48.prototype.$tag = 48;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__49(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
  this._18 = param18;
  this._19 = param19;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__49.prototype.$tag = 49;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__50(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
  this._18 = param18;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__50.prototype.$tag = 50;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__51(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
  this._18 = param18;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__51.prototype.$tag = 51;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__52(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
  this._18 = param18;
  this._19 = param19;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__52.prototype.$tag = 52;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__53(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
  this._18 = param18;
  this._19 = param19;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__53.prototype.$tag = 53;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__54(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__54.prototype.$tag = 54;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__55(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__55.prototype.$tag = 55;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS160410_2afor__56(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS160410_2afor__56.prototype.$tag = 56;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__57(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__57.prototype.$tag = 57;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__58(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__58.prototype.$tag = 58;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__59(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__59.prototype.$tag = 59;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__60(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__60.prototype.$tag = 60;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__61(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__61.prototype.$tag = 61;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__62(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
  this._18 = param18;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__62.prototype.$tag = 62;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__63(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__63.prototype.$tag = 63;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__64(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__64.prototype.$tag = 64;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__65(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__65.prototype.$tag = 65;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__66(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__66.prototype.$tag = 66;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__67(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__67.prototype.$tag = 67;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__68(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__68.prototype.$tag = 68;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__69(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__69.prototype.$tag = 69;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__70(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__70.prototype.$tag = 70;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__71(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__71.prototype.$tag = 71;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__72(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__72.prototype.$tag = 72;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__73(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__73.prototype.$tag = 73;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__74(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__74.prototype.$tag = 74;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__75(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
  this._18 = param18;
  this._19 = param19;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__75.prototype.$tag = 75;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__76(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
  this._18 = param18;
  this._19 = param19;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__76.prototype.$tag = 76;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__77(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__77.prototype.$tag = 77;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__78(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
  this._18 = param18;
  this._19 = param19;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__78.prototype.$tag = 78;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__79(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
  this._18 = param18;
  this._19 = param19;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__79.prototype.$tag = 79;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__80(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__80.prototype.$tag = 80;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__81(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
  this._18 = param18;
  this._19 = param19;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__81.prototype.$tag = 81;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__82(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__82.prototype.$tag = 82;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__83(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__83.prototype.$tag = 83;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS160410_2afor__84(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS160410_2afor__84.prototype.$tag = 84;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__85(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__85.prototype.$tag = 85;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__86(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__86.prototype.$tag = 86;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__87(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
  this._18 = param18;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__87.prototype.$tag = 87;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
  this._18 = param18;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__2(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser17deliverable__host85_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eloadL5StateS9358State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser17deliverable__host85_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eloadL5StateS9358State__0.prototype.$tag = 0;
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
var _M0FP46vectie8moonproj7browser17deliverable__host15projection__ref = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser4host7thrower = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP46vectie8moonproj7browser4host11fallthrough = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP46vectie8moonproj7browser17deliverable__host13api__bindings = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP46vectie8moonproj7browser4host6absent = _p;
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS412 = 1;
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
function _M0FP46vectie8moonproj7browser4host12throw__value(err) {
  return _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host7thrower.val, [err]);
}
function _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS842(_state) {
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS842(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_cont_param));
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS842(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_cont_param));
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
      return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS842(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS842(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_err));
}
function _M0FP46vectie8moonproj7browser4host6reject(reason) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP46vectie8moonproj7browser4host12BrowserErrorE3Err(new _M0DTPC15error5Error64vectie_2fmoonproj_2fbrowser_2fhost_2eBrowserError_2eBrowserError(reason));
}
function _M0FP46vectie8moonproj7browser17deliverable__host9immutableN16_2aasync__driverS872(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
}
function _M0FP46vectie8moonproj7browser17deliverable__host9immutableN16_2aasync__driverS873(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const file = _State_1._1;
        const _cont_param = _State_1._0;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_cont_param)) {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$2 = `Existing deliverable file differs: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "basename", [file]))}`;
          const _bind$3 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$2]));
          let _tmp$4;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$4 = _ok._0;
          } else {
            return _bind$3;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__0(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg = _State_2._3;
        const bytes = _State_2._2;
        const file$2 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(_arg, "from", [_cont_param$2]), "equals", [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Buffer"), "from", [bytes])]));
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__1(_p$2, file$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont = _State_3._4;
        const _cont = _State_3._3;
        const bytes$2 = _State_3._2;
        const file$3 = _State_3._1;
        const _cont_param$3 = _State_3._0;
        if (_cont_param$3.$tag === 1) {
          const _Ok = _cont_param$3;
          const _value = _Ok._0;
          if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
          } else {
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__0(undefined);
            continue _L;
          }
        } else {
          const _Err = _cont_param$3;
          const _thrown = _Err._0;
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_thrown, "code");
          const _p$3 = "EEXIST";
          const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$3);
          const condition = _p$4;
          if (_M0FP46vectie8moonproj7browser4host6truthy(condition)) {
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__1(condition, file$3);
            continue _L;
          } else {
            const _arg$2 = _M0FP46vectie8moonproj7browser4host13global__value("Buffer");
            const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "readFile"), [file$3]), (_cont_param$4) => {
              let _err;
              _L$2: {
                const _bind$4 = _M0FP46vectie8moonproj7browser17deliverable__host9immutableN16_2aasync__driverS873(new _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__2(_cont_param$4, file$3, bytes$2, _arg$2));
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
              _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__2(_payload, file$3, bytes$2, _arg$2);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          }
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$2 = _State_4._4;
        const _cont$2 = _State_4._3;
        const value = _State_4._2;
        const file$4 = _State_4._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$3 = _M0FP46vectie8moonproj7browser4host10type__name(value);
          const _p$4 = "string";
          const _p$5 = _M0FP46vectie8moonproj7browser4host4same(_p$3, _p$4);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$5, () => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Buffer"), "isBuffer", [value])))) {
            return value;
          } else {
            return _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "json"), [value]);
          }
        });
        let bytes$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          bytes$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$3, _err_cont$3) => {
          const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "writeFile");
            const _p$3 = "wx";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [file$4, bytes$3, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "flag", _1: _p$3 }, { _0: "mode", _1: 384 }], 2))]);
          }, (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$6 = _M0FP46vectie8moonproj7browser17deliverable__host9immutableN16_2aasync__driverS872(new _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4198State__0(_cont_param$4));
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
                _cont$3(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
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
            return _M0FP46vectie8moonproj7browser17deliverable__host9immutableN16_2aasync__driverS872(new _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4198State__0(_payload));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP46vectie8moonproj7browser17deliverable__host9immutableN16_2aasync__driverS873(new _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__3(_cont_param$4, file$4, bytes$3, _cont$2, _err_cont$2));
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
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__3(_payload, file$4, bytes$3, _cont$2, _err_cont$2);
          continue _L;
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser17deliverable__host9immutable(file, value) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "mkdir"), [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "dirname", [file]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }, { _0: "mode", _1: 448 }], 2))]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser17deliverable__host9immutableN16_2aasync__driverS873(new _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__4(_cont_param, file, value, _cont, _err_cont));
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
      return _M0FP46vectie8moonproj7browser17deliverable__host9immutableN16_2aasync__driverS873(new _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eimmutableL5StateS4148State__4(_payload, file, value, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}
function _M0FP46vectie8moonproj7browser17deliverable__host12atomic__jsonN16_2aasync__driverS938(_state) {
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
        const temporary = _State_1._2;
        const file = _State_1._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "rename"), [temporary, file]), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser17deliverable__host12atomic__jsonN16_2aasync__driverS938(new _M0DTP46vectie8moonproj7browser17deliverable__host65_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eatomic__jsonL5StateS4778State__0(_cont_param));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host65_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eatomic__jsonL5StateS4778State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _cont$2 = _State_2._3;
        const value = _State_2._2;
        const file$2 = _State_2._1;
        const _p$2 = `${_M0FP46vectie8moonproj7browser4host6string(file$2)}.${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("process"), "pid"))}.tmp`;
        const temporary$2 = _p$2;
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "writeFile"), [temporary$2, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "json"), [value]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "mode", _1: 384 }], 1))]), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP46vectie8moonproj7browser17deliverable__host12atomic__jsonN16_2aasync__driverS938(new _M0DTP46vectie8moonproj7browser17deliverable__host65_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eatomic__jsonL5StateS4778State__1(_cont_param, file$2, temporary$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host65_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eatomic__jsonL5StateS4778State__1(_payload, file$2, temporary$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser17deliverable__host12atomic__json(file, value) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "mkdir"), [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "dirname", [file]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }, { _0: "mode", _1: 448 }], 2))]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser17deliverable__host12atomic__jsonN16_2aasync__driverS938(new _M0DTP46vectie8moonproj7browser17deliverable__host65_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eatomic__jsonL5StateS4778State__2(_cont_param, file, value, _cont, _err_cont));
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
      return _M0FP46vectie8moonproj7browser17deliverable__host12atomic__jsonN16_2aasync__driverS938(new _M0DTP46vectie8moonproj7browser17deliverable__host65_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eatomic__jsonL5StateS4778State__2(_payload, file, value, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}
function _M0FP46vectie8moonproj7browser17deliverable__host10read__jsonN16_2aasync__driverS978(_state) {
  const _State_0 = _state;
  const optional = _State_0._1;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _value = _Ok._0;
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
  } else {
    const _Err = _cont_param;
    const _thrown = _Err._0;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(optional, () => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_thrown, "code");
      const _p$2 = "ENOENT";
      const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_tmp$2, _p$2);
      return _p$3;
    }))) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host6absent));
    }
    const _bind$3 = _M0FP46vectie8moonproj7browser4host6reject(_thrown);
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
function _M0FP46vectie8moonproj7browser17deliverable__host10read__jsonN16_2aasync__driverS979(_state) {
  const _State_0 = _state;
  const _arg = _State_0._1;
  const _cont_param = _State_0._0;
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host4call(_arg, "parse", [_cont_param])));
}
function _M0FP46vectie8moonproj7browser17deliverable__host10read__json(file, arg_1) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const optional = _M0FP46vectie8moonproj7browser4host14default__value(arg_1, () => false);
    const _bind$3 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
      const _arg = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
      const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "readFile");
        const _p$2 = "utf8";
        return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [file, _p$2]);
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP46vectie8moonproj7browser17deliverable__host10read__jsonN16_2aasync__driverS979(new _M0DTP46vectie8moonproj7browser17deliverable__host63_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eread__jsonL5StateS5218State__0(_cont_param, _arg));
          let _tmp$2;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$2 = _ok._0;
          } else {
            const _err$2 = _bind$5;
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
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$2 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$3 = _tmp$2;
      if (_tmp$3.$tag === 1) {
        const _Some = _tmp$3;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser17deliverable__host10read__jsonN16_2aasync__driverS979(new _M0DTP46vectie8moonproj7browser17deliverable__host63_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eread__jsonL5StateS5218State__0(_payload, _arg));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser17deliverable__host10read__jsonN16_2aasync__driverS978(new _M0DTP46vectie8moonproj7browser17deliverable__host63_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eread__jsonL5StateS5178State__0(_cont_param, optional));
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
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_bind$4 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP46vectie8moonproj7browser17deliverable__host10read__jsonN16_2aasync__driverS978(new _M0DTP46vectie8moonproj7browser17deliverable__host63_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2eread__jsonL5StateS5178State__0(_payload, optional));
    }
  });
}
function _M0FP46vectie8moonproj7browser17deliverable__host9bytes__atN16_2aasync__driverS1014(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const file = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_cont_param, "isFile", []));
          return _M0FP46vectie8moonproj7browser4host8fallback(_p$2, () => {
            const _p$3 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "size")) > 2000000;
            return _p$3;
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
          const _p$2 = "Artifact missing, nonregular or above the 2 MB assembly limit";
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "readFile"), [file]));
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const canonical_root = _State_1._3;
        const file$2 = _State_1._2;
        const ref_value = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _p$2 = !_M0FP46vectie8moonproj7browser4host4same(_cont_param$2, _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "join", [canonical_root, ref_value]));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$3 = "Deliverable artifact symlink is not allowed";
          const _bind$5 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_p$3]));
          let _tmp$6;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$6 = _ok._0;
          } else {
            return _bind$5;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "lstat"), [file$2]), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser17deliverable__host9bytes__atN16_2aasync__driverS1014(new _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ebytes__atL5StateS5488State__0(_cont_param$3, file$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ebytes__atL5StateS5488State__0(_payload, file$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _cont$2 = _State_2._3;
        const file$3 = _State_2._2;
        const ref_value$2 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "realpath"), [file$3]), (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser17deliverable__host9bytes__atN16_2aasync__driverS1014(new _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ebytes__atL5StateS5488State__1(_cont_param$4, ref_value$2, file$3, _cont_param$3, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ebytes__atL5StateS5488State__1(_payload, ref_value$2, file$3, _cont_param$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser17deliverable__host9bytes__at(root, ref_value) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "artifactRef"), [ref_value]));
      return _p$2;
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
      const _p$2 = "Unsafe deliverable artifact reference";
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
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "join", [root, ref_value]));
    let file;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      file = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "realpath"), [root]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP46vectie8moonproj7browser17deliverable__host9bytes__atN16_2aasync__driverS1014(new _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ebytes__atL5StateS5488State__2(_cont_param, ref_value, file, _cont, _err_cont));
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
      return _M0FP46vectie8moonproj7browser17deliverable__host9bytes__atN16_2aasync__driverS1014(new _M0DTP46vectie8moonproj7browser17deliverable__host62_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ebytes__atL5StateS5488State__2(_payload, ref_value, file, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}
function _M0FP46vectie8moonproj7browser17deliverable__host18has__native__stateN16_2aasync__driverS1060(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true));
}
function _M0FP46vectie8moonproj7browser17deliverable__host18has__native__stateN16_2aasync__driverS1061(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._5;
        const _cont = _$42$for_1._4;
        const _bind$3 = _$42$for_1._3;
        const _bind$4 = _$42$for_1._2;
        const root = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$3) {
          const ref_value = _bind$4[_];
          const _bind$5 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
            const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "lstat"), [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "join", [root, ref_value])]), (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$7 = _M0FP46vectie8moonproj7browser17deliverable__host18has__native__stateN16_2aasync__driverS1060(new _M0DTP46vectie8moonproj7browser17deliverable__host71_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ehas__native__stateL5StateS5958State__0(_cont_param));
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
              return _M0FP46vectie8moonproj7browser17deliverable__host18has__native__stateN16_2aasync__driverS1060(new _M0DTP46vectie8moonproj7browser17deliverable__host71_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ehas__native__stateL5StateS5958State__0(_payload));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          }, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$6 = _M0FP46vectie8moonproj7browser17deliverable__host18has__native__stateN16_2aasync__driverS1061(new _M0DTP46vectie8moonproj7browser17deliverable__host71_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ehas__native__stateL5StateS5908State__2(_cont_param, root, _, _bind$4, _bind$3, _cont, _err_cont));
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host71_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ehas__native__stateL5StateS5908State__2(_payload, root, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host71_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ehas__native__stateL5StateS5908State__0(undefined);
          continue _L;
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const _bind$5 = _State_2._4;
        const _bind$6 = _State_2._3;
        const _$2 = _State_2._2;
        const root$2 = _State_2._1;
        const _cont_param = _State_2._0;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _value = _Ok._0;
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
        } else {
          const _Err = _cont_param;
          const _thrown = _Err._0;
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_thrown, "code");
          const _p$2 = "ENOENT";
          const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$2);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
            const _bind$7 = _M0FP46vectie8moonproj7browser4host6reject(_thrown);
            let _tmp$4;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$4 = _ok._0;
            } else {
              return _bind$7;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
          }
        }
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host71_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ehas__native__stateL5StateS5909_2afor__1(_$2 + 1 | 0, root$2, _bind$6, _bind$5, _cont$2, _err_cont$2);
        continue _L;
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser17deliverable__host18has__native__state(root, id) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser17deliverable__host15projection__ref.val, [id]);
    const _p$2 = "runtime/prepare-intent.json";
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_tmp$2, _p$2]));
    const _bind$4 = _bind$3.length;
    return _M0FP46vectie8moonproj7browser17deliverable__host18has__native__stateN16_2aasync__driverS1061(new _M0DTP46vectie8moonproj7browser17deliverable__host71_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ehas__native__stateL5StateS5909_2afor__1(0, root, _bind$3, _bind$4, _cont, _err_cont));
  });
}
function _M0FP46vectie8moonproj7browser17deliverable__host17reviewed__outputsN16_2aasync__driverS1108(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const results = _State_0._1;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(results));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._9;
        const _cont = _$42$for_1._8;
        const _bind$3 = _$42$for_1._7;
        const _bind$4 = _$42$for_1._6;
        const total_bytes = _$42$for_1._5;
        const results$2 = _$42$for_1._4;
        const state = _$42$for_1._3;
        const handoff = _$42$for_1._2;
        const root = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$3) {
          const task_id = _bind$4[_];
          const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(state, "tasks");
            const _p$2 = (t) => {
              const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(t, "task_id"), task_id);
              return _p$3;
            };
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "find", [_p$2]);
          });
          let task;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            task = _ok._0;
          } else {
            return _bind$5;
          }
          const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(task, "accepted"));
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _p$3 = `Task output has not passed named review: ${_M0FP46vectie8moonproj7browser4host6string(task_id)}`;
            const _bind$6 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$3]));
            let _tmp$4;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$4 = _ok._0;
            } else {
              return _bind$6;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
          }
          const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
            const _p$3 = "runtime";
            const _p$4 = "invocation.json";
            return _M0FP46vectie8moonproj7browser17deliverable__host10read__json(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "join", [root, _p$3, task_id, _p$4]), _M0FP46vectie8moonproj7browser4host5undef());
          }, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$7 = _M0FP46vectie8moonproj7browser17deliverable__host17reviewed__outputsN16_2aasync__driverS1108(new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329State__14(_cont_param, root, handoff, state, results$2, total_bytes, task_id, task, _, _bind$4, _bind$3, _cont, _err_cont));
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329State__14(_payload, root, handoff, state, results$2, total_bytes, task_id, task, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__0(undefined, results$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._14;
        const _cont$2 = _State_2._13;
        const _bind$5 = _State_2._12;
        const _bind$6 = _State_2._11;
        const _$2 = _State_2._10;
        const content = _State_2._9;
        const review = _State_2._8;
        const task = _State_2._7;
        const task_id = _State_2._6;
        const total_bytes$2 = _State_2._5;
        const results$3 = _State_2._4;
        const state$2 = _State_2._3;
        const handoff$2 = _State_2._2;
        const root$2 = _State_2._1;
        const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(content, "length"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$3 = `Reviewed goal has no content-digested deliverable artifacts: ${_M0FP46vectie8moonproj7browser4host6string(task_id)}`;
          const _bind$7 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$3]));
          let _tmp$4;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$4 = _ok._0;
          } else {
            return _bind$7;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(results$3, "push", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "task", _1: _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), task, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "reviewer_id", _1: _M0FP46vectie8moonproj7browser4host4prop(review, "reviewer_id") }, { _0: "review_authority_id", _1: _M0FP46vectie8moonproj7browser4host4prop(review, "review_authority_id") }], 2))]) }, { _0: "artifacts", _1: content }, { _0: "review", _1: review }], 3))]));
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329_2afor__1(_$2 + 1 | 0, root$2, handoff$2, state$2, results$3, total_bytes$2, _bind$6, _bind$5, _cont$2, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _$42$for_3 = _state$2;
        const _err_cont$3 = _$42$for_3._16;
        const _cont$3 = _$42$for_3._15;
        const _bind$8 = _$42$for_3._14;
        const _bind$9 = _$42$for_3._13;
        const _bind$10 = _$42$for_3._12;
        const _bind$11 = _$42$for_3._11;
        const _$3 = _$42$for_3._10;
        const content$2 = _$42$for_3._9;
        const review$2 = _$42$for_3._8;
        const task$2 = _$42$for_3._7;
        const task_id$2 = _$42$for_3._6;
        const total_bytes$3 = _$42$for_3._5;
        const results$4 = _$42$for_3._4;
        const state$3 = _$42$for_3._3;
        const handoff$3 = _$42$for_3._2;
        const root$3 = _$42$for_3._1;
        const _$4 = _$42$for_3._0;
        if (_$4 < _bind$9) {
          const envelope = _bind$10[_$4];
          const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(envelope, "ref");
            const _p$3 = ".json";
            const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "endsWith", [_p$3]));
            return _p$4;
          });
          let _tmp$3;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$3 = _ok._0;
          } else {
            return _bind$12;
          }
          if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$3)) {
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS63217_2acontinue_2f299(root$3, handoff$3, state$3, results$4, total_bytes$3, task_id$2, task$2, review$2, content$2, _$3, _bind$11, _$4, _bind$10, _bind$9, _bind$8, _cont$3, _err_cont$3);
            continue _L;
          }
          const goal = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
          const _bind$13 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$4, _err_cont$4) => {
            const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
              const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(envelope, "bytes");
              const _p$3 = "utf8";
              goal.val = _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "parse", [_M0FP46vectie8moonproj7browser4host4call(_tmp$5, "toString", [_p$3])]);
              return goal.val;
            });
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _ok._0;
            } else {
              return _bind$14;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
          }, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$14 = _M0FP46vectie8moonproj7browser17deliverable__host17reviewed__outputsN16_2aasync__driverS1108(new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__8(_cont_param, root$3, handoff$3, state$3, results$4, total_bytes$3, task_id$2, task$2, review$2, content$2, envelope, goal, _$3, _bind$11, _$4, _bind$10, _bind$9, _bind$8, _cont$3, _err_cont$3));
              let _tmp$4;
              if (_bind$14.$tag === 1) {
                const _ok = _bind$14;
                _tmp$4 = _ok._0;
              } else {
                const _err$2 = _bind$14;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$5 = _tmp$4;
              if (_tmp$5.$tag === 1) {
                const _Some = _tmp$5;
                const _payload = _Some._0;
                _cont$3(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__8(_payload, root$3, handoff$3, state$3, results$4, total_bytes$3, task_id$2, task$2, review$2, content$2, envelope, goal, _$3, _bind$11, _$4, _bind$10, _bind$9, _bind$8, _cont$3, _err_cont$3);
            continue _L;
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__2(undefined, root$3, handoff$3, state$3, results$4, total_bytes$3, task_id$2, task$2, review$2, content$2, _$3, _bind$11, _bind$8, _cont$3, _err_cont$3);
          continue _L;
        }
      }
      case 4: {
        const _$42$continue$47$299 = _state$2;
        const _err_cont$4 = _$42$continue$47$299._16;
        const _cont$4 = _$42$continue$47$299._15;
        const _bind$12 = _$42$continue$47$299._14;
        const _bind$13 = _$42$continue$47$299._13;
        const _bind$14 = _$42$continue$47$299._12;
        const _$5 = _$42$continue$47$299._11;
        const _bind$15 = _$42$continue$47$299._10;
        const _$6 = _$42$continue$47$299._9;
        const content$3 = _$42$continue$47$299._8;
        const review$3 = _$42$continue$47$299._7;
        const task$3 = _$42$continue$47$299._6;
        const task_id$3 = _$42$continue$47$299._5;
        const total_bytes$4 = _$42$continue$47$299._4;
        const results$5 = _$42$continue$47$299._3;
        const state$4 = _$42$continue$47$299._2;
        const handoff$4 = _$42$continue$47$299._1;
        const root$4 = _$42$continue$47$299._0;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329_2afor__3(_$5 + 1 | 0, root$4, handoff$4, state$4, results$5, total_bytes$4, task_id$3, task$3, review$3, content$3, _$6, _bind$15, _bind$14, _bind$13, _bind$12, _cont$4, _err_cont$4);
        continue _L;
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._17;
        const _cont$5 = _State_5._16;
        const _bind$16 = _State_5._15;
        const _bind$17 = _State_5._14;
        const _bind$18 = _State_5._13;
        const _$7 = _State_5._12;
        const _bind$19 = _State_5._11;
        const _$8 = _State_5._10;
        const content$4 = _State_5._9;
        const review$4 = _State_5._8;
        const task$4 = _State_5._7;
        const task_id$4 = _State_5._6;
        const total_bytes$5 = _State_5._5;
        const results$6 = _State_5._4;
        const state$5 = _State_5._3;
        const handoff$5 = _State_5._2;
        const root$5 = _State_5._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS63217_2acontinue_2f299(root$5, handoff$5, state$5, results$6, total_bytes$5, task_id$4, task$4, review$4, content$4, _$8, _bind$19, _$7, _bind$18, _bind$17, _bind$16, _cont$5, _err_cont$5);
        continue _L;
      }
      case 6: {
        const _$42$for_6 = _state$2;
        const _err_cont$6 = _$42$for_6._21;
        const _cont$6 = _$42$for_6._20;
        const _bind$20 = _$42$for_6._19;
        const _bind$21 = _$42$for_6._18;
        const _bind$22 = _$42$for_6._17;
        const _bind$23 = _$42$for_6._16;
        const _bind$24 = _$42$for_6._15;
        const _$9 = _$42$for_6._14;
        const _bind$25 = _$42$for_6._13;
        const _$10 = _$42$for_6._12;
        const goal = _$42$for_6._11;
        const envelope = _$42$for_6._10;
        const content$5 = _$42$for_6._9;
        const review$5 = _$42$for_6._8;
        const task$5 = _$42$for_6._7;
        const task_id$5 = _$42$for_6._6;
        const total_bytes$6 = _$42$for_6._5;
        const results$7 = _$42$for_6._4;
        const state$6 = _$42$for_6._3;
        const handoff$6 = _$42$for_6._2;
        const root$6 = _$42$for_6._1;
        const _$11 = _$42$for_6._0;
        if (_$11 < _bind$22) {
          const evidence = _bind$23[_$11];
          const _bind$26 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
            const _p$3 = "^sha256:[a-f0-9]{64}$";
            const _p$4 = "";
            const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$3, _p$4]), "test", [_M0FP46vectie8moonproj7browser4host4prop(evidence, "digest")]));
            return _p$5;
          });
          let _tmp$3;
          if (_bind$26.$tag === 1) {
            const _ok = _bind$26;
            _tmp$3 = _ok._0;
          } else {
            return _bind$26;
          }
          if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$3)) {
            const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _p$3 = "Agent evidence lacks a content digest";
            const _bind$27 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$3]));
            let _tmp$5;
            if (_bind$27.$tag === 1) {
              const _ok = _bind$27;
              _tmp$5 = _ok._0;
            } else {
              return _bind$27;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
          }
          const _bind$27 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host9bytes__at(root$6, _M0FP46vectie8moonproj7browser4host4prop(evidence, "ref")), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$28 = _M0FP46vectie8moonproj7browser17deliverable__host17reviewed__outputsN16_2aasync__driverS1108(new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__7(_cont_param, root$6, handoff$6, state$6, results$7, total_bytes$6, task_id$5, task$5, review$5, content$5, envelope, goal, evidence, _$10, _bind$25, _$9, _bind$24, _$11, _bind$23, _bind$22, _bind$21, _bind$20, _cont$6, _err_cont$6));
              let _tmp$4;
              if (_bind$28.$tag === 1) {
                const _ok = _bind$28;
                _tmp$4 = _ok._0;
              } else {
                const _err$2 = _bind$28;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$5 = _tmp$4;
              if (_tmp$5.$tag === 1) {
                const _Some = _tmp$5;
                const _payload = _Some._0;
                _cont$6(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$6(_err);
          }, _err_cont$6);
          let _tmp$4;
          if (_bind$27.$tag === 1) {
            const _ok = _bind$27;
            _tmp$4 = _ok._0;
          } else {
            return _bind$27;
          }
          const _tmp$5 = _tmp$4;
          if (_tmp$5.$tag === 1) {
            const _Some = _tmp$5;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__7(_payload, root$6, handoff$6, state$6, results$7, total_bytes$6, task_id$5, task$5, review$5, content$5, envelope, goal, evidence, _$10, _bind$25, _$9, _bind$24, _$11, _bind$23, _bind$22, _bind$21, _bind$20, _cont$6, _err_cont$6);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__5(undefined, root$6, handoff$6, state$6, results$7, total_bytes$6, task_id$5, task$5, review$5, content$5, _$10, _bind$25, _$9, _bind$24, _bind$21, _bind$20, _cont$6, _err_cont$6);
          continue _L;
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._23;
        const _cont$7 = _State_7._22;
        const _bind$26 = _State_7._21;
        const _bind$27 = _State_7._20;
        const _bind$28 = _State_7._19;
        const _bind$29 = _State_7._18;
        const _$12 = _State_7._17;
        const _bind$30 = _State_7._16;
        const _$13 = _State_7._15;
        const _bind$31 = _State_7._14;
        const _$14 = _State_7._13;
        const evidence = _State_7._12;
        const goal$2 = _State_7._11;
        const envelope$2 = _State_7._10;
        const content$6 = _State_7._9;
        const review$6 = _State_7._8;
        const task$6 = _State_7._7;
        const task_id$6 = _State_7._6;
        const total_bytes$7 = _State_7._5;
        const results$8 = _State_7._4;
        const state$7 = _State_7._3;
        const handoff$7 = _State_7._2;
        const root$7 = _State_7._1;
        const _cont_param = _State_7._0;
        const _bind$32 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha"), [_cont_param]), _M0FP46vectie8moonproj7browser4host4prop(evidence, "digest"));
          return _p$3;
        });
        let _tmp$3;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$3 = _ok._0;
        } else {
          return _bind$32;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$3)) {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$3 = `Reviewed output bytes changed: ${_M0FP46vectie8moonproj7browser4host6string(task_id$6)}`;
          const _bind$33 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$3]));
          let _tmp$5;
          if (_bind$33.$tag === 1) {
            const _ok = _bind$33;
            _tmp$5 = _ok._0;
          } else {
            return _bind$33;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
        }
        const _bind$33 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          total_bytes$7.val = _M0FP46vectie8moonproj7browser4host7combine(total_bytes$7.val, _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "length"));
          return total_bytes$7.val;
        });
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _ok._0;
        } else {
          return _bind$33;
        }
        const _p$3 = _M0FP46vectie8moonproj7browser4host6number(total_bytes$7.val) > 8000000;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$4 = "Reviewed outputs exceed the 8 MB assembly limit";
          const _bind$34 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$4]));
          let _tmp$5;
          if (_bind$34.$tag === 1) {
            const _ok = _bind$34;
            _tmp$5 = _ok._0;
          } else {
            return _bind$34;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
        }
        const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(evidence, "ref"), _M0FP46vectie8moonproj7browser4host4prop(goal$2.val, "journal_ref"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$4, () => {
          const _p$5 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(evidence, "ref"), _M0FP46vectie8moonproj7browser4host4prop(goal$2.val, "receipt_ref"));
          return _p$5;
        }))) {
          const _bind$34 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(content$6, "push", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ref", _1: _M0FP46vectie8moonproj7browser4host4prop(evidence, "ref") }, { _0: "digest", _1: _M0FP46vectie8moonproj7browser4host4prop(evidence, "digest") }, { _0: "bytes", _1: _cont_param }, { _0: "receipt_ref", _1: _M0FP46vectie8moonproj7browser4host4prop(envelope$2, "ref") }], 4))]));
          if (_bind$34.$tag === 1) {
            const _ok = _bind$34;
            _ok._0;
          } else {
            return _bind$34;
          }
        }
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329_2afor__6(_$12 + 1 | 0, root$7, handoff$7, state$7, results$8, total_bytes$7, task_id$6, task$6, review$6, content$6, envelope$2, goal$2, _$14, _bind$31, _$13, _bind$30, _bind$29, _bind$28, _bind$27, _bind$26, _cont$7, _err_cont$7);
        continue _L;
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._19;
        const _cont$8 = _State_8._18;
        const _bind$34 = _State_8._17;
        const _bind$35 = _State_8._16;
        const _bind$36 = _State_8._15;
        const _$15 = _State_8._14;
        const _bind$37 = _State_8._13;
        const _$16 = _State_8._12;
        const goal$3 = _State_8._11;
        const envelope$3 = _State_8._10;
        const content$7 = _State_8._9;
        const review$7 = _State_8._8;
        const task$7 = _State_8._7;
        const task_id$7 = _State_8._6;
        const total_bytes$8 = _State_8._5;
        const results$9 = _State_8._4;
        const state$8 = _State_8._3;
        const handoff$8 = _State_8._2;
        const root$8 = _State_8._1;
        const _cont_param$2 = _State_8._0;
        if (_cont_param$2.$tag === 1) {
          const _Ok = _cont_param$2;
          const _value = _Ok._0;
          if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS63217_2acontinue_2f299(root$8, handoff$8, state$8, results$9, total_bytes$8, task_id$7, task$7, review$7, content$7, _$16, _bind$37, _$15, _bind$36, _bind$35, _bind$34, _cont$8, _err_cont$8);
          continue _L;
        }
        const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(goal$3.val, "contract_id");
        const _p$5 = "moonclaw.agent-goal-execution-receipt.v1";
        const _p$6 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$4, _p$5);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$6)) {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS63217_2acontinue_2f299(root$8, handoff$8, state$8, results$9, total_bytes$8, task_id$7, task$7, review$7, content$7, _$16, _bind$37, _$15, _bind$36, _bind$35, _bind$34, _cont$8, _err_cont$8);
          continue _L;
        }
        const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(handoff$8, "requests");
        const _p$7 = `inputs/${_M0FP46vectie8moonproj7browser4host6string(task_id$7)}.json`;
        const request = _M0FP46vectie8moonproj7browser4host6lookup(_tmp$5, _p$7);
        const _bind$38 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(goal$3.val, "operation_ref");
          const _p$8 = "moonclaw/agent.goal.execute@0.1.5";
          const _p$9 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$6, _p$8);
          return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$9, () => {
            const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(goal$3.val, "execution_status");
            const _p$10 = "succeeded";
            const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$7, _p$10);
            return _p$11;
          }), () => {
            const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(goal$3.val, "goal_outcome");
            const _p$10 = "achieved";
            const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$7, _p$10);
            return _p$11;
          }), () => {
            const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(goal$3.val, "acceptance_status");
            const _p$10 = "review-required";
            const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$7, _p$10);
            return _p$11;
          }), () => {
            const _p$10 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(goal$3.val, "session_id"), _M0FP46vectie8moonproj7browser4host4prop(request, "session_id"));
            return _p$10;
          }), () => {
            const _p$10 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(goal$3.val, "goal_id"), _M0FP46vectie8moonproj7browser4host4prop(request, "goal_id"));
            return _p$10;
          }), () => {
            const _p$10 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(goal$3.val, "receipt_ref"), _M0FP46vectie8moonproj7browser4host4prop(envelope$3, "ref"));
            return _p$10;
          }), () => {
            const _p$10 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [_M0FP46vectie8moonproj7browser4host4prop(goal$3.val, "artifact_evidence")]));
            return _p$10;
          }), () => {
            const _p$10 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(goal$3.val, "artifact_evidence"), "length"));
            return _p$10;
          }), () => {
            const _tmp$7 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
            const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(goal$3.val, "artifact_evidence");
            const _p$10 = (a) => _M0FP46vectie8moonproj7browser4host4prop(a, "ref");
            const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4make(_tmp$7, [_M0FP46vectie8moonproj7browser4host4call(_tmp$8, "map", [_p$10])]), "size"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(goal$3.val, "artifact_evidence"), "length"));
            return _p$11;
          });
        });
        let _tmp$6;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _tmp$6 = _ok._0;
        } else {
          return _bind$38;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$6)) {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$8 = "Agent goal receipt does not match the reviewed task";
          const _bind$39 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [_p$8]));
          let _tmp$8;
          if (_bind$39.$tag === 1) {
            const _ok = _bind$39;
            _tmp$8 = _ok._0;
          } else {
            return _bind$39;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$8));
        }
        const _bind$39 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4prop(goal$3.val, "artifact_evidence"));
        const _bind$40 = _bind$39.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329_2afor__6(0, root$8, handoff$8, state$8, results$9, total_bytes$8, task_id$7, task$7, review$7, content$7, envelope$3, goal$3, _$16, _bind$37, _$15, _bind$36, _bind$39, _bind$40, _bind$35, _bind$34, _cont$8, _err_cont$8);
        continue _L;
      }
      case 9: {
        const _State_9 = _state$2;
        const _arg = _State_9._15;
        const _err_cont$9 = _State_9._14;
        const _cont$9 = _State_9._13;
        const _bind$41 = _State_9._12;
        const _bind$42 = _State_9._11;
        const _$17 = _State_9._10;
        const artifacts = _State_9._9;
        const receipt = _State_9._8;
        const task$8 = _State_9._7;
        const task_id$8 = _State_9._6;
        const total_bytes$9 = _State_9._5;
        const results$10 = _State_9._4;
        const state$9 = _State_9._3;
        const handoff$9 = _State_9._2;
        const root$9 = _State_9._1;
        const _cont_param$3 = _State_9._0;
        const _p$8 = "utf8";
        const review$8 = _M0FP46vectie8moonproj7browser4host4call(_arg, "parse", [_M0FP46vectie8moonproj7browser4host4call(_cont_param$3, "toString", [_p$8])]);
        const _bind$43 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$9, "graph"), "items");
          const _p$9 = (i) => {
            const _p$10 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(i, "work_item_id"), task_id$8);
            return _p$10;
          };
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "find", [_p$9]);
        });
        let declared;
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          declared = _ok._0;
        } else {
          return _bind$43;
        }
        const _bind$44 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(review$8, "contract_id");
          const _p$9 = "moonflow.acceptance-review.v1";
          const _p$10 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$7, _p$9);
          return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$10, () => {
            const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(review$8, "decision");
            const _p$11 = "accepted";
            const _p$12 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$8, _p$11);
            return _p$12;
          }), () => {
            const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(review$8, "run_id"), _M0FP46vectie8moonproj7browser4host4prop(handoff$9, "id"));
            return _p$11;
          }), () => {
            const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(review$8, "work_item_id"), task_id$8);
            return _p$11;
          }), () => {
            const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(review$8, "declaration_id"), _M0FP46vectie8moonproj7browser4host4prop(declared, "declaration_id"));
            return _p$11;
          }), () => {
            const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(review$8, "review_id"), _M0FP46vectie8moonproj7browser4host4prop(task$8, "review_id"));
            return _p$11;
          }), () => {
            const _p$11 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host4prop(review$8, "reviewer_id"));
            const _p$12 = "string";
            const _p$13 = !_M0FP46vectie8moonproj7browser4host4same(_p$11, _p$12);
            return _p$13;
          }), () => {
            const _p$11 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(review$8, "reviewer_id"), "trim", []));
            return _p$11;
          }), () => {
            const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(review$8, "review_authority_id"), _M0FP46vectie8moonproj7browser4host4prop(task$8, "reviewer_id"));
            return _p$11;
          }), () => {
            const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(review$8, "receipt_artifact"), _M0FP46vectie8moonproj7browser4host4prop(task$8, "review_artifact"));
            return _p$11;
          }), () => {
            const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(review$8, "result_id"), _M0FP46vectie8moonproj7browser4host4prop(task$8, "result_id"));
            return _p$11;
          }), () => {
            const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(review$8, "attempt_id"), _M0FP46vectie8moonproj7browser4host4prop(task$8, "attempt_id"));
            return _p$11;
          }), () => {
            const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(review$8, "output_digest"), _M0FP46vectie8moonproj7browser4host4prop(task$8, "output_digest"));
            return _p$11;
          }), () => {
            const _p$11 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [_M0FP46vectie8moonproj7browser4host4prop(review$8, "criteria")]));
            return _p$11;
          }), () => {
            const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(review$8, "criteria"), "length"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(task$8, "acceptance_criteria"), "length"));
            return _p$11;
          }), () => {
            const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(review$8, "criteria");
            const _p$11 = (criterion, i) => {
              const _p$12 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(criterion, "criterion"), _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(task$8, "acceptance_criteria"), i));
              return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$12, () => {
                const _p$13 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(criterion, "satisfied"), true);
                return _p$13;
              }), () => {
                const _p$13 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [_M0FP46vectie8moonproj7browser4host4prop(criterion, "evidence_refs")]));
                return _p$13;
              }), () => {
                const _p$13 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(criterion, "evidence_refs"), "length"));
                return _p$13;
              }), () => {
                const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(criterion, "evidence_refs");
                const _p$13 = (ref_value) => {
                  const _p$14 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(receipt, "output_artifacts"), "includes", [ref_value]));
                  return _p$14;
                };
                return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "some", [_p$13]);
              });
            };
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$8, "some", [_p$11]);
          });
        });
        let _tmp$7;
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _tmp$7 = _ok._0;
        } else {
          return _bind$44;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$7)) {
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$9 = "Named review does not match the exact output and criteria";
          const _bind$45 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$8, [_p$9]));
          let _tmp$9;
          if (_bind$45.$tag === 1) {
            const _ok = _bind$45;
            _tmp$9 = _ok._0;
          } else {
            return _bind$45;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$9));
        }
        const content$8 = _M0FP46vectie8moonproj7browser4host8sequence([]);
        const _bind$45 = _M0FP46vectie8moonproj7browser4host7entries(artifacts);
        const _bind$46 = _bind$45.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329_2afor__3(0, root$9, handoff$9, state$9, results$10, total_bytes$9, task_id$8, task$8, review$8, content$8, _$17, _bind$42, _bind$45, _bind$46, _bind$41, _cont$9, _err_cont$9);
        continue _L;
      }
      case 10: {
        const _State_10 = _state$2;
        const _err_cont$10 = _State_10._14;
        const _cont$10 = _State_10._13;
        const _bind$47 = _State_10._12;
        const _bind$48 = _State_10._11;
        const _$18 = _State_10._10;
        const artifacts$2 = _State_10._9;
        const receipt$2 = _State_10._8;
        const task$9 = _State_10._7;
        const task_id$9 = _State_10._6;
        const total_bytes$10 = _State_10._5;
        const results$11 = _State_10._4;
        const state$10 = _State_10._3;
        const handoff$10 = _State_10._2;
        const root$10 = _State_10._1;
        const _bind$49 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha");
          const _p$9 = (a) => {
            const _p$10 = `${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(a, "ref"))}|${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(a, "digest"))}`;
            return _p$10;
          };
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4call(artifacts$2, "map", [_p$9]);
          const _p$10 = "\n";
          const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$8, [_M0FP46vectie8moonproj7browser4host4call(_tmp$9, "join", [_p$10])]), _M0FP46vectie8moonproj7browser4host4prop(task$9, "output_digest"));
          return _p$11;
        });
        let _tmp$8;
        if (_bind$49.$tag === 1) {
          const _ok = _bind$49;
          _tmp$8 = _ok._0;
        } else {
          return _bind$49;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$8)) {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$9 = `Reviewed output bytes changed: ${_M0FP46vectie8moonproj7browser4host6string(task_id$9)}`;
          const _bind$50 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$9, [_p$9]));
          let _tmp$10;
          if (_bind$50.$tag === 1) {
            const _ok = _bind$50;
            _tmp$10 = _ok._0;
          } else {
            return _bind$50;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$10));
        }
        const _arg$2 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
        const _bind$50 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host9bytes__at(root$10, _M0FP46vectie8moonproj7browser4host4prop(task$9, "review_artifact")), (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$51 = _M0FP46vectie8moonproj7browser17deliverable__host17reviewed__outputsN16_2aasync__driverS1108(new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__9(_cont_param$4, root$10, handoff$10, state$10, results$11, total_bytes$10, task_id$9, task$9, receipt$2, artifacts$2, _$18, _bind$48, _bind$47, _cont$10, _err_cont$10, _arg$2));
            let _tmp$9;
            if (_bind$51.$tag === 1) {
              const _ok = _bind$51;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$51;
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
        if (_bind$50.$tag === 1) {
          const _ok = _bind$50;
          _tmp$9 = _ok._0;
        } else {
          return _bind$50;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6328State__9(_payload, root$10, handoff$10, state$10, results$11, total_bytes$10, task_id$9, task$9, receipt$2, artifacts$2, _$18, _bind$48, _bind$47, _cont$10, _err_cont$10, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 11: {
        const _$42$for_11 = _state$2;
        const _err_cont$11 = _$42$for_11._16;
        const _cont$11 = _$42$for_11._15;
        const _bind$51 = _$42$for_11._14;
        const _bind$52 = _$42$for_11._13;
        const _bind$53 = _$42$for_11._12;
        const _bind$54 = _$42$for_11._11;
        const _$19 = _$42$for_11._10;
        const artifacts$3 = _$42$for_11._9;
        const receipt$3 = _$42$for_11._8;
        const task$10 = _$42$for_11._7;
        const task_id$10 = _$42$for_11._6;
        const total_bytes$11 = _$42$for_11._5;
        const results$12 = _$42$for_11._4;
        const state$11 = _$42$for_11._3;
        const handoff$11 = _$42$for_11._2;
        const root$11 = _$42$for_11._1;
        const _$20 = _$42$for_11._0;
        if (_$20 < _bind$52) {
          const ref_value = _bind$53[_$20];
          const _bind$55 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host9bytes__at(root$11, ref_value), (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$56 = _M0FP46vectie8moonproj7browser17deliverable__host17reviewed__outputsN16_2aasync__driverS1108(new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329State__12(_cont_param$4, root$11, handoff$11, state$11, results$12, total_bytes$11, task_id$10, task$10, receipt$3, artifacts$3, ref_value, _$19, _bind$54, _$20, _bind$53, _bind$52, _bind$51, _cont$11, _err_cont$11));
              let _tmp$11;
              if (_bind$56.$tag === 1) {
                const _ok = _bind$56;
                _tmp$11 = _ok._0;
              } else {
                const _err$2 = _bind$56;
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
          if (_bind$55.$tag === 1) {
            const _ok = _bind$55;
            _tmp$11 = _ok._0;
          } else {
            return _bind$55;
          }
          const _tmp$12 = _tmp$11;
          if (_tmp$12.$tag === 1) {
            const _Some = _tmp$12;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329State__12(_payload, root$11, handoff$11, state$11, results$12, total_bytes$11, task_id$10, task$10, receipt$3, artifacts$3, ref_value, _$19, _bind$54, _$20, _bind$53, _bind$52, _bind$51, _cont$11, _err_cont$11);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329State__10(undefined, root$11, handoff$11, state$11, results$12, total_bytes$11, task_id$10, task$10, receipt$3, artifacts$3, _$19, _bind$54, _bind$51, _cont$11, _err_cont$11);
          continue _L;
        }
      }
      case 12: {
        const _State_12 = _state$2;
        const _err_cont$12 = _State_12._18;
        const _cont$12 = _State_12._17;
        const _bind$55 = _State_12._16;
        const _bind$56 = _State_12._15;
        const _bind$57 = _State_12._14;
        const _$21 = _State_12._13;
        const _bind$58 = _State_12._12;
        const _$22 = _State_12._11;
        const ref_value = _State_12._10;
        const artifacts$4 = _State_12._9;
        const receipt$4 = _State_12._8;
        const task$11 = _State_12._7;
        const task_id$11 = _State_12._6;
        const total_bytes$12 = _State_12._5;
        const results$13 = _State_12._4;
        const state$12 = _State_12._3;
        const handoff$12 = _State_12._2;
        const root$12 = _State_12._1;
        const _cont_param$4 = _State_12._0;
        const _bind$59 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          total_bytes$12.val = _M0FP46vectie8moonproj7browser4host7combine(total_bytes$12.val, _M0FP46vectie8moonproj7browser4host4prop(_cont_param$4, "length"));
          return total_bytes$12.val;
        });
        if (_bind$59.$tag === 1) {
          const _ok = _bind$59;
          _ok._0;
        } else {
          return _bind$59;
        }
        const _p$9 = _M0FP46vectie8moonproj7browser4host6number(total_bytes$12.val) > 8000000;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$9)) {
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$10 = "Reviewed outputs exceed the 8 MB assembly limit";
          const _bind$60 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$11, [_p$10]));
          let _tmp$12;
          if (_bind$60.$tag === 1) {
            const _ok = _bind$60;
            _tmp$12 = _ok._0;
          } else {
            return _bind$60;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$12));
        }
        const _bind$60 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(artifacts$4, "push", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ref", _1: ref_value }, { _0: "digest", _1: _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha"), [_cont_param$4]) }, { _0: "bytes", _1: _cont_param$4 }], 3))]));
        if (_bind$60.$tag === 1) {
          const _ok = _bind$60;
          _ok._0;
        } else {
          return _bind$60;
        }
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS63210_2afor__11(_$21 + 1 | 0, root$12, handoff$12, state$12, results$13, total_bytes$12, task_id$11, task$11, receipt$4, artifacts$4, _$22, _bind$58, _bind$57, _bind$56, _bind$55, _cont$12, _err_cont$12);
        continue _L;
      }
      case 13: {
        const _State_13 = _state$2;
        const _err_cont$13 = _State_13._13;
        const _cont$13 = _State_13._12;
        const _bind$61 = _State_13._11;
        const _bind$62 = _State_13._10;
        const _$23 = _State_13._9;
        const invocation = _State_13._8;
        const task$12 = _State_13._7;
        const task_id$12 = _State_13._6;
        const total_bytes$13 = _State_13._5;
        const results$14 = _State_13._4;
        const state$13 = _State_13._3;
        const handoff$13 = _State_13._2;
        const root$13 = _State_13._1;
        const _cont_param$5 = _State_13._0;
        const arguments$$ = [invocation, _cont_param$5];
        const _bind$63 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_4"), "assertCapabilityReceipt"), arguments$$));
        let receipt$5;
        if (_bind$63.$tag === 1) {
          const _ok = _bind$63;
          receipt$5 = _ok._0;
        } else {
          return _bind$63;
        }
        const _bind$64 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(receipt$5, "status");
          const _p$10 = "succeeded";
          const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$11, _p$10);
          return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$11, () => {
            const _p$12 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(receipt$5, "request_id"), _M0FP46vectie8moonproj7browser4host4prop(task$12, "request_id"));
            return _p$12;
          }), () => {
            const _p$12 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(receipt$5, "attempt_id"), _M0FP46vectie8moonproj7browser4host4prop(task$12, "attempt_id"));
            return _p$12;
          }), () => {
            const _p$12 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(receipt$5, "result_id"), _M0FP46vectie8moonproj7browser4host4prop(task$12, "result_id"));
            return _p$12;
          }), () => {
            const _p$12 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(receipt$5, "output_digest"), _M0FP46vectie8moonproj7browser4host4prop(task$12, "output_digest"));
            return _p$12;
          }), () => {
            const _p$12 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [_M0FP46vectie8moonproj7browser4host4prop(receipt$5, "output_artifacts")]));
            return _p$12;
          }), () => {
            const _p$12 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(receipt$5, "output_artifacts"), "length"));
            return _p$12;
          }), () => {
            const _p$12 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Set"), [_M0FP46vectie8moonproj7browser4host4prop(receipt$5, "output_artifacts")]), "size"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(receipt$5, "output_artifacts"), "length"));
            return _p$12;
          }), () => {
            const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(receipt$5, "output_artifacts");
            const _p$12 = (ref_value$2) => {
              const _p$13 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(task$12, "artifacts"), "includes", [ref_value$2]));
              return _p$13;
            };
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "some", [_p$12]);
          });
        });
        let _tmp$11;
        if (_bind$64.$tag === 1) {
          const _ok = _bind$64;
          _tmp$11 = _ok._0;
        } else {
          return _bind$64;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$11)) {
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$10 = "Output receipt does not match the reviewed task";
          const _bind$65 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$12, [_p$10]));
          let _tmp$13;
          if (_bind$65.$tag === 1) {
            const _ok = _bind$65;
            _tmp$13 = _ok._0;
          } else {
            return _bind$65;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$13));
        }
        const artifacts$5 = _M0FP46vectie8moonproj7browser4host8sequence([]);
        const _bind$65 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4prop(receipt$5, "output_artifacts"));
        const _bind$66 = _bind$65.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS63210_2afor__11(0, root$13, handoff$13, state$13, results$14, total_bytes$13, task_id$12, task$12, receipt$5, artifacts$5, _$23, _bind$62, _bind$65, _bind$66, _bind$61, _cont$13, _err_cont$13);
        continue _L;
      }
      default: {
        const _State_14 = _state$2;
        const _err_cont$14 = _State_14._12;
        const _cont$14 = _State_14._11;
        const _bind$67 = _State_14._10;
        const _bind$68 = _State_14._9;
        const _$24 = _State_14._8;
        const task$13 = _State_14._7;
        const task_id$13 = _State_14._6;
        const total_bytes$14 = _State_14._5;
        const results$15 = _State_14._4;
        const state$14 = _State_14._3;
        const handoff$14 = _State_14._2;
        const root$14 = _State_14._1;
        const _cont_param$6 = _State_14._0;
        const _bind$69 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$10 = "runtime";
          const _p$11 = "receipt.json";
          return _M0FP46vectie8moonproj7browser17deliverable__host10read__json(_M0FP46vectie8moonproj7browser4host4call(_tmp$12, "join", [root$14, _p$10, task_id$13, _p$11]), _M0FP46vectie8moonproj7browser4host5undef());
        }, (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$70 = _M0FP46vectie8moonproj7browser17deliverable__host17reviewed__outputsN16_2aasync__driverS1108(new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329State__13(_cont_param$7, root$14, handoff$14, state$14, results$15, total_bytes$14, task_id$13, task$13, _cont_param$6, _$24, _bind$68, _bind$67, _cont$14, _err_cont$14));
            let _tmp$12;
            if (_bind$70.$tag === 1) {
              const _ok = _bind$70;
              _tmp$12 = _ok._0;
            } else {
              const _err$2 = _bind$70;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$13 = _tmp$12;
            if (_tmp$13.$tag === 1) {
              const _Some = _tmp$13;
              const _payload = _Some._0;
              _cont$14(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$14(_err);
        }, _err_cont$14);
        let _tmp$12;
        if (_bind$69.$tag === 1) {
          const _ok = _bind$69;
          _tmp$12 = _ok._0;
        } else {
          return _bind$69;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329State__13(_payload, root$14, handoff$14, state$14, results$15, total_bytes$14, task_id$13, task$13, _cont_param$6, _$24, _bind$68, _bind$67, _cont$14, _err_cont$14);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser17deliverable__host17reviewed__outputs(root, handoff, projection, arg_3) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const task_ids = _M0FP46vectie8moonproj7browser4host14default__value(arg_3, () => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "source"), "tasks");
      const _p$2 = (t) => _M0FP46vectie8moonproj7browser4host4prop(t, "task_id");
      return _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "map", [_p$2]);
    });
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "projectDeliverable"), [handoff, projection]));
    let state;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      state = _ok._0;
    } else {
      return _bind$3;
    }
    const results = _M0FP46vectie8moonproj7browser4host8sequence([]);
    const total_bytes = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7entries(task_ids);
    const _bind$5 = _bind$4.length;
    return _M0FP46vectie8moonproj7browser17deliverable__host17reviewed__outputsN16_2aasync__driverS1108(new _M0DTP46vectie8moonproj7browser17deliverable__host70_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ereviewed__outputsL5StateS6329_2afor__1(0, root, handoff, state, results, total_bytes, _bind$4, _bind$5, _cont, _err_cont));
  });
}
function _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1449(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  const arguments$$ = [_cont_param];
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "verifyDeliverable"), arguments$$));
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
}
function _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1450(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const handoff = _State_0._1;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(handoff));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const root = _State_1._2;
        const handoff$2 = _State_1._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$2 = "flow/work-graph.json";
          return _M0FP46vectie8moonproj7browser17deliverable__host9immutable(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "join", [root, _p$2]), _M0FP46vectie8moonproj7browser4host4prop(handoff$2, "graph"));
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1450(new _M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9548State__0(_cont_param, handoff$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9548State__0(_payload, handoff$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _$42$for_2 = _state$2;
        const _err_cont$2 = _$42$for_2._6;
        const _cont$2 = _$42$for_2._5;
        const _bind$4 = _$42$for_2._4;
        const _bind$5 = _$42$for_2._3;
        const root$2 = _$42$for_2._2;
        const handoff$3 = _$42$for_2._1;
        const _ = _$42$for_2._0;
        if (_ < _bind$4) {
          const element_8521 = _bind$5[_];
          const ref_value = _M0FP46vectie8moonproj7browser4host3opt(element_8521, "0");
          const value = _M0FP46vectie8moonproj7browser4host3opt(element_8521, "1");
          const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host9immutable(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "join", [root$2, ref_value]), value), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$7 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1450(new _M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9548State__3(_cont_param, handoff$3, root$2, _, _bind$5, _bind$4, _cont$2, _err_cont$2));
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9548State__3(_payload, handoff$3, root$2, _, _bind$5, _bind$4, _cont$2, _err_cont$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9548State__1(undefined, handoff$3, root$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._7;
        const _cont$3 = _State_3._6;
        const _bind$6 = _State_3._5;
        const _bind$7 = _State_3._4;
        const _$2 = _State_3._3;
        const root$3 = _State_3._2;
        const handoff$4 = _State_3._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9549_2afor__2(_$2 + 1 | 0, handoff$4, root$3, _bind$7, _bind$6, _cont$3, _err_cont$3);
        continue _L;
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._4;
        const _cont$4 = _State_4._3;
        const root$4 = _State_4._2;
        const handoff$5 = _State_4._1;
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "entries", [_M0FP46vectie8moonproj7browser4host4prop(handoff$5, "requests")]));
        const _bind$9 = _bind$8.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9549_2afor__2(0, handoff$5, root$4, _bind$8, _bind$9, _cont$4, _err_cont$4);
        continue _L;
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._4;
        const _cont$5 = _State_5._3;
        const root$5 = _State_5._2;
        const handoff$6 = _State_5._1;
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$2 = "inputs/deliverable-scope.json";
          return _M0FP46vectie8moonproj7browser17deliverable__host9immutable(_M0FP46vectie8moonproj7browser4host4call(_tmp$5, "join", [root$5, _p$2]), _M0FP46vectie8moonproj7browser4host4prop(handoff$6, "source"));
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1450(new _M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9548State__4(_cont_param, handoff$6, root$5, _cont$5, _err_cont$5));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9548State__4(_payload, handoff$6, root$5, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1451(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const bytes = _State_0._1;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(bytes));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._6;
        const _cont = _$42$for_1._5;
        const _bind$3 = _$42$for_1._4;
        const _bind$4 = _$42$for_1._3;
        const bytes$2 = _$42$for_1._2;
        const root = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$3) {
          const file = _bind$4[_];
          const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host9bytes__at(root, _M0FP46vectie8moonproj7browser4host4prop(file, "artifact_ref")), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$6 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1451(new _M0DTP46vectie8moonproj7browser17deliverable__host126_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytesL5StateS10248State__2(_cont_param, root, bytes$2, file, _, _bind$4, _bind$3, _cont, _err_cont));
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host126_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytesL5StateS10248State__2(_payload, root, bytes$2, file, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host126_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytesL5StateS10248State__0(undefined, bytes$2);
          continue _L;
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const _bind$5 = _State_2._6;
        const _bind$6 = _State_2._5;
        const _$2 = _State_2._4;
        const file = _State_2._3;
        const bytes$3 = _State_2._2;
        const root$2 = _State_2._1;
        const _cont_param = _State_2._0;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "length"), _M0FP46vectie8moonproj7browser4host4prop(file, "byte_length"));
          return _M0FP46vectie8moonproj7browser4host8fallback(_p$2, () => {
            const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha"), [_cont_param]), _M0FP46vectie8moonproj7browser4host4prop(file, "digest"));
            return _p$3;
          });
        });
        let _tmp$3;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$3 = _ok._0;
        } else {
          return _bind$7;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$3)) {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$2 = `Local evidence bytes changed: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(file, "name"))}`;
          const _bind$8 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$2]));
          let _tmp$5;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$5 = _ok._0;
          } else {
            return _bind$8;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(bytes$3, "set", [_M0FP46vectie8moonproj7browser4host4prop(file, "artifact_ref"), _cont_param]));
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host126_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytesL5StateS10249_2afor__1(_$2 + 1 | 0, root$2, bytes$3, _bind$6, _bind$5, _cont$2, _err_cont$2);
        continue _L;
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN15evidence__bytesS1452(root, handoff) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Map"), []));
    let bytes;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      bytes = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "source"), "local_evidence"), "files"), () => _M0FP46vectie8moonproj7browser4host8sequence([])));
    const _bind$5 = _bind$4.length;
    return _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1451(new _M0DTP46vectie8moonproj7browser17deliverable__host126_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytesL5StateS10249_2afor__1(0, root, bytes, _bind$4, _bind$5, _cont, _err_cont));
  });
}
function _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1453(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_cont_param, "isFile", []));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$3 = "Evidence destination must be a regular file";
    const _bind$3 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [_p$3]));
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
}
function _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1454(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
}
function _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1455(_state) {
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
        const _cont = _$42$for_1._5;
        const _bind$3 = _$42$for_1._4;
        const _bind$4 = _$42$for_1._3;
        const bytes = _$42$for_1._2;
        const root = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$3) {
          const file = _bind$4[_];
          const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(bytes, "get", [_M0FP46vectie8moonproj7browser4host4prop(file, "artifact_ref")]));
          let content;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            content = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(content);
            return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$2, () => {
              const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(content, "length"), _M0FP46vectie8moonproj7browser4host4prop(file, "byte_length"));
              return _p$3;
            }), () => {
              const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha"), [content]), _M0FP46vectie8moonproj7browser4host4prop(file, "digest"));
              return _p$3;
            });
          });
          let _tmp$3;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$3 = _ok._0;
          } else {
            return _bind$6;
          }
          if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$3)) {
            const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _p$2 = "Evidence bytes do not match the exact scope";
            const _bind$7 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$2]));
            let _tmp$5;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$5 = _ok._0;
            } else {
              return _bind$7;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
          }
          const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "join", [root, _M0FP46vectie8moonproj7browser4host4prop(file, "artifact_ref")]));
          let destination;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            destination = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
            const _bind$9 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "lstat"), [destination]), (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$10 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1453(new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10658State__0(_cont_param));
                let _tmp$4;
                if (_bind$10.$tag === 1) {
                  const _ok = _bind$10;
                  _tmp$4 = _ok._0;
                } else {
                  const _err$2 = _bind$10;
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
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$4 = _ok._0;
            } else {
              return _bind$9;
            }
            const _tmp$5 = _tmp$4;
            if (_tmp$5.$tag === 1) {
              const _Some = _tmp$5;
              const _payload = _Some._0;
              return _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1453(new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10658State__0(_payload));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          }, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$9 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1455(new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__3(_cont_param, root, bytes, content, destination, _, _bind$4, _bind$3, _cont, _err_cont));
              let _tmp$4;
              if (_bind$9.$tag === 1) {
                const _ok = _bind$9;
                _tmp$4 = _ok._0;
              } else {
                const _err$2 = _bind$9;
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__3(_payload, root, bytes, content, destination, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__0(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const _bind$5 = _State_2._5;
        const _bind$6 = _State_2._4;
        const _$2 = _State_2._3;
        const bytes$2 = _State_2._2;
        const root$2 = _State_2._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569_2afor__1(_$2 + 1 | 0, root$2, bytes$2, _bind$6, _bind$5, _cont$2, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._9;
        const _cont$3 = _State_3._8;
        const _bind$7 = _State_3._7;
        const _bind$8 = _State_3._6;
        const _$3 = _State_3._5;
        const destination = _State_3._4;
        const content = _State_3._3;
        const bytes$3 = _State_3._2;
        const root$3 = _State_3._1;
        const _cont_param = _State_3._0;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _value = _Ok._0;
          if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
          }
        } else {
          const _Err = _cont_param;
          const _thrown = _Err._0;
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_thrown, "code");
          const _p$2 = "ENOENT";
          const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$2);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
            const _bind$9 = _M0FP46vectie8moonproj7browser4host6reject(_thrown);
            let _tmp$4;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$4 = _ok._0;
            } else {
              return _bind$9;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
          }
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host9immutable(destination, content), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1455(new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__2(_cont_param$2, root$3, bytes$3, _$3, _bind$8, _bind$7, _cont$3, _err_cont$3));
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
              _cont$3(_payload);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__2(_payload, root$3, bytes$3, _$3, _bind$8, _bind$7, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._5;
        const _cont$4 = _State_4._4;
        const bytes$4 = _State_4._3;
        const handoff = _State_4._2;
        const root$4 = _State_4._1;
        const _bind$10 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "source"), "local_evidence"), "files"));
        const _bind$11 = _bind$10.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569_2afor__1(0, root$4, bytes$4, _bind$10, _bind$11, _cont$4, _err_cont$4);
        continue _L;
      }
      case 5: {
        const _$42$for_5 = _state$2;
        const _err_cont$5 = _$42$for_5._8;
        const _cont$5 = _$42$for_5._7;
        const _bind$12 = _$42$for_5._6;
        const _bind$13 = _$42$for_5._5;
        const canonical_root = _$42$for_5._4;
        const bytes$5 = _$42$for_5._3;
        const handoff$2 = _$42$for_5._2;
        const root$5 = _$42$for_5._1;
        const _$4 = _$42$for_5._0;
        if (_$4 < _bind$12) {
          const ref_value = _bind$13[_$4];
          const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "join", [root$5, ref_value]));
          let directory;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            directory = _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$6, _err_cont$6) => {
            const _bind$16 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "mkdir"), [directory, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "mode", _1: 448 }], 1))]), (_cont_param$2) => {
              let _err;
              _L$2: {
                const _bind$17 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1454(new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10958State__0(_cont_param$2));
                let _tmp$5;
                if (_bind$17.$tag === 1) {
                  const _ok = _bind$17;
                  _tmp$5 = _ok._0;
                } else {
                  const _err$2 = _bind$17;
                  _err = _err$2._0;
                  break _L$2;
                }
                const _tmp$6 = _tmp$5;
                if (_tmp$6.$tag === 1) {
                  const _Some = _tmp$6;
                  const _payload = _Some._0;
                  _cont$6(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$6(_err);
            }, _err_cont$6);
            let _tmp$5;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$5 = _ok._0;
            } else {
              return _bind$16;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              return _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1454(new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10958State__0(_payload));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          }, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$16 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1455(new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__9(_cont_param$2, root$5, handoff$2, bytes$5, canonical_root, ref_value, directory, _$4, _bind$13, _bind$12, _cont$5, _err_cont$5));
              let _tmp$5;
              if (_bind$16.$tag === 1) {
                const _ok = _bind$16;
                _tmp$5 = _ok._0;
              } else {
                const _err$2 = _bind$16;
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
          let _bind$16;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _bind$16 = _ok._0;
          } else {
            return _bind$15;
          }
          if (_bind$16 === undefined) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          } else {
            const _Some = _bind$16;
            const _payload = _Some;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__9(_payload, root$5, handoff$2, bytes$5, canonical_root, ref_value, directory, _$4, _bind$13, _bind$12, _cont$5, _err_cont$5);
            continue _L;
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__4(undefined, root$5, handoff$2, bytes$5, _cont$5, _err_cont$5);
          continue _L;
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._9;
        const _cont$6 = _State_6._8;
        const _bind$14 = _State_6._7;
        const _bind$15 = _State_6._6;
        const _$5 = _State_6._5;
        const canonical_root$2 = _State_6._4;
        const bytes$6 = _State_6._3;
        const handoff$3 = _State_6._2;
        const root$6 = _State_6._1;
        const _cont_param$2 = _State_6._0;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$2)) {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$2 = "Evidence directory symlinks are not allowed";
          const _bind$16 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_p$2]));
          let _tmp$6;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _tmp$6 = _ok._0;
          } else {
            return _bind$16;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
        }
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569_2afor__5(_$5 + 1 | 0, root$6, handoff$3, bytes$6, canonical_root$2, _bind$15, _bind$14, _cont$6, _err_cont$6);
        continue _L;
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._10;
        const _cont$7 = _State_7._9;
        const _bind$16 = _State_7._8;
        const _bind$17 = _State_7._7;
        const _$6 = _State_7._6;
        const ref_value = _State_7._5;
        const canonical_root$3 = _State_7._4;
        const bytes$7 = _State_7._3;
        const handoff$4 = _State_7._2;
        const root$7 = _State_7._1;
        const _cont_param$3 = _State_7._0;
        const _p$2 = !_M0FP46vectie8moonproj7browser4host4same(_cont_param$3, _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "join", [canonical_root$3, ref_value]));
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__6(_p$2, root$7, handoff$4, bytes$7, canonical_root$3, _$6, _bind$17, _bind$16, _cont$7, _err_cont$7);
        continue _L;
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._11;
        const _cont$8 = _State_8._10;
        const _bind$18 = _State_8._9;
        const _bind$19 = _State_8._8;
        const _$7 = _State_8._7;
        const directory = _State_8._6;
        const ref_value$2 = _State_8._5;
        const canonical_root$4 = _State_8._4;
        const bytes$8 = _State_8._3;
        const handoff$5 = _State_8._2;
        const root$8 = _State_8._1;
        const _cont_param$4 = _State_8._0;
        const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_cont_param$4, "isDirectory", []));
        const condition = _p$3;
        if (_M0FP46vectie8moonproj7browser4host6truthy(condition)) {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__6(condition, root$8, handoff$5, bytes$8, canonical_root$4, _$7, _bind$19, _bind$18, _cont$8, _err_cont$8);
          continue _L;
        } else {
          const _bind$20 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "realpath"), [directory]), (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$21 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1455(new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__7(_cont_param$5, root$8, handoff$5, bytes$8, canonical_root$4, ref_value$2, _$7, _bind$19, _bind$18, _cont$8, _err_cont$8));
              let _tmp$5;
              if (_bind$21.$tag === 1) {
                const _ok = _bind$21;
                _tmp$5 = _ok._0;
              } else {
                const _err$2 = _bind$21;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$6 = _tmp$5;
              if (_tmp$6.$tag === 1) {
                const _Some = _tmp$6;
                const _payload = _Some._0;
                _cont$8(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$8(_err);
          }, _err_cont$8);
          let _tmp$5;
          if (_bind$20.$tag === 1) {
            const _ok = _bind$20;
            _tmp$5 = _ok._0;
          } else {
            return _bind$20;
          }
          const _tmp$6 = _tmp$5;
          if (_tmp$6.$tag === 1) {
            const _Some = _tmp$6;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__7(_payload, root$8, handoff$5, bytes$8, canonical_root$4, ref_value$2, _$7, _bind$19, _bind$18, _cont$8, _err_cont$8);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._11;
        const _cont$9 = _State_9._10;
        const _bind$20 = _State_9._9;
        const _bind$21 = _State_9._8;
        const _$8 = _State_9._7;
        const directory$2 = _State_9._6;
        const ref_value$3 = _State_9._5;
        const canonical_root$5 = _State_9._4;
        const bytes$9 = _State_9._3;
        const handoff$6 = _State_9._2;
        const root$9 = _State_9._1;
        const _cont_param$5 = _State_9._0;
        if (_cont_param$5.$tag === 1) {
          const _Ok = _cont_param$5;
          const _value = _Ok._0;
          if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
          }
        } else {
          const _Err = _cont_param$5;
          const _thrown = _Err._0;
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_thrown, "code");
          const _p$4 = "EEXIST";
          const _p$5 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$5, _p$4);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$5)) {
            const _bind$22 = _M0FP46vectie8moonproj7browser4host6reject(_thrown);
            let _tmp$6;
            if (_bind$22.$tag === 1) {
              const _ok = _bind$22;
              _tmp$6 = _ok._0;
            } else {
              return _bind$22;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
          }
        }
        const _bind$22 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "lstat"), [directory$2]), (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$23 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1455(new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__8(_cont_param$6, root$9, handoff$6, bytes$9, canonical_root$5, ref_value$3, directory$2, _$8, _bind$21, _bind$20, _cont$9, _err_cont$9));
            let _tmp$5;
            if (_bind$23.$tag === 1) {
              const _ok = _bind$23;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$23;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$9(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$5;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$5 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10568State__8(_payload, root$9, handoff$6, bytes$9, canonical_root$5, ref_value$3, directory$2, _$8, _bind$21, _bind$20, _cont$9, _err_cont$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 10: {
        const _State_10 = _state$2;
        const _err_cont$10 = _State_10._5;
        const _cont$10 = _State_10._4;
        const bytes$10 = _State_10._3;
        const handoff$7 = _State_10._2;
        const root$10 = _State_10._1;
        const _cont_param$6 = _State_10._0;
        const _p$4 = "inputs";
        const _p$5 = "inputs/local-evidence";
        const _bind$23 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$4, _p$5]));
        const _bind$24 = _bind$23.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569_2afor__5(0, root$10, handoff$7, bytes$10, _cont_param$6, _bind$23, _bind$24, _cont$10, _err_cont$10);
        continue _L;
      }
      case 11: {
        const _State_11 = _state$2;
        const _err_cont$11 = _State_11._5;
        const _cont$11 = _State_11._4;
        const bytes$11 = _State_11._3;
        const handoff$8 = _State_11._2;
        const root$11 = _State_11._1;
        const _cont_param$7 = _State_11._0;
        const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_cont_param$7, "isDirectory", []));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$6)) {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$7 = "Evidence run directory must not be a symlink";
          const _bind$25 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [_p$7]));
          let _tmp$8;
          if (_bind$25.$tag === 1) {
            const _ok = _bind$25;
            _tmp$8 = _ok._0;
          } else {
            return _bind$25;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$8));
        }
        const _bind$25 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "realpath"), [root$11]), (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$26 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1455(new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569State__10(_cont_param$8, root$11, handoff$8, bytes$11, _cont$11, _err_cont$11));
            let _tmp$7;
            if (_bind$26.$tag === 1) {
              const _ok = _bind$26;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$26;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$11(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$11(_err);
        }, _err_cont$11);
        let _tmp$7;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$7 = _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569State__10(_payload, root$11, handoff$8, bytes$11, _cont$11, _err_cont$11);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_12 = _state$2;
        const _err_cont$12 = _State_12._5;
        const _cont$12 = _State_12._4;
        const bytes$12 = _State_12._3;
        const handoff$9 = _State_12._2;
        const root$12 = _State_12._1;
        const _bind$26 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "lstat"), [root$12]), (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$27 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1455(new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569State__11(_cont_param$8, root$12, handoff$9, bytes$12, _cont$12, _err_cont$12));
            let _tmp$9;
            if (_bind$27.$tag === 1) {
              const _ok = _bind$27;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$27;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$10 = _tmp$9;
            if (_tmp$10.$tag === 1) {
              const _Some = _tmp$10;
              const _payload = _Some._0;
              _cont$12(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$12(_err);
        }, _err_cont$12);
        let _tmp$9;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$9 = _ok._0;
        } else {
          return _bind$26;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569State__11(_payload, root$12, handoff$9, bytes$12, _cont$12, _err_cont$12);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN17persist__evidenceS1456(root, handoff, bytes) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "source"), "local_evidence"));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
    }
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "mkdir"), [root, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }, { _0: "mode", _1: 448 }], 2))]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1455(new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569State__12(_cont_param, root, handoff, bytes, _cont, _err_cont));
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
      return _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1455(new _M0DTP46vectie8moonproj7browser17deliverable__host146_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidenceL5StateS10569State__12(_payload, root, handoff, bytes, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}
function _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1457(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const settings = _State_0._3;
      const provider = _State_0._2;
      const handoff = _State_0._1;
      const _cont_param = _State_0._0;
      const arguments$$ = [handoff, _cont_param, provider];
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "verifyApproval"), arguments$$));
      let review;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        review = _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "settings", _1: settings }, { _0: "review", _1: review }], 2))));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._6;
      const _cont = _State_1._5;
      const provider = _State_1._4;
      const handoff = _State_1._3;
      const root_for = _State_1._2;
      const read_operator_json = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_cont_param, "deliverable_review_file"));
        return _M0FP46vectie8moonproj7browser4host8fallback(_p$2, () => {
          const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "isAbsolute", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "deliverable_review_file")]));
          return _p$3;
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
        const _p$2 = "Configure an exact deliverable_review_file before native execution";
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
      const _p$2 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "workspace_root"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "source"), "workspace_root"));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$2, () => {
        const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "model_selector"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "source"), "model_selector"));
        return _p$3;
      }))) {
        const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$3 = "Configured workspace or model differs from this reviewed scope";
        const _bind$4 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$3]));
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "relative", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "workspace_root"), _M0FP46vectie8moonproj7browser4host6invoke(root_for, [_M0FP46vectie8moonproj7browser4host4prop(handoff, "id")])]));
      let relative;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        relative = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(relative);
        return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$3, () => {
          const _p$4 = "..";
          return _M0FP46vectie8moonproj7browser4host4call(relative, "startsWith", [_p$4]);
        }), () => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "isAbsolute", [relative]));
      });
      let _tmp$4;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$4 = _ok._0;
      } else {
        return _bind$5;
      }
      if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$4)) {
        const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$3 = "Deliverable data must be beneath the approved workspace so agents can read prerequisite outputs";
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
      const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(read_operator_json, [_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "deliverable_review_file")]), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$7 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1457(new _M0DTP46vectie8moonproj7browser17deliverable__host157_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapprovalL5StateS12608State__0(_cont_param$2, handoff, provider, _cont_param));
          let _tmp$5;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$5 = _ok._0;
          } else {
            const _err$2 = _bind$7;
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host157_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapprovalL5StateS12608State__0(_payload, handoff, provider, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1458(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const ref_value = _State_0._5;
        const digest = _State_0._4;
        const catalog = _State_0._3;
        const evaluated_at = _State_0._2;
        const handoff = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "graph"), "items");
          const _p$2 = (item) => {
            const _tmp$4 = { _0: "work_item_id", _1: _M0FP46vectie8moonproj7browser4host4prop(item, "work_item_id") };
            const _tmp$5 = { _0: "operation_ref", _1: _M0FP46vectie8moonproj7browser4host4prop(item, "operation") };
            const _p$3 = "moonclaw-agent-goal-v1";
            return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "adapter_id", _1: _p$3 }, { _0: "input_schema_ref", _1: _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(item, "input_contracts"), 0) }, { _0: "output_schema_ref", _1: _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(item, "output_contracts"), 0) }, { _0: "authority", _1: _M0FP46vectie8moonproj7browser4host4prop(item, "requested_authority") }, { _0: "claim_ceiling", _1: _M0FP46vectie8moonproj7browser4host4prop(item, "required_claim") }, { _0: "review_required", _1: true }], 8));
          };
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "map", [_p$2]);
        });
        let expected;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          expected = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "contract_id");
          const _p$2 = "moonflow.graph-capability-report.v1";
          const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$2);
          return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$3, () => {
            const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "graph_id"), _M0FP46vectie8moonproj7browser4host4prop(handoff, "id"));
            return _p$4;
          }), () => {
            const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "catalog_id"), _M0FP46vectie8moonproj7browser4host4prop(catalog, "catalog_id"));
            return _p$4;
          }), () => {
            const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "accepted"), true);
            return _p$4;
          }), () => {
            const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "bindings")]));
            return _p$4;
          }), () => {
            const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "bindings"), "length"), _M0FP46vectie8moonproj7browser4host4prop(expected, "length"));
            return _p$4;
          }), () => {
            const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
            const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "bindings");
            const _p$4 = (binding) => _M0FP46vectie8moonproj7browser4host4prop(binding, "work_item_id");
            const _p$5 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4make(_tmp$4, [_M0FP46vectie8moonproj7browser4host4call(_tmp$5, "map", [_p$4])]), "size"), _M0FP46vectie8moonproj7browser4host4prop(expected, "length"));
            return _p$5;
          }), () => {
            const _p$4 = (binding) => {
              const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "bindings");
              const _p$5 = (b) => {
                const _p$6 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(b, "work_item_id"), _M0FP46vectie8moonproj7browser4host4prop(binding, "work_item_id"));
                return _p$6;
              };
              const actual = _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "find", [_p$5]);
              const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(actual);
              return _M0FP46vectie8moonproj7browser4host8fallback(_p$6, () => {
                const _tmp$5 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "keys", [binding]);
                const _p$7 = (key) => {
                  const _p$8 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6lookup(actual, key), _M0FP46vectie8moonproj7browser4host6lookup(binding, key));
                  return _p$8;
                };
                return _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "some", [_p$7]);
              });
            };
            return _M0FP46vectie8moonproj7browser4host4call(expected, "some", [_p$4]);
          });
        });
        let _tmp$3;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$3 = _ok._0;
        } else {
          return _bind$4;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$3)) {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$2 = "Current capability catalog does not validate the exact reviewed graph and authority";
          const _bind$5 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$2]));
          let _tmp$5;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$5 = _ok._0;
          } else {
            return _bind$5;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "catalog", _1: catalog }, { _0: "ref", _1: ref_value }, { _0: "digest", _1: digest }, { _0: "evaluated_at", _1: evaluated_at }], 4))));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._10;
        const _cont = _State_1._9;
        const ref_value$2 = _State_1._8;
        const digest$2 = _State_1._7;
        const catalog$2 = _State_1._6;
        const evaluated_at$2 = _State_1._5;
        const settings = _State_1._4;
        const handoff$2 = _State_1._3;
        const root = _State_1._2;
        const run_moonflow = _State_1._1;
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(settings, "moonflow_binary");
          const _p$2 = "validate-work-graph-capabilities";
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$3 = "flow/work-graph.json";
          return _M0FP46vectie8moonproj7browser4host6invoke(run_moonflow, [_tmp$4, _M0FP46vectie8moonproj7browser4host8sequence([_p$2, _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "join", [root, _p$3]), _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "join", [root, ref_value$2]), evaluated_at$2])]);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1458(new _M0DTP46vectie8moonproj7browser17deliverable__host177_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshotL5StateS12928State__0(_cont_param$2, handoff$2, evaluated_at$2, catalog$2, digest$2, ref_value$2));
            let _tmp$4;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$4 = _ok._0;
            } else {
              const _err$2 = _bind$6;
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host177_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshotL5StateS12928State__0(_payload, handoff$2, evaluated_at$2, catalog$2, digest$2, ref_value$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const evaluated_at$3 = _State_2._5;
        const settings$2 = _State_2._4;
        const handoff$3 = _State_2._3;
        const root$2 = _State_2._2;
        const run_moonflow$2 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha"), [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "json"), [_cont_param$2])]));
        let digest$3;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          digest$3 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = `flow/catalogs/${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(digest$3, "slice", [7]))}.json`;
          return _p$2;
        });
        let ref_value$3;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          ref_value$3 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host9immutable(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "join", [root$2, ref_value$3]), _cont_param$2), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1458(new _M0DTP46vectie8moonproj7browser17deliverable__host177_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshotL5StateS12928State__1(_cont_param$3, run_moonflow$2, root$2, handoff$3, settings$2, evaluated_at$3, _cont_param$2, digest$3, ref_value$3, _cont$2, _err_cont$2));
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
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host177_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshotL5StateS12928State__1(_payload, run_moonflow$2, root$2, handoff$3, settings$2, evaluated_at$3, _cont_param$2, digest$3, ref_value$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1459(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._7;
        const _cont = _$42$for_1._6;
        const _bind$3 = _$42$for_1._5;
        const _bind$4 = _$42$for_1._4;
        const intent = _$42$for_1._3;
        const handoff = _$42$for_1._2;
        const root = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$3) {
          const task = _bind$4[_];
          const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(task, "request_id"), () => {
            const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(intent, "before_request_ids"), "includes", [_M0FP46vectie8moonproj7browser4host4prop(task, "request_id")]));
            return _p$2;
          }));
          let _tmp$3;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$3 = _ok._0;
          } else {
            return _bind$5;
          }
          if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$3)) {
            const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => {
              const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
              const _p$2 = `.moonsuite/products/moonflow/runs/${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(handoff, "id"))}/dispatch/${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(task, "request_id"))}.request.json`;
              return _M0FP46vectie8moonproj7browser17deliverable__host10read__json(_M0FP46vectie8moonproj7browser4host4call(_tmp$4, "join", [root, _p$2]), _M0FP46vectie8moonproj7browser4host5undef());
            }, (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$7 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1459(new _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__4(_cont_param, root, handoff, intent, task, _, _bind$4, _bind$3, _cont, _err_cont));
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
            let _tmp$4;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$4 = _ok._0;
            } else {
              return _bind$6;
            }
            const _tmp$5 = _tmp$4;
            if (_tmp$5.$tag === 1) {
              const _Some = _tmp$5;
              const _payload = _Some._0;
              _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__4(_payload, root, handoff, intent, task, _, _bind$4, _bind$3, _cont, _err_cont);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          } else {
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__2(undefined, root, handoff, intent, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__0(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const _bind$5 = _State_2._6;
        const _bind$6 = _State_2._5;
        const _$2 = _State_2._4;
        const intent$2 = _State_2._3;
        const handoff$2 = _State_2._2;
        const root$2 = _State_2._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13469_2afor__1(_$2 + 1 | 0, root$2, handoff$2, intent$2, _bind$6, _bind$5, _cont$2, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._8;
        const _cont$3 = _State_3._7;
        const _bind$7 = _State_3._6;
        const _bind$8 = _State_3._5;
        const _$3 = _State_3._4;
        const intent$3 = _State_3._3;
        const handoff$3 = _State_3._2;
        const root$3 = _State_3._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__2(undefined, root$3, handoff$3, intent$3, _$3, _bind$8, _bind$7, _cont$3, _err_cont$3);
        continue _L;
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._9;
        const _cont$4 = _State_4._8;
        const _bind$9 = _State_4._7;
        const _bind$10 = _State_4._6;
        const _$4 = _State_4._5;
        const task = _State_4._4;
        const intent$4 = _State_4._3;
        const handoff$4 = _State_4._2;
        const root$4 = _State_4._1;
        const _cont_param = _State_4._0;
        const _p$2 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "created_at"), _M0FP46vectie8moonproj7browser4host4prop(intent$4, "evaluated_at"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$3 = "Prepared request does not match its catalog evaluation";
          const _bind$11 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$3]));
          let _tmp$4;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$4 = _ok._0;
          } else {
            return _bind$11;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
        }
        const _bind$11 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$3 = "runtime/catalogs";
          const _p$4 = `${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(task, "request_id"))}.json`;
          return _M0FP46vectie8moonproj7browser17deliverable__host9immutable(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "join", [root$4, _p$3, _p$4]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "request_id", _1: _M0FP46vectie8moonproj7browser4host4prop(task, "request_id") }, { _0: "catalog_ref", _1: _M0FP46vectie8moonproj7browser4host4prop(intent$4, "catalog_ref") }, { _0: "catalog_digest", _1: _M0FP46vectie8moonproj7browser4host4prop(intent$4, "catalog_digest") }, { _0: "evaluated_at", _1: _M0FP46vectie8moonproj7browser4host4prop(intent$4, "evaluated_at") }], 4)));
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1459(new _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__3(_cont_param$2, root$4, handoff$4, intent$4, _$4, _bind$10, _bind$9, _cont$4, _err_cont$4));
            let _tmp$3;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$12;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$3;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$3 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__3(_payload, root$4, handoff$4, intent$4, _$4, _bind$10, _bind$9, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._5;
        const _cont$5 = _State_5._4;
        const intent$5 = _State_5._3;
        const handoff$5 = _State_5._2;
        const root$5 = _State_5._1;
        const _cont_param$2 = _State_5._0;
        const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$2);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "projectDeliverable"), [handoff$5, _cont_param$2]), "tasks"));
        const _bind$13 = _bind$12.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13469_2afor__1(0, root$5, handoff$5, intent$5, _bind$12, _bind$13, _cont$5, _err_cont$5);
        continue _L;
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._6;
        const _cont$6 = _State_6._5;
        const intent$6 = _State_6._4;
        const handoff$6 = _State_6._3;
        const root$6 = _State_6._2;
        const projection = _State_6._1;
        const _cont_param$3 = _State_6._0;
        const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha"), [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "json"), [_cont_param$3])]), _M0FP46vectie8moonproj7browser4host4prop(intent$6, "catalog_digest"));
          return _p$4;
        });
        let _tmp$5;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$5 = _ok._0;
        } else {
          return _bind$14;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$5)) {
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$4 = "Preparation catalog bytes changed";
          const _bind$15 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$6, [_p$4]));
          let _tmp$7;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$7 = _ok._0;
          } else {
            return _bind$15;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$7));
        }
        const _bind$15 = _M0FP46vectie8moonproj7browser4host4wait(() => projection(_M0FP46vectie8moonproj7browser4host4prop(handoff$6, "id")), (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1459(new _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__5(_cont_param$4, root$6, handoff$6, intent$6, _cont$6, _err_cont$6));
            let _tmp$6;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$6 = _ok._0;
            } else {
              const _err$2 = _bind$16;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$7 = _tmp$6;
            if (_tmp$7.$tag === 1) {
              const _Some = _tmp$7;
              const _payload = _Some._0;
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$6;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$6 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$7 = _tmp$6;
        if (_tmp$7.$tag === 1) {
          const _Some = _tmp$7;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__5(_payload, root$6, handoff$6, intent$6, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._5;
        const _cont$7 = _State_7._4;
        const handoff$7 = _State_7._3;
        const root$7 = _State_7._2;
        const projection$2 = _State_7._1;
        const _cont_param$4 = _State_7._0;
        const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$4);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$4)) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _bind$16 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$5 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$4, "run_id"), _M0FP46vectie8moonproj7browser4host4prop(handoff$7, "id"));
          return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$5, () => {
            const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "artifactRef"), [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$4, "catalog_ref")]));
            return _p$6;
          }), () => {
            const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$4, "before_request_ids")]));
            return _p$6;
          });
        });
        let _tmp$8;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$8 = _ok._0;
        } else {
          return _bind$16;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$8)) {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$5 = "Preparation catalog identity changed";
          const _bind$17 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$9, [_p$5]));
          let _tmp$10;
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _tmp$10 = _ok._0;
          } else {
            return _bind$17;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$10));
        }
        const _bind$17 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host10read__json(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "join", [root$7, _M0FP46vectie8moonproj7browser4host4prop(_cont_param$4, "catalog_ref")]), _M0FP46vectie8moonproj7browser4host5undef()), (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$18 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1459(new _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__6(_cont_param$5, projection$2, root$7, handoff$7, _cont_param$4, _cont$7, _err_cont$7));
            let _tmp$9;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$18;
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
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$9 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__6(_payload, projection$2, root$7, handoff$7, _cont_param$4, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1460(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._5;
        const _arg$2 = _State_0._4;
        const _arg$3 = _State_0._3;
        const _arg$4 = _State_0._2;
        const result_value = _State_0._1;
        const _cont_param = _State_0._0;
        const arguments$$ = [_cont_param];
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("Boolean"), arguments$$));
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5merge([_arg$4, result_value, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_arg, _arg$2, _arg$3, { _0: "assembled", _1: _tmp$3 }], 4))])));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const result_value$2 = _State_1._4;
        const handoff = _State_1._3;
        const id = _State_1._2;
        const root_for = _State_1._1;
        const _arg$5 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        const _arg$6 = { _0: "execution_digest", _1: _M0FP46vectie8moonproj7browser4host4prop(handoff, "execution_digest") };
        const _arg$7 = { _0: "source", _1: _M0FP46vectie8moonproj7browser4host4prop(handoff, "source") };
        const _arg$8 = { _0: "graph", _1: _M0FP46vectie8moonproj7browser4host4prop(handoff, "graph") };
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host6invoke(root_for, [id]);
          const _p$2 = "assembly.json";
          return _M0FP46vectie8moonproj7browser17deliverable__host10read__json(_M0FP46vectie8moonproj7browser4host4call(_tmp$4, "join", [_tmp$5, _p$2]), true);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1460(new _M0DTP46vectie8moonproj7browser17deliverable__host207_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estateL5StateS14498State__0(_cont_param$2, result_value$2, _arg$5, _arg$8, _arg$7, _arg$6));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host207_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estateL5StateS14498State__0(_payload, result_value$2, _arg$5, _arg$8, _arg$7, _arg$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const handoff$2 = _State_2._4;
        const id$2 = _State_2._3;
        const evidence_bytes = _State_2._2;
        const root_for$2 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const arguments$2 = [handoff$2, _cont_param$2];
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "projectDeliverable"), arguments$2));
        let result_value$3;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          result_value$3 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => evidence_bytes(_M0FP46vectie8moonproj7browser4host6invoke(root_for$2, [id$2]), handoff$2), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1460(new _M0DTP46vectie8moonproj7browser17deliverable__host207_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estateL5StateS14498State__1(_cont_param$3, root_for$2, id$2, handoff$2, result_value$3, _cont$2, _err_cont$2));
            let _tmp$6;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$6 = _ok._0;
            } else {
              const _err$2 = _bind$7;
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
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$6 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$7 = _tmp$6;
        if (_tmp$7.$tag === 1) {
          const _Some = _tmp$7;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host207_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estateL5StateS14498State__1(_payload, root_for$2, id$2, handoff$2, result_value$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const id$3 = _State_3._4;
        const evidence_bytes$2 = _State_3._3;
        const projection = _State_3._2;
        const root_for$3 = _State_3._1;
        const _cont_param$3 = _State_3._0;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => projection(id$3), (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1460(new _M0DTP46vectie8moonproj7browser17deliverable__host207_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estateL5StateS14498State__2(_cont_param$4, root_for$3, evidence_bytes$2, id$3, _cont_param$3, _cont$3, _err_cont$3));
            let _tmp$8;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$8 = _ok._0;
            } else {
              const _err$2 = _bind$8;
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
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$8 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host207_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estateL5StateS14498State__2(_payload, root_for$3, evidence_bytes$2, id$3, _cont_param$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1461(_state) {
  const _State_0 = _state;
  const result_value = _State_0._1;
  const _cont_param = _State_0._0;
  _M0FP46vectie8moonproj7browser4host4call(result_value, "push", [_cont_param]);
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
}
function _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1462(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const result_value = _State_0._1;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(result_value));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._6;
        const _cont = _$42$for_1._5;
        const _bind$3 = _$42$for_1._4;
        const _bind$4 = _$42$for_1._3;
        const result_value$2 = _$42$for_1._2;
        const state = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$3) {
          const entry = _bind$4[_];
          const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4call(entry, "isDirectory", []), () => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
            const _p$2 = "^deliverable-[a-f0-9]{24}$";
            const _p$3 = "";
            return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$2, _p$3]), "test", [_M0FP46vectie8moonproj7browser4host4prop(entry, "name")]);
          }));
          let _tmp$3;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$3 = _ok._0;
          } else {
            return _bind$5;
          }
          if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$3)) {
            const _bind$6 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
              const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => state(_M0FP46vectie8moonproj7browser4host4prop(entry, "name")), (_cont_param) => {
                let _err;
                _L$2: {
                  const _bind$8 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1461(new _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15258State__0(_cont_param, result_value$2));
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
                return _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1461(new _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15258State__0(_payload, result_value$2));
              } else {
                return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
              }
            }, (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$7 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1462(new _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__3(_cont_param, state, result_value$2, entry, _, _bind$4, _bind$3, _cont, _err_cont));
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
              _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__3(_payload, state, result_value$2, entry, _, _bind$4, _bind$3, _cont, _err_cont);
              continue _L;
            }
          } else {
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__2(undefined, state, result_value$2, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__0(undefined, result_value$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const _bind$5 = _State_2._5;
        const _bind$6 = _State_2._4;
        const _$2 = _State_2._3;
        const result_value$3 = _State_2._2;
        const state$2 = _State_2._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15179_2afor__1(_$2 + 1 | 0, state$2, result_value$3, _bind$6, _bind$5, _cont$2, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._8;
        const _cont$3 = _State_3._7;
        const _bind$7 = _State_3._6;
        const _bind$8 = _State_3._5;
        const _$3 = _State_3._4;
        const entry = _State_3._3;
        const result_value$4 = _State_3._2;
        const state$3 = _State_3._1;
        const _cont_param = _State_3._0;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _value = _Ok._0;
          if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
          } else {
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__2(undefined, state$3, result_value$4, _$3, _bind$8, _bind$7, _cont$3, _err_cont$3);
            continue _L;
          }
        } else {
          const _Err = _cont_param;
          const _thrown = _Err._0;
          const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$3 = { _0: "id", _1: _M0FP46vectie8moonproj7browser4host4prop(entry, "name") };
            const _p$2 = "verification_blocked";
            return _M0FP46vectie8moonproj7browser4host4call(result_value$4, "push", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "status", _1: _p$2 }, { _0: "blocker", _1: _M0FP46vectie8moonproj7browser4host4prop(_thrown, "message") }], 3))]);
          });
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__2(undefined, state$3, result_value$4, _$3, _bind$8, _bind$7, _cont$3, _err_cont$3);
          continue _L;
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._4;
        const _cont$4 = _State_4._3;
        const result_value$5 = _State_4._2;
        const state$4 = _State_4._1;
        const _cont_param$2 = _State_4._0;
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7entries(_cont_param$2);
        const _bind$10 = _bind$9.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15179_2afor__1(0, state$4, result_value$5, _bind$9, _bind$10, _cont$4, _err_cont$4);
        continue _L;
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._4;
        const _cont$5 = _State_5._3;
        const state$5 = _State_5._2;
        const base = _State_5._1;
        const result_value$6 = _M0FP46vectie8moonproj7browser4host8sequence([]);
        const _bind$11 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "readdir"), [base, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "withFileTypes", _1: true }], 1))]), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1462(new _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__4(_cont_param$3, state$5, result_value$6, _cont$5, _err_cont$5));
            let _tmp$3;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$12;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$3;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$3 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__4(_payload, state$5, result_value$6, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1463(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const refreshed = _State_0._1;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(refreshed));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const refreshed$2 = _State_1._3;
        const fresh = _State_1._2;
        const root = _State_1._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$2 = "flow/capability-catalog.json";
          return _M0FP46vectie8moonproj7browser17deliverable__host12atomic__json(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "join", [root, _p$2]), _M0FP46vectie8moonproj7browser4host4prop(fresh, "catalog"));
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1463(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__0(_cont_param, refreshed$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__0(_payload, refreshed$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const record = _State_2._5;
        const refreshed$3 = _State_2._4;
        const fresh$2 = _State_2._3;
        const invocation_catalog_file = _State_2._2;
        const root$2 = _State_2._1;
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host12atomic__json(invocation_catalog_file, record), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1463(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__1(_cont_param, root$2, fresh$2, refreshed$3, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__1(_payload, root$2, fresh$2, refreshed$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._8;
        const _cont$3 = _State_3._7;
        const record$2 = _State_3._6;
        const refreshed$4 = _State_3._5;
        const fresh$3 = _State_3._4;
        const invocation_catalog_file$2 = _State_3._3;
        const invocation_file = _State_3._2;
        const root$3 = _State_3._1;
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host12atomic__json(invocation_file, refreshed$4), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1463(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__2(_cont_param, root$3, invocation_catalog_file$2, fresh$3, refreshed$4, record$2, _cont$3, _err_cont$3));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__2(_payload, root$3, invocation_catalog_file$2, fresh$3, refreshed$4, record$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._10;
        const _cont$4 = _State_4._9;
        const record$3 = _State_4._8;
        const key = _State_4._7;
        const refreshed$5 = _State_4._6;
        const fresh$4 = _State_4._5;
        const catalog_snapshots = _State_4._4;
        const invocation_catalog_file$3 = _State_4._3;
        const invocation_file$2 = _State_4._2;
        const root$4 = _State_4._1;
        const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$2 = `${_M0FP46vectie8moonproj7browser4host6string(key)}.json`;
          return _M0FP46vectie8moonproj7browser17deliverable__host9immutable(_M0FP46vectie8moonproj7browser4host4call(_tmp$9, "join", [catalog_snapshots, _p$2]), record$3);
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1463(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__3(_cont_param, root$4, invocation_file$2, invocation_catalog_file$3, fresh$4, refreshed$5, record$3, _cont$4, _err_cont$4));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__3(_payload, root$4, invocation_file$2, invocation_catalog_file$3, fresh$4, refreshed$5, record$3, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._9;
        const _cont$5 = _State_5._8;
        const unsent = _State_5._7;
        const catalog_snapshots$2 = _State_5._6;
        const invocation_snapshots = _State_5._5;
        const invocation_catalog_file$4 = _State_5._4;
        const invocation_file$3 = _State_5._3;
        const task = _State_5._2;
        const root$5 = _State_5._1;
        const _cont_param = _State_5._0;
        const refreshed$6 = _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), unsent, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "evaluated_at", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "evaluated_at") }, { _0: "recorded_at", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "evaluated_at") }], 2))]);
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha"), [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "json"), [refreshed$6])]), "slice", [7]));
        let key$2;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          key$2 = _ok._0;
        } else {
          return _bind$7;
        }
        const record$4 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "request_id", _1: _M0FP46vectie8moonproj7browser4host4prop(task, "request_id") }, { _0: "catalog_ref", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "ref") }, { _0: "catalog_digest", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "digest") }, { _0: "evaluated_at", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "evaluated_at") }], 4));
        const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$2 = `${_M0FP46vectie8moonproj7browser4host6string(key$2)}.json`;
          return _M0FP46vectie8moonproj7browser17deliverable__host9immutable(_M0FP46vectie8moonproj7browser4host4call(_tmp$11, "join", [invocation_snapshots, _p$2]), refreshed$6);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1463(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__4(_cont_param$2, root$5, invocation_file$3, invocation_catalog_file$4, catalog_snapshots$2, _cont_param, refreshed$6, key$2, record$4, _cont$5, _err_cont$5));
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
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__4(_payload, root$5, invocation_file$3, invocation_catalog_file$4, catalog_snapshots$2, _cont_param, refreshed$6, key$2, record$4, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$2 = "Unsupported deliverable action";
        const _bind$3 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$2]));
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
      }
      case 1: {
        const _State_1 = _state$2;
        const final_handoff = _State_1._2;
        const state = _State_1._1;
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => state(_M0FP46vectie8moonproj7browser4host4prop(final_handoff, "id")));
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont = _State_2._5;
        const _cont = _State_2._4;
        const final_handoff$2 = _State_2._3;
        const state$2 = _State_2._2;
        const persist = _State_2._1;
        const _cont_param = _State_2._0;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_cont_param)) {
          const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "verifyDeliverable"), [_cont_param]));
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => persist(_M0FP46vectie8moonproj7browser4host8fallback(_cont_param, () => final_handoff$2)), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__1(_cont_param$2, state$2, final_handoff$2));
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
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__1(_payload, state$2, final_handoff$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$2 = _State_3._6;
        const _cont$2 = _State_3._5;
        const final_root = _State_3._4;
        const final_handoff$3 = _State_3._3;
        const state$3 = _State_3._2;
        const persist$2 = _State_3._1;
        const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$3 = "handoff.json";
          return _M0FP46vectie8moonproj7browser17deliverable__host10read__json(_M0FP46vectie8moonproj7browser4host4call(_tmp$8, "join", [final_root, _p$3]), true);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__2(_cont_param$2, persist$2, state$3, final_handoff$3, _cont$2, _err_cont$2));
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
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__2(_payload, persist$2, state$3, final_handoff$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$3 = _State_4._6;
        const _cont$3 = _State_4._5;
        const final_root$2 = _State_4._4;
        const final_handoff$4 = _State_4._3;
        const state$4 = _State_4._2;
        const persist$3 = _State_4._1;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$3 = "inputs/retained-outputs.json";
          return _M0FP46vectie8moonproj7browser17deliverable__host9immutable(_M0FP46vectie8moonproj7browser4host4call(_tmp$10, "join", [final_root$2, _p$3]), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(final_handoff$4, "source"), "rework"));
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__3(_cont_param$2, persist$3, state$4, final_handoff$4, final_root$2, _cont$3, _err_cont$3));
            let _tmp$10;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$10 = _ok._0;
            } else {
              const _err$2 = _bind$8;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$11 = _tmp$10;
            if (_tmp$11.$tag === 1) {
              const _Some = _tmp$11;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__3(_payload, persist$3, state$4, final_handoff$4, final_root$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _$42$for_5 = _state$2;
        const _err_cont$4 = _$42$for_5._9;
        const _cont$4 = _$42$for_5._8;
        const _bind$8 = _$42$for_5._7;
        const _bind$9 = _$42$for_5._6;
        const final_root$3 = _$42$for_5._5;
        const final_handoff$5 = _$42$for_5._4;
        const carried_bytes = _$42$for_5._3;
        const state$5 = _$42$for_5._2;
        const persist$4 = _$42$for_5._1;
        const _ = _$42$for_5._0;
        if (_ < _bind$8) {
          const record = _bind$9[_];
          const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host9immutable(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "join", [final_root$3, _M0FP46vectie8moonproj7browser4host4prop(record, "artifact_ref")]), _M0FP46vectie8moonproj7browser4host4call(carried_bytes, "get", [_M0FP46vectie8moonproj7browser4host4prop(record, "artifact_ref")])), (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$11 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__6(_cont_param$2, persist$4, state$5, carried_bytes, final_handoff$5, final_root$3, _, _bind$9, _bind$8, _cont$4, _err_cont$4));
              let _tmp$12;
              if (_bind$11.$tag === 1) {
                const _ok = _bind$11;
                _tmp$12 = _ok._0;
              } else {
                const _err$2 = _bind$11;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$13 = _tmp$12;
              if (_tmp$13.$tag === 1) {
                const _Some = _tmp$13;
                const _payload = _Some._0;
                _cont$4(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$4(_err);
          }, _err_cont$4);
          let _tmp$12;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$12 = _ok._0;
          } else {
            return _bind$10;
          }
          const _tmp$13 = _tmp$12;
          if (_tmp$13.$tag === 1) {
            const _Some = _tmp$13;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__6(_payload, persist$4, state$5, carried_bytes, final_handoff$5, final_root$3, _, _bind$9, _bind$8, _cont$4, _err_cont$4);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__4(undefined, persist$4, state$5, final_handoff$5, final_root$3, _cont$4, _err_cont$4);
          continue _L;
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$5 = _State_6._10;
        const _cont$5 = _State_6._9;
        const _bind$10 = _State_6._8;
        const _bind$11 = _State_6._7;
        const _$2 = _State_6._6;
        const final_root$4 = _State_6._5;
        const final_handoff$6 = _State_6._4;
        const carried_bytes$2 = _State_6._3;
        const state$6 = _State_6._2;
        const persist$5 = _State_6._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049_2afor__5(_$2 + 1 | 0, persist$5, state$6, carried_bytes$2, final_handoff$6, final_root$4, _bind$11, _bind$10, _cont$5, _err_cont$5);
        continue _L;
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$6 = _State_7._8;
        const _cont$6 = _State_7._7;
        const final_root$5 = _State_7._6;
        const final_handoff$7 = _State_7._5;
        const carried_bytes$3 = _State_7._4;
        const records = _State_7._3;
        const state$7 = _State_7._2;
        const persist$6 = _State_7._1;
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7entries(records);
        const _bind$13 = _bind$12.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049_2afor__5(0, persist$6, state$7, carried_bytes$3, final_handoff$7, final_root$5, _bind$12, _bind$13, _cont$6, _err_cont$6);
        continue _L;
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$7 = _State_8._9;
        const _cont$7 = _State_8._8;
        const source_plan = _State_8._7;
        const final_root$6 = _State_8._6;
        const final_handoff$8 = _State_8._5;
        const carried_bytes$4 = _State_8._4;
        const records$2 = _State_8._3;
        const state$8 = _State_8._2;
        const persist$7 = _State_8._1;
        const _bind$14 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$3 = "source-plan.json";
          return _M0FP46vectie8moonproj7browser17deliverable__host9immutable(_M0FP46vectie8moonproj7browser4host4call(_tmp$12, "join", [final_root$6, _p$3]), source_plan);
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__7(_cont_param$2, persist$7, state$8, records$2, carried_bytes$4, final_handoff$8, final_root$6, _cont$7, _err_cont$7));
            let _tmp$12;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$12 = _ok._0;
            } else {
              const _err$2 = _bind$15;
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
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$12 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__7(_payload, persist$7, state$8, records$2, carried_bytes$4, final_handoff$8, final_root$6, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$8 = _State_9._10;
        const _cont$8 = _State_9._9;
        const source_plan$2 = _State_9._8;
        const final_root$7 = _State_9._7;
        const final_handoff$9 = _State_9._6;
        const carried_bytes$5 = _State_9._5;
        const records$3 = _State_9._4;
        const state$9 = _State_9._3;
        const persist_evidence = _State_9._2;
        const persist$8 = _State_9._1;
        const _cont_param$2 = _State_9._0;
        const pending_item = persist_evidence(final_root$7, final_handoff$9, _cont_param$2);
        const _bind$15 = _M0FP46vectie8moonproj7browser4host4wait(() => pending_item, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__8(_cont_param$3, persist$8, state$9, records$3, carried_bytes$5, final_handoff$9, final_root$7, source_plan$2, _cont$8, _err_cont$8));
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
              _cont$8(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__8(_payload, persist$8, state$9, records$3, carried_bytes$5, final_handoff$9, final_root$7, source_plan$2, _cont$8, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 10: {
        const _State_10 = _state$2;
        const _err_cont$9 = _State_10._12;
        const _cont$9 = _State_10._11;
        const final_root$8 = _State_10._10;
        const final_handoff$10 = _State_10._9;
        const carried_bytes$6 = _State_10._8;
        const records$4 = _State_10._7;
        const handoff = _State_10._6;
        const root = _State_10._5;
        const state$10 = _State_10._4;
        const persist_evidence$2 = _State_10._3;
        const evidence_bytes = _State_10._2;
        const persist$9 = _State_10._1;
        const _cont_param$3 = _State_10._0;
        const _bind$16 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha"), [_cont_param$3]), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "source"), "plan_digest"));
          return _p$3;
        });
        let _tmp$16;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$16 = _ok._0;
        } else {
          return _bind$16;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$16)) {
          const _tmp$17 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$3 = "Source plan bytes changed";
          const _bind$17 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$17, [_p$3]));
          let _tmp$18;
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _tmp$18 = _ok._0;
          } else {
            return _bind$17;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$18));
        }
        const _bind$17 = _M0FP46vectie8moonproj7browser4host4wait(() => evidence_bytes(root, handoff), (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$18 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__9(_cont_param$4, persist$9, persist_evidence$2, state$10, records$4, carried_bytes$6, final_handoff$10, final_root$8, _cont_param$3, _cont$9, _err_cont$9));
            let _tmp$17;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _tmp$17 = _ok._0;
            } else {
              const _err$2 = _bind$18;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$18 = _tmp$17;
            if (_tmp$18.$tag === 1) {
              const _Some = _tmp$18;
              const _payload = _Some._0;
              _cont$9(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$17;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$17 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$18 = _tmp$17;
        if (_tmp$18.$tag === 1) {
          const _Some = _tmp$18;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__9(_payload, persist$9, persist_evidence$2, state$10, records$4, carried_bytes$6, final_handoff$10, final_root$8, _cont_param$3, _cont$9, _err_cont$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 11: {
        const _State_11 = _state$2;
        const _err_cont$10 = _State_11._13;
        const _cont$10 = _State_11._12;
        const carried_bytes$7 = _State_11._11;
        const records$5 = _State_11._10;
        const retained = _State_11._9;
        const child = _State_11._8;
        const handoff$2 = _State_11._7;
        const root$2 = _State_11._6;
        const state$11 = _State_11._5;
        const persist_evidence$3 = _State_11._4;
        const evidence_bytes$2 = _State_11._3;
        const persist$10 = _State_11._2;
        const root_for = _State_11._1;
        const _bind$18 = _M0FP46vectie8moonproj7browser4host7entries(retained);
        const _bind$19 = _bind$18.length;
        let _tmp$19 = 0;
        while (true) {
          const _$3 = _tmp$19;
          if (_$3 < _bind$19) {
            const output = _bind$18[_$3];
            const _bind$20 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(output, "artifacts"), "entries", []));
            const _bind$21 = _bind$20.length;
            let _tmp$20 = 0;
            while (true) {
              const _$4 = _tmp$20;
              if (_$4 < _bind$21) {
                const element_32360 = _bind$20[_$4];
                const index = _M0FP46vectie8moonproj7browser4host3opt(element_32360, "0");
                const artifact = _M0FP46vectie8moonproj7browser4host3opt(element_32360, "1");
                const _bind$22 = _M0FP46vectie8moonproj7browser4host7checked(() => {
                  const _p$3 = `retained/${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(output, "task"), "task_id"))}/${_M0FP46vectie8moonproj7browser4host6string(index)}-${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "basename", [_M0FP46vectie8moonproj7browser4host4prop(artifact, "ref")]))}`;
                  return _p$3;
                });
                let ref_value;
                if (_bind$22.$tag === 1) {
                  const _ok = _bind$22;
                  ref_value = _ok._0;
                } else {
                  return _bind$22;
                }
                const _bind$23 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(carried_bytes$7, "set", [ref_value, _M0FP46vectie8moonproj7browser4host4prop(artifact, "bytes")]));
                if (_bind$23.$tag === 1) {
                  const _ok = _bind$23;
                  _ok._0;
                } else {
                  return _bind$23;
                }
                const _bind$24 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(records$5, "push", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "task_id", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(output, "task"), "task_id") }, { _0: "name", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(output, "task"), "name") }, { _0: "owner_name", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(output, "task"), "owner_name") }, { _0: "original_ref", _1: _M0FP46vectie8moonproj7browser4host4prop(artifact, "ref") }, { _0: "artifact_ref", _1: ref_value }, { _0: "digest", _1: _M0FP46vectie8moonproj7browser4host4prop(artifact, "digest") }, { _0: "result_id", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(output, "task"), "result_id") }, { _0: "review_id", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(output, "task"), "review_id") }], 8))]));
                if (_bind$24.$tag === 1) {
                  const _ok = _bind$24;
                  _ok._0;
                } else {
                  return _bind$24;
                }
                _tmp$20 = _$4 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$19 = _$3 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$20 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "withCarriedArtifacts"), [child, records$5]));
        let final_handoff$11;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          final_handoff$11 = _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(root_for, [_M0FP46vectie8moonproj7browser4host4prop(final_handoff$11, "id")]));
        let final_root$9;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          final_root$9 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$3 = "source-plan.json";
          return _M0FP46vectie8moonproj7browser17deliverable__host9bytes__at(root$2, _p$3);
        }, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$23 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__10(_cont_param$4, persist$10, evidence_bytes$2, persist_evidence$3, state$11, root$2, handoff$2, records$5, carried_bytes$7, final_handoff$11, final_root$9, _cont$10, _err_cont$10));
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
              _cont$10(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$10(_err);
        }, _err_cont$10);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__10(_payload, persist$10, evidence_bytes$2, persist_evidence$3, state$11, root$2, handoff$2, records$5, carried_bytes$7, final_handoff$11, final_root$9, _cont$10, _err_cont$10);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 12: {
        const _$42$for_12 = _state$2;
        const _err_cont$11 = _$42$for_12._15;
        const _cont$11 = _$42$for_12._14;
        const _bind$23 = _$42$for_12._13;
        const _bind$24 = _$42$for_12._12;
        const carried_bytes$8 = _$42$for_12._11;
        const records$6 = _$42$for_12._10;
        const retained$2 = _$42$for_12._9;
        const child$2 = _$42$for_12._8;
        const handoff$3 = _$42$for_12._7;
        const root$3 = _$42$for_12._6;
        const state$12 = _$42$for_12._5;
        const persist_evidence$4 = _$42$for_12._4;
        const evidence_bytes$3 = _$42$for_12._3;
        const persist$11 = _$42$for_12._2;
        const root_for$2 = _$42$for_12._1;
        const _$3 = _$42$for_12._0;
        if (_$3 < _bind$23) {
          const record = _bind$24[_$3];
          const _bind$25 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host9bytes__at(root$3, _M0FP46vectie8moonproj7browser4host4prop(record, "artifact_ref")), (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$26 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__13(_cont_param$4, root_for$2, persist$11, evidence_bytes$3, persist_evidence$4, state$12, root$3, handoff$3, child$2, retained$2, records$6, carried_bytes$8, record, _$3, _bind$24, _bind$23, _cont$11, _err_cont$11));
              let _tmp$22;
              if (_bind$26.$tag === 1) {
                const _ok = _bind$26;
                _tmp$22 = _ok._0;
              } else {
                const _err$2 = _bind$26;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$23 = _tmp$22;
              if (_tmp$23.$tag === 1) {
                const _Some = _tmp$23;
                const _payload = _Some._0;
                _cont$11(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$11(_err);
          }, _err_cont$11);
          let _tmp$22;
          if (_bind$25.$tag === 1) {
            const _ok = _bind$25;
            _tmp$22 = _ok._0;
          } else {
            return _bind$25;
          }
          const _tmp$23 = _tmp$22;
          if (_tmp$23.$tag === 1) {
            const _Some = _tmp$23;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__13(_payload, root_for$2, persist$11, evidence_bytes$3, persist_evidence$4, state$12, root$3, handoff$3, child$2, retained$2, records$6, carried_bytes$8, record, _$3, _bind$24, _bind$23, _cont$11, _err_cont$11);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__11(undefined, root_for$2, persist$11, evidence_bytes$3, persist_evidence$4, state$12, root$3, handoff$3, child$2, retained$2, records$6, carried_bytes$8, _cont$11, _err_cont$11);
          continue _L;
        }
      }
      case 13: {
        const _State_13 = _state$2;
        const _err_cont$12 = _State_13._17;
        const _cont$12 = _State_13._16;
        const _bind$25 = _State_13._15;
        const _bind$26 = _State_13._14;
        const _$4 = _State_13._13;
        const record = _State_13._12;
        const carried_bytes$9 = _State_13._11;
        const records$7 = _State_13._10;
        const retained$3 = _State_13._9;
        const child$3 = _State_13._8;
        const handoff$4 = _State_13._7;
        const root$4 = _State_13._6;
        const state$13 = _State_13._5;
        const persist_evidence$5 = _State_13._4;
        const evidence_bytes$4 = _State_13._3;
        const persist$12 = _State_13._2;
        const root_for$3 = _State_13._1;
        const _cont_param$4 = _State_13._0;
        const _bind$27 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha"), [_cont_param$4]), _M0FP46vectie8moonproj7browser4host4prop(record, "digest"));
          return _p$3;
        });
        let _tmp$22;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$22 = _ok._0;
        } else {
          return _bind$27;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$22)) {
          const _tmp$23 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$3 = "Retained output changed";
          const _bind$28 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$23, [_p$3]));
          let _tmp$24;
          if (_bind$28.$tag === 1) {
            const _ok = _bind$28;
            _tmp$24 = _ok._0;
          } else {
            return _bind$28;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$24));
        }
        const _bind$28 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(records$7, "push", [record]));
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        const _bind$29 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(carried_bytes$9, "set", [_M0FP46vectie8moonproj7browser4host4prop(record, "artifact_ref"), _cont_param$4]));
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _ok._0;
        } else {
          return _bind$29;
        }
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS160410_2afor__12(_$4 + 1 | 0, root_for$3, persist$12, evidence_bytes$4, persist_evidence$5, state$13, root$4, handoff$4, child$3, retained$3, records$7, carried_bytes$9, _bind$26, _bind$25, _cont$12, _err_cont$12);
        continue _L;
      }
      case 14: {
        const _State_14 = _state$2;
        const _err_cont$13 = _State_14._10;
        const _cont$13 = _State_14._9;
        const child$4 = _State_14._8;
        const handoff$5 = _State_14._7;
        const root$5 = _State_14._6;
        const state$14 = _State_14._5;
        const persist_evidence$6 = _State_14._4;
        const evidence_bytes$5 = _State_14._3;
        const persist$13 = _State_14._2;
        const root_for$4 = _State_14._1;
        const _cont_param$5 = _State_14._0;
        const records$8 = _M0FP46vectie8moonproj7browser4host8sequence([]);
        const _bind$30 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Map"), []));
        let carried_bytes$10;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          carried_bytes$10 = _ok._0;
        } else {
          return _bind$30;
        }
        const _bind$31 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$5, "source"), "rework"), "carried_artifacts"), () => _M0FP46vectie8moonproj7browser4host8sequence([])));
        const _bind$32 = _bind$31.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS160410_2afor__12(0, root_for$4, persist$13, evidence_bytes$5, persist_evidence$6, state$14, root$5, handoff$5, child$4, _cont_param$5, records$8, carried_bytes$10, _bind$31, _bind$32, _cont$13, _err_cont$13);
        continue _L;
      }
      case 15: {
        const _State_15 = _state$2;
        const _err_cont$14 = _State_15._11;
        const _cont$14 = _State_15._10;
        const handoff$6 = _State_15._9;
        const root$6 = _State_15._8;
        const body = _State_15._7;
        const state$15 = _State_15._6;
        const persist_evidence$7 = _State_15._5;
        const evidence_bytes$6 = _State_15._4;
        const persist$14 = _State_15._3;
        const root_for$5 = _State_15._2;
        const now = _State_15._1;
        const _cont_param$6 = _State_15._0;
        const _bind$33 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "proposeRework"), [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "handoff", _1: handoff$6 }, { _0: "projection", _1: _cont_param$6 }, { _0: "taskId", _1: _M0FP46vectie8moonproj7browser4host4prop(body, "taskId") }, { _0: "reason", _1: _M0FP46vectie8moonproj7browser4host4prop(body, "reason") }, { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser4host6invoke(now, []) }], 5))]));
        let child$5;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          child$5 = _ok._0;
        } else {
          return _bind$33;
        }
        const _bind$34 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$23 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(child$5, "source"), "rework"), "retained");
          const _p$3 = (t) => _M0FP46vectie8moonproj7browser4host4prop(t, "task_id");
          const _tmp$24 = _M0FP46vectie8moonproj7browser4host4call(_tmp$23, "map", [_p$3]);
          const _p$4 = (id) => {
            const _tmp$25 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$6, "source"), "tasks");
            const _p$5 = (t) => {
              const _p$6 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(t, "task_id"), id);
              return _p$6;
            };
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$25, "some", [_p$5]);
          };
          return _M0FP46vectie8moonproj7browser17deliverable__host17reviewed__outputs(root$6, handoff$6, _cont_param$6, _M0FP46vectie8moonproj7browser4host4call(_tmp$24, "filter", [_p$4]));
        }, (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$35 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__14(_cont_param$7, root_for$5, persist$14, evidence_bytes$6, persist_evidence$7, state$15, root$6, handoff$6, child$5, _cont$14, _err_cont$14));
            let _tmp$23;
            if (_bind$35.$tag === 1) {
              const _ok = _bind$35;
              _tmp$23 = _ok._0;
            } else {
              const _err$2 = _bind$35;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$24 = _tmp$23;
            if (_tmp$24.$tag === 1) {
              const _Some = _tmp$24;
              const _payload = _Some._0;
              _cont$14(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$14(_err);
        }, _err_cont$14);
        let _tmp$23;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _tmp$23 = _ok._0;
        } else {
          return _bind$34;
        }
        const _tmp$24 = _tmp$23;
        if (_tmp$24.$tag === 1) {
          const _Some = _tmp$24;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__14(_payload, root_for$5, persist$14, evidence_bytes$6, persist_evidence$7, state$15, root$6, handoff$6, child$5, _cont$14, _err_cont$14);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 16: {
        const _State_16 = _state$2;
        const _err_cont$15 = _State_16._14;
        const _cont$15 = _State_16._13;
        const handoff$7 = _State_16._12;
        const root$7 = _State_16._11;
        const id = _State_16._10;
        const body$2 = _State_16._9;
        const action = _State_16._8;
        const state$16 = _State_16._7;
        const persist_evidence$8 = _State_16._6;
        const evidence_bytes$7 = _State_16._5;
        const persist$15 = _State_16._4;
        const projection = _State_16._3;
        const root_for$6 = _State_16._2;
        const now$2 = _State_16._1;
        const _p$3 = "rework";
        const _p$4 = _M0FP46vectie8moonproj7browser4host4same(action, _p$3);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$4)) {
          const _bind$35 = _M0FP46vectie8moonproj7browser4host4wait(() => projection(id), (_cont_param$7) => {
            let _err;
            _L$2: {
              const _bind$36 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__15(_cont_param$7, now$2, root_for$6, persist$15, evidence_bytes$7, persist_evidence$8, state$16, body$2, root$7, handoff$7, _cont$15, _err_cont$15));
              let _tmp$25;
              if (_bind$36.$tag === 1) {
                const _ok = _bind$36;
                _tmp$25 = _ok._0;
              } else {
                const _err$2 = _bind$36;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$26 = _tmp$25;
              if (_tmp$26.$tag === 1) {
                const _Some = _tmp$26;
                const _payload = _Some._0;
                _cont$15(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$15(_err);
          }, _err_cont$15);
          let _tmp$25;
          if (_bind$35.$tag === 1) {
            const _ok = _bind$35;
            _tmp$25 = _ok._0;
          } else {
            return _bind$35;
          }
          const _tmp$26 = _tmp$25;
          if (_tmp$26.$tag === 1) {
            const _Some = _tmp$26;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__15(_payload, now$2, root_for$6, persist$15, evidence_bytes$7, persist_evidence$8, state$16, body$2, root$7, handoff$7, _cont$15, _err_cont$15);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16048State__0(undefined);
          continue _L;
        }
      }
      case 17: {
        const _State_17 = _state$2;
        const child$6 = _State_17._2;
        const state$17 = _State_17._1;
        const _bind$35 = _M0FP46vectie8moonproj7browser4host7checked(() => state$17(_M0FP46vectie8moonproj7browser4host4prop(child$6, "id")));
        let _tmp$25;
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _tmp$25 = _ok._0;
        } else {
          return _bind$35;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$25));
      }
      case 18: {
        const _State_18 = _state$2;
        const _err_cont$16 = _State_18._5;
        const _cont$16 = _State_18._4;
        const child$7 = _State_18._3;
        const state$18 = _State_18._2;
        const persist$16 = _State_18._1;
        const _cont_param$7 = _State_18._0;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$7)) {
          const _bind$36 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "verifyDeliverable"), [_cont_param$7]));
          if (_bind$36.$tag === 1) {
            const _ok = _bind$36;
            _ok._0;
          } else {
            return _bind$36;
          }
        }
        const _bind$36 = _M0FP46vectie8moonproj7browser4host4wait(() => persist$16(_M0FP46vectie8moonproj7browser4host8fallback(_cont_param$7, () => child$7)), (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$37 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__17(_cont_param$8, state$18, child$7));
            let _tmp$26;
            if (_bind$37.$tag === 1) {
              const _ok = _bind$37;
              _tmp$26 = _ok._0;
            } else {
              const _err$2 = _bind$37;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$27 = _tmp$26;
            if (_tmp$27.$tag === 1) {
              const _Some = _tmp$27;
              const _payload = _Some._0;
              _cont$16(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$16(_err);
        }, _err_cont$16);
        let _tmp$26;
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _tmp$26 = _ok._0;
        } else {
          return _bind$36;
        }
        const _tmp$27 = _tmp$26;
        if (_tmp$27.$tag === 1) {
          const _Some = _tmp$27;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__17(_payload, state$18, child$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 19: {
        const _State_19 = _state$2;
        const _err_cont$17 = _State_19._6;
        const _cont$17 = _State_19._5;
        const child_root = _State_19._4;
        const child$8 = _State_19._3;
        const state$19 = _State_19._2;
        const persist$17 = _State_19._1;
        const _bind$37 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$28 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$5 = "handoff.json";
          return _M0FP46vectie8moonproj7browser17deliverable__host10read__json(_M0FP46vectie8moonproj7browser4host4call(_tmp$28, "join", [child_root, _p$5]), true);
        }, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$38 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__18(_cont_param$8, persist$17, state$19, child$8, _cont$17, _err_cont$17));
            let _tmp$28;
            if (_bind$38.$tag === 1) {
              const _ok = _bind$38;
              _tmp$28 = _ok._0;
            } else {
              const _err$2 = _bind$38;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$29 = _tmp$28;
            if (_tmp$29.$tag === 1) {
              const _Some = _tmp$29;
              const _payload = _Some._0;
              _cont$17(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$17(_err);
        }, _err_cont$17);
        let _tmp$28;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _tmp$28 = _ok._0;
        } else {
          return _bind$37;
        }
        const _tmp$29 = _tmp$28;
        if (_tmp$29.$tag === 1) {
          const _Some = _tmp$29;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__18(_payload, persist$17, state$19, child$8, _cont$17, _err_cont$17);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 20: {
        const _State_20 = _state$2;
        const _err_cont$18 = _State_20._7;
        const _cont$18 = _State_20._6;
        const child_root$2 = _State_20._5;
        const child$9 = _State_20._4;
        const source_plan$3 = _State_20._3;
        const state$20 = _State_20._2;
        const persist$18 = _State_20._1;
        const _bind$38 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$30 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$5 = "source-plan.json";
          return _M0FP46vectie8moonproj7browser17deliverable__host9immutable(_M0FP46vectie8moonproj7browser4host4call(_tmp$30, "join", [child_root$2, _p$5]), source_plan$3);
        }, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$39 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__19(_cont_param$8, persist$18, state$20, child$9, child_root$2, _cont$18, _err_cont$18));
            let _tmp$30;
            if (_bind$39.$tag === 1) {
              const _ok = _bind$39;
              _tmp$30 = _ok._0;
            } else {
              const _err$2 = _bind$39;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$31 = _tmp$30;
            if (_tmp$31.$tag === 1) {
              const _Some = _tmp$31;
              const _payload = _Some._0;
              _cont$18(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$18(_err);
        }, _err_cont$18);
        let _tmp$30;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _tmp$30 = _ok._0;
        } else {
          return _bind$38;
        }
        const _tmp$31 = _tmp$30;
        if (_tmp$31.$tag === 1) {
          const _Some = _tmp$31;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__19(_payload, persist$18, state$20, child$9, child_root$2, _cont$18, _err_cont$18);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 21: {
        const _State_21 = _state$2;
        const _err_cont$19 = _State_21._8;
        const _cont$19 = _State_21._7;
        const child_root$3 = _State_21._6;
        const child$10 = _State_21._5;
        const source_plan$4 = _State_21._4;
        const state$21 = _State_21._3;
        const persist_evidence$9 = _State_21._2;
        const persist$19 = _State_21._1;
        const _cont_param$8 = _State_21._0;
        const pending_item$2 = persist_evidence$9(child_root$3, child$10, _cont_param$8);
        const _bind$39 = _M0FP46vectie8moonproj7browser4host4wait(() => pending_item$2, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$40 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__20(_cont_param$9, persist$19, state$21, source_plan$4, child$10, child_root$3, _cont$19, _err_cont$19));
            let _tmp$32;
            if (_bind$40.$tag === 1) {
              const _ok = _bind$40;
              _tmp$32 = _ok._0;
            } else {
              const _err$2 = _bind$40;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$33 = _tmp$32;
            if (_tmp$33.$tag === 1) {
              const _Some = _tmp$33;
              const _payload = _Some._0;
              _cont$19(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$19(_err);
        }, _err_cont$19);
        let _tmp$32;
        if (_bind$39.$tag === 1) {
          const _ok = _bind$39;
          _tmp$32 = _ok._0;
        } else {
          return _bind$39;
        }
        const _tmp$33 = _tmp$32;
        if (_tmp$33.$tag === 1) {
          const _Some = _tmp$33;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__20(_payload, persist$19, state$21, source_plan$4, child$10, child_root$3, _cont$19, _err_cont$19);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 22: {
        const _State_22 = _state$2;
        const _err_cont$20 = _State_22._13;
        const _cont$20 = _State_22._12;
        const child$11 = _State_22._11;
        const source_plan$5 = _State_22._10;
        const handoff$8 = _State_22._9;
        const root$8 = _State_22._8;
        const body$3 = _State_22._7;
        const action$2 = _State_22._6;
        const state$22 = _State_22._5;
        const persist_evidence$10 = _State_22._4;
        const evidence_bytes$8 = _State_22._3;
        const persist$20 = _State_22._2;
        const root_for$7 = _State_22._1;
        const _p$5 = "owner-handoff-preview";
        const _p$6 = _M0FP46vectie8moonproj7browser4host4same(action$2, _p$5);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$6)) {
          const _bind$40 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "projectDeliverable"), [child$11, _M0FP46vectie8moonproj7browser4host6absent]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "source", _1: _M0FP46vectie8moonproj7browser4host4prop(child$11, "source") }, { _0: "graph", _1: _M0FP46vectie8moonproj7browser4host4prop(child$11, "graph") }, { _0: "execution_digest", _1: _M0FP46vectie8moonproj7browser4host4prop(child$11, "execution_digest") }, { _0: "preview", _1: true }], 4))]));
          let _tmp$34;
          if (_bind$40.$tag === 1) {
            const _ok = _bind$40;
            _tmp$34 = _ok._0;
          } else {
            return _bind$40;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$34));
        }
        const _p$7 = "owner-handoff";
        const _p$8 = _M0FP46vectie8moonproj7browser4host4same(action$2, _p$7);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$8, () => {
          const _p$9 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(body$3, "previewDigest"), _M0FP46vectie8moonproj7browser4host4prop(child$11, "execution_digest"));
          return _p$9;
        }))) {
          const _tmp$34 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$9 = "Preview this exact owner handoff before saving";
          const _bind$40 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$34, [_p$9]));
          let _tmp$35;
          if (_bind$40.$tag === 1) {
            const _ok = _bind$40;
            _tmp$35 = _ok._0;
          } else {
            return _bind$40;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$35));
        }
        const _bind$40 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(root_for$7, [_M0FP46vectie8moonproj7browser4host4prop(child$11, "id")]));
        let child_root$4;
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          child_root$4 = _ok._0;
        } else {
          return _bind$40;
        }
        const _bind$41 = _M0FP46vectie8moonproj7browser4host4wait(() => evidence_bytes$8(root$8, handoff$8), (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$42 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__21(_cont_param$9, persist$20, persist_evidence$10, state$22, source_plan$5, child$11, child_root$4, _cont$20, _err_cont$20));
            let _tmp$34;
            if (_bind$42.$tag === 1) {
              const _ok = _bind$42;
              _tmp$34 = _ok._0;
            } else {
              const _err$2 = _bind$42;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$35 = _tmp$34;
            if (_tmp$35.$tag === 1) {
              const _Some = _tmp$35;
              const _payload = _Some._0;
              _cont$20(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$20(_err);
        }, _err_cont$20);
        let _tmp$34;
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          _tmp$34 = _ok._0;
        } else {
          return _bind$41;
        }
        const _tmp$35 = _tmp$34;
        if (_tmp$35.$tag === 1) {
          const _Some = _tmp$35;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__21(_payload, persist$20, persist_evidence$10, state$22, source_plan$5, child$11, child_root$4, _cont$20, _err_cont$20);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 23: {
        const _State_23 = _state$2;
        const _err_cont$21 = _State_23._13;
        const _cont$21 = _State_23._12;
        const child$12 = _State_23._11;
        const source_plan$6 = _State_23._10;
        const handoff$9 = _State_23._9;
        const root$9 = _State_23._8;
        const body$4 = _State_23._7;
        const action$3 = _State_23._6;
        const state$23 = _State_23._5;
        const persist_evidence$11 = _State_23._4;
        const evidence_bytes$9 = _State_23._3;
        const persist$21 = _State_23._2;
        const root_for$8 = _State_23._1;
        const _p$9 = "prerequisites-preview";
        const _p$10 = _M0FP46vectie8moonproj7browser4host4same(action$3, _p$9);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$10)) {
          const _bind$42 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "projectDeliverable"), [child$12, _M0FP46vectie8moonproj7browser4host6absent]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "source", _1: _M0FP46vectie8moonproj7browser4host4prop(child$12, "source") }, { _0: "graph", _1: _M0FP46vectie8moonproj7browser4host4prop(child$12, "graph") }, { _0: "execution_digest", _1: _M0FP46vectie8moonproj7browser4host4prop(child$12, "execution_digest") }, { _0: "preview", _1: true }], 4))]));
          let _tmp$36;
          if (_bind$42.$tag === 1) {
            const _ok = _bind$42;
            _tmp$36 = _ok._0;
          } else {
            return _bind$42;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$36));
        }
        const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(body$4, "previewDigest"), _M0FP46vectie8moonproj7browser4host4prop(child$12, "execution_digest"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$11)) {
          const _tmp$36 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$12 = "Preview this exact prerequisite revision before saving";
          const _bind$42 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$36, [_p$12]));
          let _tmp$37;
          if (_bind$42.$tag === 1) {
            const _ok = _bind$42;
            _tmp$37 = _ok._0;
          } else {
            return _bind$42;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$37));
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__22(undefined, root_for$8, persist$21, evidence_bytes$9, persist_evidence$11, state$23, action$3, body$4, root$9, handoff$9, source_plan$6, child$12, _cont$21, _err_cont$21);
          continue _L;
        }
      }
      case 24: {
        const _State_24 = _state$2;
        const _err_cont$22 = _State_24._13;
        const _cont$22 = _State_24._12;
        const child$13 = _State_24._11;
        const source_plan$7 = _State_24._10;
        const handoff$10 = _State_24._9;
        const root$10 = _State_24._8;
        const body$5 = _State_24._7;
        const action$4 = _State_24._6;
        const state$24 = _State_24._5;
        const persist_evidence$12 = _State_24._4;
        const evidence_bytes$10 = _State_24._3;
        const persist$22 = _State_24._2;
        const root_for$9 = _State_24._1;
        const _bind$42 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$12 = "prerequisites";
          return _M0FP46vectie8moonproj7browser4host4call(action$4, "startsWith", [_p$12]);
        });
        let _tmp$36;
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _tmp$36 = _ok._0;
        } else {
          return _bind$42;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$36)) {
          const _bind$43 = _M0FP46vectie8moonproj7browser4host4wait(() => evidence_bytes$10(root$10, handoff$10), (_cont_param$9) => {
            let _err;
            _L$2: {
              const _bind$44 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__23(_cont_param$9, root_for$9, persist$22, evidence_bytes$10, persist_evidence$12, state$24, action$4, body$5, root$10, handoff$10, source_plan$7, child$13, _cont$22, _err_cont$22));
              let _tmp$37;
              if (_bind$44.$tag === 1) {
                const _ok = _bind$44;
                _tmp$37 = _ok._0;
              } else {
                const _err$2 = _bind$44;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$38 = _tmp$37;
              if (_tmp$38.$tag === 1) {
                const _Some = _tmp$38;
                const _payload = _Some._0;
                _cont$22(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$22(_err);
          }, _err_cont$22);
          let _tmp$37;
          if (_bind$43.$tag === 1) {
            const _ok = _bind$43;
            _tmp$37 = _ok._0;
          } else {
            return _bind$43;
          }
          const _tmp$38 = _tmp$37;
          if (_tmp$38.$tag === 1) {
            const _Some = _tmp$38;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__23(_payload, root_for$9, persist$22, evidence_bytes$10, persist_evidence$12, state$24, action$4, body$5, root$10, handoff$10, source_plan$7, child$13, _cont$22, _err_cont$22);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__22(undefined, root_for$9, persist$22, evidence_bytes$10, persist_evidence$12, state$24, action$4, body$5, root$10, handoff$10, source_plan$7, child$13, _cont$22, _err_cont$22);
          continue _L;
        }
      }
      case 25: {
        const _State_25 = _state$2;
        const _err_cont$23 = _State_25._13;
        const _cont$23 = _State_25._12;
        const child$14 = _State_25._11;
        const source_plan$8 = _State_25._10;
        const handoff$11 = _State_25._9;
        const root$11 = _State_25._8;
        const body$6 = _State_25._7;
        const action$5 = _State_25._6;
        const state$25 = _State_25._5;
        const persist_evidence$13 = _State_25._4;
        const evidence_bytes$11 = _State_25._3;
        const persist$23 = _State_25._2;
        const root_for$10 = _State_25._1;
        const _p$12 = "source-assignment-preview";
        const _p$13 = _M0FP46vectie8moonproj7browser4host4same(action$5, _p$12);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$13)) {
          const _bind$43 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "projectDeliverable"), [child$14, _M0FP46vectie8moonproj7browser4host6absent]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "source", _1: _M0FP46vectie8moonproj7browser4host4prop(child$14, "source") }, { _0: "graph", _1: _M0FP46vectie8moonproj7browser4host4prop(child$14, "graph") }, { _0: "execution_digest", _1: _M0FP46vectie8moonproj7browser4host4prop(child$14, "execution_digest") }, { _0: "preview", _1: true }], 4))]));
          let _tmp$37;
          if (_bind$43.$tag === 1) {
            const _ok = _bind$43;
            _tmp$37 = _ok._0;
          } else {
            return _bind$43;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$37));
        }
        const _p$14 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(body$6, "previewDigest"), _M0FP46vectie8moonproj7browser4host4prop(child$14, "execution_digest"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$14)) {
          const _tmp$37 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$15 = "Preview this exact source assignment before saving";
          const _bind$43 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$37, [_p$15]));
          let _tmp$38;
          if (_bind$43.$tag === 1) {
            const _ok = _bind$43;
            _tmp$38 = _ok._0;
          } else {
            return _bind$43;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$38));
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__24(undefined, root_for$10, persist$23, evidence_bytes$11, persist_evidence$13, state$25, action$5, body$6, root$11, handoff$11, source_plan$8, child$14, _cont$23, _err_cont$23);
          continue _L;
        }
      }
      case 26: {
        const _State_26 = _state$2;
        const _err_cont$24 = _State_26._12;
        const _cont$24 = _State_26._11;
        const handoff$12 = _State_26._10;
        const root$12 = _State_26._9;
        const body$7 = _State_26._8;
        const action$6 = _State_26._7;
        const state$26 = _State_26._6;
        const persist_evidence$14 = _State_26._5;
        const evidence_bytes$12 = _State_26._4;
        const persist$24 = _State_26._3;
        const root_for$11 = _State_26._2;
        const now$3 = _State_26._1;
        const _cont_param$9 = _State_26._0;
        const _bind$43 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$15 = "source-assignment";
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(action$6, "startsWith", [_p$15]))) {
            return _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "proposeEvidenceAssignment"), [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "handoff", _1: handoff$12 }, { _0: "taskId", _1: _M0FP46vectie8moonproj7browser4host4prop(body$7, "taskId") }, { _0: "artifactRefs", _1: _M0FP46vectie8moonproj7browser4host4prop(body$7, "artifactRefs") }, { _0: "reason", _1: _M0FP46vectie8moonproj7browser4host4prop(body$7, "reason") }, { _0: "executionDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(body$7, "executionDigest") }, { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser4host6invoke(now$3, []) }], 6))]);
          } else {
            const _p$16 = "prerequisites";
            if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(action$6, "startsWith", [_p$16]))) {
              return _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "proposeDependencyRevision"), [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "handoff", _1: handoff$12 }, { _0: "taskId", _1: _M0FP46vectie8moonproj7browser4host4prop(body$7, "taskId") }, { _0: "dependencies", _1: _M0FP46vectie8moonproj7browser4host4prop(body$7, "dependencies") }, { _0: "reason", _1: _M0FP46vectie8moonproj7browser4host4prop(body$7, "reason") }, { _0: "executionDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(body$7, "executionDigest") }, { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser4host6invoke(now$3, []) }], 6))]);
            } else {
              const _p$17 = "owner-handoff";
              if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(action$6, "startsWith", [_p$17]))) {
                const _tmp$37 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "proposeOwnerHandoff");
                const _tmp$38 = { _0: "handoff", _1: handoff$12 };
                const _tmp$39 = { _0: "taskId", _1: _M0FP46vectie8moonproj7browser4host4prop(body$7, "taskId") };
                const _tmp$40 = { _0: "ownerId", _1: _M0FP46vectie8moonproj7browser4host4prop(body$7, "ownerId") };
                const _tmp$41 = { _0: "reason", _1: _M0FP46vectie8moonproj7browser4host4prop(body$7, "reason") };
                const _p$18 = "utf8";
                return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$37, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$38, _tmp$39, _tmp$40, _tmp$41, { _0: "planText", _1: _M0FP46vectie8moonproj7browser4host4call(_cont_param$9, "toString", [_p$18]) }, { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser4host6invoke(now$3, []) }], 6))]);
              } else {
                const _p$18 = "capacity";
                const _p$19 = _M0FP46vectie8moonproj7browser4host4same(action$6, _p$18);
                if (_M0FP46vectie8moonproj7browser4host6truthy(_p$19)) {
                  return _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "proposeCapacity"), [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "handoff", _1: handoff$12 }, { _0: "ownerLimits", _1: _M0FP46vectie8moonproj7browser4host4prop(body$7, "ownerLimits") }, { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser4host6invoke(now$3, []) }], 3))]);
                } else {
                  return _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "proposeSpecialists"), [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "handoff", _1: handoff$12 }, { _0: "taskId", _1: _M0FP46vectie8moonproj7browser4host4prop(body$7, "taskId") }, { _0: "specialists", _1: _M0FP46vectie8moonproj7browser4host4prop(body$7, "specialists") }, { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser4host6invoke(now$3, []) }], 4))]);
                }
              }
            }
          }
        });
        let child$15;
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          child$15 = _ok._0;
        } else {
          return _bind$43;
        }
        const _bind$44 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$15 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha"), [_cont_param$9]), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$12, "source"), "plan_digest"));
          return _p$15;
        });
        let _tmp$37;
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _tmp$37 = _ok._0;
        } else {
          return _bind$44;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$37)) {
          const _tmp$38 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$15 = "Source plan bytes changed";
          const _bind$45 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$38, [_p$15]));
          let _tmp$39;
          if (_bind$45.$tag === 1) {
            const _ok = _bind$45;
            _tmp$39 = _ok._0;
          } else {
            return _bind$45;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$39));
        }
        const _bind$45 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$15 = "source-assignment";
          return _M0FP46vectie8moonproj7browser4host4call(action$6, "startsWith", [_p$15]);
        });
        let _tmp$38;
        if (_bind$45.$tag === 1) {
          const _ok = _bind$45;
          _tmp$38 = _ok._0;
        } else {
          return _bind$45;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$38)) {
          const _bind$46 = _M0FP46vectie8moonproj7browser4host4wait(() => evidence_bytes$12(root$12, handoff$12), (_cont_param$10) => {
            let _err;
            _L$2: {
              const _bind$47 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__25(_cont_param$10, root_for$11, persist$24, evidence_bytes$12, persist_evidence$14, state$26, action$6, body$7, root$12, handoff$12, _cont_param$9, child$15, _cont$24, _err_cont$24));
              let _tmp$39;
              if (_bind$47.$tag === 1) {
                const _ok = _bind$47;
                _tmp$39 = _ok._0;
              } else {
                const _err$2 = _bind$47;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$40 = _tmp$39;
              if (_tmp$40.$tag === 1) {
                const _Some = _tmp$40;
                const _payload = _Some._0;
                _cont$24(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$24(_err);
          }, _err_cont$24);
          let _tmp$39;
          if (_bind$46.$tag === 1) {
            const _ok = _bind$46;
            _tmp$39 = _ok._0;
          } else {
            return _bind$46;
          }
          const _tmp$40 = _tmp$39;
          if (_tmp$40.$tag === 1) {
            const _Some = _tmp$40;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__25(_payload, root_for$11, persist$24, evidence_bytes$12, persist_evidence$14, state$26, action$6, body$7, root$12, handoff$12, _cont_param$9, child$15, _cont$24, _err_cont$24);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__24(undefined, root_for$11, persist$24, evidence_bytes$12, persist_evidence$14, state$26, action$6, body$7, root$12, handoff$12, _cont_param$9, child$15, _cont$24, _err_cont$24);
          continue _L;
        }
      }
      case 27: {
        const _State_27 = _state$2;
        const _err_cont$25 = _State_27._12;
        const _cont$25 = _State_27._11;
        const handoff$13 = _State_27._10;
        const root$13 = _State_27._9;
        const body$8 = _State_27._8;
        const action$7 = _State_27._7;
        const state$27 = _State_27._6;
        const persist_evidence$15 = _State_27._5;
        const evidence_bytes$13 = _State_27._4;
        const persist$25 = _State_27._3;
        const root_for$12 = _State_27._2;
        const now$4 = _State_27._1;
        const _cont_param$10 = _State_27._0;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$10)) {
          const _tmp$39 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$15 = "Prerequisite revision requires an unimported board with no pending native preparation; preserve and reconcile existing work";
          const _bind$46 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$39, [_p$15]));
          let _tmp$40;
          if (_bind$46.$tag === 1) {
            const _ok = _bind$46;
            _tmp$40 = _ok._0;
          } else {
            return _bind$46;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$40));
        }
        const _bind$46 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$15 = "source-plan.json";
          return _M0FP46vectie8moonproj7browser17deliverable__host9bytes__at(root$13, _p$15);
        }, (_cont_param$11) => {
          let _err;
          _L$2: {
            const _bind$47 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__26(_cont_param$11, now$4, root_for$12, persist$25, evidence_bytes$13, persist_evidence$15, state$27, action$7, body$8, root$13, handoff$13, _cont$25, _err_cont$25));
            let _tmp$39;
            if (_bind$47.$tag === 1) {
              const _ok = _bind$47;
              _tmp$39 = _ok._0;
            } else {
              const _err$2 = _bind$47;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$40 = _tmp$39;
            if (_tmp$40.$tag === 1) {
              const _Some = _tmp$40;
              const _payload = _Some._0;
              _cont$25(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$25(_err);
        }, _err_cont$25);
        let _tmp$39;
        if (_bind$46.$tag === 1) {
          const _ok = _bind$46;
          _tmp$39 = _ok._0;
        } else {
          return _bind$46;
        }
        const _tmp$40 = _tmp$39;
        if (_tmp$40.$tag === 1) {
          const _Some = _tmp$40;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__26(_payload, now$4, root_for$12, persist$25, evidence_bytes$13, persist_evidence$15, state$27, action$7, body$8, root$13, handoff$13, _cont$25, _err_cont$25);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 28: {
        const _State_28 = _state$2;
        const _err_cont$26 = _State_28._12;
        const _cont$26 = _State_28._11;
        const handoff$14 = _State_28._10;
        const root$14 = _State_28._9;
        const body$9 = _State_28._8;
        const action$8 = _State_28._7;
        const state$28 = _State_28._6;
        const persist_evidence$16 = _State_28._5;
        const evidence_bytes$14 = _State_28._4;
        const persist$26 = _State_28._3;
        const root_for$13 = _State_28._2;
        const now$5 = _State_28._1;
        const _cont_param$11 = _State_28._0;
        const _p$15 = !_M0FP46vectie8moonproj7browser4host4same(_cont_param$11, _M0FP46vectie8moonproj7browser4host6absent);
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__27(_p$15, now$5, root_for$13, persist$26, evidence_bytes$14, persist_evidence$16, state$28, action$8, body$9, root$14, handoff$14, _cont$26, _err_cont$26);
        continue _L;
      }
      case 29: {
        const _State_29 = _state$2;
        const _err_cont$27 = _State_29._12;
        const _cont$27 = _State_29._11;
        const handoff$15 = _State_29._10;
        const root$15 = _State_29._9;
        const body$10 = _State_29._8;
        const action$9 = _State_29._7;
        const state$29 = _State_29._6;
        const persist_evidence$17 = _State_29._5;
        const evidence_bytes$15 = _State_29._4;
        const persist$27 = _State_29._3;
        const root_for$14 = _State_29._2;
        const now$6 = _State_29._1;
        const _cont_param$12 = _State_29._0;
        const _p$16 = !_M0FP46vectie8moonproj7browser4host4same(_cont_param$12, _M0FP46vectie8moonproj7browser4host6absent);
        const condition = _p$16;
        if (_M0FP46vectie8moonproj7browser4host6truthy(condition)) {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__27(condition, now$6, root_for$14, persist$27, evidence_bytes$15, persist_evidence$17, state$29, action$9, body$10, root$15, handoff$15, _cont$27, _err_cont$27);
          continue _L;
        } else {
          const _bind$47 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$41 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
            const _p$17 = "runtime/prepare-intent.json";
            return _M0FP46vectie8moonproj7browser17deliverable__host10read__json(_M0FP46vectie8moonproj7browser4host4call(_tmp$41, "join", [root$15, _p$17]), true);
          }, (_cont_param$13) => {
            let _err;
            _L$2: {
              const _bind$48 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__28(_cont_param$13, now$6, root_for$14, persist$27, evidence_bytes$15, persist_evidence$17, state$29, action$9, body$10, root$15, handoff$15, _cont$27, _err_cont$27));
              let _tmp$41;
              if (_bind$48.$tag === 1) {
                const _ok = _bind$48;
                _tmp$41 = _ok._0;
              } else {
                const _err$2 = _bind$48;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$42 = _tmp$41;
              if (_tmp$42.$tag === 1) {
                const _Some = _tmp$42;
                const _payload = _Some._0;
                _cont$27(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$27(_err);
          }, _err_cont$27);
          let _tmp$41;
          if (_bind$47.$tag === 1) {
            const _ok = _bind$47;
            _tmp$41 = _ok._0;
          } else {
            return _bind$47;
          }
          const _tmp$42 = _tmp$41;
          if (_tmp$42.$tag === 1) {
            const _Some = _tmp$42;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__28(_payload, now$6, root_for$14, persist$27, evidence_bytes$15, persist_evidence$17, state$29, action$9, body$10, root$15, handoff$15, _cont$27, _err_cont$27);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }
      }
      case 30: {
        const _State_30 = _state$2;
        const _err_cont$28 = _State_30._14;
        const _cont$28 = _State_30._13;
        const handoff$16 = _State_30._12;
        const root$16 = _State_30._11;
        const id$2 = _State_30._10;
        const body$11 = _State_30._9;
        const action$10 = _State_30._8;
        const state$30 = _State_30._7;
        const persist_evidence$18 = _State_30._6;
        const evidence_bytes$16 = _State_30._5;
        const persist$28 = _State_30._4;
        const projection$2 = _State_30._3;
        const root_for$15 = _State_30._2;
        const now$7 = _State_30._1;
        const _cont_param$13 = _State_30._0;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$13)) {
          const _tmp$41 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$17 = "Delegation planning requires an unimported board; preserve and reconcile existing work";
          const _bind$47 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$41, [_p$17]));
          let _tmp$42;
          if (_bind$47.$tag === 1) {
            const _ok = _bind$47;
            _tmp$42 = _ok._0;
          } else {
            return _bind$47;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$42));
        }
        const _p$17 = "prerequisites";
        const condition$2 = _M0FP46vectie8moonproj7browser4host4call(action$10, "startsWith", [_p$17]);
        if (_M0FP46vectie8moonproj7browser4host6truthy(condition$2)) {
          const _bind$47 = _M0FP46vectie8moonproj7browser4host4wait(() => projection$2(id$2), (_cont_param$14) => {
            let _err;
            _L$2: {
              const _bind$48 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__29(_cont_param$14, now$7, root_for$15, persist$28, evidence_bytes$16, persist_evidence$18, state$30, action$10, body$11, root$16, handoff$16, _cont$28, _err_cont$28));
              let _tmp$41;
              if (_bind$48.$tag === 1) {
                const _ok = _bind$48;
                _tmp$41 = _ok._0;
              } else {
                const _err$2 = _bind$48;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$42 = _tmp$41;
              if (_tmp$42.$tag === 1) {
                const _Some = _tmp$42;
                const _payload = _Some._0;
                _cont$28(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$28(_err);
          }, _err_cont$28);
          let _tmp$41;
          if (_bind$47.$tag === 1) {
            const _ok = _bind$47;
            _tmp$41 = _ok._0;
          } else {
            return _bind$47;
          }
          const _tmp$42 = _tmp$41;
          if (_tmp$42.$tag === 1) {
            const _Some = _tmp$42;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__29(_payload, now$7, root_for$15, persist$28, evidence_bytes$16, persist_evidence$18, state$30, action$10, body$11, root$16, handoff$16, _cont$28, _err_cont$28);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__27(condition$2, now$7, root_for$15, persist$28, evidence_bytes$16, persist_evidence$18, state$30, action$10, body$11, root$16, handoff$16, _cont$28, _err_cont$28);
          continue _L;
        }
      }
      case 31: {
        const _State_31 = _state$2;
        const _err_cont$29 = _State_31._14;
        const _cont$29 = _State_31._13;
        const handoff$17 = _State_31._12;
        const root$17 = _State_31._11;
        const id$3 = _State_31._10;
        const body$12 = _State_31._9;
        const action$11 = _State_31._8;
        const state$31 = _State_31._7;
        const persist_evidence$19 = _State_31._6;
        const evidence_bytes$17 = _State_31._5;
        const persist$29 = _State_31._4;
        const projection$3 = _State_31._3;
        const root_for$16 = _State_31._2;
        const now$8 = _State_31._1;
        const _cont_param$14 = _State_31._0;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$14)) {
          const _tmp$41 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$18 = "Source assignment requires an unimported board with no pending native preparation; preserve and reconcile existing work";
          const _bind$47 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$41, [_p$18]));
          let _tmp$42;
          if (_bind$47.$tag === 1) {
            const _ok = _bind$47;
            _tmp$42 = _ok._0;
          } else {
            return _bind$47;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$42));
        }
        const _bind$47 = _M0FP46vectie8moonproj7browser4host4wait(() => projection$3(id$3), (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$48 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__30(_cont_param$15, now$8, root_for$16, projection$3, persist$29, evidence_bytes$17, persist_evidence$19, state$31, action$11, body$12, id$3, root$17, handoff$17, _cont$29, _err_cont$29));
            let _tmp$41;
            if (_bind$48.$tag === 1) {
              const _ok = _bind$48;
              _tmp$41 = _ok._0;
            } else {
              const _err$2 = _bind$48;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$42 = _tmp$41;
            if (_tmp$42.$tag === 1) {
              const _Some = _tmp$42;
              const _payload = _Some._0;
              _cont$29(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$29(_err);
        }, _err_cont$29);
        let _tmp$41;
        if (_bind$47.$tag === 1) {
          const _ok = _bind$47;
          _tmp$41 = _ok._0;
        } else {
          return _bind$47;
        }
        const _tmp$42 = _tmp$41;
        if (_tmp$42.$tag === 1) {
          const _Some = _tmp$42;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__30(_payload, now$8, root_for$16, projection$3, persist$29, evidence_bytes$17, persist_evidence$19, state$31, action$11, body$12, id$3, root$17, handoff$17, _cont$29, _err_cont$29);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 32: {
        const _State_32 = _state$2;
        const _err_cont$30 = _State_32._14;
        const _cont$30 = _State_32._13;
        const handoff$18 = _State_32._12;
        const root$18 = _State_32._11;
        const id$4 = _State_32._10;
        const body$13 = _State_32._9;
        const action$12 = _State_32._8;
        const state$32 = _State_32._7;
        const persist_evidence$20 = _State_32._6;
        const evidence_bytes$18 = _State_32._5;
        const persist$30 = _State_32._4;
        const projection$4 = _State_32._3;
        const root_for$17 = _State_32._2;
        const now$9 = _State_32._1;
        const _bind$48 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$18 = "capacity";
          const _p$19 = "specialists";
          const _p$20 = "owner-handoff-preview";
          const _p$21 = "owner-handoff";
          const _p$22 = "prerequisites-preview";
          const _p$23 = "prerequisites";
          const _p$24 = "source-assignment-preview";
          const _p$25 = "source-assignment";
          return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8sequence([_p$18, _p$19, _p$20, _p$21, _p$22, _p$23, _p$24, _p$25]), "includes", [action$12]);
        });
        let _tmp$43;
        if (_bind$48.$tag === 1) {
          const _ok = _bind$48;
          _tmp$43 = _ok._0;
        } else {
          return _bind$48;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$43)) {
          const _p$18 = "source-assignment";
          const condition$3 = _M0FP46vectie8moonproj7browser4host4call(action$12, "startsWith", [_p$18]);
          if (_M0FP46vectie8moonproj7browser4host6truthy(condition$3)) {
            const _bind$49 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host18has__native__state(root$18, id$4), (_cont_param$15) => {
              let _err;
              _L$2: {
                const _bind$50 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__31(_cont_param$15, now$9, root_for$17, projection$4, persist$30, evidence_bytes$18, persist_evidence$20, state$32, action$12, body$13, id$4, root$18, handoff$18, _cont$30, _err_cont$30));
                let _tmp$44;
                if (_bind$50.$tag === 1) {
                  const _ok = _bind$50;
                  _tmp$44 = _ok._0;
                } else {
                  const _err$2 = _bind$50;
                  _err = _err$2._0;
                  break _L$2;
                }
                const _tmp$45 = _tmp$44;
                if (_tmp$45.$tag === 1) {
                  const _Some = _tmp$45;
                  const _payload = _Some._0;
                  _cont$30(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$30(_err);
            }, _err_cont$30);
            let _tmp$44;
            if (_bind$49.$tag === 1) {
              const _ok = _bind$49;
              _tmp$44 = _ok._0;
            } else {
              return _bind$49;
            }
            const _tmp$45 = _tmp$44;
            if (_tmp$45.$tag === 1) {
              const _Some = _tmp$45;
              const _payload = _Some._0;
              _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__31(_payload, now$9, root_for$17, projection$4, persist$30, evidence_bytes$18, persist_evidence$20, state$32, action$12, body$13, id$4, root$18, handoff$18, _cont$30, _err_cont$30);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          } else {
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__31(condition$3, now$9, root_for$17, projection$4, persist$30, evidence_bytes$18, persist_evidence$20, state$32, action$12, body$13, id$4, root$18, handoff$18, _cont$30, _err_cont$30);
            continue _L;
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__16(undefined, now$9, root_for$17, projection$4, persist$30, evidence_bytes$18, persist_evidence$20, state$32, action$12, body$13, id$4, root$18, handoff$18, _cont$30, _err_cont$30);
          continue _L;
        }
      }
      case 33: {
        const _State_33 = _state$2;
        const _arg = _State_33._3;
        const assembly = _State_33._2;
        const content = _State_33._1;
        const _cont_param$15 = _State_33._0;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5merge([_arg, _cont_param$15, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "assembly", _1: assembly }, { _0: "text", _1: content }], 2))])));
      }
      case 34: {
        const _State_34 = _state$2;
        const _err_cont$31 = _State_34._6;
        const _cont$31 = _State_34._5;
        const assembly$2 = _State_34._4;
        const content$2 = _State_34._3;
        const id$5 = _State_34._2;
        const state$33 = _State_34._1;
        const _arg$2 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        const _bind$49 = _M0FP46vectie8moonproj7browser4host4wait(() => state$33(id$5), (_cont_param$16) => {
          let _err;
          _L$2: {
            const _bind$50 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__33(_cont_param$16, content$2, assembly$2, _arg$2));
            let _tmp$44;
            if (_bind$50.$tag === 1) {
              const _ok = _bind$50;
              _tmp$44 = _ok._0;
            } else {
              const _err$2 = _bind$50;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$45 = _tmp$44;
            if (_tmp$45.$tag === 1) {
              const _Some = _tmp$45;
              const _payload = _Some._0;
              _cont$31(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$31(_err);
        }, _err_cont$31);
        let _tmp$44;
        if (_bind$49.$tag === 1) {
          const _ok = _bind$49;
          _tmp$44 = _ok._0;
        } else {
          return _bind$49;
        }
        const _tmp$45 = _tmp$44;
        if (_tmp$45.$tag === 1) {
          const _Some = _tmp$45;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__33(_payload, content$2, assembly$2, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 35: {
        const _State_35 = _state$2;
        const _err_cont$32 = _State_35._7;
        const _cont$32 = _State_35._6;
        const assembly$3 = _State_35._5;
        const content$3 = _State_35._4;
        const root$19 = _State_35._3;
        const id$6 = _State_35._2;
        const state$34 = _State_35._1;
        const _bind$50 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$46 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$18 = "assembly.json";
          return _M0FP46vectie8moonproj7browser17deliverable__host9immutable(_M0FP46vectie8moonproj7browser4host4call(_tmp$46, "join", [root$19, _p$18]), assembly$3);
        }, (_cont_param$16) => {
          let _err;
          _L$2: {
            const _bind$51 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__34(_cont_param$16, state$34, id$6, content$3, assembly$3, _cont$32, _err_cont$32));
            let _tmp$46;
            if (_bind$51.$tag === 1) {
              const _ok = _bind$51;
              _tmp$46 = _ok._0;
            } else {
              const _err$2 = _bind$51;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$47 = _tmp$46;
            if (_tmp$47.$tag === 1) {
              const _Some = _tmp$47;
              const _payload = _Some._0;
              _cont$32(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$32(_err);
        }, _err_cont$32);
        let _tmp$46;
        if (_bind$50.$tag === 1) {
          const _ok = _bind$50;
          _tmp$46 = _ok._0;
        } else {
          return _bind$50;
        }
        const _tmp$47 = _tmp$46;
        if (_tmp$47.$tag === 1) {
          const _Some = _tmp$47;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__34(_payload, state$34, id$6, content$3, assembly$3, _cont$32, _err_cont$32);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 36: {
        const _State_36 = _state$2;
        const _err_cont$33 = _State_36._8;
        const _cont$33 = _State_36._7;
        const entries_value = _State_36._6;
        const sections = _State_36._5;
        const handoff$19 = _State_36._4;
        const root$20 = _State_36._3;
        const id$7 = _State_36._2;
        const state$35 = _State_36._1;
        const _bind$51 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$18 = "\n";
          return _M0FP46vectie8moonproj7browser4host4call(sections, "join", [_p$18]);
        });
        let content$4;
        if (_bind$51.$tag === 1) {
          const _ok = _bind$51;
          content$4 = _ok._0;
        } else {
          return _bind$51;
        }
        const _bind$52 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$18 = "moonproj.deliverable-assembly.v1";
          return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract_id", _1: _p$18 }, { _0: "execution_digest", _1: _M0FP46vectie8moonproj7browser4host4prop(handoff$19, "execution_digest") }, { _0: "content_digest", _1: _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha"), [content$4]) }, { _0: "entries", _1: entries_value }, { _0: "customer_accepted", _1: false }], 5));
        });
        let assembly$4;
        if (_bind$52.$tag === 1) {
          const _ok = _bind$52;
          assembly$4 = _ok._0;
        } else {
          return _bind$52;
        }
        const _bind$53 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$48 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$18 = "assembled.md";
          return _M0FP46vectie8moonproj7browser17deliverable__host9immutable(_M0FP46vectie8moonproj7browser4host4call(_tmp$48, "join", [root$20, _p$18]), content$4);
        }, (_cont_param$16) => {
          let _err;
          _L$2: {
            const _bind$54 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__35(_cont_param$16, state$35, id$7, root$20, content$4, assembly$4, _cont$33, _err_cont$33));
            let _tmp$48;
            if (_bind$54.$tag === 1) {
              const _ok = _bind$54;
              _tmp$48 = _ok._0;
            } else {
              const _err$2 = _bind$54;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$49 = _tmp$48;
            if (_tmp$49.$tag === 1) {
              const _Some = _tmp$49;
              const _payload = _Some._0;
              _cont$33(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$33(_err);
        }, _err_cont$33);
        let _tmp$48;
        if (_bind$53.$tag === 1) {
          const _ok = _bind$53;
          _tmp$48 = _ok._0;
        } else {
          return _bind$53;
        }
        const _tmp$49 = _tmp$48;
        if (_tmp$49.$tag === 1) {
          const _Some = _tmp$49;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__35(_payload, state$35, id$7, root$20, content$4, assembly$4, _cont$33, _err_cont$33);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 37: {
        const _$42$for_37 = _state$2;
        const _err_cont$34 = _$42$for_37._10;
        const _cont$34 = _$42$for_37._9;
        const _bind$54 = _$42$for_37._8;
        const _bind$55 = _$42$for_37._7;
        const entries_value$2 = _$42$for_37._6;
        const sections$2 = _$42$for_37._5;
        const handoff$20 = _$42$for_37._4;
        const root$21 = _$42$for_37._3;
        const id$8 = _$42$for_37._2;
        const state$36 = _$42$for_37._1;
        const _$5 = _$42$for_37._0;
        if (_$5 < _bind$54) {
          const record$2 = _bind$55[_$5];
          const _bind$56 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host9bytes__at(root$21, _M0FP46vectie8moonproj7browser4host4prop(record$2, "artifact_ref")), (_cont_param$16) => {
            let _err;
            _L$2: {
              const _bind$57 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__38(_cont_param$16, state$36, id$8, root$21, handoff$20, sections$2, entries_value$2, record$2, _$5, _bind$55, _bind$54, _cont$34, _err_cont$34));
              let _tmp$50;
              if (_bind$57.$tag === 1) {
                const _ok = _bind$57;
                _tmp$50 = _ok._0;
              } else {
                const _err$2 = _bind$57;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$51 = _tmp$50;
              if (_tmp$51.$tag === 1) {
                const _Some = _tmp$51;
                const _payload = _Some._0;
                _cont$34(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$34(_err);
          }, _err_cont$34);
          let _tmp$50;
          if (_bind$56.$tag === 1) {
            const _ok = _bind$56;
            _tmp$50 = _ok._0;
          } else {
            return _bind$56;
          }
          const _tmp$51 = _tmp$50;
          if (_tmp$51.$tag === 1) {
            const _Some = _tmp$51;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__38(_payload, state$36, id$8, root$21, handoff$20, sections$2, entries_value$2, record$2, _$5, _bind$55, _bind$54, _cont$34, _err_cont$34);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__36(undefined, state$36, id$8, root$21, handoff$20, sections$2, entries_value$2, _cont$34, _err_cont$34);
          continue _L;
        }
      }
      case 38: {
        const _State_38 = _state$2;
        const _err_cont$35 = _State_38._12;
        const _cont$35 = _State_38._11;
        const _bind$56 = _State_38._10;
        const _bind$57 = _State_38._9;
        const _$6 = _State_38._8;
        const record$2 = _State_38._7;
        const entries_value$3 = _State_38._6;
        const sections$3 = _State_38._5;
        const handoff$21 = _State_38._4;
        const root$22 = _State_38._3;
        const id$9 = _State_38._2;
        const state$37 = _State_38._1;
        const _cont_param$16 = _State_38._0;
        const _bind$58 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$18 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha"), [_cont_param$16]), _M0FP46vectie8moonproj7browser4host4prop(record$2, "digest"));
          return _p$18;
        });
        let _tmp$50;
        if (_bind$58.$tag === 1) {
          const _ok = _bind$58;
          _tmp$50 = _ok._0;
        } else {
          return _bind$58;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$50)) {
          const _tmp$51 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$18 = "Retained output changed";
          const _bind$59 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$51, [_p$18]));
          let _tmp$52;
          if (_bind$59.$tag === 1) {
            const _ok = _bind$59;
            _tmp$52 = _ok._0;
          } else {
            return _bind$59;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$52));
        }
        const _bind$59 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$18 = `## Retained: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(record$2, "name"))}`;
          const _p$19 = `Owner: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(record$2, "owner_name"))}`;
          const _p$20 = `Original review: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(record$2, "review_id"))}`;
          const _p$21 = `Artifact: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(record$2, "artifact_ref"))}`;
          const _p$22 = "";
          return _M0FP46vectie8moonproj7browser4host4call(sections$3, "push", [_p$18, _p$19, _p$20, _p$21, _p$22]);
        });
        if (_bind$59.$tag === 1) {
          const _ok = _bind$59;
          _ok._0;
        } else {
          return _bind$59;
        }
        const _bind$60 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$51 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$18 = "\\.(md|txt|json|csv)$";
          const _p$19 = "i";
          return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$51, [_p$18, _p$19]), "test", [_M0FP46vectie8moonproj7browser4host4prop(record$2, "artifact_ref")]);
        });
        let _tmp$51;
        if (_bind$60.$tag === 1) {
          const _ok = _bind$60;
          _tmp$51 = _ok._0;
        } else {
          return _bind$60;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$51)) {
          const _bind$61 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$18 = "utf8";
            const _tmp$52 = _M0FP46vectie8moonproj7browser4host4call(_cont_param$16, "toString", [_p$18]);
            const _p$19 = "";
            return _M0FP46vectie8moonproj7browser4host4call(sections$3, "push", [_tmp$52, _p$19]);
          });
          if (_bind$61.$tag === 1) {
            const _ok = _bind$61;
            _ok._0;
          } else {
            return _bind$61;
          }
        }
        const _bind$61 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(entries_value$3, "push", [record$2]));
        if (_bind$61.$tag === 1) {
          const _ok = _bind$61;
          _ok._0;
        } else {
          return _bind$61;
        }
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS160410_2afor__37(_$6 + 1 | 0, state$37, id$9, root$22, handoff$21, sections$3, entries_value$3, _bind$57, _bind$56, _cont$35, _err_cont$35);
        continue _L;
      }
      case 39: {
        const _State_39 = _state$2;
        const _err_cont$36 = _State_39._6;
        const _cont$36 = _State_39._5;
        const handoff$22 = _State_39._4;
        const root$23 = _State_39._3;
        const id$10 = _State_39._2;
        const state$38 = _State_39._1;
        const _cont_param$17 = _State_39._0;
        const _p$18 = `# ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$22, "source"), "outcome"))}`;
        const _p$19 = "";
        const _p$20 = `Scope: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(handoff$22, "execution_digest"))}`;
        const _p$21 = "Internal reviewed task outputs. Customer acceptance, delivery and payment remain separate.";
        const _p$22 = "";
        const sections$4 = _M0FP46vectie8moonproj7browser4host8sequence([_p$18, _p$19, _p$20, _p$21, _p$22]);
        const entries_value$4 = _M0FP46vectie8moonproj7browser4host8sequence([]);
        const _bind$62 = _M0FP46vectie8moonproj7browser4host7entries(_cont_param$17);
        const _bind$63 = _bind$62.length;
        let _tmp$52 = 0;
        while (true) {
          const _$7 = _tmp$52;
          if (_$7 < _bind$63) {
            const element_26102 = _bind$62[_$7];
            const task = _M0FP46vectie8moonproj7browser4host4prop(element_26102, "task");
            const artifacts = _M0FP46vectie8moonproj7browser4host4prop(element_26102, "artifacts");
            const _bind$64 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              const _p$23 = `## ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(task, "name"))}`;
              const _p$24 = `Owner: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(task, "owner_name"))} (${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(task, "owner_id"))})`;
              const _p$25 = `Review: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(task, "review_id"))} by ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(task, "reviewer_id"))}`;
              const _p$26 = "";
              return _M0FP46vectie8moonproj7browser4host4call(sections$4, "push", [_p$23, _p$24, _p$25, _p$26]);
            });
            if (_bind$64.$tag === 1) {
              const _ok = _bind$64;
              _ok._0;
            } else {
              return _bind$64;
            }
            const _bind$65 = _M0FP46vectie8moonproj7browser4host7entries(artifacts);
            const _bind$66 = _bind$65.length;
            let _tmp$53 = 0;
            while (true) {
              const _$8 = _tmp$53;
              if (_$8 < _bind$66) {
                const artifact = _bind$65[_$8];
                const _bind$67 = _M0FP46vectie8moonproj7browser4host7checked(() => {
                  const _p$23 = `Artifact: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(artifact, "ref"))}`;
                  const _p$24 = `SHA-256: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(artifact, "digest"))}`;
                  const _p$25 = "";
                  return _M0FP46vectie8moonproj7browser4host4call(sections$4, "push", [_p$23, _p$24, _p$25]);
                });
                if (_bind$67.$tag === 1) {
                  const _ok = _bind$67;
                  _ok._0;
                } else {
                  return _bind$67;
                }
                const _bind$68 = _M0FP46vectie8moonproj7browser4host7checked(() => {
                  const _tmp$54 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
                  const _p$23 = "\\.(md|txt|json|csv)$";
                  const _p$24 = "i";
                  return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$54, [_p$23, _p$24]), "test", [_M0FP46vectie8moonproj7browser4host4prop(artifact, "ref")]);
                });
                let _tmp$54;
                if (_bind$68.$tag === 1) {
                  const _ok = _bind$68;
                  _tmp$54 = _ok._0;
                } else {
                  return _bind$68;
                }
                if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$54)) {
                  const _bind$69 = _M0FP46vectie8moonproj7browser4host7checked(() => {
                    const _tmp$55 = _M0FP46vectie8moonproj7browser4host4prop(artifact, "bytes");
                    const _p$23 = "utf8";
                    const _tmp$56 = _M0FP46vectie8moonproj7browser4host4call(_tmp$55, "toString", [_p$23]);
                    const _p$24 = "";
                    return _M0FP46vectie8moonproj7browser4host4call(sections$4, "push", [_tmp$56, _p$24]);
                  });
                  if (_bind$69.$tag === 1) {
                    const _ok = _bind$69;
                    _ok._0;
                  } else {
                    return _bind$69;
                  }
                } else {
                  const _bind$69 = _M0FP46vectie8moonproj7browser4host7checked(() => {
                    const _p$23 = "Binary artifact retained at its original reference.";
                    const _p$24 = "";
                    return _M0FP46vectie8moonproj7browser4host4call(sections$4, "push", [_p$23, _p$24]);
                  });
                  if (_bind$69.$tag === 1) {
                    const _ok = _bind$69;
                    _ok._0;
                  } else {
                    return _bind$69;
                  }
                }
                const _bind$69 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(entries_value$4, "push", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "task_id", _1: _M0FP46vectie8moonproj7browser4host4prop(task, "task_id") }, { _0: "artifact_ref", _1: _M0FP46vectie8moonproj7browser4host4prop(artifact, "ref") }, { _0: "digest", _1: _M0FP46vectie8moonproj7browser4host4prop(artifact, "digest") }, { _0: "result_id", _1: _M0FP46vectie8moonproj7browser4host4prop(task, "result_id") }, { _0: "review_id", _1: _M0FP46vectie8moonproj7browser4host4prop(task, "review_id") }, { _0: "output_digest", _1: _M0FP46vectie8moonproj7browser4host4prop(task, "output_digest") }, { _0: "receipt_ref", _1: _M0FP46vectie8moonproj7browser4host4prop(artifact, "receipt_ref") }], 7))]));
                if (_bind$69.$tag === 1) {
                  const _ok = _bind$69;
                  _ok._0;
                } else {
                  return _bind$69;
                }
                _tmp$53 = _$8 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$52 = _$7 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$64 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$22, "source"), "rework"), "carried_artifacts"), () => _M0FP46vectie8moonproj7browser4host8sequence([])));
        const _bind$65 = _bind$64.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS160410_2afor__37(0, state$38, id$10, root$23, handoff$22, sections$4, entries_value$4, _bind$64, _bind$65, _cont$36, _err_cont$36);
        continue _L;
      }
      case 40: {
        const _State_40 = _state$2;
        const _err_cont$37 = _State_40._6;
        const _cont$37 = _State_40._5;
        const handoff$23 = _State_40._4;
        const root$24 = _State_40._3;
        const id$11 = _State_40._2;
        const state$39 = _State_40._1;
        const _cont_param$18 = _State_40._0;
        const _bind$66 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host17reviewed__outputs(root$24, handoff$23, _cont_param$18, _M0FP46vectie8moonproj7browser4host5undef()), (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$67 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__39(_cont_param$19, state$39, id$11, root$24, handoff$23, _cont$37, _err_cont$37));
            let _tmp$53;
            if (_bind$67.$tag === 1) {
              const _ok = _bind$67;
              _tmp$53 = _ok._0;
            } else {
              const _err$2 = _bind$67;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$54 = _tmp$53;
            if (_tmp$54.$tag === 1) {
              const _Some = _tmp$54;
              const _payload = _Some._0;
              _cont$37(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$37(_err);
        }, _err_cont$37);
        let _tmp$53;
        if (_bind$66.$tag === 1) {
          const _ok = _bind$66;
          _tmp$53 = _ok._0;
        } else {
          return _bind$66;
        }
        const _tmp$54 = _tmp$53;
        if (_tmp$54.$tag === 1) {
          const _Some = _tmp$54;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__39(_payload, state$39, id$11, root$24, handoff$23, _cont$37, _err_cont$37);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 41: {
        const _State_41 = _state$2;
        const _err_cont$38 = _State_41._14;
        const _cont$38 = _State_41._13;
        const handoff$24 = _State_41._12;
        const root$25 = _State_41._11;
        const id$12 = _State_41._10;
        const body$14 = _State_41._9;
        const action$13 = _State_41._8;
        const state$40 = _State_41._7;
        const persist_evidence$21 = _State_41._6;
        const evidence_bytes$19 = _State_41._5;
        const persist$31 = _State_41._4;
        const projection$5 = _State_41._3;
        const root_for$18 = _State_41._2;
        const now$10 = _State_41._1;
        const _p$23 = "assemble";
        const _p$24 = _M0FP46vectie8moonproj7browser4host4same(action$13, _p$23);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$24)) {
          const _bind$67 = _M0FP46vectie8moonproj7browser4host4wait(() => projection$5(id$12), (_cont_param$19) => {
            let _err;
            _L$2: {
              const _bind$68 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__40(_cont_param$19, state$40, id$12, root$25, handoff$24, _cont$38, _err_cont$38));
              let _tmp$55;
              if (_bind$68.$tag === 1) {
                const _ok = _bind$68;
                _tmp$55 = _ok._0;
              } else {
                const _err$2 = _bind$68;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$56 = _tmp$55;
              if (_tmp$56.$tag === 1) {
                const _Some = _tmp$56;
                const _payload = _Some._0;
                _cont$38(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$38(_err);
          }, _err_cont$38);
          let _tmp$55;
          if (_bind$67.$tag === 1) {
            const _ok = _bind$67;
            _tmp$55 = _ok._0;
          } else {
            return _bind$67;
          }
          const _tmp$56 = _tmp$55;
          if (_tmp$56.$tag === 1) {
            const _Some = _tmp$56;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__40(_payload, state$40, id$12, root$25, handoff$24, _cont$38, _err_cont$38);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__32(undefined, now$10, root_for$18, projection$5, persist$31, evidence_bytes$19, persist_evidence$21, state$40, action$13, body$14, id$12, root$25, handoff$24, _cont$38, _err_cont$38);
          continue _L;
        }
      }
      case 42: {
        const _State_42 = _state$2;
        const _arg$3 = _State_42._2;
        const result_value = _State_42._1;
        const _cont_param$19 = _State_42._0;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5merge([_arg$3, _cont_param$19, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dispatch", _1: result_value }], 1))])));
      }
      case 43: {
        const _State_43 = _state$2;
        const _err_cont$39 = _State_43._4;
        const _cont$39 = _State_43._3;
        const id$13 = _State_43._2;
        const state$41 = _State_43._1;
        const _cont_param$20 = _State_43._0;
        const _arg$4 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        const _bind$67 = _M0FP46vectie8moonproj7browser4host4wait(() => state$41(id$13), (_cont_param$21) => {
          let _err;
          _L$2: {
            const _bind$68 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__42(_cont_param$21, _cont_param$20, _arg$4));
            let _tmp$55;
            if (_bind$68.$tag === 1) {
              const _ok = _bind$68;
              _tmp$55 = _ok._0;
            } else {
              const _err$2 = _bind$68;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$56 = _tmp$55;
            if (_tmp$56.$tag === 1) {
              const _Some = _tmp$56;
              const _payload = _Some._0;
              _cont$39(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$39(_err);
        }, _err_cont$39);
        let _tmp$55;
        if (_bind$67.$tag === 1) {
          const _ok = _bind$67;
          _tmp$55 = _ok._0;
        } else {
          return _bind$67;
        }
        const _tmp$56 = _tmp$55;
        if (_tmp$56.$tag === 1) {
          const _Some = _tmp$56;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__42(_payload, _cont_param$20, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 44: {
        const _State_44 = _state$2;
        const _err_cont$40 = _State_44._17;
        const _cont$40 = _State_44._16;
        const catalog_snapshots = _State_44._15;
        const invocation_snapshots = _State_44._14;
        const invocation_catalog_file = _State_44._13;
        const invocation = _State_44._12;
        const invocation_file = _State_44._11;
        const task = _State_44._10;
        const settings = _State_44._9;
        const handoff$25 = _State_44._8;
        const root$26 = _State_44._7;
        const id$14 = _State_44._6;
        const state$42 = _State_44._5;
        const catalog_snapshot = _State_44._4;
        const gateway_factory = _State_44._3;
        const now$11 = _State_44._2;
        const run_moonflow = _State_44._1;
        const _tmp$57 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_4"), "dispatchCapability");
        const _tmp$58 = { _0: "invocation", _1: invocation.val };
        const _tmp$59 = { _0: "reconcileOnly", _1: _M0FP46vectie8moonproj7browser4host4prop(task, "reconcilable") };
        const _bind$68 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$60 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$25 = "runtime";
          const _tmp$61 = _M0FP46vectie8moonproj7browser4host4prop(task, "task_id");
          const _p$26 = "journal.json";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$60, "join", [root$26, _p$25, _tmp$61, _p$26]);
        });
        let _tmp$60;
        if (_bind$68.$tag === 1) {
          const _ok = _bind$68;
          _tmp$60 = _ok._0;
        } else {
          return _bind$68;
        }
        const _tmp$61 = { _0: "journalPath", _1: _tmp$60 };
        const _bind$69 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$62 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$25 = "runtime";
          const _tmp$63 = _M0FP46vectie8moonproj7browser4host4prop(task, "task_id");
          const _p$26 = "receipt.json";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$62, "join", [root$26, _p$25, _tmp$63, _p$26]);
        });
        let _tmp$62;
        if (_bind$69.$tag === 1) {
          const _ok = _bind$69;
          _tmp$62 = _ok._0;
        } else {
          return _bind$69;
        }
        const _tmp$63 = { _0: "receiptPath", _1: _tmp$62 };
        const _bind$70 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(gateway_factory, [_M0FP46vectie8moonproj7browser4host4prop(settings, "moonclaw_gateway")]));
        let _tmp$64;
        if (_bind$70.$tag === 1) {
          const _ok = _bind$70;
          _tmp$64 = _ok._0;
        } else {
          return _bind$70;
        }
        const _tmp$65 = { _0: "gateway", _1: _tmp$64 };
        const _p$25 = (unsent) => _M0FP46vectie8moonproj7browser4host7promise((_cont$41, _err_cont$41) => {
          const _bind$71 = _M0FP46vectie8moonproj7browser4host4wait(() => catalog_snapshot(root$26, handoff$25, settings, _M0FP46vectie8moonproj7browser4host6invoke(now$11, [])), (_cont_param$21) => {
            let _err;
            _L$2: {
              const _bind$72 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1463(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__5(_cont_param$21, root$26, task, invocation_file, invocation_catalog_file, invocation_snapshots, catalog_snapshots, unsent, _cont$41, _err_cont$41));
              let _tmp$66;
              if (_bind$72.$tag === 1) {
                const _ok = _bind$72;
                _tmp$66 = _ok._0;
              } else {
                const _err$2 = _bind$72;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$67 = _tmp$66;
              if (_tmp$67.$tag === 1) {
                const _Some = _tmp$67;
                const _payload = _Some._0;
                _cont$41(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$41(_err);
          }, _err_cont$41);
          let _tmp$66;
          if (_bind$71.$tag === 1) {
            const _ok = _bind$71;
            _tmp$66 = _ok._0;
          } else {
            return _bind$71;
          }
          const _tmp$67 = _tmp$66;
          if (_tmp$67.$tag === 1) {
            const _Some = _tmp$67;
            const _payload = _Some._0;
            return _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1463(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS18698State__5(_payload, root$26, task, invocation_file, invocation_catalog_file, invocation_snapshots, catalog_snapshots, unsent, _cont$41, _err_cont$41));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        });
        const _tmp$66 = { _0: "beforeSubmit", _1: _p$25 };
        const _p$26 = (receipt_path) => {
          const _tmp$67 = _M0FP46vectie8moonproj7browser4host4prop(settings, "moonflow_binary");
          const _p$27 = "reconcile-attempt";
          return _M0FP46vectie8moonproj7browser4host6invoke(run_moonflow, [_tmp$67, _M0FP46vectie8moonproj7browser4host8sequence([_p$27, root$26, id$14, receipt_path])]);
        };
        const pending_item$3 = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$57, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$58, _tmp$59, _tmp$61, _tmp$63, _tmp$65, _tmp$66, { _0: "reconcileFlow", _1: _p$26 }], 7))]);
        const _bind$71 = _M0FP46vectie8moonproj7browser4host4wait(() => pending_item$3, (_cont_param$21) => {
          let _err;
          _L$2: {
            const _bind$72 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__43(_cont_param$21, state$42, id$14, _cont$40, _err_cont$40));
            let _tmp$67;
            if (_bind$72.$tag === 1) {
              const _ok = _bind$72;
              _tmp$67 = _ok._0;
            } else {
              const _err$2 = _bind$72;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$68 = _tmp$67;
            if (_tmp$68.$tag === 1) {
              const _Some = _tmp$68;
              const _payload = _Some._0;
              _cont$40(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$40(_err);
        }, _err_cont$40);
        let _tmp$67;
        if (_bind$71.$tag === 1) {
          const _ok = _bind$71;
          _tmp$67 = _ok._0;
        } else {
          return _bind$71;
        }
        const _tmp$68 = _tmp$67;
        if (_tmp$68.$tag === 1) {
          const _Some = _tmp$68;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__43(_payload, state$42, id$14, _cont$40, _err_cont$40);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 45: {
        const _State_45 = _state$2;
        const _err_cont$41 = _State_45._18;
        const _cont$41 = _State_45._17;
        const selected = _State_45._16;
        const catalog_snapshots$2 = _State_45._15;
        const invocation_snapshots$2 = _State_45._14;
        const invocation_catalog_file$2 = _State_45._13;
        const invocation$2 = _State_45._12;
        const invocation_file$2 = _State_45._11;
        const task$2 = _State_45._10;
        const settings$2 = _State_45._9;
        const handoff$26 = _State_45._8;
        const root$27 = _State_45._7;
        const id$15 = _State_45._6;
        const state$43 = _State_45._5;
        const catalog_snapshot$2 = _State_45._4;
        const gateway_factory$2 = _State_45._3;
        const now$12 = _State_45._2;
        const run_moonflow$2 = _State_45._1;
        const _bind$72 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$69 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$27 = "flow/capability-catalog.json";
          return _M0FP46vectie8moonproj7browser17deliverable__host12atomic__json(_M0FP46vectie8moonproj7browser4host4call(_tmp$69, "join", [root$27, _p$27]), _M0FP46vectie8moonproj7browser4host4prop(selected.val, "catalog"));
        }, (_cont_param$21) => {
          let _err;
          _L$2: {
            const _bind$73 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__44(_cont_param$21, run_moonflow$2, now$12, gateway_factory$2, catalog_snapshot$2, state$43, id$15, root$27, handoff$26, settings$2, task$2, invocation_file$2, invocation$2, invocation_catalog_file$2, invocation_snapshots$2, catalog_snapshots$2, _cont$41, _err_cont$41));
            let _tmp$69;
            if (_bind$73.$tag === 1) {
              const _ok = _bind$73;
              _tmp$69 = _ok._0;
            } else {
              const _err$2 = _bind$73;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$70 = _tmp$69;
            if (_tmp$70.$tag === 1) {
              const _Some = _tmp$70;
              const _payload = _Some._0;
              _cont$41(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$41(_err);
        }, _err_cont$41);
        let _tmp$69;
        if (_bind$72.$tag === 1) {
          const _ok = _bind$72;
          _tmp$69 = _ok._0;
        } else {
          return _bind$72;
        }
        const _tmp$70 = _tmp$69;
        if (_tmp$70.$tag === 1) {
          const _Some = _tmp$70;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__44(_payload, run_moonflow$2, now$12, gateway_factory$2, catalog_snapshot$2, state$43, id$15, root$27, handoff$26, settings$2, task$2, invocation_file$2, invocation$2, invocation_catalog_file$2, invocation_snapshots$2, catalog_snapshots$2, _cont$41, _err_cont$41);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 46: {
        const _State_46 = _state$2;
        const _err_cont$42 = _State_46._18;
        const _cont$42 = _State_46._17;
        const selected$2 = _State_46._16;
        const catalog_snapshots$3 = _State_46._15;
        const invocation_snapshots$3 = _State_46._14;
        const invocation_catalog_file$3 = _State_46._13;
        const invocation$3 = _State_46._12;
        const invocation_file$3 = _State_46._11;
        const task$3 = _State_46._10;
        const settings$3 = _State_46._9;
        const handoff$27 = _State_46._8;
        const root$28 = _State_46._7;
        const id$16 = _State_46._6;
        const state$44 = _State_46._5;
        const catalog_snapshot$3 = _State_46._4;
        const gateway_factory$3 = _State_46._3;
        const now$13 = _State_46._2;
        const run_moonflow$3 = _State_46._1;
        const _bind$73 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host9immutable(invocation_file$3, invocation$3.val), (_cont_param$21) => {
          let _err;
          _L$2: {
            const _bind$74 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__45(_cont_param$21, run_moonflow$3, now$13, gateway_factory$3, catalog_snapshot$3, state$44, id$16, root$28, handoff$27, settings$3, task$3, invocation_file$3, invocation$3, invocation_catalog_file$3, invocation_snapshots$3, catalog_snapshots$3, selected$2, _cont$42, _err_cont$42));
            let _tmp$71;
            if (_bind$74.$tag === 1) {
              const _ok = _bind$74;
              _tmp$71 = _ok._0;
            } else {
              const _err$2 = _bind$74;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$72 = _tmp$71;
            if (_tmp$72.$tag === 1) {
              const _Some = _tmp$72;
              const _payload = _Some._0;
              _cont$42(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$42(_err);
        }, _err_cont$42);
        let _tmp$71;
        if (_bind$73.$tag === 1) {
          const _ok = _bind$73;
          _tmp$71 = _ok._0;
        } else {
          return _bind$73;
        }
        const _tmp$72 = _tmp$71;
        if (_tmp$72.$tag === 1) {
          const _Some = _tmp$72;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__45(_payload, run_moonflow$3, now$13, gateway_factory$3, catalog_snapshot$3, state$44, id$16, root$28, handoff$27, settings$3, task$3, invocation_file$3, invocation$3, invocation_catalog_file$3, invocation_snapshots$3, catalog_snapshots$3, selected$2, _cont$42, _err_cont$42);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 47: {
        const _State_47 = _state$2;
        const _err_cont$43 = _State_47._19;
        const _cont$43 = _State_47._18;
        const original_catalog_record = _State_47._17;
        const selected$3 = _State_47._16;
        const catalog_snapshots$4 = _State_47._15;
        const invocation_snapshots$4 = _State_47._14;
        const invocation_catalog_file$4 = _State_47._13;
        const invocation$4 = _State_47._12;
        const invocation_file$4 = _State_47._11;
        const task$4 = _State_47._10;
        const settings$4 = _State_47._9;
        const handoff$28 = _State_47._8;
        const root$29 = _State_47._7;
        const id$17 = _State_47._6;
        const state$45 = _State_47._5;
        const catalog_snapshot$4 = _State_47._4;
        const gateway_factory$4 = _State_47._3;
        const now$14 = _State_47._2;
        const run_moonflow$4 = _State_47._1;
        const _bind$74 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$73 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$27 = `${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha"), [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "json"), [invocation$4.val])]), "slice", [7]))}.json`;
          return _M0FP46vectie8moonproj7browser17deliverable__host9immutable(_M0FP46vectie8moonproj7browser4host4call(_tmp$73, "join", [catalog_snapshots$4, _p$27]), original_catalog_record);
        }, (_cont_param$21) => {
          let _err;
          _L$2: {
            const _bind$75 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__46(_cont_param$21, run_moonflow$4, now$14, gateway_factory$4, catalog_snapshot$4, state$45, id$17, root$29, handoff$28, settings$4, task$4, invocation_file$4, invocation$4, invocation_catalog_file$4, invocation_snapshots$4, catalog_snapshots$4, selected$3, _cont$43, _err_cont$43));
            let _tmp$73;
            if (_bind$75.$tag === 1) {
              const _ok = _bind$75;
              _tmp$73 = _ok._0;
            } else {
              const _err$2 = _bind$75;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$74 = _tmp$73;
            if (_tmp$74.$tag === 1) {
              const _Some = _tmp$74;
              const _payload = _Some._0;
              _cont$43(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$43(_err);
        }, _err_cont$43);
        let _tmp$73;
        if (_bind$74.$tag === 1) {
          const _ok = _bind$74;
          _tmp$73 = _ok._0;
        } else {
          return _bind$74;
        }
        const _tmp$74 = _tmp$73;
        if (_tmp$74.$tag === 1) {
          const _Some = _tmp$74;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__46(_payload, run_moonflow$4, now$14, gateway_factory$4, catalog_snapshot$4, state$45, id$17, root$29, handoff$28, settings$4, task$4, invocation_file$4, invocation$4, invocation_catalog_file$4, invocation_snapshots$4, catalog_snapshots$4, selected$3, _cont$43, _err_cont$43);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 48: {
        const _State_48 = _state$2;
        const _err_cont$44 = _State_48._18;
        const _cont$44 = _State_48._17;
        const selected$4 = _State_48._16;
        const catalog_snapshots$5 = _State_48._15;
        const invocation_snapshots$5 = _State_48._14;
        const invocation_catalog_file$5 = _State_48._13;
        const invocation$5 = _State_48._12;
        const invocation_file$5 = _State_48._11;
        const task$5 = _State_48._10;
        const settings$5 = _State_48._9;
        const handoff$29 = _State_48._8;
        const root$30 = _State_48._7;
        const id$18 = _State_48._6;
        const state$46 = _State_48._5;
        const catalog_snapshot$5 = _State_48._4;
        const gateway_factory$5 = _State_48._3;
        const now$15 = _State_48._2;
        const run_moonflow$5 = _State_48._1;
        const original_catalog_record$2 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "request_id", _1: _M0FP46vectie8moonproj7browser4host4prop(task$5, "request_id") }, { _0: "catalog_ref", _1: _M0FP46vectie8moonproj7browser4host4prop(selected$4.val, "ref") }, { _0: "catalog_digest", _1: _M0FP46vectie8moonproj7browser4host4prop(selected$4.val, "digest") }, { _0: "evaluated_at", _1: _M0FP46vectie8moonproj7browser4host4prop(invocation$5.val, "evaluated_at") }], 4));
        const _bind$75 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$75 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$27 = `${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha"), [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "json"), [invocation$5.val])]), "slice", [7]))}.json`;
          return _M0FP46vectie8moonproj7browser17deliverable__host9immutable(_M0FP46vectie8moonproj7browser4host4call(_tmp$75, "join", [invocation_snapshots$5, _p$27]), invocation$5.val);
        }, (_cont_param$21) => {
          let _err;
          _L$2: {
            const _bind$76 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__47(_cont_param$21, run_moonflow$5, now$15, gateway_factory$5, catalog_snapshot$5, state$46, id$18, root$30, handoff$29, settings$5, task$5, invocation_file$5, invocation$5, invocation_catalog_file$5, invocation_snapshots$5, catalog_snapshots$5, selected$4, original_catalog_record$2, _cont$44, _err_cont$44));
            let _tmp$75;
            if (_bind$76.$tag === 1) {
              const _ok = _bind$76;
              _tmp$75 = _ok._0;
            } else {
              const _err$2 = _bind$76;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$76 = _tmp$75;
            if (_tmp$76.$tag === 1) {
              const _Some = _tmp$76;
              const _payload = _Some._0;
              _cont$44(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$44(_err);
        }, _err_cont$44);
        let _tmp$75;
        if (_bind$75.$tag === 1) {
          const _ok = _bind$75;
          _tmp$75 = _ok._0;
        } else {
          return _bind$75;
        }
        const _tmp$76 = _tmp$75;
        if (_tmp$76.$tag === 1) {
          const _Some = _tmp$76;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__47(_payload, run_moonflow$5, now$15, gateway_factory$5, catalog_snapshot$5, state$46, id$18, root$30, handoff$29, settings$5, task$5, invocation_file$5, invocation$5, invocation_catalog_file$5, invocation_snapshots$5, catalog_snapshots$5, selected$4, original_catalog_record$2, _cont$44, _err_cont$44);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 49: {
        const _State_49 = _state$2;
        const _err_cont$45 = _State_49._19;
        const _cont$45 = _State_49._18;
        const selected$5 = _State_49._17;
        const previous_catalog = _State_49._16;
        const catalog_snapshots$6 = _State_49._15;
        const invocation_snapshots$6 = _State_49._14;
        const invocation_catalog_file$6 = _State_49._13;
        const invocation$6 = _State_49._12;
        const invocation_file$6 = _State_49._11;
        const task$6 = _State_49._10;
        const settings$6 = _State_49._9;
        const handoff$30 = _State_49._8;
        const root$31 = _State_49._7;
        const id$19 = _State_49._6;
        const state$47 = _State_49._5;
        const catalog_snapshot$6 = _State_49._4;
        const gateway_factory$6 = _State_49._3;
        const now$16 = _State_49._2;
        const run_moonflow$6 = _State_49._1;
        const _cont_param$21 = _State_49._0;
        const _bind$76 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$27 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha"), [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "json"), [_cont_param$21])]), _M0FP46vectie8moonproj7browser4host4prop(previous_catalog, "catalog_digest"));
          return _M0FP46vectie8moonproj7browser4host8fallback(_p$27, () => {
            const _p$28 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(previous_catalog, "request_id"), _M0FP46vectie8moonproj7browser4host4prop(task$6, "request_id"));
            return _p$28;
          });
        });
        let _tmp$77;
        if (_bind$76.$tag === 1) {
          const _ok = _bind$76;
          _tmp$77 = _ok._0;
        } else {
          return _bind$76;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$77)) {
          const _tmp$78 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$27 = "Invocation catalog identity changed";
          const _bind$77 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$78, [_p$27]));
          let _tmp$79;
          if (_bind$77.$tag === 1) {
            const _ok = _bind$77;
            _tmp$79 = _ok._0;
          } else {
            return _bind$77;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$79));
        }
        const _bind$77 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          selected$5.val = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "catalog", _1: _cont_param$21 }, { _0: "ref", _1: _M0FP46vectie8moonproj7browser4host4prop(previous_catalog, "catalog_ref") }, { _0: "digest", _1: _M0FP46vectie8moonproj7browser4host4prop(previous_catalog, "catalog_digest") }], 3));
          return selected$5.val;
        });
        if (_bind$77.$tag === 1) {
          const _ok = _bind$77;
          _ok._0;
        } else {
          return _bind$77;
        }
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__48(undefined, run_moonflow$6, now$16, gateway_factory$6, catalog_snapshot$6, state$47, id$19, root$31, handoff$30, settings$6, task$6, invocation_file$6, invocation$6, invocation_catalog_file$6, invocation_snapshots$6, catalog_snapshots$6, selected$5, _cont$45, _err_cont$45);
        continue _L;
      }
      case 50: {
        const _State_50 = _state$2;
        const _err_cont$46 = _State_50._18;
        const _cont$46 = _State_50._17;
        const selected$6 = _State_50._16;
        const catalog_snapshots$7 = _State_50._15;
        const invocation_snapshots$7 = _State_50._14;
        const invocation_catalog_file$7 = _State_50._13;
        const invocation$7 = _State_50._12;
        const invocation_file$7 = _State_50._11;
        const task$7 = _State_50._10;
        const settings$7 = _State_50._9;
        const handoff$31 = _State_50._8;
        const root$32 = _State_50._7;
        const id$20 = _State_50._6;
        const state$48 = _State_50._5;
        const catalog_snapshot$7 = _State_50._4;
        const gateway_factory$7 = _State_50._3;
        const now$17 = _State_50._2;
        const run_moonflow$7 = _State_50._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__48(undefined, run_moonflow$7, now$17, gateway_factory$7, catalog_snapshot$7, state$48, id$20, root$32, handoff$31, settings$7, task$7, invocation_file$7, invocation$7, invocation_catalog_file$7, invocation_snapshots$7, catalog_snapshots$7, selected$6, _cont$46, _err_cont$46);
        continue _L;
      }
      case 51: {
        const _State_51 = _state$2;
        const _err_cont$47 = _State_51._18;
        const _cont$47 = _State_51._17;
        const selected$7 = _State_51._16;
        const catalog_snapshots$8 = _State_51._15;
        const invocation_snapshots$8 = _State_51._14;
        const invocation_catalog_file$8 = _State_51._13;
        const invocation$8 = _State_51._12;
        const invocation_file$8 = _State_51._11;
        const task$8 = _State_51._10;
        const settings$8 = _State_51._9;
        const handoff$32 = _State_51._8;
        const root$33 = _State_51._7;
        const id$21 = _State_51._6;
        const state$49 = _State_51._5;
        const catalog_snapshot$8 = _State_51._4;
        const gateway_factory$8 = _State_51._3;
        const now$18 = _State_51._2;
        const run_moonflow$8 = _State_51._1;
        const _cont_param$22 = _State_51._0;
        selected$7.val = _cont_param$22;
        const _bind$78 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host9immutable(invocation_catalog_file$8, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "request_id", _1: _M0FP46vectie8moonproj7browser4host4prop(task$8, "request_id") }, { _0: "catalog_ref", _1: _M0FP46vectie8moonproj7browser4host4prop(selected$7.val, "ref") }, { _0: "catalog_digest", _1: _M0FP46vectie8moonproj7browser4host4prop(selected$7.val, "digest") }, { _0: "evaluated_at", _1: _M0FP46vectie8moonproj7browser4host4prop(invocation$8.val, "evaluated_at") }], 4))), (_cont_param$23) => {
          let _err;
          _L$2: {
            const _bind$79 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__50(_cont_param$23, run_moonflow$8, now$18, gateway_factory$8, catalog_snapshot$8, state$49, id$21, root$33, handoff$32, settings$8, task$8, invocation_file$8, invocation$8, invocation_catalog_file$8, invocation_snapshots$8, catalog_snapshots$8, selected$7, _cont$47, _err_cont$47));
            let _tmp$78;
            if (_bind$79.$tag === 1) {
              const _ok = _bind$79;
              _tmp$78 = _ok._0;
            } else {
              const _err$2 = _bind$79;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$79 = _tmp$78;
            if (_tmp$79.$tag === 1) {
              const _Some = _tmp$79;
              const _payload = _Some._0;
              _cont$47(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$47(_err);
        }, _err_cont$47);
        let _tmp$78;
        if (_bind$78.$tag === 1) {
          const _ok = _bind$78;
          _tmp$78 = _ok._0;
        } else {
          return _bind$78;
        }
        const _tmp$79 = _tmp$78;
        if (_tmp$79.$tag === 1) {
          const _Some = _tmp$79;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__50(_payload, run_moonflow$8, now$18, gateway_factory$8, catalog_snapshot$8, state$49, id$21, root$33, handoff$32, settings$8, task$8, invocation_file$8, invocation$8, invocation_catalog_file$8, invocation_snapshots$8, catalog_snapshots$8, selected$7, _cont$47, _err_cont$47);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 52: {
        const _State_52 = _state$2;
        const _err_cont$48 = _State_52._19;
        const _cont$48 = _State_52._18;
        const catalog_snapshots$9 = _State_52._17;
        const invocation_snapshots$9 = _State_52._16;
        const invocation_catalog_file$9 = _State_52._15;
        const invocation$9 = _State_52._14;
        const prior = _State_52._13;
        const invocation_file$9 = _State_52._12;
        const candidate = _State_52._11;
        const task$9 = _State_52._10;
        const settings$9 = _State_52._9;
        const handoff$33 = _State_52._8;
        const root$34 = _State_52._7;
        const id$22 = _State_52._6;
        const state$50 = _State_52._5;
        const catalog_snapshot$9 = _State_52._4;
        const gateway_factory$9 = _State_52._3;
        const now$19 = _State_52._2;
        const run_moonflow$9 = _State_52._1;
        const _cont_param$23 = _State_52._0;
        const selected$8 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
        if (_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$23)) {
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(prior, () => {
            const _p$27 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$23, "evaluated_at"), _M0FP46vectie8moonproj7browser4host4prop(prior, "evaluated_at"));
            return _p$27;
          }))) {
            const _tmp$80 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _p$27 = "Invocation evaluation time changed";
            const _bind$79 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$80, [_p$27]));
            let _tmp$81;
            if (_bind$79.$tag === 1) {
              const _ok = _bind$79;
              _tmp$81 = _ok._0;
            } else {
              return _bind$79;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$81));
          }
          const _p$27 = !_M0FP46vectie8moonproj7browser4host6truthy(prior);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$27)) {
            const _bind$79 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              invocation$9.val = _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), candidate, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "evaluated_at", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param$23, "evaluated_at") }, { _0: "recorded_at", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param$23, "evaluated_at") }], 2))]);
              return invocation$9.val;
            });
            if (_bind$79.$tag === 1) {
              const _ok = _bind$79;
              _ok._0;
            } else {
              return _bind$79;
            }
          }
          const _bind$79 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$28 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "artifactRef"), [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$23, "catalog_ref")]));
            return _p$28;
          });
          let _tmp$80;
          if (_bind$79.$tag === 1) {
            const _ok = _bind$79;
            _tmp$80 = _ok._0;
          } else {
            return _bind$79;
          }
          if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$80)) {
            const _tmp$81 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _p$28 = "Unsafe invocation catalog reference";
            const _bind$80 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$81, [_p$28]));
            let _tmp$82;
            if (_bind$80.$tag === 1) {
              const _ok = _bind$80;
              _tmp$82 = _ok._0;
            } else {
              return _bind$80;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$82));
          }
          const _bind$80 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host10read__json(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "join", [root$34, _M0FP46vectie8moonproj7browser4host4prop(_cont_param$23, "catalog_ref")]), _M0FP46vectie8moonproj7browser4host5undef()), (_cont_param$24) => {
            let _err;
            _L$2: {
              const _bind$81 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__49(_cont_param$24, run_moonflow$9, now$19, gateway_factory$9, catalog_snapshot$9, state$50, id$22, root$34, handoff$33, settings$9, task$9, invocation_file$9, invocation$9, invocation_catalog_file$9, invocation_snapshots$9, catalog_snapshots$9, _cont_param$23, selected$8, _cont$48, _err_cont$48));
              let _tmp$81;
              if (_bind$81.$tag === 1) {
                const _ok = _bind$81;
                _tmp$81 = _ok._0;
              } else {
                const _err$2 = _bind$81;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$82 = _tmp$81;
              if (_tmp$82.$tag === 1) {
                const _Some = _tmp$82;
                const _payload = _Some._0;
                _cont$48(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$48(_err);
          }, _err_cont$48);
          let _tmp$81;
          if (_bind$80.$tag === 1) {
            const _ok = _bind$80;
            _tmp$81 = _ok._0;
          } else {
            return _bind$80;
          }
          const _tmp$82 = _tmp$81;
          if (_tmp$82.$tag === 1) {
            const _Some = _tmp$82;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__49(_payload, run_moonflow$9, now$19, gateway_factory$9, catalog_snapshot$9, state$50, id$22, root$34, handoff$33, settings$9, task$9, invocation_file$9, invocation$9, invocation_catalog_file$9, invocation_snapshots$9, catalog_snapshots$9, _cont_param$23, selected$8, _cont$48, _err_cont$48);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          const _bind$79 = _M0FP46vectie8moonproj7browser4host4wait(() => catalog_snapshot$9(root$34, handoff$33, settings$9, _M0FP46vectie8moonproj7browser4host4prop(invocation$9.val, "evaluated_at")), (_cont_param$24) => {
            let _err;
            _L$2: {
              const _bind$80 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__51(_cont_param$24, run_moonflow$9, now$19, gateway_factory$9, catalog_snapshot$9, state$50, id$22, root$34, handoff$33, settings$9, task$9, invocation_file$9, invocation$9, invocation_catalog_file$9, invocation_snapshots$9, catalog_snapshots$9, selected$8, _cont$48, _err_cont$48));
              let _tmp$80;
              if (_bind$80.$tag === 1) {
                const _ok = _bind$80;
                _tmp$80 = _ok._0;
              } else {
                const _err$2 = _bind$80;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$81 = _tmp$80;
              if (_tmp$81.$tag === 1) {
                const _Some = _tmp$81;
                const _payload = _Some._0;
                _cont$48(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$48(_err);
          }, _err_cont$48);
          let _tmp$80;
          if (_bind$79.$tag === 1) {
            const _ok = _bind$79;
            _tmp$80 = _ok._0;
          } else {
            return _bind$79;
          }
          const _tmp$81 = _tmp$80;
          if (_tmp$81.$tag === 1) {
            const _Some = _tmp$81;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__51(_payload, run_moonflow$9, now$19, gateway_factory$9, catalog_snapshot$9, state$50, id$22, root$34, handoff$33, settings$9, task$9, invocation_file$9, invocation$9, invocation_catalog_file$9, invocation_snapshots$9, catalog_snapshots$9, selected$8, _cont$48, _err_cont$48);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }
      }
      case 53: {
        const _State_53 = _state$2;
        const _err_cont$49 = _State_53._19;
        const _cont$49 = _State_53._18;
        const catalog_snapshots$10 = _State_53._17;
        const invocation_snapshots$10 = _State_53._16;
        const invocation_catalog_file$10 = _State_53._15;
        const invocation$10 = _State_53._14;
        const prior$2 = _State_53._13;
        const invocation_file$10 = _State_53._12;
        const candidate$2 = _State_53._11;
        const task$10 = _State_53._10;
        const settings$10 = _State_53._9;
        const handoff$34 = _State_53._8;
        const root$35 = _State_53._7;
        const id$23 = _State_53._6;
        const state$51 = _State_53._5;
        const catalog_snapshot$10 = _State_53._4;
        const gateway_factory$10 = _State_53._3;
        const now$20 = _State_53._2;
        const run_moonflow$10 = _State_53._1;
        const _cont_param$24 = _State_53._0;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$24)) {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__52(_cont_param$24, run_moonflow$10, now$20, gateway_factory$10, catalog_snapshot$10, state$51, id$23, root$35, handoff$34, settings$10, task$10, candidate$2, invocation_file$10, prior$2, invocation$10, invocation_catalog_file$10, invocation_snapshots$10, catalog_snapshots$10, _cont$49, _err_cont$49);
          continue _L;
        } else {
          const _bind$79 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host10read__json(invocation_catalog_file$10, true), (_cont_param$25) => {
            let _err;
            _L$2: {
              const _bind$80 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__52(_cont_param$25, run_moonflow$10, now$20, gateway_factory$10, catalog_snapshot$10, state$51, id$23, root$35, handoff$34, settings$10, task$10, candidate$2, invocation_file$10, prior$2, invocation$10, invocation_catalog_file$10, invocation_snapshots$10, catalog_snapshots$10, _cont$49, _err_cont$49));
              let _tmp$80;
              if (_bind$80.$tag === 1) {
                const _ok = _bind$80;
                _tmp$80 = _ok._0;
              } else {
                const _err$2 = _bind$80;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$81 = _tmp$80;
              if (_tmp$81.$tag === 1) {
                const _Some = _tmp$81;
                const _payload = _Some._0;
                _cont$49(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$49(_err);
          }, _err_cont$49);
          let _tmp$80;
          if (_bind$79.$tag === 1) {
            const _ok = _bind$79;
            _tmp$80 = _ok._0;
          } else {
            return _bind$79;
          }
          const _tmp$81 = _tmp$80;
          if (_tmp$81.$tag === 1) {
            const _Some = _tmp$81;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__52(_payload, run_moonflow$10, now$20, gateway_factory$10, catalog_snapshot$10, state$51, id$23, root$35, handoff$34, settings$10, task$10, candidate$2, invocation_file$10, prior$2, invocation$10, invocation_catalog_file$10, invocation_snapshots$10, catalog_snapshots$10, _cont$49, _err_cont$49);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }
      }
      case 54: {
        const _State_54 = _state$2;
        const _err_cont$50 = _State_54._14;
        const _cont$50 = _State_54._13;
        const invocation_file$11 = _State_54._12;
        const candidate$3 = _State_54._11;
        const task$11 = _State_54._10;
        const settings$11 = _State_54._9;
        const handoff$35 = _State_54._8;
        const root$36 = _State_54._7;
        const id$24 = _State_54._6;
        const state$52 = _State_54._5;
        const catalog_snapshot$11 = _State_54._4;
        const gateway_factory$11 = _State_54._3;
        const now$21 = _State_54._2;
        const run_moonflow$11 = _State_54._1;
        const _cont_param$25 = _State_54._0;
        const _bind$79 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host11then__value(_cont_param$25, () => {
          const _p$27 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "json"), [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$25, "request")]), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "json"), [_M0FP46vectie8moonproj7browser4host4prop(candidate$3, "request")]));
          return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$27, () => {
            const _p$28 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "json"), [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$25, "input")]), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "json"), [_M0FP46vectie8moonproj7browser4host4prop(candidate$3, "input")]));
            return _p$28;
          }), () => {
            const _p$28 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "json"), [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$25, "config")]), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "json"), [_M0FP46vectie8moonproj7browser4host4prop(candidate$3, "config")]));
            return _p$28;
          });
        }));
        let _tmp$80;
        if (_bind$79.$tag === 1) {
          const _ok = _bind$79;
          _tmp$80 = _ok._0;
        } else {
          return _bind$79;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$80)) {
          const _tmp$81 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$27 = "Prior invocation changed; reconcile the original attempt";
          const _bind$80 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$81, [_p$27]));
          let _tmp$82;
          if (_bind$80.$tag === 1) {
            const _ok = _bind$80;
            _tmp$82 = _ok._0;
          } else {
            return _bind$80;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$82));
        }
        const invocation$11 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host8fallback(_cont_param$25, () => candidate$3));
        const _bind$80 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$81 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$27 = "runtime";
          const _tmp$82 = _M0FP46vectie8moonproj7browser4host4prop(task$11, "task_id");
          const _p$28 = "invocation-catalog.json";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$81, "join", [root$36, _p$27, _tmp$82, _p$28]);
        });
        let invocation_catalog_file$11;
        if (_bind$80.$tag === 1) {
          const _ok = _bind$80;
          invocation_catalog_file$11 = _ok._0;
        } else {
          return _bind$80;
        }
        const _bind$81 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$81 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$27 = "runtime";
          const _tmp$82 = _M0FP46vectie8moonproj7browser4host4prop(task$11, "task_id");
          const _p$28 = "invocations";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$81, "join", [root$36, _p$27, _tmp$82, _p$28]);
        });
        let invocation_snapshots$11;
        if (_bind$81.$tag === 1) {
          const _ok = _bind$81;
          invocation_snapshots$11 = _ok._0;
        } else {
          return _bind$81;
        }
        const _bind$82 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$81 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$27 = "runtime";
          const _tmp$82 = _M0FP46vectie8moonproj7browser4host4prop(task$11, "task_id");
          const _p$28 = "invocation-catalogs";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$81, "join", [root$36, _p$27, _tmp$82, _p$28]);
        });
        let catalog_snapshots$11;
        if (_bind$82.$tag === 1) {
          const _ok = _bind$82;
          catalog_snapshots$11 = _ok._0;
        } else {
          return _bind$82;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$25)) {
          const _bind$83 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$81 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
            const _p$27 = `${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha"), [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "json"), [_cont_param$25])]), "slice", [7]))}.json`;
            return _M0FP46vectie8moonproj7browser17deliverable__host10read__json(_M0FP46vectie8moonproj7browser4host4call(_tmp$81, "join", [catalog_snapshots$11, _p$27]), true);
          }, (_cont_param$26) => {
            let _err;
            _L$2: {
              const _bind$84 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__53(_cont_param$26, run_moonflow$11, now$21, gateway_factory$11, catalog_snapshot$11, state$52, id$24, root$36, handoff$35, settings$11, task$11, candidate$3, invocation_file$11, _cont_param$25, invocation$11, invocation_catalog_file$11, invocation_snapshots$11, catalog_snapshots$11, _cont$50, _err_cont$50));
              let _tmp$81;
              if (_bind$84.$tag === 1) {
                const _ok = _bind$84;
                _tmp$81 = _ok._0;
              } else {
                const _err$2 = _bind$84;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$82 = _tmp$81;
              if (_tmp$82.$tag === 1) {
                const _Some = _tmp$82;
                const _payload = _Some._0;
                _cont$50(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$50(_err);
          }, _err_cont$50);
          let _tmp$81;
          if (_bind$83.$tag === 1) {
            const _ok = _bind$83;
            _tmp$81 = _ok._0;
          } else {
            return _bind$83;
          }
          const _tmp$82 = _tmp$81;
          if (_tmp$82.$tag === 1) {
            const _Some = _tmp$82;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__53(_payload, run_moonflow$11, now$21, gateway_factory$11, catalog_snapshot$11, state$52, id$24, root$36, handoff$35, settings$11, task$11, candidate$3, invocation_file$11, _cont_param$25, invocation$11, invocation_catalog_file$11, invocation_snapshots$11, catalog_snapshots$11, _cont$50, _err_cont$50);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__53(_cont_param$25, run_moonflow$11, now$21, gateway_factory$11, catalog_snapshot$11, state$52, id$24, root$36, handoff$35, settings$11, task$11, candidate$3, invocation_file$11, _cont_param$25, invocation$11, invocation_catalog_file$11, invocation_snapshots$11, catalog_snapshots$11, _cont$50, _err_cont$50);
          continue _L;
        }
      }
      case 55: {
        const _State_55 = _state$2;
        const _err_cont$51 = _State_55._15;
        const _cont$51 = _State_55._14;
        const input_parts = _State_55._13;
        const candidate$4 = _State_55._12;
        const prepared_request = _State_55._11;
        const task$12 = _State_55._10;
        const settings$12 = _State_55._9;
        const handoff$36 = _State_55._8;
        const root$37 = _State_55._7;
        const id$25 = _State_55._6;
        const state$53 = _State_55._5;
        const catalog_snapshot$12 = _State_55._4;
        const gateway_factory$12 = _State_55._3;
        const now$22 = _State_55._2;
        const run_moonflow$12 = _State_55._1;
        const _bind$83 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$81 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha");
          const _p$27 = "\n";
          const _p$28 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$81, [_M0FP46vectie8moonproj7browser4host4call(input_parts, "join", [_p$27])]), _M0FP46vectie8moonproj7browser4host4prop(prepared_request, "input_digest"));
          return _p$28;
        });
        let _tmp$81;
        if (_bind$83.$tag === 1) {
          const _ok = _bind$83;
          _tmp$81 = _ok._0;
        } else {
          return _bind$83;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$81)) {
          const _tmp$82 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$27 = "Prepared input bytes changed; do not dispatch this attempt";
          const _bind$84 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$82, [_p$27]));
          let _tmp$83;
          if (_bind$84.$tag === 1) {
            const _ok = _bind$84;
            _tmp$83 = _ok._0;
          } else {
            return _bind$84;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$83));
        }
        const _bind$84 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$82 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$27 = "runtime";
          const _tmp$83 = _M0FP46vectie8moonproj7browser4host4prop(task$12, "task_id");
          const _p$28 = "invocation.json";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$82, "join", [root$37, _p$27, _tmp$83, _p$28]);
        });
        let invocation_file$12;
        if (_bind$84.$tag === 1) {
          const _ok = _bind$84;
          invocation_file$12 = _ok._0;
        } else {
          return _bind$84;
        }
        const _bind$85 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host10read__json(invocation_file$12, true), (_cont_param$26) => {
          let _err;
          _L$2: {
            const _bind$86 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__54(_cont_param$26, run_moonflow$12, now$22, gateway_factory$12, catalog_snapshot$12, state$53, id$25, root$37, handoff$36, settings$12, task$12, candidate$4, invocation_file$12, _cont$51, _err_cont$51));
            let _tmp$82;
            if (_bind$86.$tag === 1) {
              const _ok = _bind$86;
              _tmp$82 = _ok._0;
            } else {
              const _err$2 = _bind$86;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$83 = _tmp$82;
            if (_tmp$83.$tag === 1) {
              const _Some = _tmp$83;
              const _payload = _Some._0;
              _cont$51(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$51(_err);
        }, _err_cont$51);
        let _tmp$82;
        if (_bind$85.$tag === 1) {
          const _ok = _bind$85;
          _tmp$82 = _ok._0;
        } else {
          return _bind$85;
        }
        const _tmp$83 = _tmp$82;
        if (_tmp$83.$tag === 1) {
          const _Some = _tmp$83;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__54(_payload, run_moonflow$12, now$22, gateway_factory$12, catalog_snapshot$12, state$53, id$25, root$37, handoff$36, settings$12, task$12, candidate$4, invocation_file$12, _cont$51, _err_cont$51);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 56: {
        const _$42$for_56 = _state$2;
        const _err_cont$52 = _$42$for_56._17;
        const _cont$52 = _$42$for_56._16;
        const _bind$86 = _$42$for_56._15;
        const _bind$87 = _$42$for_56._14;
        const input_parts$2 = _$42$for_56._13;
        const candidate$5 = _$42$for_56._12;
        const prepared_request$2 = _$42$for_56._11;
        const task$13 = _$42$for_56._10;
        const settings$13 = _$42$for_56._9;
        const handoff$37 = _$42$for_56._8;
        const root$38 = _$42$for_56._7;
        const id$26 = _$42$for_56._6;
        const state$54 = _$42$for_56._5;
        const catalog_snapshot$13 = _$42$for_56._4;
        const gateway_factory$13 = _$42$for_56._3;
        const now$23 = _$42$for_56._2;
        const run_moonflow$13 = _$42$for_56._1;
        const _$7 = _$42$for_56._0;
        if (_$7 < _bind$86) {
          const ref_value = _bind$87[_$7];
          const _arg$5 = `${_M0FP46vectie8moonproj7browser4host6string(ref_value)}|`;
          const _arg$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha");
          const _bind$88 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host9bytes__at(root$38, ref_value), (_cont_param$26) => {
            let _err;
            _L$2: {
              const _bind$89 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__57(_cont_param$26, run_moonflow$13, now$23, gateway_factory$13, catalog_snapshot$13, state$54, id$26, root$38, handoff$37, settings$13, task$13, prepared_request$2, candidate$5, input_parts$2, _$7, _bind$87, _bind$86, _cont$52, _err_cont$52, _arg$5, _arg$6));
              let _tmp$84;
              if (_bind$89.$tag === 1) {
                const _ok = _bind$89;
                _tmp$84 = _ok._0;
              } else {
                const _err$2 = _bind$89;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$85 = _tmp$84;
              if (_tmp$85.$tag === 1) {
                const _Some = _tmp$85;
                const _payload = _Some._0;
                _cont$52(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$52(_err);
          }, _err_cont$52);
          let _tmp$84;
          if (_bind$88.$tag === 1) {
            const _ok = _bind$88;
            _tmp$84 = _ok._0;
          } else {
            return _bind$88;
          }
          const _tmp$85 = _tmp$84;
          if (_tmp$85.$tag === 1) {
            const _Some = _tmp$85;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__57(_payload, run_moonflow$13, now$23, gateway_factory$13, catalog_snapshot$13, state$54, id$26, root$38, handoff$37, settings$13, task$13, prepared_request$2, candidate$5, input_parts$2, _$7, _bind$87, _bind$86, _cont$52, _err_cont$52, _arg$5, _arg$6);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__55(undefined, run_moonflow$13, now$23, gateway_factory$13, catalog_snapshot$13, state$54, id$26, root$38, handoff$37, settings$13, task$13, prepared_request$2, candidate$5, input_parts$2, _cont$52, _err_cont$52);
          continue _L;
        }
      }
      case 57: {
        const _State_57 = _state$2;
        const _arg$5 = _State_57._20;
        const _arg$6 = _State_57._19;
        const _err_cont$53 = _State_57._18;
        const _cont$53 = _State_57._17;
        const _bind$88 = _State_57._16;
        const _bind$89 = _State_57._15;
        const _$8 = _State_57._14;
        const input_parts$3 = _State_57._13;
        const candidate$6 = _State_57._12;
        const prepared_request$3 = _State_57._11;
        const task$14 = _State_57._10;
        const settings$14 = _State_57._9;
        const handoff$38 = _State_57._8;
        const root$39 = _State_57._7;
        const id$27 = _State_57._6;
        const state$55 = _State_57._5;
        const catalog_snapshot$14 = _State_57._4;
        const gateway_factory$14 = _State_57._3;
        const now$24 = _State_57._2;
        const run_moonflow$14 = _State_57._1;
        const _cont_param$26 = _State_57._0;
        const _p$27 = `${_arg$6}${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_arg$5, [_cont_param$26]))}`;
        _M0FP46vectie8moonproj7browser4host4call(input_parts$3, "push", [_p$27]);
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS160410_2afor__56(_$8 + 1 | 0, run_moonflow$14, now$24, gateway_factory$14, catalog_snapshot$14, state$55, id$27, root$39, handoff$38, settings$14, task$14, prepared_request$3, candidate$6, input_parts$3, _bind$89, _bind$88, _cont$53, _err_cont$53);
        continue _L;
      }
      case 58: {
        const _State_58 = _state$2;
        const _err_cont$54 = _State_58._14;
        const _cont$54 = _State_58._13;
        const task$15 = _State_58._12;
        const current_value = _State_58._11;
        const review = _State_58._10;
        const settings$15 = _State_58._9;
        const handoff$39 = _State_58._8;
        const root$40 = _State_58._7;
        const id$28 = _State_58._6;
        const state$56 = _State_58._5;
        const catalog_snapshot$15 = _State_58._4;
        const gateway_factory$15 = _State_58._3;
        const now$25 = _State_58._2;
        const run_moonflow$15 = _State_58._1;
        const _cont_param$27 = _State_58._0;
        const _bind$90 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "prepareInvocation"), [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "handoff", _1: handoff$39 }, { _0: "projection", _1: current_value }, { _0: "taskId", _1: _M0FP46vectie8moonproj7browser4host4prop(task$15, "task_id") }, { _0: "preparedRequest", _1: _cont_param$27 }, { _0: "approval", _1: review }, { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser4host6invoke(now$25, []) }], 6))]));
        let candidate$7;
        if (_bind$90.$tag === 1) {
          const _ok = _bind$90;
          candidate$7 = _ok._0;
        } else {
          return _bind$90;
        }
        const input_parts$4 = _M0FP46vectie8moonproj7browser4host8sequence([]);
        const _bind$91 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$27, "input_artifacts"));
        const _bind$92 = _bind$91.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS160410_2afor__56(0, run_moonflow$15, now$25, gateway_factory$15, catalog_snapshot$15, state$56, id$28, root$40, handoff$39, settings$15, task$15, _cont_param$27, candidate$7, input_parts$4, _bind$91, _bind$92, _cont$54, _err_cont$54);
        continue _L;
      }
      case 59: {
        const _State_59 = _state$2;
        const _err_cont$55 = _State_59._14;
        const _cont$55 = _State_59._13;
        const task$16 = _State_59._12;
        const current_value$2 = _State_59._11;
        const review$2 = _State_59._10;
        const settings$16 = _State_59._9;
        const handoff$40 = _State_59._8;
        const root$41 = _State_59._7;
        const id$29 = _State_59._6;
        const state$57 = _State_59._5;
        const catalog_snapshot$16 = _State_59._4;
        const gateway_factory$16 = _State_59._3;
        const now$26 = _State_59._2;
        const run_moonflow$16 = _State_59._1;
        const _bind$93 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$84 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$28 = `.moonsuite/products/moonflow/runs/${_M0FP46vectie8moonproj7browser4host6string(id$29)}/dispatch/${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(task$16, "request_id"))}.request.json`;
          return _M0FP46vectie8moonproj7browser17deliverable__host10read__json(_M0FP46vectie8moonproj7browser4host4call(_tmp$84, "join", [root$41, _p$28]), _M0FP46vectie8moonproj7browser4host5undef());
        }, (_cont_param$28) => {
          let _err;
          _L$2: {
            const _bind$94 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__58(_cont_param$28, run_moonflow$16, now$26, gateway_factory$16, catalog_snapshot$16, state$57, id$29, root$41, handoff$40, settings$16, review$2, current_value$2, task$16, _cont$55, _err_cont$55));
            let _tmp$84;
            if (_bind$94.$tag === 1) {
              const _ok = _bind$94;
              _tmp$84 = _ok._0;
            } else {
              const _err$2 = _bind$94;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$85 = _tmp$84;
            if (_tmp$85.$tag === 1) {
              const _Some = _tmp$85;
              const _payload = _Some._0;
              _cont$55(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$55(_err);
        }, _err_cont$55);
        let _tmp$84;
        if (_bind$93.$tag === 1) {
          const _ok = _bind$93;
          _tmp$84 = _ok._0;
        } else {
          return _bind$93;
        }
        const _tmp$85 = _tmp$84;
        if (_tmp$85.$tag === 1) {
          const _Some = _tmp$85;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__58(_payload, run_moonflow$16, now$26, gateway_factory$16, catalog_snapshot$16, state$57, id$29, root$41, handoff$40, settings$16, review$2, current_value$2, task$16, _cont$55, _err_cont$55);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 60: {
        const _State_60 = _state$2;
        const _err_cont$56 = _State_60._13;
        const _cont$56 = _State_60._12;
        const review$3 = _State_60._11;
        const settings$17 = _State_60._10;
        const handoff$41 = _State_60._9;
        const root$42 = _State_60._8;
        const id$30 = _State_60._7;
        const body$15 = _State_60._6;
        const state$58 = _State_60._5;
        const catalog_snapshot$17 = _State_60._4;
        const gateway_factory$17 = _State_60._3;
        const now$27 = _State_60._2;
        const run_moonflow$17 = _State_60._1;
        const _cont_param$28 = _State_60._0;
        const _bind$94 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$86 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "projectDeliverable"), [handoff$41, _cont_param$28]), "tasks");
          const _p$28 = (t) => {
            const _p$29 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(t, "task_id"), _M0FP46vectie8moonproj7browser4host4prop(body$15, "taskId"));
            return _p$29;
          };
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$86, "find", [_p$28]);
        });
        let task$17;
        if (_bind$94.$tag === 1) {
          const _ok = _bind$94;
          task$17 = _ok._0;
        } else {
          return _bind$94;
        }
        const _p$28 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(task$17, "dispatchable"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$28, () => {
          const _p$29 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(task$17, "reconcilable"));
          return _p$29;
        }))) {
          const _tmp$86 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$29 = "Choose an active MoonFlow-prepared task or a blocked unknown attempt to reconcile";
          const _bind$95 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$86, [_p$29]));
          let _tmp$87;
          if (_bind$95.$tag === 1) {
            const _ok = _bind$95;
            _tmp$87 = _ok._0;
          } else {
            return _bind$95;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$87));
        }
        const _bind$95 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host17reviewed__outputs(root$42, handoff$41, _cont_param$28, _M0FP46vectie8moonproj7browser4host4prop(task$17, "dependencies")), (_cont_param$29) => {
          let _err;
          _L$2: {
            const _bind$96 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__59(_cont_param$29, run_moonflow$17, now$27, gateway_factory$17, catalog_snapshot$17, state$58, id$30, root$42, handoff$41, settings$17, review$3, _cont_param$28, task$17, _cont$56, _err_cont$56));
            let _tmp$86;
            if (_bind$96.$tag === 1) {
              const _ok = _bind$96;
              _tmp$86 = _ok._0;
            } else {
              const _err$2 = _bind$96;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$87 = _tmp$86;
            if (_tmp$87.$tag === 1) {
              const _Some = _tmp$87;
              const _payload = _Some._0;
              _cont$56(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$56(_err);
        }, _err_cont$56);
        let _tmp$86;
        if (_bind$95.$tag === 1) {
          const _ok = _bind$95;
          _tmp$86 = _ok._0;
        } else {
          return _bind$95;
        }
        const _tmp$87 = _tmp$86;
        if (_tmp$87.$tag === 1) {
          const _Some = _tmp$87;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__59(_payload, run_moonflow$17, now$27, gateway_factory$17, catalog_snapshot$17, state$58, id$30, root$42, handoff$41, settings$17, review$3, _cont_param$28, task$17, _cont$56, _err_cont$56);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 61: {
        const _State_61 = _state$2;
        const _err_cont$57 = _State_61._12;
        const _cont$57 = _State_61._11;
        const handoff$42 = _State_61._10;
        const root$43 = _State_61._9;
        const id$31 = _State_61._8;
        const body$16 = _State_61._7;
        const state$59 = _State_61._6;
        const catalog_snapshot$18 = _State_61._5;
        const projection$6 = _State_61._4;
        const gateway_factory$18 = _State_61._3;
        const now$28 = _State_61._2;
        const run_moonflow$18 = _State_61._1;
        const _cont_param$29 = _State_61._0;
        const settings$18 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$29, "settings");
        const review$4 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$29, "review");
        const _p$29 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(settings$18, "moonclaw_workspace_root"), root$43);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$29)) {
          const _tmp$88 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$30 = "MoonClaw gateway must be configured to serve this exact deliverable root";
          const _bind$96 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$88, [_p$30]));
          let _tmp$89;
          if (_bind$96.$tag === 1) {
            const _ok = _bind$96;
            _tmp$89 = _ok._0;
          } else {
            return _bind$96;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$89));
        }
        const _bind$96 = _M0FP46vectie8moonproj7browser4host4wait(() => projection$6(id$31), (_cont_param$30) => {
          let _err;
          _L$2: {
            const _bind$97 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__60(_cont_param$30, run_moonflow$18, now$28, gateway_factory$18, catalog_snapshot$18, state$59, body$16, id$31, root$43, handoff$42, settings$18, review$4, _cont$57, _err_cont$57));
            let _tmp$88;
            if (_bind$97.$tag === 1) {
              const _ok = _bind$97;
              _tmp$88 = _ok._0;
            } else {
              const _err$2 = _bind$97;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$89 = _tmp$88;
            if (_tmp$89.$tag === 1) {
              const _Some = _tmp$89;
              const _payload = _Some._0;
              _cont$57(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$57(_err);
        }, _err_cont$57);
        let _tmp$88;
        if (_bind$96.$tag === 1) {
          const _ok = _bind$96;
          _tmp$88 = _ok._0;
        } else {
          return _bind$96;
        }
        const _tmp$89 = _tmp$88;
        if (_tmp$89.$tag === 1) {
          const _Some = _tmp$89;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__60(_payload, run_moonflow$18, now$28, gateway_factory$18, catalog_snapshot$18, state$59, body$16, id$31, root$43, handoff$42, settings$18, review$4, _cont$57, _err_cont$57);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 62: {
        const _State_62 = _state$2;
        const _err_cont$58 = _State_62._18;
        const _cont$58 = _State_62._17;
        const handoff$43 = _State_62._16;
        const root$44 = _State_62._15;
        const id$32 = _State_62._14;
        const body$17 = _State_62._13;
        const action$14 = _State_62._12;
        const state$60 = _State_62._11;
        const catalog_snapshot$19 = _State_62._10;
        const approval = _State_62._9;
        const persist_evidence$22 = _State_62._8;
        const evidence_bytes$20 = _State_62._7;
        const persist$32 = _State_62._6;
        const projection$7 = _State_62._5;
        const root_for$19 = _State_62._4;
        const gateway_factory$19 = _State_62._3;
        const now$29 = _State_62._2;
        const run_moonflow$19 = _State_62._1;
        const _p$30 = "dispatch";
        const _p$31 = _M0FP46vectie8moonproj7browser4host4same(action$14, _p$30);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$31)) {
          const _bind$97 = _M0FP46vectie8moonproj7browser4host4wait(() => approval(handoff$43, true), (_cont_param$30) => {
            let _err;
            _L$2: {
              const _bind$98 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__61(_cont_param$30, run_moonflow$19, now$29, gateway_factory$19, projection$7, catalog_snapshot$19, state$60, body$17, id$32, root$44, handoff$43, _cont$58, _err_cont$58));
              let _tmp$90;
              if (_bind$98.$tag === 1) {
                const _ok = _bind$98;
                _tmp$90 = _ok._0;
              } else {
                const _err$2 = _bind$98;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$91 = _tmp$90;
              if (_tmp$91.$tag === 1) {
                const _Some = _tmp$91;
                const _payload = _Some._0;
                _cont$58(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$58(_err);
          }, _err_cont$58);
          let _tmp$90;
          if (_bind$97.$tag === 1) {
            const _ok = _bind$97;
            _tmp$90 = _ok._0;
          } else {
            return _bind$97;
          }
          const _tmp$91 = _tmp$90;
          if (_tmp$91.$tag === 1) {
            const _Some = _tmp$91;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__61(_payload, run_moonflow$19, now$29, gateway_factory$19, projection$7, catalog_snapshot$19, state$60, body$17, id$32, root$44, handoff$43, _cont$58, _err_cont$58);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__41(undefined, now$29, root_for$19, projection$7, persist$32, evidence_bytes$20, persist_evidence$22, state$60, action$14, body$17, id$32, root$44, handoff$43, _cont$58, _err_cont$58);
          continue _L;
        }
      }
      case 63: {
        const _State_63 = _state$2;
        const id$33 = _State_63._2;
        const state$61 = _State_63._1;
        const _bind$97 = _M0FP46vectie8moonproj7browser4host7checked(() => state$61(id$33));
        let _tmp$90;
        if (_bind$97.$tag === 1) {
          const _ok = _bind$97;
          _tmp$90 = _ok._0;
        } else {
          return _bind$97;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$90));
      }
      case 64: {
        const _State_64 = _state$2;
        const _err_cont$59 = _State_64._6;
        const _cont$59 = _State_64._5;
        const selected$9 = _State_64._4;
        const root$45 = _State_64._3;
        const id$34 = _State_64._2;
        const state$62 = _State_64._1;
        const _bind$98 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$91 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$32 = "flow/capability-catalog.json";
          return _M0FP46vectie8moonproj7browser17deliverable__host12atomic__json(_M0FP46vectie8moonproj7browser4host4call(_tmp$91, "join", [root$45, _p$32]), _M0FP46vectie8moonproj7browser4host4prop(selected$9, "catalog"));
        }, (_cont_param$30) => {
          let _err;
          _L$2: {
            const _bind$99 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__63(_cont_param$30, state$62, id$34));
            let _tmp$91;
            if (_bind$99.$tag === 1) {
              const _ok = _bind$99;
              _tmp$91 = _ok._0;
            } else {
              const _err$2 = _bind$99;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$92 = _tmp$91;
            if (_tmp$92.$tag === 1) {
              const _Some = _tmp$92;
              const _payload = _Some._0;
              _cont$59(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$59(_err);
        }, _err_cont$59);
        let _tmp$91;
        if (_bind$98.$tag === 1) {
          const _ok = _bind$98;
          _tmp$91 = _ok._0;
        } else {
          return _bind$98;
        }
        const _tmp$92 = _tmp$91;
        if (_tmp$92.$tag === 1) {
          const _Some = _tmp$92;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__63(_payload, state$62, id$34);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 65: {
        const _State_65 = _state$2;
        const _err_cont$60 = _State_65._8;
        const _cont$60 = _State_65._7;
        const selected$10 = _State_65._6;
        const handoff$44 = _State_65._5;
        const root$46 = _State_65._4;
        const id$35 = _State_65._3;
        const state$63 = _State_65._2;
        const finish_preparation = _State_65._1;
        const _bind$99 = _M0FP46vectie8moonproj7browser4host4wait(() => finish_preparation(root$46, handoff$44), (_cont_param$30) => {
          let _err;
          _L$2: {
            const _bind$100 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__64(_cont_param$30, state$63, id$35, root$46, selected$10, _cont$60, _err_cont$60));
            let _tmp$93;
            if (_bind$100.$tag === 1) {
              const _ok = _bind$100;
              _tmp$93 = _ok._0;
            } else {
              const _err$2 = _bind$100;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$94 = _tmp$93;
            if (_tmp$94.$tag === 1) {
              const _Some = _tmp$94;
              const _payload = _Some._0;
              _cont$60(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$60(_err);
        }, _err_cont$60);
        let _tmp$93;
        if (_bind$99.$tag === 1) {
          const _ok = _bind$99;
          _tmp$93 = _ok._0;
        } else {
          return _bind$99;
        }
        const _tmp$94 = _tmp$93;
        if (_tmp$94.$tag === 1) {
          const _Some = _tmp$94;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__64(_payload, state$63, id$35, root$46, selected$10, _cont$60, _err_cont$60);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 66: {
        const _State_66 = _state$2;
        const _err_cont$61 = _State_66._10;
        const _cont$61 = _State_66._9;
        const selected$11 = _State_66._8;
        const settings$19 = _State_66._7;
        const handoff$45 = _State_66._6;
        const root$47 = _State_66._5;
        const id$36 = _State_66._4;
        const state$64 = _State_66._3;
        const finish_preparation$2 = _State_66._2;
        const run_moonflow$20 = _State_66._1;
        const _bind$100 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$95 = _M0FP46vectie8moonproj7browser4host4prop(settings$19, "moonflow_binary");
          const _p$32 = "prepare-next";
          return _M0FP46vectie8moonproj7browser4host6invoke(run_moonflow$20, [_tmp$95, _M0FP46vectie8moonproj7browser4host8sequence([_p$32, root$47, id$36, _M0FP46vectie8moonproj7browser4host4prop(selected$11, "ref"), _M0FP46vectie8moonproj7browser4host4prop(selected$11, "evaluated_at")])]);
        }, (_cont_param$30) => {
          let _err;
          _L$2: {
            const _bind$101 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__65(_cont_param$30, finish_preparation$2, state$64, id$36, root$47, handoff$45, selected$11, _cont$61, _err_cont$61));
            let _tmp$95;
            if (_bind$101.$tag === 1) {
              const _ok = _bind$101;
              _tmp$95 = _ok._0;
            } else {
              const _err$2 = _bind$101;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$96 = _tmp$95;
            if (_tmp$96.$tag === 1) {
              const _Some = _tmp$96;
              const _payload = _Some._0;
              _cont$61(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$61(_err);
        }, _err_cont$61);
        let _tmp$95;
        if (_bind$100.$tag === 1) {
          const _ok = _bind$100;
          _tmp$95 = _ok._0;
        } else {
          return _bind$100;
        }
        const _tmp$96 = _tmp$95;
        if (_tmp$96.$tag === 1) {
          const _Some = _tmp$96;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__65(_payload, finish_preparation$2, state$64, id$36, root$47, handoff$45, selected$11, _cont$61, _err_cont$61);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 67: {
        const _State_67 = _state$2;
        const _err_cont$62 = _State_67._11;
        const _cont$62 = _State_67._10;
        const before = _State_67._9;
        const selected$12 = _State_67._8;
        const settings$20 = _State_67._7;
        const handoff$46 = _State_67._6;
        const root$48 = _State_67._5;
        const id$37 = _State_67._4;
        const state$65 = _State_67._3;
        const finish_preparation$3 = _State_67._2;
        const run_moonflow$21 = _State_67._1;
        const _bind$101 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$97 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$32 = "runtime/prepare-intent.json";
          const _tmp$98 = _M0FP46vectie8moonproj7browser4host4call(_tmp$97, "join", [root$48, _p$32]);
          const _tmp$99 = { _0: "run_id", _1: id$37 };
          const _tmp$100 = { _0: "catalog_ref", _1: _M0FP46vectie8moonproj7browser4host4prop(selected$12, "ref") };
          const _tmp$101 = { _0: "catalog_digest", _1: _M0FP46vectie8moonproj7browser4host4prop(selected$12, "digest") };
          const _tmp$102 = { _0: "evaluated_at", _1: _M0FP46vectie8moonproj7browser4host4prop(selected$12, "evaluated_at") };
          const _tmp$103 = _M0FP46vectie8moonproj7browser4host4prop(before, "items");
          const _p$33 = (i) => _M0FP46vectie8moonproj7browser4host4prop(i, "request_id");
          return _M0FP46vectie8moonproj7browser17deliverable__host12atomic__json(_tmp$98, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$99, _tmp$100, _tmp$101, _tmp$102, { _0: "before_request_ids", _1: _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(_tmp$103, "map", [_p$33]), "filter", [_M0FP46vectie8moonproj7browser4host13global__value("Boolean")]) }], 5)));
        }, (_cont_param$30) => {
          let _err;
          _L$2: {
            const _bind$102 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__66(_cont_param$30, run_moonflow$21, finish_preparation$3, state$65, id$37, root$48, handoff$46, settings$20, selected$12, _cont$62, _err_cont$62));
            let _tmp$97;
            if (_bind$102.$tag === 1) {
              const _ok = _bind$102;
              _tmp$97 = _ok._0;
            } else {
              const _err$2 = _bind$102;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$98 = _tmp$97;
            if (_tmp$98.$tag === 1) {
              const _Some = _tmp$98;
              const _payload = _Some._0;
              _cont$62(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$62(_err);
        }, _err_cont$62);
        let _tmp$97;
        if (_bind$101.$tag === 1) {
          const _ok = _bind$101;
          _tmp$97 = _ok._0;
        } else {
          return _bind$101;
        }
        const _tmp$98 = _tmp$97;
        if (_tmp$98.$tag === 1) {
          const _Some = _tmp$98;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__66(_payload, run_moonflow$21, finish_preparation$3, state$65, id$37, root$48, handoff$46, settings$20, selected$12, _cont$62, _err_cont$62);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 68: {
        const _State_68 = _state$2;
        const _err_cont$63 = _State_68._10;
        const _cont$63 = _State_68._9;
        const selected$13 = _State_68._8;
        const settings$21 = _State_68._7;
        const handoff$47 = _State_68._6;
        const root$49 = _State_68._5;
        const id$38 = _State_68._4;
        const state$66 = _State_68._3;
        const finish_preparation$4 = _State_68._2;
        const run_moonflow$22 = _State_68._1;
        const _cont_param$30 = _State_68._0;
        const _bind$102 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$99 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "projectDeliverable"), [handoff$47, _cont_param$30]), "tasks");
          const _p$32 = (t) => _M0FP46vectie8moonproj7browser4host4prop(t, "accepted");
          const _tmp$100 = _M0FP46vectie8moonproj7browser4host4call(_tmp$99, "filter", [_p$32]);
          const _p$33 = (t) => _M0FP46vectie8moonproj7browser4host4prop(t, "task_id");
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$100, "map", [_p$33]);
        });
        let accepted;
        if (_bind$102.$tag === 1) {
          const _ok = _bind$102;
          accepted = _ok._0;
        } else {
          return _bind$102;
        }
        const _bind$103 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host17reviewed__outputs(root$49, handoff$47, _cont_param$30, accepted), (_cont_param$31) => {
          let _err;
          _L$2: {
            const _bind$104 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__67(_cont_param$31, run_moonflow$22, finish_preparation$4, state$66, id$38, root$49, handoff$47, settings$21, selected$13, _cont_param$30, _cont$63, _err_cont$63));
            let _tmp$99;
            if (_bind$104.$tag === 1) {
              const _ok = _bind$104;
              _tmp$99 = _ok._0;
            } else {
              const _err$2 = _bind$104;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$100 = _tmp$99;
            if (_tmp$100.$tag === 1) {
              const _Some = _tmp$100;
              const _payload = _Some._0;
              _cont$63(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$63(_err);
        }, _err_cont$63);
        let _tmp$99;
        if (_bind$103.$tag === 1) {
          const _ok = _bind$103;
          _tmp$99 = _ok._0;
        } else {
          return _bind$103;
        }
        const _tmp$100 = _tmp$99;
        if (_tmp$100.$tag === 1) {
          const _Some = _tmp$100;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__67(_payload, run_moonflow$22, finish_preparation$4, state$66, id$38, root$49, handoff$47, settings$21, selected$13, _cont_param$30, _cont$63, _err_cont$63);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 69: {
        const _State_69 = _state$2;
        const _err_cont$64 = _State_69._11;
        const _cont$64 = _State_69._10;
        const selected$14 = _State_69._9;
        const settings$22 = _State_69._8;
        const handoff$48 = _State_69._7;
        const root$50 = _State_69._6;
        const id$39 = _State_69._5;
        const state$67 = _State_69._4;
        const finish_preparation$5 = _State_69._3;
        const projection$8 = _State_69._2;
        const run_moonflow$23 = _State_69._1;
        const _bind$104 = _M0FP46vectie8moonproj7browser4host4wait(() => projection$8(id$39), (_cont_param$31) => {
          let _err;
          _L$2: {
            const _bind$105 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__68(_cont_param$31, run_moonflow$23, finish_preparation$5, state$67, id$39, root$50, handoff$48, settings$22, selected$14, _cont$64, _err_cont$64));
            let _tmp$101;
            if (_bind$105.$tag === 1) {
              const _ok = _bind$105;
              _tmp$101 = _ok._0;
            } else {
              const _err$2 = _bind$105;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$102 = _tmp$101;
            if (_tmp$102.$tag === 1) {
              const _Some = _tmp$102;
              const _payload = _Some._0;
              _cont$64(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$64(_err);
        }, _err_cont$64);
        let _tmp$101;
        if (_bind$104.$tag === 1) {
          const _ok = _bind$104;
          _tmp$101 = _ok._0;
        } else {
          return _bind$104;
        }
        const _tmp$102 = _tmp$101;
        if (_tmp$102.$tag === 1) {
          const _Some = _tmp$102;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__68(_payload, run_moonflow$23, finish_preparation$5, state$67, id$39, root$50, handoff$48, settings$22, selected$14, _cont$64, _err_cont$64);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 70: {
        const _State_70 = _state$2;
        const _err_cont$65 = _State_70._11;
        const _cont$65 = _State_70._10;
        const selected$15 = _State_70._9;
        const settings$23 = _State_70._8;
        const handoff$49 = _State_70._7;
        const root$51 = _State_70._6;
        const id$40 = _State_70._5;
        const state$68 = _State_70._4;
        const finish_preparation$6 = _State_70._3;
        const projection$9 = _State_70._2;
        const run_moonflow$24 = _State_70._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__69(undefined, run_moonflow$24, projection$9, finish_preparation$6, state$68, id$40, root$51, handoff$49, settings$23, selected$15, _cont$65, _err_cont$65);
        continue _L;
      }
      case 71: {
        const _State_71 = _state$2;
        const _err_cont$66 = _State_71._11;
        const _cont$66 = _State_71._10;
        const selected$16 = _State_71._9;
        const settings$24 = _State_71._8;
        const handoff$50 = _State_71._7;
        const root$52 = _State_71._6;
        const id$41 = _State_71._5;
        const state$69 = _State_71._4;
        const finish_preparation$7 = _State_71._3;
        const projection$10 = _State_71._2;
        const run_moonflow$25 = _State_71._1;
        const _cont_param$31 = _State_71._0;
        const _p$32 = !_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$31);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$32)) {
          const _bind$105 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$103 = _M0FP46vectie8moonproj7browser4host4prop(settings$24, "moonflow_binary");
            const _p$33 = "import-conformant-graph";
            const _tmp$104 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
            const _p$34 = "flow/work-graph.json";
            return _M0FP46vectie8moonproj7browser4host6invoke(run_moonflow$25, [_tmp$103, _M0FP46vectie8moonproj7browser4host8sequence([_p$33, root$52, _M0FP46vectie8moonproj7browser4host4call(_tmp$104, "join", [root$52, _p$34]), _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "join", [root$52, _M0FP46vectie8moonproj7browser4host4prop(selected$16, "ref")]), _M0FP46vectie8moonproj7browser4host4prop(selected$16, "evaluated_at")])]);
          }, (_cont_param$32) => {
            let _err;
            _L$2: {
              const _bind$106 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__70(_cont_param$32, run_moonflow$25, projection$10, finish_preparation$7, state$69, id$41, root$52, handoff$50, settings$24, selected$16, _cont$66, _err_cont$66));
              let _tmp$103;
              if (_bind$106.$tag === 1) {
                const _ok = _bind$106;
                _tmp$103 = _ok._0;
              } else {
                const _err$2 = _bind$106;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$104 = _tmp$103;
              if (_tmp$104.$tag === 1) {
                const _Some = _tmp$104;
                const _payload = _Some._0;
                _cont$66(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$66(_err);
          }, _err_cont$66);
          let _tmp$103;
          if (_bind$105.$tag === 1) {
            const _ok = _bind$105;
            _tmp$103 = _ok._0;
          } else {
            return _bind$105;
          }
          const _tmp$104 = _tmp$103;
          if (_tmp$104.$tag === 1) {
            const _Some = _tmp$104;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__70(_payload, run_moonflow$25, projection$10, finish_preparation$7, state$69, id$41, root$52, handoff$50, settings$24, selected$16, _cont$66, _err_cont$66);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__69(undefined, run_moonflow$25, projection$10, finish_preparation$7, state$69, id$41, root$52, handoff$50, settings$24, selected$16, _cont$66, _err_cont$66);
          continue _L;
        }
      }
      case 72: {
        const _State_72 = _state$2;
        const _err_cont$67 = _State_72._10;
        const _cont$67 = _State_72._9;
        const settings$25 = _State_72._8;
        const handoff$51 = _State_72._7;
        const root$53 = _State_72._6;
        const id$42 = _State_72._5;
        const state$70 = _State_72._4;
        const finish_preparation$8 = _State_72._3;
        const projection$11 = _State_72._2;
        const run_moonflow$26 = _State_72._1;
        const _cont_param$32 = _State_72._0;
        const _bind$105 = _M0FP46vectie8moonproj7browser4host4wait(() => projection$11(id$42), (_cont_param$33) => {
          let _err;
          _L$2: {
            const _bind$106 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__71(_cont_param$33, run_moonflow$26, projection$11, finish_preparation$8, state$70, id$42, root$53, handoff$51, settings$25, _cont_param$32, _cont$67, _err_cont$67));
            let _tmp$103;
            if (_bind$106.$tag === 1) {
              const _ok = _bind$106;
              _tmp$103 = _ok._0;
            } else {
              const _err$2 = _bind$106;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$104 = _tmp$103;
            if (_tmp$104.$tag === 1) {
              const _Some = _tmp$104;
              const _payload = _Some._0;
              _cont$67(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$67(_err);
        }, _err_cont$67);
        let _tmp$103;
        if (_bind$105.$tag === 1) {
          const _ok = _bind$105;
          _tmp$103 = _ok._0;
        } else {
          return _bind$105;
        }
        const _tmp$104 = _tmp$103;
        if (_tmp$104.$tag === 1) {
          const _Some = _tmp$104;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__71(_payload, run_moonflow$26, projection$11, finish_preparation$8, state$70, id$42, root$53, handoff$51, settings$25, _cont_param$32, _cont$67, _err_cont$67);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 73: {
        const _State_73 = _state$2;
        const _err_cont$68 = _State_73._12;
        const _cont$68 = _State_73._11;
        const settings$26 = _State_73._10;
        const handoff$52 = _State_73._9;
        const root$54 = _State_73._8;
        const id$43 = _State_73._7;
        const state$71 = _State_73._6;
        const finish_preparation$9 = _State_73._5;
        const catalog_snapshot$20 = _State_73._4;
        const projection$12 = _State_73._3;
        const now$30 = _State_73._2;
        const run_moonflow$27 = _State_73._1;
        const _bind$106 = _M0FP46vectie8moonproj7browser4host4wait(() => catalog_snapshot$20(root$54, handoff$52, settings$26, _M0FP46vectie8moonproj7browser4host6invoke(now$30, [])), (_cont_param$33) => {
          let _err;
          _L$2: {
            const _bind$107 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__72(_cont_param$33, run_moonflow$27, projection$12, finish_preparation$9, state$71, id$43, root$54, handoff$52, settings$26, _cont$68, _err_cont$68));
            let _tmp$105;
            if (_bind$107.$tag === 1) {
              const _ok = _bind$107;
              _tmp$105 = _ok._0;
            } else {
              const _err$2 = _bind$107;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$106 = _tmp$105;
            if (_tmp$106.$tag === 1) {
              const _Some = _tmp$106;
              const _payload = _Some._0;
              _cont$68(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$68(_err);
        }, _err_cont$68);
        let _tmp$105;
        if (_bind$106.$tag === 1) {
          const _ok = _bind$106;
          _tmp$105 = _ok._0;
        } else {
          return _bind$106;
        }
        const _tmp$106 = _tmp$105;
        if (_tmp$106.$tag === 1) {
          const _Some = _tmp$106;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__72(_payload, run_moonflow$27, projection$12, finish_preparation$9, state$71, id$43, root$54, handoff$52, settings$26, _cont$68, _err_cont$68);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 74: {
        const _State_74 = _state$2;
        const _err_cont$69 = _State_74._11;
        const _cont$69 = _State_74._10;
        const handoff$53 = _State_74._9;
        const root$55 = _State_74._8;
        const id$44 = _State_74._7;
        const state$72 = _State_74._6;
        const finish_preparation$10 = _State_74._5;
        const catalog_snapshot$21 = _State_74._4;
        const projection$13 = _State_74._3;
        const now$31 = _State_74._2;
        const run_moonflow$28 = _State_74._1;
        const _cont_param$33 = _State_74._0;
        const settings$27 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$33, "settings");
        const _bind$107 = _M0FP46vectie8moonproj7browser4host4wait(() => finish_preparation$10(root$55, handoff$53), (_cont_param$34) => {
          let _err;
          _L$2: {
            const _bind$108 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__73(_cont_param$34, run_moonflow$28, now$31, projection$13, catalog_snapshot$21, finish_preparation$10, state$72, id$44, root$55, handoff$53, settings$27, _cont$69, _err_cont$69));
            let _tmp$107;
            if (_bind$108.$tag === 1) {
              const _ok = _bind$108;
              _tmp$107 = _ok._0;
            } else {
              const _err$2 = _bind$108;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$108 = _tmp$107;
            if (_tmp$108.$tag === 1) {
              const _Some = _tmp$108;
              const _payload = _Some._0;
              _cont$69(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$69(_err);
        }, _err_cont$69);
        let _tmp$107;
        if (_bind$107.$tag === 1) {
          const _ok = _bind$107;
          _tmp$107 = _ok._0;
        } else {
          return _bind$107;
        }
        const _tmp$108 = _tmp$107;
        if (_tmp$108.$tag === 1) {
          const _Some = _tmp$108;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__73(_payload, run_moonflow$28, now$31, projection$13, catalog_snapshot$21, finish_preparation$10, state$72, id$44, root$55, handoff$53, settings$27, _cont$69, _err_cont$69);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 75: {
        const _State_75 = _state$2;
        const _err_cont$70 = _State_75._19;
        const _cont$70 = _State_75._18;
        const handoff$54 = _State_75._17;
        const root$56 = _State_75._16;
        const id$45 = _State_75._15;
        const body$18 = _State_75._14;
        const action$15 = _State_75._13;
        const state$73 = _State_75._12;
        const finish_preparation$11 = _State_75._11;
        const catalog_snapshot$22 = _State_75._10;
        const approval$2 = _State_75._9;
        const persist_evidence$23 = _State_75._8;
        const evidence_bytes$21 = _State_75._7;
        const persist$33 = _State_75._6;
        const projection$14 = _State_75._5;
        const root_for$20 = _State_75._4;
        const gateway_factory$20 = _State_75._3;
        const now$32 = _State_75._2;
        const run_moonflow$29 = _State_75._1;
        const _p$33 = "prepare";
        const _p$34 = _M0FP46vectie8moonproj7browser4host4same(action$15, _p$33);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$34)) {
          const _bind$108 = _M0FP46vectie8moonproj7browser4host4wait(() => approval$2(handoff$54, _M0FP46vectie8moonproj7browser4host5undef()), (_cont_param$34) => {
            let _err;
            _L$2: {
              const _bind$109 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__74(_cont_param$34, run_moonflow$29, now$32, projection$14, catalog_snapshot$22, finish_preparation$11, state$73, id$45, root$56, handoff$54, _cont$70, _err_cont$70));
              let _tmp$109;
              if (_bind$109.$tag === 1) {
                const _ok = _bind$109;
                _tmp$109 = _ok._0;
              } else {
                const _err$2 = _bind$109;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$110 = _tmp$109;
              if (_tmp$110.$tag === 1) {
                const _Some = _tmp$110;
                const _payload = _Some._0;
                _cont$70(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$70(_err);
          }, _err_cont$70);
          let _tmp$109;
          if (_bind$108.$tag === 1) {
            const _ok = _bind$108;
            _tmp$109 = _ok._0;
          } else {
            return _bind$108;
          }
          const _tmp$110 = _tmp$109;
          if (_tmp$110.$tag === 1) {
            const _Some = _tmp$110;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__74(_payload, run_moonflow$29, now$32, projection$14, catalog_snapshot$22, finish_preparation$11, state$73, id$45, root$56, handoff$54, _cont$70, _err_cont$70);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__62(undefined, run_moonflow$29, now$32, gateway_factory$20, root_for$20, projection$14, persist$33, evidence_bytes$21, persist_evidence$23, approval$2, catalog_snapshot$22, state$73, action$15, body$18, id$45, root$56, handoff$54, _cont$70, _err_cont$70);
          continue _L;
        }
      }
      case 76: {
        const _State_76 = _state$2;
        const _err_cont$71 = _State_76._19;
        const _cont$71 = _State_76._18;
        const handoff$55 = _State_76._17;
        const root$57 = _State_76._16;
        const id$46 = _State_76._15;
        const body$19 = _State_76._14;
        const action$16 = _State_76._13;
        const state$74 = _State_76._12;
        const finish_preparation$12 = _State_76._11;
        const catalog_snapshot$23 = _State_76._10;
        const approval$3 = _State_76._9;
        const persist_evidence$24 = _State_76._8;
        const evidence_bytes$22 = _State_76._7;
        const persist$34 = _State_76._6;
        const projection$15 = _State_76._5;
        const root_for$21 = _State_76._4;
        const gateway_factory$21 = _State_76._3;
        const now$33 = _State_76._2;
        const run_moonflow$30 = _State_76._1;
        const _cont_param$34 = _State_76._0;
        const _bind$108 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host11then__value(_cont_param$34, () => {
          const _tmp$109 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$34, "contract_id");
          const _p$35 = "moonflow.run-control.v1";
          const _p$36 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$109, _p$35);
          return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$36, () => {
            const _p$37 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$34, "run_id"), id$46);
            return _p$37;
          }), () => {
            const _tmp$110 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$34, "state");
            const _p$37 = "running";
            const _p$38 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$110, _p$37);
            return _p$38;
          }), () => {
            const _p$37 = "";
            const _p$38 = "workspace-mutation";
            const _p$39 = "external-effect";
            const _p$40 = "physical-effect";
            const _p$41 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8sequence([_p$37, _p$38, _p$39, _p$40]), "includes", [_M0FP46vectie8moonproj7browser4host4prop(_cont_param$34, "authority_ceiling")]));
            return _p$41;
          });
        }));
        let _tmp$109;
        if (_bind$108.$tag === 1) {
          const _ok = _bind$108;
          _tmp$109 = _ok._0;
        } else {
          return _bind$108;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$109)) {
          const _tmp$110 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$35 = "MoonFlow run control blocks this operation";
          const _bind$109 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$110, [_p$35]));
          let _tmp$111;
          if (_bind$109.$tag === 1) {
            const _ok = _bind$109;
            _tmp$111 = _ok._0;
          } else {
            return _bind$109;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$111));
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__75(undefined, run_moonflow$30, now$33, gateway_factory$21, root_for$21, projection$15, persist$34, evidence_bytes$22, persist_evidence$24, approval$3, catalog_snapshot$23, finish_preparation$12, state$74, action$16, body$19, id$46, root$57, handoff$55, _cont$71, _err_cont$71);
          continue _L;
        }
      }
      case 77: {
        const _State_77 = _state$2;
        const _arg$7 = _State_77._20;
        const _err_cont$72 = _State_77._19;
        const _cont$72 = _State_77._18;
        const handoff$56 = _State_77._17;
        const root$58 = _State_77._16;
        const id$47 = _State_77._15;
        const body$20 = _State_77._14;
        const action$17 = _State_77._13;
        const state$75 = _State_77._12;
        const finish_preparation$13 = _State_77._11;
        const catalog_snapshot$24 = _State_77._10;
        const approval$4 = _State_77._9;
        const persist_evidence$25 = _State_77._8;
        const evidence_bytes$23 = _State_77._7;
        const persist$35 = _State_77._6;
        const projection$16 = _State_77._5;
        const root_for$22 = _State_77._4;
        const gateway_factory$22 = _State_77._3;
        const now$34 = _State_77._2;
        const run_moonflow$31 = _State_77._1;
        const _cont_param$35 = _State_77._0;
        const _p$35 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_arg$7, [_cont_param$35]), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$56, "source"), "plan_digest"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$35)) {
          const _tmp$110 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$36 = "Source plan bytes changed";
          const _bind$109 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$110, [_p$36]));
          let _tmp$111;
          if (_bind$109.$tag === 1) {
            const _ok = _bind$109;
            _tmp$111 = _ok._0;
          } else {
            return _bind$109;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$111));
        }
        const _bind$109 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$110 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$36 = `.moonsuite/products/moonflow/runs/${_M0FP46vectie8moonproj7browser4host6string(id$47)}/control.json`;
          return _M0FP46vectie8moonproj7browser17deliverable__host10read__json(_M0FP46vectie8moonproj7browser4host4call(_tmp$110, "join", [root$58, _p$36]), true);
        }, (_cont_param$36) => {
          let _err;
          _L$2: {
            const _bind$110 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__76(_cont_param$36, run_moonflow$31, now$34, gateway_factory$22, root_for$22, projection$16, persist$35, evidence_bytes$23, persist_evidence$25, approval$4, catalog_snapshot$24, finish_preparation$13, state$75, action$17, body$20, id$47, root$58, handoff$56, _cont$72, _err_cont$72));
            let _tmp$110;
            if (_bind$110.$tag === 1) {
              const _ok = _bind$110;
              _tmp$110 = _ok._0;
            } else {
              const _err$2 = _bind$110;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$111 = _tmp$110;
            if (_tmp$111.$tag === 1) {
              const _Some = _tmp$111;
              const _payload = _Some._0;
              _cont$72(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$72(_err);
        }, _err_cont$72);
        let _tmp$110;
        if (_bind$109.$tag === 1) {
          const _ok = _bind$109;
          _tmp$110 = _ok._0;
        } else {
          return _bind$109;
        }
        const _tmp$111 = _tmp$110;
        if (_tmp$111.$tag === 1) {
          const _Some = _tmp$111;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__76(_payload, run_moonflow$31, now$34, gateway_factory$22, root_for$22, projection$16, persist$35, evidence_bytes$23, persist_evidence$25, approval$4, catalog_snapshot$24, finish_preparation$13, state$75, action$17, body$20, id$47, root$58, handoff$56, _cont$72, _err_cont$72);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 78: {
        const _State_78 = _state$2;
        const _err_cont$73 = _State_78._19;
        const _cont$73 = _State_78._18;
        const handoff$57 = _State_78._17;
        const root$59 = _State_78._16;
        const id$48 = _State_78._15;
        const body$21 = _State_78._14;
        const action$18 = _State_78._13;
        const state$76 = _State_78._12;
        const finish_preparation$14 = _State_78._11;
        const catalog_snapshot$25 = _State_78._10;
        const approval$5 = _State_78._9;
        const persist_evidence$26 = _State_78._8;
        const evidence_bytes$24 = _State_78._7;
        const persist$36 = _State_78._6;
        const projection$17 = _State_78._5;
        const root_for$23 = _State_78._4;
        const gateway_factory$23 = _State_78._3;
        const now$35 = _State_78._2;
        const run_moonflow$32 = _State_78._1;
        const _arg$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha");
        const _bind$110 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$36 = "source-plan.json";
          return _M0FP46vectie8moonproj7browser17deliverable__host9bytes__at(root$59, _p$36);
        }, (_cont_param$36) => {
          let _err;
          _L$2: {
            const _bind$111 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__77(_cont_param$36, run_moonflow$32, now$35, gateway_factory$23, root_for$23, projection$17, persist$36, evidence_bytes$24, persist_evidence$26, approval$5, catalog_snapshot$25, finish_preparation$14, state$76, action$18, body$21, id$48, root$59, handoff$57, _cont$73, _err_cont$73, _arg$8));
            let _tmp$112;
            if (_bind$111.$tag === 1) {
              const _ok = _bind$111;
              _tmp$112 = _ok._0;
            } else {
              const _err$2 = _bind$111;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$113 = _tmp$112;
            if (_tmp$113.$tag === 1) {
              const _Some = _tmp$113;
              const _payload = _Some._0;
              _cont$73(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$73(_err);
        }, _err_cont$73);
        let _tmp$112;
        if (_bind$110.$tag === 1) {
          const _ok = _bind$110;
          _tmp$112 = _ok._0;
        } else {
          return _bind$110;
        }
        const _tmp$113 = _tmp$112;
        if (_tmp$113.$tag === 1) {
          const _Some = _tmp$113;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__77(_payload, run_moonflow$32, now$35, gateway_factory$23, root_for$23, projection$17, persist$36, evidence_bytes$24, persist_evidence$26, approval$5, catalog_snapshot$25, finish_preparation$14, state$76, action$18, body$21, id$48, root$59, handoff$57, _cont$73, _err_cont$73, _arg$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 79: {
        const _State_79 = _state$2;
        const _err_cont$74 = _State_79._19;
        const _cont$74 = _State_79._18;
        const handoff$58 = _State_79._17;
        const root$60 = _State_79._16;
        const id$49 = _State_79._15;
        const body$22 = _State_79._14;
        const action$19 = _State_79._13;
        const state$77 = _State_79._12;
        const finish_preparation$15 = _State_79._11;
        const catalog_snapshot$26 = _State_79._10;
        const approval$6 = _State_79._9;
        const persist_evidence$27 = _State_79._8;
        const evidence_bytes$25 = _State_79._7;
        const persist$37 = _State_79._6;
        const projection$18 = _State_79._5;
        const root_for$24 = _State_79._4;
        const gateway_factory$24 = _State_79._3;
        const now$36 = _State_79._2;
        const run_moonflow$33 = _State_79._1;
        const _p$36 = "prepare";
        const _p$37 = _M0FP46vectie8moonproj7browser4host4same(action$19, _p$36);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$37, () => {
          const _p$38 = "dispatch";
          const _p$39 = _M0FP46vectie8moonproj7browser4host4same(action$19, _p$38);
          return _p$39;
        }))) {
          const _bind$111 = _M0FP46vectie8moonproj7browser4host4wait(() => evidence_bytes$25(root$60, handoff$58), (_cont_param$36) => {
            let _err;
            _L$2: {
              const _bind$112 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__78(_cont_param$36, run_moonflow$33, now$36, gateway_factory$24, root_for$24, projection$18, persist$37, evidence_bytes$25, persist_evidence$27, approval$6, catalog_snapshot$26, finish_preparation$15, state$77, action$19, body$22, id$49, root$60, handoff$58, _cont$74, _err_cont$74));
              let _tmp$114;
              if (_bind$112.$tag === 1) {
                const _ok = _bind$112;
                _tmp$114 = _ok._0;
              } else {
                const _err$2 = _bind$112;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$115 = _tmp$114;
              if (_tmp$115.$tag === 1) {
                const _Some = _tmp$115;
                const _payload = _Some._0;
                _cont$74(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$74(_err);
          }, _err_cont$74);
          let _tmp$114;
          if (_bind$111.$tag === 1) {
            const _ok = _bind$111;
            _tmp$114 = _ok._0;
          } else {
            return _bind$111;
          }
          const _tmp$115 = _tmp$114;
          if (_tmp$115.$tag === 1) {
            const _Some = _tmp$115;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__78(_payload, run_moonflow$33, now$36, gateway_factory$24, root_for$24, projection$18, persist$37, evidence_bytes$25, persist_evidence$27, approval$6, catalog_snapshot$26, finish_preparation$15, state$77, action$19, body$22, id$49, root$60, handoff$58, _cont$74, _err_cont$74);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__75(undefined, run_moonflow$33, now$36, gateway_factory$24, root_for$24, projection$18, persist$37, evidence_bytes$25, persist_evidence$27, approval$6, catalog_snapshot$26, finish_preparation$15, state$77, action$19, body$22, id$49, root$60, handoff$58, _cont$74, _err_cont$74);
          continue _L;
        }
      }
      case 80: {
        const _State_80 = _state$2;
        const file = _State_80._2;
        const id$50 = _State_80._1;
        const _cont_param$36 = _State_80._0;
        const bytes = _M0FP46vectie8moonproj7browser4host4call(_cont_param$36, "get", [_M0FP46vectie8moonproj7browser4host4prop(file, "artifact_ref")]);
        const _bind$111 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$114 = { _0: "id", _1: id$50 };
          const _tmp$115 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          const _tmp$116 = _M0FP46vectie8moonproj7browser4host13global__value("TextDecoder");
          const _p$38 = "utf-8";
          return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$114, { _0: "evidence", _1: _M0FP46vectie8moonproj7browser4host5merge([_tmp$115, file, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "text", _1: _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$116, [_p$38, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fatal", _1: true }, { _0: "ignoreBOM", _1: true }], 2))]), "decode", [bytes]) }], 1))]) }], 2));
        });
        let _tmp$114;
        if (_bind$111.$tag === 1) {
          const _ok = _bind$111;
          _tmp$114 = _ok._0;
        } else {
          return _bind$111;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$114));
      }
      case 81: {
        const _State_81 = _state$2;
        const _err_cont$75 = _State_81._19;
        const _cont$75 = _State_81._18;
        const handoff$59 = _State_81._17;
        const root$61 = _State_81._16;
        const id$51 = _State_81._15;
        const body$23 = _State_81._14;
        const action$20 = _State_81._13;
        const state$78 = _State_81._12;
        const finish_preparation$16 = _State_81._11;
        const catalog_snapshot$27 = _State_81._10;
        const approval$7 = _State_81._9;
        const persist_evidence$28 = _State_81._8;
        const evidence_bytes$26 = _State_81._7;
        const persist$38 = _State_81._6;
        const projection$19 = _State_81._5;
        const root_for$25 = _State_81._4;
        const gateway_factory$25 = _State_81._3;
        const now$37 = _State_81._2;
        const run_moonflow$34 = _State_81._1;
        const _p$38 = "inspect-evidence";
        const _p$39 = _M0FP46vectie8moonproj7browser4host4same(action$20, _p$38);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$39)) {
          const _tmp$115 = _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$59, "source"), "local_evidence"), "files");
          const _p$40 = (file$2) => {
            const _p$41 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(file$2, "artifact_ref"), _M0FP46vectie8moonproj7browser4host4prop(body$23, "artifactRef"));
            return _p$41;
          };
          const file$2 = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$115, "find", [_p$40]);
          const _p$41 = !_M0FP46vectie8moonproj7browser4host6truthy(file$2);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$41)) {
            const _tmp$116 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _p$42 = "Choose a declared local evidence file";
            const _bind$112 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$116, [_p$42]));
            let _tmp$117;
            if (_bind$112.$tag === 1) {
              const _ok = _bind$112;
              _tmp$117 = _ok._0;
            } else {
              return _bind$112;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$117));
          }
          const _bind$112 = _M0FP46vectie8moonproj7browser4host4wait(() => evidence_bytes$26(root$61, handoff$59), (_cont_param$37) => {
            let _err;
            _L$2: {
              const _bind$113 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__80(_cont_param$37, id$51, file$2));
              let _tmp$116;
              if (_bind$113.$tag === 1) {
                const _ok = _bind$113;
                _tmp$116 = _ok._0;
              } else {
                const _err$2 = _bind$113;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$117 = _tmp$116;
              if (_tmp$117.$tag === 1) {
                const _Some = _tmp$117;
                const _payload = _Some._0;
                _cont$75(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$75(_err);
          }, _err_cont$75);
          let _tmp$116;
          if (_bind$112.$tag === 1) {
            const _ok = _bind$112;
            _tmp$116 = _ok._0;
          } else {
            return _bind$112;
          }
          const _tmp$117 = _tmp$116;
          if (_tmp$117.$tag === 1) {
            const _Some = _tmp$117;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__80(_payload, id$51, file$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__79(undefined, run_moonflow$34, now$37, gateway_factory$25, root_for$25, projection$19, persist$38, evidence_bytes$26, persist_evidence$28, approval$7, catalog_snapshot$27, finish_preparation$16, state$78, action$20, body$23, id$51, root$61, handoff$59, _cont$75, _err_cont$75);
          continue _L;
        }
      }
      case 82: {
        const _State_82 = _state$2;
        const _arg$9 = _State_82._5;
        const _arg$10 = _State_82._4;
        const _arg$11 = _State_82._3;
        const _arg$12 = _State_82._2;
        const body$24 = _State_82._1;
        const _cont_param$37 = _State_82._0;
        const arguments$$ = [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_arg$9, _arg$10, _arg$11, _arg$12, { _0: "evidenceBytes", _1: _cont_param$37 }], 5))];
        const _bind$112 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_1"), "delegationBrief"), arguments$$));
        let brief;
        if (_bind$112.$tag === 1) {
          const _ok = _bind$112;
          brief = _ok._0;
        } else {
          return _bind$112;
        }
        const _p$40 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(body$24, "packetDigest"), _M0FP46vectie8moonproj7browser4host5undef());
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$40, () => {
          const _p$41 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(body$24, "packetDigest"), _M0FP46vectie8moonproj7browser4host4prop(brief, "content_digest"));
          return _p$41;
        }))) {
          const _tmp$115 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$41 = "Preview this exact owner brief again before downloading";
          const _bind$113 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$115, [_p$41]));
          let _tmp$116;
          if (_bind$113.$tag === 1) {
            const _ok = _bind$113;
            _tmp$116 = _ok._0;
          } else {
            return _bind$113;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$116));
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(brief));
      }
      case 83: {
        const _State_83 = _state$2;
        const _err_cont$76 = _State_83._6;
        const _cont$76 = _State_83._5;
        const handoff$60 = _State_83._4;
        const root$62 = _State_83._3;
        const body$25 = _State_83._2;
        const evidence_bytes$27 = _State_83._1;
        const _arg$13 = { _0: "handoff", _1: handoff$60 };
        const _arg$14 = { _0: "ownerId", _1: _M0FP46vectie8moonproj7browser4host4prop(body$25, "ownerId") };
        const _arg$15 = { _0: "executionDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(body$25, "executionDigest") };
        const _arg$16 = { _0: "includeSourceText", _1: _M0FP46vectie8moonproj7browser4host4prop(body$25, "includeSourceText") };
        const _bind$113 = _M0FP46vectie8moonproj7browser4host4wait(() => evidence_bytes$27(root$62, handoff$60), (_cont_param$38) => {
          let _err;
          _L$2: {
            const _bind$114 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__82(_cont_param$38, body$25, _arg$16, _arg$15, _arg$14, _arg$13));
            let _tmp$115;
            if (_bind$114.$tag === 1) {
              const _ok = _bind$114;
              _tmp$115 = _ok._0;
            } else {
              const _err$2 = _bind$114;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$116 = _tmp$115;
            if (_tmp$116.$tag === 1) {
              const _Some = _tmp$116;
              const _payload = _Some._0;
              _cont$76(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$76(_err);
        }, _err_cont$76);
        let _tmp$115;
        if (_bind$113.$tag === 1) {
          const _ok = _bind$113;
          _tmp$115 = _ok._0;
        } else {
          return _bind$113;
        }
        const _tmp$116 = _tmp$115;
        if (_tmp$116.$tag === 1) {
          const _Some = _tmp$116;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__82(_payload, body$25, _arg$16, _arg$15, _arg$14, _arg$13);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 84: {
        const _$42$for_84 = _state$2;
        const _err_cont$77 = _$42$for_84._9;
        const _cont$77 = _$42$for_84._8;
        const _bind$114 = _$42$for_84._7;
        const _bind$115 = _$42$for_84._6;
        const carried_bytes$11 = _$42$for_84._5;
        const handoff$61 = _$42$for_84._4;
        const root$63 = _$42$for_84._3;
        const body$26 = _$42$for_84._2;
        const evidence_bytes$28 = _$42$for_84._1;
        const _$9 = _$42$for_84._0;
        if (_$9 < _bind$114) {
          const record$3 = _bind$115[_$9];
          const _bind$116 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser17deliverable__host9bytes__at(root$63, _M0FP46vectie8moonproj7browser4host4prop(record$3, "artifact_ref")), (_cont_param$38) => {
            let _err;
            _L$2: {
              const _bind$117 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__85(_cont_param$38, evidence_bytes$28, body$26, root$63, handoff$61, carried_bytes$11, record$3, _$9, _bind$115, _bind$114, _cont$77, _err_cont$77));
              let _tmp$117;
              if (_bind$117.$tag === 1) {
                const _ok = _bind$117;
                _tmp$117 = _ok._0;
              } else {
                const _err$2 = _bind$117;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$118 = _tmp$117;
              if (_tmp$118.$tag === 1) {
                const _Some = _tmp$118;
                const _payload = _Some._0;
                _cont$77(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$77(_err);
          }, _err_cont$77);
          let _tmp$117;
          if (_bind$116.$tag === 1) {
            const _ok = _bind$116;
            _tmp$117 = _ok._0;
          } else {
            return _bind$116;
          }
          const _tmp$118 = _tmp$117;
          if (_tmp$118.$tag === 1) {
            const _Some = _tmp$118;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__85(_payload, evidence_bytes$28, body$26, root$63, handoff$61, carried_bytes$11, record$3, _$9, _bind$115, _bind$114, _cont$77, _err_cont$77);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__83(undefined, evidence_bytes$28, body$26, root$63, handoff$61, _cont$77, _err_cont$77);
          continue _L;
        }
      }
      case 85: {
        const _State_85 = _state$2;
        const _err_cont$78 = _State_85._11;
        const _cont$78 = _State_85._10;
        const _bind$116 = _State_85._9;
        const _bind$117 = _State_85._8;
        const _$10 = _State_85._7;
        const record$3 = _State_85._6;
        const carried_bytes$12 = _State_85._5;
        const handoff$62 = _State_85._4;
        const root$64 = _State_85._3;
        const body$27 = _State_85._2;
        const evidence_bytes$29 = _State_85._1;
        const _cont_param$38 = _State_85._0;
        const _bind$118 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$41 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha"), [_cont_param$38]), _M0FP46vectie8moonproj7browser4host4prop(record$3, "digest"));
          return _p$41;
        });
        let _tmp$117;
        if (_bind$118.$tag === 1) {
          const _ok = _bind$118;
          _tmp$117 = _ok._0;
        } else {
          return _bind$118;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$117)) {
          const _tmp$118 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$41 = "Retained output changed";
          const _bind$119 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$118, [_p$41]));
          let _tmp$119;
          if (_bind$119.$tag === 1) {
            const _ok = _bind$119;
            _tmp$119 = _ok._0;
          } else {
            return _bind$119;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$119));
        }
        carried_bytes$12.val = _M0FP46vectie8moonproj7browser4host7combine(carried_bytes$12.val, _M0FP46vectie8moonproj7browser4host4prop(_cont_param$38, "length"));
        const _p$41 = _M0FP46vectie8moonproj7browser4host6number(carried_bytes$12.val) > 8000000;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$41)) {
          const _tmp$118 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$42 = "Retained evidence exceeds the 8 MB verification limit";
          const _bind$119 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$118, [_p$42]));
          let _tmp$119;
          if (_bind$119.$tag === 1) {
            const _ok = _bind$119;
            _tmp$119 = _ok._0;
          } else {
            return _bind$119;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$119));
        }
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS160410_2afor__84(_$10 + 1 | 0, evidence_bytes$29, body$27, root$64, handoff$62, carried_bytes$12, _bind$117, _bind$116, _cont$78, _err_cont$78);
        continue _L;
      }
      case 86: {
        const _State_86 = _state$2;
        const _arg$17 = _State_86._7;
        const _err_cont$79 = _State_86._6;
        const _cont$79 = _State_86._5;
        const handoff$63 = _State_86._4;
        const root$65 = _State_86._3;
        const body$28 = _State_86._2;
        const evidence_bytes$30 = _State_86._1;
        const _cont_param$39 = _State_86._0;
        const _p$42 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_arg$17, [_cont_param$39]), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$63, "source"), "plan_digest"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$42)) {
          const _tmp$118 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$43 = "Source plan bytes changed";
          const _bind$119 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$118, [_p$43]));
          let _tmp$119;
          if (_bind$119.$tag === 1) {
            const _ok = _bind$119;
            _tmp$119 = _ok._0;
          } else {
            return _bind$119;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$119));
        }
        const carried_bytes$13 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
        const _bind$119 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$63, "source"), "rework"), "carried_artifacts"), () => _M0FP46vectie8moonproj7browser4host8sequence([])));
        const _bind$120 = _bind$119.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS160410_2afor__84(0, evidence_bytes$30, body$28, root$65, handoff$63, carried_bytes$13, _bind$119, _bind$120, _cont$79, _err_cont$79);
        continue _L;
      }
      default: {
        const _State_87 = _state$2;
        const _err_cont$80 = _State_87._18;
        const _cont$80 = _State_87._17;
        const root$66 = _State_87._16;
        const id$52 = _State_87._15;
        const body$29 = _State_87._14;
        const action$21 = _State_87._13;
        const state$79 = _State_87._12;
        const finish_preparation$17 = _State_87._11;
        const catalog_snapshot$28 = _State_87._10;
        const approval$8 = _State_87._9;
        const persist_evidence$29 = _State_87._8;
        const evidence_bytes$31 = _State_87._7;
        const persist$39 = _State_87._6;
        const projection$20 = _State_87._5;
        const root_for$26 = _State_87._4;
        const gateway_factory$26 = _State_87._3;
        const now$38 = _State_87._2;
        const run_moonflow$35 = _State_87._1;
        const _cont_param$40 = _State_87._0;
        const _p$43 = "delegation-brief";
        const _p$44 = _M0FP46vectie8moonproj7browser4host4same(action$21, _p$43);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$44)) {
          const _arg$18 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "sha");
          const _bind$121 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _p$45 = "source-plan.json";
            return _M0FP46vectie8moonproj7browser17deliverable__host9bytes__at(root$66, _p$45);
          }, (_cont_param$41) => {
            let _err;
            _L$2: {
              const _bind$122 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__86(_cont_param$41, evidence_bytes$31, body$29, root$66, _cont_param$40, _cont$80, _err_cont$80, _arg$18));
              let _tmp$118;
              if (_bind$122.$tag === 1) {
                const _ok = _bind$122;
                _tmp$118 = _ok._0;
              } else {
                const _err$2 = _bind$122;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$119 = _tmp$118;
              if (_tmp$119.$tag === 1) {
                const _Some = _tmp$119;
                const _payload = _Some._0;
                _cont$80(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$80(_err);
          }, _err_cont$80);
          let _tmp$118;
          if (_bind$121.$tag === 1) {
            const _ok = _bind$121;
            _tmp$118 = _ok._0;
          } else {
            return _bind$121;
          }
          const _tmp$119 = _tmp$118;
          if (_tmp$119.$tag === 1) {
            const _Some = _tmp$119;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__86(_payload, evidence_bytes$31, body$29, root$66, _cont_param$40, _cont$80, _err_cont$80, _arg$18);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__81(undefined, run_moonflow$35, now$38, gateway_factory$26, root_for$26, projection$20, persist$39, evidence_bytes$31, persist_evidence$29, approval$8, catalog_snapshot$28, finish_preparation$17, state$79, action$21, body$29, id$52, root$66, _cont_param$40, _cont$80, _err_cont$80);
          continue _L;
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1465(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const id = _State_0._2;
        const busy = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(busy, "delete", [id]));
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _value = _Ok._0;
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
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
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._18;
        const _cont = _State_1._17;
        const body = _State_1._16;
        const action = _State_1._15;
        const state = _State_1._14;
        const finish_preparation = _State_1._13;
        const catalog_snapshot = _State_1._12;
        const approval = _State_1._11;
        const persist_evidence = _State_1._10;
        const evidence_bytes = _State_1._9;
        const persist = _State_1._8;
        const projection = _State_1._7;
        const load = _State_1._6;
        const root_for = _State_1._5;
        const busy$2 = _State_1._4;
        const gateway_factory = _State_1._3;
        const now = _State_1._2;
        const run_moonflow = _State_1._1;
        const id$2 = _M0FP46vectie8moonproj7browser4host4prop(body, "id");
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(root_for, [id$2]));
        let root;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          root = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(busy$2, "has", [id$2]));
        let _tmp$3;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$3 = _ok._0;
        } else {
          return _bind$5;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$3)) {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$2 = "This deliverable already has an operation in progress; refresh before retrying";
          const _bind$6 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$2]));
          let _tmp$5;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$5 = _ok._0;
          } else {
            return _bind$6;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(busy$2, "add", [id$2]));
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
          const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => load(id$2), (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$9 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__87(_cont_param$2, run_moonflow, now, gateway_factory, root_for, projection, persist, evidence_bytes, persist_evidence, approval, catalog_snapshot, finish_preparation, state, action, body, id$2, root, _cont$2, _err_cont$2));
              let _tmp$4;
              if (_bind$9.$tag === 1) {
                const _ok = _bind$9;
                _tmp$4 = _ok._0;
              } else {
                const _err$2 = _bind$9;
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
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$4 = _ok._0;
          } else {
            return _bind$8;
          }
          const _tmp$5 = _tmp$4;
          if (_tmp$5.$tag === 1) {
            const _Some = _tmp$5;
            const _payload = _Some._0;
            return _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1464(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS16049State__87(_payload, run_moonflow, now, gateway_factory, root_for, projection, persist, evidence_bytes, persist_evidence, approval, catalog_snapshot, finish_preparation, state, action, body, id$2, root, _cont$2, _err_cont$2));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1465(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__0(_cont_param$2, busy$2, id$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__0(_payload, busy$2, id$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const handoff = _State_2._2;
        const state$2 = _State_2._1;
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => state$2(_M0FP46vectie8moonproj7browser4host4prop(handoff, "id")));
        let _tmp$4;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$4 = _ok._0;
        } else {
          return _bind$9;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$2 = _State_3._6;
        const _cont$2 = _State_3._5;
        const existing = _State_3._4;
        const handoff$2 = _State_3._3;
        const state$3 = _State_3._2;
        const persist$2 = _State_3._1;
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => persist$2(_M0FP46vectie8moonproj7browser4host8fallback(existing, () => handoff$2)), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1465(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__2(_cont_param$2, state$3, handoff$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__2(_payload, state$3, handoff$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$3 = _State_4._8;
        const _cont$3 = _State_4._7;
        const existing$2 = _State_4._6;
        const root$2 = _State_4._5;
        const handoff$3 = _State_4._4;
        const body$2 = _State_4._3;
        const state$4 = _State_4._2;
        const persist$3 = _State_4._1;
        const _bind$11 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
          const _p$2 = "source-plan.json";
          return _M0FP46vectie8moonproj7browser17deliverable__host9immutable(_M0FP46vectie8moonproj7browser4host4call(_tmp$7, "join", [root$2, _p$2]), _M0FP46vectie8moonproj7browser4host4prop(body$2, "planText"));
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1465(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__3(_cont_param$2, persist$3, state$4, handoff$3, existing$2, _cont$3, _err_cont$3));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__3(_payload, persist$3, state$4, handoff$3, existing$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$4 = _State_5._8;
        const _cont$4 = _State_5._7;
        const root$3 = _State_5._6;
        const handoff$4 = _State_5._5;
        const body$3 = _State_5._4;
        const state$5 = _State_5._3;
        const persist_evidence$2 = _State_5._2;
        const persist$4 = _State_5._1;
        const _cont_param$2 = _State_5._0;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_cont_param$2)) {
          const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "verifyDeliverable"), [_cont_param$2]));
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _ok._0;
          } else {
            return _bind$12;
          }
        }
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "normalizeLocalEvidence"), [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(body$3, "evidenceFiles"), () => _M0FP46vectie8moonproj7browser4host8sequence([])), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff$4, "source"), "tasks")]));
        let evidence;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          evidence = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP46vectie8moonproj7browser4host4wait(() => persist_evidence$2(root$3, handoff$4, _M0FP46vectie8moonproj7browser4host4prop(evidence, "bytes")), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1465(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__4(_cont_param$3, persist$4, state$5, body$3, handoff$4, root$3, _cont_param$2, _cont$4, _err_cont$4));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__4(_payload, persist$4, state$5, body$3, handoff$4, root$3, _cont_param$2, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__host(arg_0) {
  const data = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "data");
  const config = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "config");
  const read_operator_json = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "readOperatorJson");
  const run_moonflow = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "runMoonflow");
  const now = _M0FP46vectie8moonproj7browser4host14default__value(_M0FP46vectie8moonproj7browser4host4prop(arg_0, "now"), () => {
    const _p$2 = () => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Date"), []), "toISOString", []);
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
      const _p$3 = "\\.\\d{3}Z$";
      const _p$4 = "";
      const _tmp$4 = _M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$3, _p$4]);
      const _p$5 = "Z";
      return _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "replace", [_tmp$4, _p$5]);
    };
    return _p$2;
  });
  const gateway_factory = _M0FP46vectie8moonproj7browser4host14default__value(_M0FP46vectie8moonproj7browser4host4prop(arg_0, "gatewayFactory"), () => _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_4"), "capabilityGateway"));
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
  const _p$2 = "deliverables";
  const base = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "join", [data, _p$2]);
  const busy = _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Set"), []);
  const _p$3 = (id) => {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$4 = "^deliverable-[a-f0-9]{24}$";
    const _p$5 = "";
    const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$4, _p$5]), "test", [id]));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$6)) {
      const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
      const _p$7 = "Invalid deliverable id";
      return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$7]));
    }
    return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "join", [base, id]);
  };
  const root_for = _p$3;
  const load = (id) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
      const _tmp$4 = _M0FP46vectie8moonproj7browser4host6invoke(root_for, [id]);
      const _p$4 = "handoff.json";
      return _M0FP46vectie8moonproj7browser17deliverable__host10read__json(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "join", [_tmp$4, _p$4]), _M0FP46vectie8moonproj7browser4host5undef());
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1449(new _M0DTP46vectie8moonproj7browser17deliverable__host85_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eloadL5StateS9358State__0(_cont_param));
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
      return _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1449(new _M0DTP46vectie8moonproj7browser17deliverable__host85_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eloadL5StateS9358State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  const projection = (id) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser17deliverable__host10read__json(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "join", [_M0FP46vectie8moonproj7browser4host6invoke(root_for, [id]), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser17deliverable__host15projection__ref.val, [id])]), true));
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
  });
  const persist = (handoff) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(root_for, [_M0FP46vectie8moonproj7browser4host4prop(handoff, "id")]));
    let root;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      root = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
      const _p$4 = "handoff.json";
      return _M0FP46vectie8moonproj7browser17deliverable__host9immutable(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "join", [root, _p$4]), handoff);
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1450(new _M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9548State__5(_cont_param, handoff, root, _cont, _err_cont));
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
      return _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1450(new _M0DTP46vectie8moonproj7browser17deliverable__host108_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersistL5StateS9548State__5(_payload, handoff, root, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  const approval = (handoff, arg_1) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const provider = _M0FP46vectie8moonproj7browser4host14default__value(arg_1, () => false);
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(config, []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1457(new _M0DTP46vectie8moonproj7browser17deliverable__host157_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapprovalL5StateS12608State__1(_cont_param, read_operator_json, root_for, handoff, provider, _cont, _err_cont));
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
      return _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1457(new _M0DTP46vectie8moonproj7browser17deliverable__host157_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapprovalL5StateS12608State__1(_payload, read_operator_json, root_for, handoff, provider, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  const catalog_snapshot = (root, handoff, settings, evaluated_at) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "isAbsolute", [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(settings, "moonflow_binary"), () => {
        const _p$5 = "";
        return _p$5;
      })]));
      return _M0FP46vectie8moonproj7browser4host8fallback(_p$4, () => {
        const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default"), "isAbsolute", [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(settings, "catalog_file"), () => {
          const _p$6 = "";
          return _p$6;
        })]));
        return _p$5;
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
      const _p$4 = "Configured MoonFlow binary and capability catalog are required";
      const _bind$4 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$4]));
      let _tmp$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$5 = _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
    }
    const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(read_operator_json, [_M0FP46vectie8moonproj7browser4host4prop(settings, "catalog_file")]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1458(new _M0DTP46vectie8moonproj7browser17deliverable__host177_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshotL5StateS12928State__2(_cont_param, run_moonflow, root, handoff, settings, evaluated_at, _cont, _err_cont));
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
      return _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1458(new _M0DTP46vectie8moonproj7browser17deliverable__host177_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshotL5StateS12928State__2(_payload, run_moonflow, root, handoff, settings, evaluated_at, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  const finish_preparation = (root, handoff) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
      const _p$4 = "runtime/prepare-intent.json";
      return _M0FP46vectie8moonproj7browser17deliverable__host10read__json(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "join", [root, _p$4]), true);
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1459(new _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__7(_cont_param, projection, root, handoff, _cont, _err_cont));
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
      return _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1459(new _M0DTP46vectie8moonproj7browser17deliverable__host199_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparationL5StateS13468State__7(_payload, projection, root, handoff, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  const state = (id) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => load(id), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1460(new _M0DTP46vectie8moonproj7browser17deliverable__host207_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estateL5StateS14498State__3(_cont_param, root_for, projection, _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN15evidence__bytesS1452, id, _cont, _err_cont));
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
      return _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1460(new _M0DTP46vectie8moonproj7browser17deliverable__host207_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estateL5StateS14498State__3(_payload, root_for, projection, _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN15evidence__bytesS1452, id, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  const list = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_2"), "mkdir"), [base, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }, { _0: "mode", _1: 448 }], 2))]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1462(new _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__5(_cont_param, base, state, _cont, _err_cont));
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
      return _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1462(new _M0DTP46vectie8moonproj7browser17deliverable__host214_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elistL5StateS15178State__5(_payload, base, state, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  const act = (action, body) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _p$4 = "create";
    const _p$5 = _M0FP46vectie8moonproj7browser4host4same(action, _p$4);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$5, () => {
      const _p$6 = "preview";
      const _p$7 = _M0FP46vectie8moonproj7browser4host4same(action, _p$6);
      return _p$7;
    }))) {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "compileDeliverable");
        const _tmp$4 = { _0: "planText", _1: _M0FP46vectie8moonproj7browser4host4prop(body, "planText") };
        const _tmp$5 = { _0: "outcome", _1: _M0FP46vectie8moonproj7browser4host4prop(body, "outcome") };
        const _tmp$6 = { _0: "workspaceRoot", _1: _M0FP46vectie8moonproj7browser4host4prop(body, "workspaceRoot") };
        const _tmp$7 = { _0: "modelSelector", _1: _M0FP46vectie8moonproj7browser4host4prop(body, "modelSelector") };
        const _tmp$8 = { _0: "recordedAt", _1: _M0FP46vectie8moonproj7browser4host6invoke(now, []) };
        const _tmp$9 = { _0: "artifactRoot", _1: base };
        const _tmp$10 = { _0: "taskCriteria", _1: _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(body, "taskCriteria"), () => _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))) };
        let _tmp$11;
        const _p$6 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(body, "evidenceFiles"), _M0FP46vectie8moonproj7browser4host5undef());
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$6)) {
          _tmp$11 = _M0FP46vectie8moonproj7browser4host8sequence([]);
        } else {
          _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(body, "evidenceFiles");
        }
        return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, { _0: "evidenceFiles", _1: _tmp$11 }], 8))]);
      });
      let handoff;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        handoff = _ok._0;
      } else {
        return _bind$3;
      }
      const _p$6 = "preview";
      const _p$7 = _M0FP46vectie8moonproj7browser4host4same(action, _p$6);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$7)) {
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_3"), "projectDeliverable"), [handoff, _M0FP46vectie8moonproj7browser4host6absent]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "source", _1: _M0FP46vectie8moonproj7browser4host4prop(handoff, "source") }, { _0: "graph", _1: _M0FP46vectie8moonproj7browser4host4prop(handoff, "graph") }, { _0: "execution_digest", _1: _M0FP46vectie8moonproj7browser4host4prop(handoff, "execution_digest") }, { _0: "preview", _1: true }], 4))]));
        let _tmp$3;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$3 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
      }
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(handoff, "source"), "local_evidence"), () => {
        const _p$8 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(body, "previewDigest"), _M0FP46vectie8moonproj7browser4host5undef());
        return _p$8;
      }), () => {
        const _p$8 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(body, "previewDigest"), _M0FP46vectie8moonproj7browser4host4prop(handoff, "execution_digest"));
        return _p$8;
      }))) {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$8 = "Preview this exact task board and source/task mapping before saving";
        const _bind$4 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$8]));
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(root_for, [_M0FP46vectie8moonproj7browser4host4prop(handoff, "id")]));
      let root;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        root = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, "dependency_0"), "default");
        const _p$8 = "handoff.json";
        return _M0FP46vectie8moonproj7browser17deliverable__host10read__json(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "join", [root, _p$8]), true);
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1465(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__5(_cont_param, persist, _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN17persist__evidenceS1456, state, body, handoff, root, _cont, _err_cont));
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
        return _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1465(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__5(_payload, persist, _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN17persist__evidenceS1456, state, body, handoff, root, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    } else {
      return _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN16_2aasync__driverS1465(new _M0DTP46vectie8moonproj7browser17deliverable__host220_24vectie_2fmoonproj_2fbrowser_2fdeliverable__host_2ecreate__deliverable__host_2eload_2eprojection_2epersist_2eevidence__bytes_2epersist__evidence_2eapproval_2ecatalog__snapshot_2efinish__preparation_2estate_2elist_2eactL5StateS15998State__1(undefined, run_moonflow, now, gateway_factory, busy, root_for, load, projection, persist, _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN15evidence__bytesS1452, _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__hostN17persist__evidenceS1456, approval, catalog_snapshot, finish_preparation, state, action, body, _cont, _err_cont));
    }
  });
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "list", _1: list }, { _0: "state", _1: state }, { _0: "act", _1: act }], 3));
}
function _M0FP46vectie8moonproj7browser17deliverable__host10initialize(bindings) {
  _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser17deliverable__host13api__bindings, bindings]);
  const _p$2 = _M0FP46vectie8moonproj7browser4host4prop(bindings, "throwValue");
  _M0FP46vectie8moonproj7browser4host7thrower.val = _p$2;
  const _p$3 = (id) => {
    const _p$4 = `.moonsuite/products/moonflow/runs/${_M0FP46vectie8moonproj7browser4host6string(id)}/projection.json`;
    return _p$4;
  };
  _M0FP46vectie8moonproj7browser17deliverable__host15projection__ref.val = _p$3;
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "reviewedOutputs", _1: _M0FP46vectie8moonproj7browser17deliverable__host17reviewed__outputs }, { _0: "createDeliverableHost", _1: _M0FP46vectie8moonproj7browser17deliverable__host25create__deliverable__host }], 2));
}
export const {reviewedOutputs,createDeliverableHost}=_M0FP46vectie8moonproj7browser17deliverable__host10initialize({meta:import.meta,throwValue(error){throw error},dependency_0,dependency_1,dependency_2,dependency_3,dependency_4});
