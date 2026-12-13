// Generated from browser/deliverable_panel by moon run scripts/build_platform.mbtx
import * as dependency_0 from "./deliverable_acceptance.js";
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
function _M0DTP46vectie8moonproj7browser18deliverable__panel75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2eread__evidence__filesL5StateS3168State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser18deliverable__panel75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2eread__evidence__filesL5StateS3168State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser18deliverable__panel75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2eread__evidence__filesL5StateS3169_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser18deliverable__panel75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2eread__evidence__filesL5StateS3169_2afor__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser18deliverable__panel75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2eread__evidence__filesL5StateS3168State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP46vectie8moonproj7browser18deliverable__panel75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2eread__evidence__filesL5StateS3168State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser18deliverable__panel75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2eread__evidence__filesL5StateS3168State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP46vectie8moonproj7browser18deliverable__panel75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2eread__evidence__filesL5StateS3168State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser18deliverable__panel75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2eread__evidence__filesL5StateS3168State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser18deliverable__panel75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2eread__evidence__filesL5StateS3168State__4.prototype.$tag = 4;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP46vectie8moonproj7browser18deliverable__panel154_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefreshL5StateS4028State__0(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser18deliverable__panel154_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefreshL5StateS4028State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser18deliverable__panel154_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefreshL5StateS4028State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser18deliverable__panel154_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefreshL5StateS4028State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__1(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__2(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__0(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__4.prototype.$tag = 4;
function _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
_M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__5.prototype.$tag = 5;
function _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__6(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__6.prototype.$tag = 6;
function _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS6278State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS6278State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS6278State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS6278State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS4448State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS4448State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS4408State__0(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS4408State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS4838State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS4838State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS4798State__0(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS4798State__0.prototype.$tag = 0;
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
var _M0FP46vectie8moonproj7browser18deliverable__panel13api__bindings = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP46vectie8moonproj7browser4host6absent = _p;
var _M0FP46vectie8moonproj7browser18deliverable__panel3esc = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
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
function _M0FP46vectie8moonproj7browser4host8sequence(items) {
  return items;
}
function _M0FP46vectie8moonproj7browser4host6spread(items) {
  return _M0FP46vectie8moonproj7browser4host4call(items, "flat", []);
}
function _M0FP46vectie8moonproj7browser4host8fallback(item, other) {
  return _M0FP46vectie8moonproj7browser4host6truthy(item) ? item : other();
}
function _M0FP46vectie8moonproj7browser4host8coalesce(item, other) {
  return _M0FP46vectie8moonproj7browser4host6exists(item) ? item : other();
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
function _M0FP46vectie8moonproj7browser4host16optional__invoke(target, args) {
  return _M0FP46vectie8moonproj7browser4host6exists(target) ? _M0FP46vectie8moonproj7browser4host6invoke(target, args) : _M0FP46vectie8moonproj7browser4host5undef();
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
function _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS804(_state) {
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
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS804(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS804(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
}
function _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS826(_state) {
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
      const _bind$5 = _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS826(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS826(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_payload));
  }
}
function _M0FP46vectie8moonproj7browser4host6scalar(target, key) {
  return _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(target, key));
}
function _M0FP46vectie8moonproj7browser4host16optional__lookup(target, key) {
  return _M0FP46vectie8moonproj7browser4host6exists(target) ? _M0FP46vectie8moonproj7browser4host6lookup(target, key) : _M0FP46vectie8moonproj7browser4host5undef();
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
function _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS857(_state) {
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS857(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_cont_param));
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS857(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_cont_param));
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
      return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS857(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS857(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_err));
}
function _M0FP46vectie8moonproj7browser4host6reject(reason) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP46vectie8moonproj7browser4host12BrowserErrorE3Err(new _M0DTPC15error5Error64vectie_2fmoonproj_2fbrowser_2fhost_2eBrowserError_2eBrowserError(reason));
}
function _M0FP46vectie8moonproj7browser18deliverable__panel21read__evidence__filesN16_2aasync__driverS887(_state) {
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
        const _err_cont = _$42$for_1._7;
        const _cont = _$42$for_1._6;
        const _bind$3 = _$42$for_1._5;
        const _bind$4 = _$42$for_1._4;
        const result_value$2 = _$42$for_1._3;
        const names = _$42$for_1._2;
        const total = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$3) {
          const file = _bind$4[_];
          const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
            const _p$2 = "\\.(txt|md|markdown|json|csv)$";
            const _p$3 = "i";
            const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$2, _p$3]), "test", [_M0FP46vectie8moonproj7browser4host4prop(file, "name")]));
            return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$4, () => {
              const _p$5 = _M0FP46vectie8moonproj7browser4host6scalar(_M0FP46vectie8moonproj7browser4host4prop(file, "name"), "length") > 120;
              return _p$5;
            }), () => {
              const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
              const _p$5 = "[\\\\/\\x00-\\x1f\\x7f]";
              const _p$6 = "";
              return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$4, [_p$5, _p$6]), "test", [_M0FP46vectie8moonproj7browser4host4prop(file, "name")]);
            }), () => _M0FP46vectie8moonproj7browser4host4call(names, "has", [_M0FP46vectie8moonproj7browser4host4prop(file, "name")]));
          });
          let _tmp$3;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$3 = _ok._0;
          } else {
            return _bind$5;
          }
          if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$3)) {
            const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _p$2 = "Choose unique TXT, MD, Markdown, JSON or CSV filenames without paths";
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
          const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(names, "add", [_M0FP46vectie8moonproj7browser4host4prop(file, "name")]));
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(file, "size"));
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$2, () => {
            const _p$3 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(file, "size")) > 131072;
            return _p$3;
          }), () => {
            total.val = _M0FP46vectie8moonproj7browser4host7combine(total.val, _M0FP46vectie8moonproj7browser4host4prop(file, "size"));
            const _p$3 = _M0FP46vectie8moonproj7browser4host6number(total.val) > 262144;
            return _p$3;
          }))) {
            const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _p$3 = "Use nonempty files, at most 128 KiB each and 256 KiB total";
            const _bind$7 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$3]));
            let _tmp$5;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$5 = _ok._0;
            } else {
              return _bind$7;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
          }
          const _arg = _M0FP46vectie8moonproj7browser4host13global__value("Uint8Array");
          const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(file, "arrayBuffer", []), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$8 = _M0FP46vectie8moonproj7browser18deliverable__panel21read__evidence__filesN16_2aasync__driverS887(new _M0DTP46vectie8moonproj7browser18deliverable__panel75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2eread__evidence__filesL5StateS3168State__4(_cont_param, total, names, result_value$2, file, _, _bind$4, _bind$3, _cont, _err_cont, _arg));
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser18deliverable__panel75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2eread__evidence__filesL5StateS3168State__4(_payload, total, names, result_value$2, file, _, _bind$4, _bind$3, _cont, _err_cont, _arg);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser18deliverable__panel75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2eread__evidence__filesL5StateS3168State__0(undefined, result_value$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg = _State_2._14;
        const _arg$2 = _State_2._13;
        const _err_cont$2 = _State_2._12;
        const _cont$2 = _State_2._11;
        const _bind$5 = _State_2._10;
        const _bind$6 = _State_2._9;
        const _$2 = _State_2._8;
        const binary = _State_2._7;
        const text = _State_2._6;
        const bytes = _State_2._5;
        const file = _State_2._4;
        const result_value$3 = _State_2._3;
        const names$2 = _State_2._2;
        const total$2 = _State_2._1;
        const _cont_param = _State_2._0;
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host4make(_arg, [_cont_param]);
        const _p$2 = (b) => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4call(b, "toString", [16]);
          const _p$3 = "0";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "padStart", [2, _p$3]);
        };
        const _tmp$4 = _M0FP46vectie8moonproj7browser4host4call(_arg$2, "from", [_tmp$3, _p$2]);
        const _p$3 = "";
        const _p$4 = `sha256:${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$4, "join", [_p$3]))}`;
        const digest = _p$4;
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(result_value$3, "push", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _M0FP46vectie8moonproj7browser4host4prop(file, "name") }, { _0: "content_base64", _1: _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("btoa"), [binary.val]) }, { _0: "task_ids", _1: _M0FP46vectie8moonproj7browser4host8sequence([]) }, { _0: "text", _1: text.val }, { _0: "digest", _1: digest }, { _0: "byte_length", _1: _M0FP46vectie8moonproj7browser4host4prop(bytes, "length") }, { _0: "inspected", _1: false }], 7))]));
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        _tmp$2 = new _M0DTP46vectie8moonproj7browser18deliverable__panel75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2eread__evidence__filesL5StateS3169_2afor__1(_$2 + 1 | 0, total$2, names$2, result_value$3, _bind$6, _bind$5, _cont$2, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._11;
        const _cont$3 = _State_3._10;
        const _bind$8 = _State_3._9;
        const _bind$9 = _State_3._8;
        const _$3 = _State_3._7;
        const text$2 = _State_3._6;
        const bytes$2 = _State_3._5;
        const file$2 = _State_3._4;
        const result_value$4 = _State_3._3;
        const names$3 = _State_3._2;
        const total$3 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        if (_cont_param$2.$tag === 1) {
          const _Ok = _cont_param$2;
          const _value = _Ok._0;
          if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
          }
        } else {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$5 = "Evidence must contain valid UTF-8 text";
          const _bind$10 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_p$5]));
          let _tmp$6;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$6 = _ok._0;
          } else {
            return _bind$10;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$5 = "[\\x00-\\x08\\x0b\\x0c\\x0e-\\x1f\\x7f]";
          const _p$6 = "";
          return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_p$5, _p$6]), "test", [text$2.val]);
        });
        let _tmp$5;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$5 = _ok._0;
        } else {
          return _bind$10;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$5)) {
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$5 = "Evidence contains unsupported binary control characters";
          const _bind$11 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$6, [_p$5]));
          let _tmp$7;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$7 = _ok._0;
          } else {
            return _bind$11;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$7));
        }
        const _p$5 = "";
        const binary$2 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$5);
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7entries(bytes$2);
        const _bind$12 = _bind$11.length;
        let _tmp$6 = 0;
        while (true) {
          const _$4 = _tmp$6;
          if (_$4 < _bind$12) {
            const byte = _bind$11[_$4];
            const _bind$13 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              binary$2.val = _M0FP46vectie8moonproj7browser4host7combine(binary$2.val, _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("String"), "fromCharCode", [byte]));
              return binary$2.val;
            });
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _ok._0;
            } else {
              return _bind$13;
            }
            _tmp$6 = _$4 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _arg$3 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
        const _arg$4 = _M0FP46vectie8moonproj7browser4host13global__value("Uint8Array");
        const _bind$13 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("crypto"), "subtle");
          const _p$6 = "SHA-256";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "digest", [_p$6, bytes$2]);
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP46vectie8moonproj7browser18deliverable__panel21read__evidence__filesN16_2aasync__driverS887(new _M0DTP46vectie8moonproj7browser18deliverable__panel75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2eread__evidence__filesL5StateS3168State__2(_cont_param$3, total$3, names$3, result_value$4, file$2, bytes$2, text$2, binary$2, _$3, _bind$9, _bind$8, _cont$3, _err_cont$3, _arg$3, _arg$4));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser18deliverable__panel75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2eread__evidence__filesL5StateS3168State__2(_payload, total$3, names$3, result_value$4, file$2, bytes$2, text$2, binary$2, _$3, _bind$9, _bind$8, _cont$3, _err_cont$3, _arg$3, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _arg$5 = _State_4._10;
        const _err_cont$4 = _State_4._9;
        const _cont$4 = _State_4._8;
        const _bind$14 = _State_4._7;
        const _bind$15 = _State_4._6;
        const _$4 = _State_4._5;
        const file$3 = _State_4._4;
        const result_value$5 = _State_4._3;
        const names$4 = _State_4._2;
        const total$4 = _State_4._1;
        const _cont_param$3 = _State_4._0;
        const bytes$3 = _M0FP46vectie8moonproj7browser4host4make(_arg$5, [_cont_param$3]);
        const _p$6 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(bytes$3, "length"), _M0FP46vectie8moonproj7browser4host4prop(file$3, "size"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$6)) {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$7 = "Selected file changed while reading; choose it again";
          const _bind$16 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$9, [_p$7]));
          let _tmp$10;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _tmp$10 = _ok._0;
          } else {
            return _bind$16;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$10));
        }
        const text$3 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
        const _bind$16 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$5, _err_cont$5) => {
          const _bind$17 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("TextDecoder");
            const _p$7 = "utf-8";
            text$3.val = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$9, [_p$7, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fatal", _1: true }, { _0: "ignoreBOM", _1: true }], 2))]), "decode", [bytes$3]);
            return text$3.val;
          });
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _ok._0;
          } else {
            return _bind$17;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
        }, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP46vectie8moonproj7browser18deliverable__panel21read__evidence__filesN16_2aasync__driverS887(new _M0DTP46vectie8moonproj7browser18deliverable__panel75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2eread__evidence__filesL5StateS3168State__3(_cont_param$4, total$4, names$4, result_value$5, file$3, bytes$3, text$3, _$4, _bind$15, _bind$14, _cont$4, _err_cont$4));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser18deliverable__panel75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2eread__evidence__filesL5StateS3168State__3(_payload, total$4, names$4, result_value$5, file$3, bytes$3, text$3, _$4, _bind$15, _bind$14, _cont$4, _err_cont$4);
          continue _L;
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser18deliverable__panel21read__evidence__files(files) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _p$2 = _M0FP46vectie8moonproj7browser4host6scalar(files, "length") > 12;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
      const _p$3 = "Choose at most 12 local evidence files";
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
    const total = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Set"), []));
    let names;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      names = _ok._0;
    } else {
      return _bind$3;
    }
    const result_value = _M0FP46vectie8moonproj7browser4host8sequence([]);
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7entries(files);
    const _bind$5 = _bind$4.length;
    return _M0FP46vectie8moonproj7browser18deliverable__panel21read__evidence__filesN16_2aasync__driverS887(new _M0DTP46vectie8moonproj7browser18deliverable__panel75_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2eread__evidence__filesL5StateS3169_2afor__1(0, total, names, result_value, _bind$4, _bind$5, _cont, _err_cont));
  });
}
function _M0FP46vectie8moonproj7browser18deliverable__panel17evidence__mapping(source, arg_1) {
  const inspect = _M0FP46vectie8moonproj7browser4host14default__value(arg_1, () => false);
  const files = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host3opt(source, "local_evidence"), "files"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(source, "tasks"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
  const _p$2 = (task) => {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "name")]));
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "task_id")]));
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "owner_name")]));
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "owner_id")]));
    const _tmp$7 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
    const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(task, "dependencies");
    const _p$3 = ", ";
    const _tmp$9 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_tmp$8, "join", [_p$3]), () => {
      const _p$4 = "none";
      return _p$4;
    })]));
    const _tmp$10 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
    const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(task, "acceptance_criteria");
    const _p$4 = "; ";
    const _tmp$12 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$10, [_M0FP46vectie8moonproj7browser4host4call(_tmp$11, "join", [_p$4])]));
    const _tmp$13 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
    const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(task, "required_evidence");
    const _p$5 = "; ";
    const _tmp$15 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$13, [_M0FP46vectie8moonproj7browser4host4call(_tmp$14, "join", [_p$5])]));
    const _p$6 = (file) => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(file, "task_ids"), "includes", [_M0FP46vectie8moonproj7browser4host4prop(task, "task_id")]);
    const _tmp$16 = _M0FP46vectie8moonproj7browser4host4call(files, "filter", [_p$6]);
    const _p$7 = (file) => {
      const _tmp$17 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(file, "name")]));
      const _tmp$18 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(file, "byte_length"));
      const _tmp$19 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(file, "digest")]));
      const _tmp$20 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(file, "artifact_ref")]));
      let _tmp$21;
      if (_M0FP46vectie8moonproj7browser4host6truthy(inspect)) {
        const _p$8 = `<button type=\"button\" data-action=\"inspect-evidence\" data-artifact=\"${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(file, "artifact_ref")]))}\">Inspect saved ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(file, "name")]))}</button>`;
        _tmp$21 = _p$8;
      } else {
        const _p$8 = "";
        _tmp$21 = _p$8;
      }
      const _p$8 = `<li>${_tmp$17} · ${_tmp$18} bytes · ${_tmp$19}<br>${_tmp$20}${_M0FP46vectie8moonproj7browser4host6string(_tmp$21)}</li>`;
      return _p$8;
    };
    const _tmp$17 = _M0FP46vectie8moonproj7browser4host4call(_tmp$16, "map", [_p$7]);
    const _p$8 = "";
    const _p$9 = `<li><strong>${_tmp$3}</strong> (${_tmp$4}) · ${_tmp$5} (${_tmp$6})<br>Prerequisites: ${_tmp$9}<br>Acceptance: ${_tmp$12}<br>Required outputs: ${_tmp$15}<ul>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_tmp$17, "join", [_p$8]), () => {
      const _p$10 = "<li>No local evidence assigned</li>";
      return _p$10;
    }))}</ul></li>`;
    return _p$9;
  };
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "map", [_p$2]);
  const _p$3 = "";
  const _p$4 = `<ul>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "join", [_p$3]))}</ul>`;
  return _p$4;
}
function _M0FP46vectie8moonproj7browser18deliverable__panel16specialist__rows(item, arg_1, arg_2) {
  const count = _M0FP46vectie8moonproj7browser4host14default__value(arg_1, () => 2);
  const existing = _M0FP46vectie8moonproj7browser4host14default__value(arg_2, () => _M0FP46vectie8moonproj7browser4host8sequence([]));
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(item, "tasks"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
  const _p$2 = (t) => _M0FP46vectie8moonproj7browser4host4prop(t, "owner_id");
  const _p$3 = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "from", [_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_M0FP46vectie8moonproj7browser4host4call(_tmp$4, "map", [_p$2])])]);
  const owners = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$3]));
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
  const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
  const _tmp$7 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(item, "tasks"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
  const _p$4 = (t) => _M0FP46vectie8moonproj7browser4host4prop(t, "task_id");
  const _p$5 = _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "from", [_M0FP46vectie8moonproj7browser4host4call(_tmp$7, "map", [_p$4])]);
  const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
  const _p$6 = (t) => _M0FP46vectie8moonproj7browser4host4prop(t, "task_id");
  const _p$7 = _M0FP46vectie8moonproj7browser4host4call(_tmp$8, "from", [_M0FP46vectie8moonproj7browser4host4call(existing, "map", [_p$6])]);
  const ids = _M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$5, _p$7]))]);
  const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
  const _tmp$10 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: count }], 1));
  const _p$8 = (__value, index) => {
    let n = 1;
    while (true) {
      const _p$9 = `specialist-${_M0FP46vectie8moonproj7browser4host6string(n)}`;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(ids, "has", [_p$9]))) {
        n = _M0FP46vectie8moonproj7browser4host7combine(n, 1);
        n;
        continue;
      } else {
        break;
      }
    }
    const _p$9 = `specialist-${_M0FP46vectie8moonproj7browser4host6string(n)}`;
    const task_id = _p$9;
    _M0FP46vectie8moonproj7browser4host4call(ids, "add", [task_id]);
    const _tmp$11 = { _0: "task_id", _1: task_id };
    const _p$10 = "";
    const _tmp$12 = { _0: "name", _1: _p$10 };
    const _p$11 = _M0IPC16double6DoublePB3Mod3mod(_M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host7combine(_M0FP46vectie8moonproj7browser4host4prop(existing, "length"), index)), _M0FP46vectie8moonproj7browser4host6scalar(owners, "length"));
    const _tmp$13 = { _0: "owner_id", _1: _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host6lookup(owners, _p$11), () => {
      const _p$12 = "";
      return _p$12;
    }) };
    const _p$12 = "";
    const _tmp$14 = { _0: "criteria", _1: _p$12 };
    const _p$13 = "";
    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, _tmp$12, _tmp$13, _tmp$14, { _0: "evidence", _1: _p$13 }], 5));
  };
  return _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "from", [_tmp$10, _p$8]);
}
function _M0FP46vectie8moonproj7browser18deliverable__panel26source__assignment__editor(item, draft, busy) {
  const files = _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "local_evidence"), "files");
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(item, "status");
  const _p$2 = "awaiting_import";
  const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$2, _p$2);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$3, () => {
    const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(files, "length"));
    return _p$4;
  }), () => _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "rework")))) {
    const _p$4 = "";
    return _p$4;
  }
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(item, "tasks");
  const _p$4 = (task) => {
    const _p$5 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(task, "task_id"), _M0FP46vectie8moonproj7browser4host4prop(draft, "sourceTask"));
    return _p$5;
  };
  const task = _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "find", [_p$4]);
  const revision = _M0FP46vectie8moonproj7browser4host16optional__method(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(draft, "sourcePreview"), "source"), "evidence_assignments"), "at", [-1]);
  const _p$5 = (refs) => {
    const _p$6 = (ref_value) => {
      const _p$7 = (file) => {
        const _p$8 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(file, "artifact_ref"), ref_value);
        return _p$8;
      };
      return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4call(files, "find", [_p$7]), "name"), () => ref_value);
    };
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host4call(refs, "map", [_p$6]);
    const _p$7 = ", ";
    return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_tmp$4, "join", [_p$7]), () => {
      const _p$8 = "none";
      return _p$8;
    });
  };
  const names = _p$5;
  let _tmp$4;
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(draft, "sourceTask"), () => _M0FP46vectie8moonproj7browser4host4prop(draft, "sourceBusy")))) {
    const _p$6 = "open";
    _tmp$4 = _p$6;
  } else {
    const _p$6 = "";
    _tmp$4 = _p$6;
  }
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host6string(_tmp$4);
  let _tmp$6;
  if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
    const _p$6 = "disabled";
    _tmp$6 = _p$6;
  } else {
    const _p$6 = "";
    _tmp$6 = _p$6;
  }
  const _tmp$7 = _M0FP46vectie8moonproj7browser4host6string(_tmp$6);
  const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(item, "tasks");
  const _p$6 = (candidate) => {
    const _tmp$9 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(candidate, "task_id")]));
    let _tmp$10;
    const _p$7 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(candidate, "task_id"), _M0FP46vectie8moonproj7browser4host4prop(draft, "sourceTask"));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$7)) {
      const _p$8 = "selected";
      _tmp$10 = _p$8;
    } else {
      const _p$8 = "";
      _tmp$10 = _p$8;
    }
    const _p$8 = `<option value=\"${_tmp$9}\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$10)}>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(candidate, "name")]))} (${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(candidate, "task_id")]))}) · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(candidate, "owner_name")]))}</option>`;
    return _p$8;
  };
  const _tmp$9 = _M0FP46vectie8moonproj7browser4host4call(_tmp$8, "map", [_p$6]);
  const _p$7 = "";
  const _tmp$10 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$9, "join", [_p$7]));
  let _tmp$11;
  if (_M0FP46vectie8moonproj7browser4host6truthy(task)) {
    const _tmp$12 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "name")]));
    const _tmp$13 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "task_id")]));
    const _p$8 = (file) => {
      const _tmp$14 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(file, "artifact_ref")]));
      let _tmp$15;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(draft, "sourceRefs"), () => _M0FP46vectie8moonproj7browser4host8sequence([])), "includes", [_M0FP46vectie8moonproj7browser4host4prop(file, "artifact_ref")]))) {
        const _p$9 = "checked";
        _tmp$15 = _p$9;
      } else {
        const _p$9 = "";
        _tmp$15 = _p$9;
      }
      const _tmp$16 = _M0FP46vectie8moonproj7browser4host6string(_tmp$15);
      let _tmp$17;
      if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
        const _p$9 = "disabled";
        _tmp$17 = _p$9;
      } else {
        const _p$9 = "";
        _tmp$17 = _p$9;
      }
      const _tmp$18 = _M0FP46vectie8moonproj7browser4host6string(_tmp$17);
      const _tmp$19 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(file, "name")]));
      const _tmp$20 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(file, "byte_length"));
      const _tmp$21 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(file, "digest")]));
      const _tmp$22 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
      const _tmp$23 = _M0FP46vectie8moonproj7browser4host4prop(file, "task_ids");
      const _p$9 = ", ";
      const _p$10 = `<label><input type=\"checkbox\" data-source-ref=\"${_tmp$14}\" ${_tmp$16} ${_tmp$18}>${_tmp$19} · ${_tmp$20} bytes · ${_tmp$21}<br>Currently assigned to: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$22, [_M0FP46vectie8moonproj7browser4host4call(_tmp$23, "join", [_p$9])]))}</label>`;
      return _p$10;
    };
    const _tmp$14 = _M0FP46vectie8moonproj7browser4host4call(files, "map", [_p$8]);
    const _p$9 = "";
    const _p$10 = `<fieldset><legend>Saved files assigned to ${_tmp$12} (${_tmp$13})</legend>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$14, "join", [_p$9]))}</fieldset><p>Inspect saved source content in the mapping above. Each file must retain at least one task; assign its new task before removing its last assignment. These are task scope declarations, not file-access isolation.</p>`;
    _tmp$11 = _p$10;
  } else {
    const _p$8 = "";
    _tmp$11 = _p$8;
  }
  const _tmp$12 = _M0FP46vectie8moonproj7browser4host6string(_tmp$11);
  let _tmp$13;
  if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
    const _p$8 = "disabled";
    _tmp$13 = _p$8;
  } else {
    const _p$8 = "";
    _tmp$13 = _p$8;
  }
  const _tmp$14 = _M0FP46vectie8moonproj7browser4host6string(_tmp$13);
  const _tmp$15 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(draft, "sourceReason"), () => {
    const _p$8 = "";
    return _p$8;
  })]));
  let _tmp$16;
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(busy, () => {
    const _p$8 = !_M0FP46vectie8moonproj7browser4host6truthy(task);
    return _p$8;
  }))) {
    const _p$8 = "disabled";
    _tmp$16 = _p$8;
  } else {
    const _p$8 = "";
    _tmp$16 = _p$8;
  }
  const _tmp$17 = _M0FP46vectie8moonproj7browser4host6string(_tmp$16);
  let _tmp$18;
  if (_M0FP46vectie8moonproj7browser4host6truthy(revision)) {
    const _p$8 = `<p>Task: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(revision, "task_id")]))}<br>Added sources: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host6invoke(names, [_M0FP46vectie8moonproj7browser4host4prop(revision, "added_artifact_refs")])]))}<br>Removed sources: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host6invoke(names, [_M0FP46vectie8moonproj7browser4host4prop(revision, "removed_artifact_refs")])]))}<br>Reason: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(revision, "reason")]))}<br>Exact new review digest: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "sourcePreview"), "execution_digest")]))}</p><p>The parent review cannot authorize this scope. Inspect every task's source mapping and the generated input references:</p>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser18deliverable__panel17evidence__mapping(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "sourcePreview"), "source"), _M0FP46vectie8moonproj7browser4host5undef()))}<details><summary>Complete proposed graph and input references</summary><pre>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "sourcePreview"), "graph"), _M0FP46vectie8moonproj7browser4host6absent, 2])]))}</pre></details>`;
    _tmp$18 = _p$8;
  } else {
    const _p$8 = "<p>Preview this exact source selection before saving.</p>";
    _tmp$18 = _p$8;
  }
  const _tmp$19 = _M0FP46vectie8moonproj7browser4host6string(_tmp$18);
  let _tmp$20;
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(busy, () => {
    const _p$8 = !_M0FP46vectie8moonproj7browser4host6truthy(revision);
    return _p$8;
  }))) {
    const _p$8 = "disabled";
    _tmp$20 = _p$8;
  } else {
    const _p$8 = "";
    _tmp$20 = _p$8;
  }
  const _tmp$21 = _M0FP46vectie8moonproj7browser4host6string(_tmp$20);
  let _tmp$22;
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(busy, () => {
    const _p$8 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft, "sourceBusy"));
    return _p$8;
  }))) {
    const _p$8 = "disabled";
    _tmp$22 = _p$8;
  } else {
    const _p$8 = "";
    _tmp$22 = _p$8;
  }
  const _p$8 = `<details ${_tmp$5}><summary>Assign source evidence to a task</summary>\n    <p>Choose which saved source files this task should use, including new specialist contributions. Source files are not inherited automatically. This saves a separate review-pending board; task owners, prerequisites and acceptance remain unchanged.</p>\n    <label>Task receiving source evidence <select data-source-task ${_tmp$7}><option value=\"\">Choose a task</option>${_tmp$10}</select></label>\n    ${_tmp$12}\n    <label>Reason for this source assignment <textarea data-field=\"sourceReason\" maxlength=\"4096\" ${_tmp$14}>${_tmp$15}</textarea></label>\n    <button type=\"button\" data-action=\"source-assignment-preview\" ${_tmp$17}>Preview source assignment</button>\n    <div data-source-preview>${_tmp$19}</div>\n    <button type=\"button\" data-action=\"source-assignment\" ${_tmp$21}>Save review-pending source assignment</button>\n    <button type=\"button\" data-action=\"source-assignment-cancel\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$22)}>Cancel source assignment draft</button>\n  </details>`;
  return _p$8;
}
function _M0FP46vectie8moonproj7browser18deliverable__panel20prerequisite__editor(item, draft, busy) {
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(item, "status");
  const _p$2 = "awaiting_import";
  const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$2, _p$2);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$3, () => {
    const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(item, "source"));
    return _p$4;
  }), () => _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "capacity")), () => _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "specialists")), () => _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "rework")))) {
    const _p$4 = "";
    return _p$4;
  }
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(item, "tasks");
  const _p$4 = (task) => {
    const _p$5 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(task, "task_id"), _M0FP46vectie8moonproj7browser4host4prop(draft, "dependencyTask"));
    return _p$5;
  };
  const task = _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "find", [_p$4]);
  const revision = _M0FP46vectie8moonproj7browser4host16optional__method(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(draft, "dependencyPreview"), "source"), "dependency_revisions"), "at", [-1]);
  let _tmp$4;
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(draft, "dependencyTask"), () => _M0FP46vectie8moonproj7browser4host4prop(draft, "dependencyBusy")))) {
    const _p$5 = "open";
    _tmp$4 = _p$5;
  } else {
    const _p$5 = "";
    _tmp$4 = _p$5;
  }
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host6string(_tmp$4);
  let _tmp$6;
  if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
    const _p$5 = "disabled";
    _tmp$6 = _p$5;
  } else {
    const _p$5 = "";
    _tmp$6 = _p$5;
  }
  const _tmp$7 = _M0FP46vectie8moonproj7browser4host6string(_tmp$6);
  const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(item, "tasks");
  const _p$5 = (candidate) => {
    const _tmp$9 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(candidate, "task_id")]));
    let _tmp$10;
    const _p$6 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(candidate, "task_id"), _M0FP46vectie8moonproj7browser4host4prop(draft, "dependencyTask"));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$6)) {
      const _p$7 = "selected";
      _tmp$10 = _p$7;
    } else {
      const _p$7 = "";
      _tmp$10 = _p$7;
    }
    const _p$7 = `<option value=\"${_tmp$9}\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$10)}>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(candidate, "name")]))} (${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(candidate, "task_id")]))}) · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(candidate, "owner_name")]))}</option>`;
    return _p$7;
  };
  const _tmp$9 = _M0FP46vectie8moonproj7browser4host4call(_tmp$8, "map", [_p$5]);
  const _p$6 = "";
  const _tmp$10 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$9, "join", [_p$6]));
  let _tmp$11;
  if (_M0FP46vectie8moonproj7browser4host6truthy(task)) {
    const _tmp$12 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
    const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(task, "dependencies");
    const _p$7 = ", ";
    const _tmp$14 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$12, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_tmp$13, "join", [_p$7]), () => {
      const _p$8 = "none";
      return _p$8;
    })]));
    const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(item, "tasks");
    const _p$8 = (candidate) => {
      const _p$9 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(candidate, "task_id"), _M0FP46vectie8moonproj7browser4host4prop(task, "task_id"));
      return _p$9;
    };
    const _tmp$16 = _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "filter", [_p$8]);
    const _p$9 = (candidate) => {
      const _tmp$17 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(candidate, "task_id")]));
      let _tmp$18;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(draft, "dependencyIds"), () => _M0FP46vectie8moonproj7browser4host8sequence([])), "includes", [_M0FP46vectie8moonproj7browser4host4prop(candidate, "task_id")]))) {
        const _p$10 = "checked";
        _tmp$18 = _p$10;
      } else {
        const _p$10 = "";
        _tmp$18 = _p$10;
      }
      const _tmp$19 = _M0FP46vectie8moonproj7browser4host6string(_tmp$18);
      let _tmp$20;
      if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
        const _p$10 = "disabled";
        _tmp$20 = _p$10;
      } else {
        const _p$10 = "";
        _tmp$20 = _p$10;
      }
      const _p$10 = `<label><input type=\"checkbox\" data-dependency-prerequisite=\"${_tmp$17}\" ${_tmp$19} ${_M0FP46vectie8moonproj7browser4host6string(_tmp$20)}>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(candidate, "name")]))} (${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(candidate, "task_id")]))}) · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(candidate, "owner_name")]))} (${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(candidate, "owner_id")]))})</label>`;
      return _p$10;
    };
    const _tmp$17 = _M0FP46vectie8moonproj7browser4host4call(_tmp$16, "map", [_p$9]);
    const _p$10 = "";
    const _p$11 = `<p>Current prerequisites: ${_tmp$14}</p><fieldset><legend>Wait for named acceptance of these tasks</legend>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_tmp$17, "join", [_p$10]), () => {
      const _p$12 = "<p>No other tasks available.</p>";
      return _p$12;
    }))}</fieldset><p>Uncheck every prerequisite to propose an independent task. Cycles are rejected.</p>`;
    _tmp$11 = _p$11;
  } else {
    const _p$7 = "";
    _tmp$11 = _p$7;
  }
  const _tmp$12 = _M0FP46vectie8moonproj7browser4host6string(_tmp$11);
  let _tmp$13;
  if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
    const _p$7 = "disabled";
    _tmp$13 = _p$7;
  } else {
    const _p$7 = "";
    _tmp$13 = _p$7;
  }
  const _tmp$14 = _M0FP46vectie8moonproj7browser4host6string(_tmp$13);
  const _tmp$15 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(draft, "dependencyReason"), () => {
    const _p$7 = "";
    return _p$7;
  })]));
  let _tmp$16;
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(busy, () => {
    const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(task);
    return _p$7;
  }))) {
    const _p$7 = "disabled";
    _tmp$16 = _p$7;
  } else {
    const _p$7 = "";
    _tmp$16 = _p$7;
  }
  const _tmp$17 = _M0FP46vectie8moonproj7browser4host6string(_tmp$16);
  let _tmp$18;
  if (_M0FP46vectie8moonproj7browser4host6truthy(revision)) {
    const _tmp$19 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
    const _tmp$20 = _M0FP46vectie8moonproj7browser4host4prop(revision, "added_dependencies");
    const _p$7 = ", ";
    const _tmp$21 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$19, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_tmp$20, "join", [_p$7]), () => {
      const _p$8 = "none";
      return _p$8;
    })]));
    const _tmp$22 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
    const _tmp$23 = _M0FP46vectie8moonproj7browser4host4prop(revision, "removed_dependencies");
    const _p$8 = ", ";
    const _tmp$24 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$22, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_tmp$23, "join", [_p$8]), () => {
      const _p$9 = "none";
      return _p$9;
    })]));
    const _tmp$25 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
    const _tmp$26 = _M0FP46vectie8moonproj7browser4host4prop(revision, "affected_task_ids");
    const _p$9 = ", ";
    const _p$10 = `<p>Added: ${_tmp$21}<br>Removed: ${_tmp$24}<br>Changed task and downstream tasks: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$25, [_M0FP46vectie8moonproj7browser4host4call(_tmp$26, "join", [_p$9])]))}<br>Reason: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(revision, "reason")]))}<br>Exact new review digest: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "dependencyPreview"), "execution_digest")]))}</p><p>The parent's review cannot authorize this board. Inspect the complete proposed task scope:</p>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser18deliverable__panel17evidence__mapping(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "dependencyPreview"), "source"), _M0FP46vectie8moonproj7browser4host5undef()))}<details><summary>Complete revised graph</summary><pre>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "dependencyPreview"), "graph"), _M0FP46vectie8moonproj7browser4host6absent, 2])]))}</pre></details>`;
    _tmp$18 = _p$10;
  } else {
    const _p$7 = "<p>Preview this exact prerequisite selection before saving.</p>";
    _tmp$18 = _p$7;
  }
  const _tmp$19 = _M0FP46vectie8moonproj7browser4host6string(_tmp$18);
  let _tmp$20;
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(busy, () => {
    const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(revision);
    return _p$7;
  }))) {
    const _p$7 = "disabled";
    _tmp$20 = _p$7;
  } else {
    const _p$7 = "";
    _tmp$20 = _p$7;
  }
  const _tmp$21 = _M0FP46vectie8moonproj7browser4host6string(_tmp$20);
  let _tmp$22;
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(busy, () => {
    const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft, "dependencyBusy"));
    return _p$7;
  }))) {
    const _p$7 = "disabled";
    _tmp$22 = _p$7;
  } else {
    const _p$7 = "";
    _tmp$22 = _p$7;
  }
  const _p$7 = `<details ${_tmp$5}><summary>Revise task prerequisites</summary>\n    <p>Choose what this task must wait for before import. Save a separate review-pending board with unchanged owners, acceptance and source bytes. Revise before capacity or specialist planning.</p>\n    <label>Task to revise <select data-dependency-task ${_tmp$7}><option value=\"\">Choose a task</option>${_tmp$10}</select></label>\n    ${_tmp$12}\n    <label>Reason for this prerequisite change <textarea data-field=\"dependencyReason\" maxlength=\"4096\" ${_tmp$14}>${_tmp$15}</textarea></label>\n    <button type=\"button\" data-action=\"prerequisites-preview\" ${_tmp$17}>Preview prerequisite revision</button>\n    <div data-dependency-preview>${_tmp$19}</div>\n    <button type=\"button\" data-action=\"prerequisites\" ${_tmp$21}>Save review-pending prerequisite revision</button>\n    <button type=\"button\" data-action=\"prerequisites-cancel\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$22)}>Cancel prerequisite draft</button>\n  </details>`;
  return _p$7;
}
function _M0FP46vectie8moonproj7browser18deliverable__panel26render__deliverable__panel(arg_0) {
  const entries_value = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "entries");
  const selected = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "selected");
  const draft = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "draft");
  const busy = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "busy");
  const error_value = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "error");
  const notice = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "notice");
  const assembly = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "assembly");
  const _p$2 = (e) => {
    const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(e, "id"), selected);
    return _p$3;
  };
  const item = _M0FP46vectie8moonproj7browser4host4call(entries_value, "find", [_p$2]);
  const plan_tasks = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(draft, "acceptanceRows"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
  const evidence = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(draft, "evidenceFiles"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
  const contributions = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(draft, "specialistRows"), () => _M0FP46vectie8moonproj7browser18deliverable__panel16specialist__rows(item, _M0FP46vectie8moonproj7browser4host5undef(), _M0FP46vectie8moonproj7browser4host5undef()));
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Map");
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(item, "tasks"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
  const _p$3 = (t) => _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host4prop(t, "owner_id"), _M0FP46vectie8moonproj7browser4host4prop(t, "owner_name")]);
  const _p$4 = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "from", [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_M0FP46vectie8moonproj7browser4host4call(_tmp$4, "map", [_p$3])]), "entries", [])]);
  const owners = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$4]));
  let _tmp$5;
  if (_M0FP46vectie8moonproj7browser4host6truthy(error_value)) {
    const _p$5 = `<p role=\"alert\" class=\"prd-error\">${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [error_value]))}</p>`;
    _tmp$5 = _p$5;
  } else {
    const _p$5 = "";
    _tmp$5 = _p$5;
  }
  const _tmp$6 = _M0FP46vectie8moonproj7browser4host6string(_tmp$5);
  let _tmp$7;
  if (_M0FP46vectie8moonproj7browser4host6truthy(notice)) {
    const _p$5 = `<p role=\"status\">${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [notice]))}</p>`;
    _tmp$7 = _p$5;
  } else {
    const _p$5 = "";
    _tmp$7 = _p$5;
  }
  const _tmp$8 = _M0FP46vectie8moonproj7browser4host6string(_tmp$7);
  let _tmp$9;
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(entries_value, "length"))) {
    const _p$5 = "";
    _tmp$9 = _p$5;
  } else {
    const _p$5 = "open";
    _tmp$9 = _p$5;
  }
  const _tmp$10 = _M0FP46vectie8moonproj7browser4host6string(_tmp$9);
  const _tmp$11 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(draft, "outcome")]));
  let _tmp$12;
  if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
    const _p$5 = "disabled";
    _tmp$12 = _p$5;
  } else {
    const _p$5 = "";
    _tmp$12 = _p$5;
  }
  const _tmp$13 = _M0FP46vectie8moonproj7browser4host6string(_tmp$12);
  let _tmp$14;
  if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
    const _p$5 = "disabled";
    _tmp$14 = _p$5;
  } else {
    const _p$5 = "";
    _tmp$14 = _p$5;
  }
  const _tmp$15 = _M0FP46vectie8moonproj7browser4host6string(_tmp$14);
  const _tmp$16 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(draft, "planText")]));
  let _tmp$17;
  if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
    const _p$5 = "disabled";
    _tmp$17 = _p$5;
  } else {
    const _p$5 = "";
    _tmp$17 = _p$5;
  }
  const _tmp$18 = _M0FP46vectie8moonproj7browser4host6string(_tmp$17);
  let _tmp$19;
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft, "planError"))) {
    const _p$5 = `<p role=\"alert\">${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(draft, "planError")]))}</p>`;
    _tmp$19 = _p$5;
  } else {
    const _p$5 = "";
    _tmp$19 = _p$5;
  }
  const _tmp$20 = _M0FP46vectie8moonproj7browser4host6string(_tmp$19);
  const _p$5 = (task) => {
    const _tmp$21 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "name")]));
    const _tmp$22 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "task_id")]));
    const _tmp$23 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "owner_name")]));
    const _tmp$24 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "owner_id")]));
    const _tmp$25 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
    const _tmp$26 = _M0FP46vectie8moonproj7browser4host4prop(task, "dependencies");
    const _p$6 = ", ";
    const _tmp$27 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$25, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_tmp$26, "join", [_p$6]), () => {
      const _p$7 = "none";
      return _p$7;
    })]));
    const _tmp$28 = _M0FP46vectie8moonproj7browser4host4prop(task, "gates");
    const _p$7 = (gate) => {
      const _tmp$29 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(gate, "gate_id")]));
      const _tmp$30 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(gate, "scope_type")]));
      const _tmp$31 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(gate, "scope_id")]));
      let _tmp$32;
      const _tmp$33 = _M0FP46vectie8moonproj7browser4host4prop(gate, "scope_type");
      const _p$8 = "task";
      const _p$9 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$33, _p$8);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$9)) {
        const _p$10 = " · inherited context, adapt below";
        _tmp$32 = _p$10;
      } else {
        const _p$10 = "";
        _tmp$32 = _p$10;
      }
      const _tmp$34 = _M0FP46vectie8moonproj7browser4host6string(_tmp$32);
      const _tmp$35 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
      const _tmp$36 = _M0FP46vectie8moonproj7browser4host4prop(gate, "criteria");
      const _p$10 = "; ";
      const _tmp$37 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$35, [_M0FP46vectie8moonproj7browser4host4call(_tmp$36, "join", [_p$10])]));
      const _tmp$38 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
      const _tmp$39 = _M0FP46vectie8moonproj7browser4host4prop(gate, "required_evidence");
      const _p$11 = "; ";
      const _p$12 = `<li>${_tmp$29} · ${_tmp$30} ${_tmp$31}${_tmp$34}<br>Criteria: ${_tmp$37}<br>Required evidence: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$38, [_M0FP46vectie8moonproj7browser4host4call(_tmp$39, "join", [_p$11])]))}</li>`;
      return _p$12;
    };
    const _tmp$29 = _M0FP46vectie8moonproj7browser4host4call(_tmp$28, "map", [_p$7]);
    const _p$8 = "";
    const _tmp$30 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$29, "join", [_p$8]));
    const _tmp$31 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "task_id")]));
    let _tmp$32;
    if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
      const _p$9 = "disabled";
      _tmp$32 = _p$9;
    } else {
      const _p$9 = "";
      _tmp$32 = _p$9;
    }
    const _tmp$33 = _M0FP46vectie8moonproj7browser4host6string(_tmp$32);
    const _tmp$34 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "criteria")]));
    const _tmp$35 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "task_id")]));
    let _tmp$36;
    if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
      const _p$9 = "disabled";
      _tmp$36 = _p$9;
    } else {
      const _p$9 = "";
      _tmp$36 = _p$9;
    }
    const _p$9 = `<fieldset><legend>${_tmp$21} (${_tmp$22})</legend><p>Accountable owner: ${_tmp$23} (${_tmp$24}). Prerequisites: ${_tmp$27}.</p><details open><summary>Original plan acceptance gates</summary><ul>${_tmp$30}</ul></details><label>Task acceptance criteria, one per line <textarea data-acceptance-task=\"${_tmp$31}\" data-acceptance-field=\"criteria\" rows=\"3\" ${_tmp$33}>${_tmp$34}</textarea></label><label>Task required evidence, one per line <textarea data-acceptance-task=\"${_tmp$35}\" data-acceptance-field=\"evidence\" rows=\"3\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$36)}>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "evidence")]))}</textarea></label></fieldset>`;
    return _p$9;
  };
  const _tmp$21 = _M0FP46vectie8moonproj7browser4host4call(plan_tasks, "map", [_p$5]);
  const _p$6 = "";
  const _tmp$22 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_tmp$21, "join", [_p$6]), () => {
    const _p$7 = "<p>Load or paste a valid native plan to inspect its tasks.</p>";
    return _p$7;
  }));
  const _tmp$23 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(draft, "workspaceRoot")]));
  let _tmp$24;
  if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
    const _p$7 = "disabled";
    _tmp$24 = _p$7;
  } else {
    const _p$7 = "";
    _tmp$24 = _p$7;
  }
  const _tmp$25 = _M0FP46vectie8moonproj7browser4host6string(_tmp$24);
  const _tmp$26 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(draft, "modelSelector")]));
  let _tmp$27;
  if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
    const _p$7 = "disabled";
    _tmp$27 = _p$7;
  } else {
    const _p$7 = "";
    _tmp$27 = _p$7;
  }
  const _tmp$28 = _M0FP46vectie8moonproj7browser4host6string(_tmp$27);
  let _tmp$29;
  if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
    const _p$7 = "disabled";
    _tmp$29 = _p$7;
  } else {
    const _p$7 = "";
    _tmp$29 = _p$7;
  }
  const _tmp$30 = _M0FP46vectie8moonproj7browser4host6string(_tmp$29);
  const _p$7 = (file, index) => {
    const _tmp$31 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(file, "name")]));
    const _tmp$32 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(file, "byte_length"));
    const _tmp$33 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(file, "digest")]));
    const _tmp$34 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(file, "text")]));
    const _tmp$35 = _M0FP46vectie8moonproj7browser4host6string(index);
    let _tmp$36;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(file, "inspected"))) {
      const _p$8 = "checked";
      _tmp$36 = _p$8;
    } else {
      const _p$8 = "";
      _tmp$36 = _p$8;
    }
    const _tmp$37 = _M0FP46vectie8moonproj7browser4host6string(_tmp$36);
    let _tmp$38;
    if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
      const _p$8 = "disabled";
      _tmp$38 = _p$8;
    } else {
      const _p$8 = "";
      _tmp$38 = _p$8;
    }
    const _tmp$39 = _M0FP46vectie8moonproj7browser4host6string(_tmp$38);
    const _p$8 = (task) => {
      const _tmp$40 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "task_id")]));
      const _tmp$41 = _M0FP46vectie8moonproj7browser4host6string(index);
      let _tmp$42;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(file, "task_ids"), "includes", [_M0FP46vectie8moonproj7browser4host4prop(task, "task_id")]))) {
        const _p$9 = "checked";
        _tmp$42 = _p$9;
      } else {
        const _p$9 = "";
        _tmp$42 = _p$9;
      }
      const _tmp$43 = _M0FP46vectie8moonproj7browser4host6string(_tmp$42);
      let _tmp$44;
      if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
        const _p$9 = "disabled";
        _tmp$44 = _p$9;
      } else {
        const _p$9 = "";
        _tmp$44 = _p$9;
      }
      const _p$9 = `<label><input type=\"checkbox\" data-evidence-task=\"${_tmp$40}\" data-evidence-row=\"${_tmp$41}\" ${_tmp$43} ${_M0FP46vectie8moonproj7browser4host6string(_tmp$44)}>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "name")]))} (${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "task_id")]))}) · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "owner_id")]))}</label>`;
      return _p$9;
    };
    const _tmp$40 = _M0FP46vectie8moonproj7browser4host4call(plan_tasks, "map", [_p$8]);
    const _p$9 = "";
    const _tmp$41 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_tmp$40, "join", [_p$9]), () => {
      const _p$10 = "<p>Paste a plan to show its named tasks.</p>";
      return _p$10;
    }));
    const _tmp$42 = _M0FP46vectie8moonproj7browser4host6string(index);
    let _tmp$43;
    if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
      const _p$10 = "disabled";
      _tmp$43 = _p$10;
    } else {
      const _p$10 = "";
      _tmp$43 = _p$10;
    }
    const _p$10 = `<fieldset><legend>${_tmp$31}</legend><p>${_tmp$32} original bytes · ${_tmp$33}. BOM and line endings are retained; the display may render whitespace differently.</p><details open><summary>Inspect full original text</summary><pre>${_tmp$34}</pre></details><label><input type=\"checkbox\" data-evidence-inspected=\"${_tmp$35}\" ${_tmp$37} ${_tmp$39}>I inspected this source content</label><p>Assign to:</p>${_tmp$41}<button type=\"button\" data-action=\"evidence-remove\" data-row=\"${_tmp$42}\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$43)}>Remove ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(file, "name")]))}</button></fieldset>`;
    return _p$10;
  };
  const _tmp$31 = _M0FP46vectie8moonproj7browser4host4call(evidence, "map", [_p$7]);
  const _p$8 = "";
  const _tmp$32 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$31, "join", [_p$8]));
  let _tmp$33;
  if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
    const _p$9 = "disabled";
    _tmp$33 = _p$9;
  } else {
    const _p$9 = "";
    _tmp$33 = _p$9;
  }
  const _tmp$34 = _M0FP46vectie8moonproj7browser4host6string(_tmp$33);
  let _tmp$35;
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(evidence, "length"))) {
    const _p$9 = "Preview complete source/task mapping";
    _tmp$35 = _p$9;
  } else {
    const _p$9 = "Preview complete task board";
    _tmp$35 = _p$9;
  }
  const _tmp$36 = _M0FP46vectie8moonproj7browser4host6string(_tmp$35);
  let _tmp$37;
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft, "evidencePreview"))) {
    let _tmp$38;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(evidence, "length"))) {
      const _p$9 = "Exact evidence delegation preview";
      _tmp$38 = _p$9;
    } else {
      const _p$9 = "Exact task acceptance preview";
      _tmp$38 = _p$9;
    }
    const _p$9 = `<h4>${_M0FP46vectie8moonproj7browser4host6string(_tmp$38)}</h4><p>Outcome: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "evidencePreview"), "source"), "outcome")]))}<br>Workspace: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "evidencePreview"), "source"), "workspace_root")]))}<br>Model: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "evidencePreview"), "source"), "model_selector")]))}<br>Exact review digest: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "evidencePreview"), "execution_digest")]))}</p>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser18deliverable__panel17evidence__mapping(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "evidencePreview"), "source"), _M0FP46vectie8moonproj7browser4host5undef()))}<details><summary>Complete proposed task graph</summary><pre>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "evidencePreview"), "graph"), _M0FP46vectie8moonproj7browser4host6absent, 2])]))}</pre></details><p>No files have been saved and no work has started. Build the board to save this exact scope.</p>`;
    _tmp$37 = _p$9;
  } else {
    const _p$9 = "<p>Complete acceptance for every task, then preview the complete board before saving.</p>";
    _tmp$37 = _p$9;
  }
  const _tmp$38 = _M0FP46vectie8moonproj7browser4host6string(_tmp$37);
  let _tmp$39;
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(busy, () => {
    const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft, "evidencePreview"));
    return _p$9;
  }))) {
    const _p$9 = "disabled";
    _tmp$39 = _p$9;
  } else {
    const _p$9 = "";
    _tmp$39 = _p$9;
  }
  const _tmp$40 = _M0FP46vectie8moonproj7browser4host6string(_tmp$39);
  let _tmp$41;
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(busy, () => {
    const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft, "cancelable"));
    return _p$9;
  }))) {
    const _p$9 = "disabled";
    _tmp$41 = _p$9;
  } else {
    const _p$9 = "";
    _tmp$41 = _p$9;
  }
  const _tmp$42 = _M0FP46vectie8moonproj7browser4host6string(_tmp$41);
  let _tmp$43;
  if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
    const _p$9 = "disabled";
    _tmp$43 = _p$9;
  } else {
    const _p$9 = "";
    _tmp$43 = _p$9;
  }
  const _tmp$44 = _M0FP46vectie8moonproj7browser4host6string(_tmp$43);
  const _p$9 = (e) => {
    const _tmp$45 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(e, "id")]));
    let _tmp$46;
    const _p$10 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(e, "id"), selected);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$10)) {
      const _p$11 = "selected";
      _tmp$46 = _p$11;
    } else {
      const _p$11 = "";
      _tmp$46 = _p$11;
    }
    const _p$11 = `<option value=\"${_tmp$45}\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$46)}>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(e, "outcome"), () => _M0FP46vectie8moonproj7browser4host4prop(e, "id"))]))} · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(e, "status")]))}</option>`;
    return _p$11;
  };
  const _tmp$45 = _M0FP46vectie8moonproj7browser4host4call(entries_value, "map", [_p$9]);
  const _p$10 = "";
  const _tmp$46 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$45, "join", [_p$10]));
  let _tmp$47;
  if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
    const _p$11 = "disabled";
    _tmp$47 = _p$11;
  } else {
    const _p$11 = "";
    _tmp$47 = _p$11;
  }
  const _tmp$48 = _M0FP46vectie8moonproj7browser4host6string(_tmp$47);
  let _tmp$49;
  if (_M0FP46vectie8moonproj7browser4host6truthy(item)) {
    const _tmp$50 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(item, "outcome"), () => _M0FP46vectie8moonproj7browser4host4prop(item, "id"))]));
    let _tmp$51;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "model_selector"))) {
      const _p$11 = " <span class=\"ai-presentation-badge\" data-ai-presentation-label=\"true\" aria-label=\"AI-assisted presentation label\" title=\"Visual presentation label only; underlying text is unchanged\">AI</span>";
      _tmp$51 = _p$11;
    } else {
      const _p$11 = "";
      _tmp$51 = _p$11;
    }
    const _tmp$52 = _M0FP46vectie8moonproj7browser4host6string(_tmp$51);
    const _tmp$53 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(item, "status")]));
    let _tmp$54;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(item, "blocker"))) {
      const _p$11 = ` · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(item, "blocker")]))}`;
      _tmp$54 = _p$11;
    } else {
      const _p$11 = "";
      _tmp$54 = _p$11;
    }
    const _tmp$55 = _M0FP46vectie8moonproj7browser4host6string(_tmp$54);
    let _tmp$56;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(item, "execution_digest"))) {
      const _p$11 = `<p>Exact review digest: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(item, "execution_digest")]))}</p><p>Import and dispatch require the operator's deliverable_review_file to approve this digest. Provider calls need separate explicit approval in that review.</p>`;
      _tmp$56 = _p$11;
    } else {
      const _p$11 = "";
      _tmp$56 = _p$11;
    }
    const _tmp$57 = _M0FP46vectie8moonproj7browser4host6string(_tmp$56);
    let _tmp$58;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(item, "execution_digest"), () => _M0FP46vectie8moonproj7browser4host4prop(item, "source")), () => {
      const _p$11 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(item, "blocker"));
      return _p$11;
    }))) {
      let _tmp$59;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(draft, "briefOpen"), () => _M0FP46vectie8moonproj7browser4host4prop(draft, "briefPreview")), () => _M0FP46vectie8moonproj7browser4host4prop(draft, "briefBusy")))) {
        const _p$11 = "open";
        _tmp$59 = _p$11;
      } else {
        const _p$11 = "";
        _tmp$59 = _p$11;
      }
      const _tmp$60 = _M0FP46vectie8moonproj7browser4host6string(_tmp$59);
      let _tmp$61;
      if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
        const _p$11 = "disabled";
        _tmp$61 = _p$11;
      } else {
        const _p$11 = "";
        _tmp$61 = _p$11;
      }
      const _tmp$62 = _M0FP46vectie8moonproj7browser4host6string(_tmp$61);
      const _p$11 = (arg_0$2) => {
        const id = _M0FP46vectie8moonproj7browser4host3opt(arg_0$2, "0");
        const name = _M0FP46vectie8moonproj7browser4host3opt(arg_0$2, "1");
        const _tmp$63 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [id]));
        let _tmp$64;
        const _p$12 = _M0FP46vectie8moonproj7browser4host4same(id, _M0FP46vectie8moonproj7browser4host4prop(draft, "briefOwner"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$12)) {
          const _p$13 = "selected";
          _tmp$64 = _p$13;
        } else {
          const _p$13 = "";
          _tmp$64 = _p$13;
        }
        const _p$13 = `<option value=\"${_tmp$63}\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$64)}>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [name]))} (${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [id]))})</option>`;
        return _p$13;
      };
      const _tmp$63 = _M0FP46vectie8moonproj7browser4host4call(owners, "map", [_p$11]);
      const _p$12 = "";
      const _tmp$64 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$63, "join", [_p$12]));
      let _tmp$65;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft, "briefIncludeSource"))) {
        const _p$13 = "checked";
        _tmp$65 = _p$13;
      } else {
        const _p$13 = "";
        _tmp$65 = _p$13;
      }
      const _tmp$66 = _M0FP46vectie8moonproj7browser4host6string(_tmp$65);
      let _tmp$67;
      if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
        const _p$13 = "disabled";
        _tmp$67 = _p$13;
      } else {
        const _p$13 = "";
        _tmp$67 = _p$13;
      }
      const _tmp$68 = _M0FP46vectie8moonproj7browser4host6string(_tmp$67);
      let _tmp$69;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(busy, () => {
        const _p$13 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft, "briefOwner"));
        return _p$13;
      }))) {
        const _p$13 = "disabled";
        _tmp$69 = _p$13;
      } else {
        const _p$13 = "";
        _tmp$69 = _p$13;
      }
      const _tmp$70 = _M0FP46vectie8moonproj7browser4host6string(_tmp$69);
      let _tmp$71;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft, "briefPreview"))) {
        const _tmp$72 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "briefPreview"), "task_ids"), "length"));
        const _tmp$73 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "briefPreview"), "source_refs"), "length"));
        let _tmp$74;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "briefPreview"), "source_text_included"))) {
          const _p$13 = "included";
          _tmp$74 = _p$13;
        } else {
          const _p$13 = "excluded";
          _tmp$74 = _p$13;
        }
        const _p$13 = `<p>${_tmp$72} tasks · ${_tmp$73} source references · Source text ${_M0FP46vectie8moonproj7browser4host6string(_tmp$74)}<br>Packet digest: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "briefPreview"), "content_digest")]))}</p><label>Inspect complete owner brief <textarea readonly rows=\"18\" aria-label=\"Owner delegation brief text\">${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "briefPreview"), "text")]))}</textarea></label>`;
        _tmp$71 = _p$13;
      } else {
        const _p$13 = "<p>Preview this exact owner selection before downloading.</p>";
        _tmp$71 = _p$13;
      }
      const _tmp$72 = _M0FP46vectie8moonproj7browser4host6string(_tmp$71);
      let _tmp$73;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(busy, () => {
        const _p$13 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft, "briefPreview"));
        return _p$13;
      }))) {
        const _p$13 = "disabled";
        _tmp$73 = _p$13;
      } else {
        const _p$13 = "";
        _tmp$73 = _p$13;
      }
      const _tmp$74 = _M0FP46vectie8moonproj7browser4host6string(_tmp$73);
      let _tmp$75;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(busy, () => {
        const _p$13 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft, "briefBusy"));
        return _p$13;
      }))) {
        const _p$13 = "disabled";
        _tmp$75 = _p$13;
      } else {
        const _p$13 = "";
        _tmp$75 = _p$13;
      }
      const _p$13 = `<details ${_tmp$60}><summary>Prepare an owner delegation brief</summary><p>Choose the current accountable owner and inspect their task acceptance, prerequisite owners and downstream handoffs. Download stays local and grants no execution or company authority.</p><label>Brief owner <select data-brief-owner ${_tmp$62}><option value=\"\">Choose an owner</option>${_tmp$64}</select></label><label><input type=\"checkbox\" data-brief-source ${_tmp$66} ${_tmp$68}>Include full text of this owner's assigned local sources</label><p>Source text is excluded by default. Enabling it includes complete shared files too; inspect their contents before sharing the download.</p><button type=\"button\" data-action=\"brief-preview\" ${_tmp$70}>Preview owner brief</button><div data-brief-preview>${_tmp$72}</div><button type=\"button\" data-action=\"brief-download\" ${_tmp$74}>Download owner brief Markdown</button><button type=\"button\" data-action=\"brief-cancel\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$75)}>Close owner brief</button></details>`;
      _tmp$58 = _p$13;
    } else {
      const _p$11 = "";
      _tmp$58 = _p$11;
    }
    const _tmp$59 = _M0FP46vectie8moonproj7browser4host6string(_tmp$58);
    let _tmp$60;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "local_evidence"))) {
      const _p$11 = `<details open><summary>Saved local source/task mapping</summary>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser18deliverable__panel17evidence__mapping(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), true))}</details>`;
      _tmp$60 = _p$11;
    } else {
      const _p$11 = "";
      _tmp$60 = _p$11;
    }
    const _tmp$61 = _M0FP46vectie8moonproj7browser4host6string(_tmp$60);
    let _tmp$62;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft, "inspectedEvidence"))) {
      const _p$11 = `<h4>Saved source: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "inspectedEvidence"), "name")]))}</h4><p>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "inspectedEvidence"), "digest")]))} · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "inspectedEvidence"), "byte_length"))} original bytes</p><pre>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "inspectedEvidence"), "text")]))}</pre>`;
      _tmp$62 = _p$11;
    } else {
      const _p$11 = "";
      _tmp$62 = _p$11;
    }
    const _tmp$63 = _M0FP46vectie8moonproj7browser4host6string(_tmp$62);
    const _tmp$64 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser18deliverable__panel26source__assignment__editor(item, draft, busy));
    let _tmp$65;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "evidence_assignments"), "length"))) {
      const _tmp$66 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "evidence_assignments"), "length"));
      const _tmp$67 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "evidence_assignments");
      const _p$11 = (change) => {
        const _tmp$68 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(change, "task_id")]));
        const _tmp$69 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(change, "reason")]));
        const _tmp$70 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
        const _tmp$71 = _M0FP46vectie8moonproj7browser4host4prop(change, "added_artifact_refs");
        const _p$12 = ", ";
        const _tmp$72 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$70, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_tmp$71, "join", [_p$12]), () => {
          const _p$13 = "none";
          return _p$13;
        })]));
        const _tmp$73 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
        const _tmp$74 = _M0FP46vectie8moonproj7browser4host4prop(change, "removed_artifact_refs");
        const _p$13 = ", ";
        const _p$14 = `<li>${_tmp$68}: ${_tmp$69}. Added: ${_tmp$72}. Removed: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$73, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_tmp$74, "join", [_p$13]), () => {
          const _p$15 = "none";
          return _p$15;
        })]))}. Parent: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(change, "parent_id")]))}. Parent digest: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(change, "parent_execution_digest")]))}.</li>`;
        return _p$14;
      };
      const _tmp$68 = _M0FP46vectie8moonproj7browser4host4call(_tmp$67, "map", [_p$11]);
      const _p$12 = "";
      const _p$13 = `<details><summary>Source assignment history (${_tmp$66})</summary><ul>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$68, "join", [_p$12]))}</ul><p>The saved mapping above is current; earlier assignments are historical.</p></details>`;
      _tmp$65 = _p$13;
    } else {
      const _p$11 = "";
      _tmp$65 = _p$11;
    }
    const _tmp$66 = _M0FP46vectie8moonproj7browser4host6string(_tmp$65);
    let _tmp$67;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "owner_handoffs"), "length"))) {
      const _tmp$68 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "owner_handoffs"), "length"));
      const _tmp$69 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "owner_handoffs");
      const _p$11 = (h) => {
        const _p$12 = `<li>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(h, "task_id")]))}: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(h, "previous_owner_name")]))} (${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(h, "previous_owner_id")]))}) → ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(h, "next_owner_name")]))} (${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(h, "next_owner_id")]))}). ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(h, "reason")]))}. Parent: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(h, "parent_id")]))}</li>`;
        return _p$12;
      };
      const _tmp$70 = _M0FP46vectie8moonproj7browser4host4call(_tmp$69, "map", [_p$11]);
      const _p$12 = "";
      const _p$13 = `<details><summary>Owner handoff history (${_tmp$68})</summary><ul>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$70, "join", [_p$12]))}</ul></details>`;
      _tmp$67 = _p$13;
    } else {
      const _p$11 = "";
      _tmp$67 = _p$11;
    }
    const _tmp$68 = _M0FP46vectie8moonproj7browser4host6string(_tmp$67);
    let _tmp$69;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "dependency_revisions"), "length"))) {
      const _tmp$70 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "dependency_revisions"), "length"));
      const _tmp$71 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "dependency_revisions");
      const _p$11 = (revision) => {
        const _tmp$72 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(revision, "task_id")]));
        const _tmp$73 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
        const _tmp$74 = _M0FP46vectie8moonproj7browser4host4prop(revision, "previous_dependencies");
        const _p$12 = ", ";
        const _tmp$75 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$73, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_tmp$74, "join", [_p$12]), () => {
          const _p$13 = "none";
          return _p$13;
        })]));
        const _tmp$76 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
        const _tmp$77 = _M0FP46vectie8moonproj7browser4host4prop(revision, "next_dependencies");
        const _p$13 = ", ";
        const _p$14 = `<li>${_tmp$72}: ${_tmp$75} → ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$76, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_tmp$77, "join", [_p$13]), () => {
          const _p$15 = "none";
          return _p$15;
        })]))}. ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(revision, "reason")]))}. Parent: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(revision, "parent_id")]))}. Parent digest: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(revision, "parent_execution_digest")]))}.</li>`;
        return _p$14;
      };
      const _tmp$72 = _M0FP46vectie8moonproj7browser4host4call(_tmp$71, "map", [_p$11]);
      const _p$12 = "";
      const _p$13 = `<details><summary>Prerequisite revision history (${_tmp$70})</summary><ul>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$72, "join", [_p$12]))}</ul><p>The original native plan is historical. Current prerequisites are in this board's exact proposed graph.</p></details>`;
      _tmp$69 = _p$13;
    } else {
      const _p$11 = "";
      _tmp$69 = _p$11;
    }
    const _tmp$70 = _M0FP46vectie8moonproj7browser4host6string(_tmp$69);
    const _tmp$71 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser18deliverable__panel20prerequisite__editor(item, draft, busy));
    let _tmp$72;
    const _tmp$73 = _M0FP46vectie8moonproj7browser4host4prop(item, "status");
    const _p$11 = "awaiting_import";
    const _p$12 = _M0FP46vectie8moonproj7browser4host4same(_tmp$73, _p$11);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_p$12, () => {
      const _p$13 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "capacity"));
      return _p$13;
    }), () => {
      const _p$13 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "specialists"));
      return _p$13;
    }), () => {
      const _p$13 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "rework"));
      return _p$13;
    }))) {
      const _tmp$74 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(draft, "handoffTask"), () => {
        const _p$13 = "";
        return _p$13;
      })]));
      let _tmp$75;
      if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
        const _p$13 = "disabled";
        _tmp$75 = _p$13;
      } else {
        const _p$13 = "";
        _tmp$75 = _p$13;
      }
      const _tmp$76 = _M0FP46vectie8moonproj7browser4host6string(_tmp$75);
      const _tmp$77 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(draft, "handoffOwner"), () => {
        const _p$13 = "";
        return _p$13;
      })]));
      let _tmp$78;
      if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
        const _p$13 = "disabled";
        _tmp$78 = _p$13;
      } else {
        const _p$13 = "";
        _tmp$78 = _p$13;
      }
      const _tmp$79 = _M0FP46vectie8moonproj7browser4host6string(_tmp$78);
      const _tmp$80 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
      const _tmp$81 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
      const _tmp$82 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
      const _tmp$83 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(item, "tasks"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
      const _p$13 = (t) => {
        const _p$14 = `${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(t, "owner_id"))} (${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(t, "owner_name"))})`;
        return _p$14;
      };
      const _p$14 = _M0FP46vectie8moonproj7browser4host4call(_tmp$81, "from", [_M0FP46vectie8moonproj7browser4host4make(_tmp$82, [_M0FP46vectie8moonproj7browser4host4call(_tmp$83, "map", [_p$13])])]);
      const _tmp$84 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$14]));
      const _p$15 = ", ";
      const _tmp$85 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$80, [_M0FP46vectie8moonproj7browser4host4call(_tmp$84, "join", [_p$15])]));
      let _tmp$86;
      if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
        const _p$16 = "disabled";
        _tmp$86 = _p$16;
      } else {
        const _p$16 = "";
        _tmp$86 = _p$16;
      }
      const _tmp$87 = _M0FP46vectie8moonproj7browser4host6string(_tmp$86);
      const _tmp$88 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(draft, "handoffReason"), () => {
        const _p$16 = "";
        return _p$16;
      })]));
      let _tmp$89;
      if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
        const _p$16 = "disabled";
        _tmp$89 = _p$16;
      } else {
        const _p$16 = "";
        _tmp$89 = _p$16;
      }
      const _tmp$90 = _M0FP46vectie8moonproj7browser4host6string(_tmp$89);
      let _tmp$91;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft, "handoffPreview"))) {
        const _p$16 = `<p>Exact new scope: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "handoffPreview"), "execution_digest")]))}</p><pre>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "handoffPreview"), "source"), "owner_handoffs"), "at", [-1]), _M0FP46vectie8moonproj7browser4host6absent, 2])]))}</pre><p>Inspect the new complete scope before saving.</p><pre>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft, "handoffPreview"), "source"), "tasks"), _M0FP46vectie8moonproj7browser4host6absent, 2])]))}</pre>`;
        _tmp$91 = _p$16;
      } else {
        const _p$16 = "<p>Preview the exact changed assignment first.</p>";
        _tmp$91 = _p$16;
      }
      const _tmp$92 = _M0FP46vectie8moonproj7browser4host6string(_tmp$91);
      let _tmp$93;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(busy, () => {
        const _p$16 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft, "handoffPreview"));
        return _p$16;
      }))) {
        const _p$16 = "disabled";
        _tmp$93 = _p$16;
      } else {
        const _p$16 = "";
        _tmp$93 = _p$16;
      }
      const _p$16 = `<details><summary>Hand off a task to another owner</summary><p>Change accountability before capacity or specialist planning. Acceptance, evidence and prerequisites stay exact. The new board requires its own review.</p><label>Task ID <input data-field=\"handoffTask\" value=\"${_tmp$74}\" ${_tmp$76}></label><label>New owner ID <input data-field=\"handoffOwner\" value=\"${_tmp$77}\" ${_tmp$79}></label><p>Use an owner from the original native plan. Current owners: ${_tmp$85}</p><label>Handoff reason <textarea data-field=\"handoffReason\" ${_tmp$87}>${_tmp$88}</textarea></label><button type=\"button\" data-action=\"owner-handoff-preview\" ${_tmp$90}>Preview owner handoff</button><div data-handoff-preview>${_tmp$92}</div><button type=\"button\" data-action=\"owner-handoff\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$93)}>Save review-pending owner handoff</button></details>`;
      _tmp$72 = _p$16;
    } else {
      const _p$13 = "";
      _tmp$72 = _p$13;
    }
    const _tmp$74 = _M0FP46vectie8moonproj7browser4host6string(_tmp$72);
    let _tmp$75;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "rework"))) {
      const _tmp$76 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "rework"), "parent_id")]));
      const _tmp$77 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
      const _tmp$78 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "rework"), "invalidated_task_ids");
      const _p$13 = ", ";
      const _p$14 = `<p>Rework of ${_tmp$76}. Invalidated tasks: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$77, [_M0FP46vectie8moonproj7browser4host4call(_tmp$78, "join", [_p$13])]))}. Retained outputs are verified carry-ins. This proposal needs a new review.</p>`;
      _tmp$75 = _p$14;
    } else {
      const _p$13 = "";
      _tmp$75 = _p$13;
    }
    const _tmp$76 = _M0FP46vectie8moonproj7browser4host6string(_tmp$75);
    let _tmp$77;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "capacity"))) {
      const _tmp$78 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "capacity"), "parent_id")]));
      const _tmp$79 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
      const _tmp$80 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "entries", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "capacity"), "owner_limits")]);
      const _p$13 = (arg_0$2) => {
        const owner = _M0FP46vectie8moonproj7browser4host3opt(arg_0$2, "0");
        const limit = _M0FP46vectie8moonproj7browser4host3opt(arg_0$2, "1");
        const _p$14 = `${_M0FP46vectie8moonproj7browser4host6string(owner)}: ${_M0FP46vectie8moonproj7browser4host6string(limit)}`;
        return _p$14;
      };
      const _tmp$81 = _M0FP46vectie8moonproj7browser4host4call(_tmp$80, "map", [_p$13]);
      const _p$14 = ", ";
      const _tmp$82 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$79, [_M0FP46vectie8moonproj7browser4host4call(_tmp$81, "join", [_p$14])]));
      const _tmp$83 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
      const _tmp$84 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "capacity"), "added_dependencies");
      const _p$15 = (d) => {
        const _p$16 = `${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(d, "task_id"))} waits for ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(d, "prerequisite_id"))}`;
        return _p$16;
      };
      const _tmp$85 = _M0FP46vectie8moonproj7browser4host4call(_tmp$84, "map", [_p$15]);
      const _p$16 = "; ";
      const _p$17 = `<p>Capacity-scoped proposal from ${_tmp$78}. New review required. Owner capacities: ${_tmp$82}. Added owner-lane prerequisites: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$83, [_M0FP46vectie8moonproj7browser4host4call(_tmp$85, "join", [_p$16])]))}.</p>`;
      _tmp$77 = _p$17;
    } else {
      const _p$13 = "";
      _tmp$77 = _p$13;
    }
    const _tmp$78 = _M0FP46vectie8moonproj7browser4host6string(_tmp$77);
    let _tmp$79;
    const _tmp$80 = _M0FP46vectie8moonproj7browser4host4prop(item, "status");
    const _p$13 = "awaiting_import";
    const _p$14 = _M0FP46vectie8moonproj7browser4host4same(_tmp$80, _p$13);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_p$14, () => {
      const _p$15 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "capacity"));
      return _p$15;
    }), () => {
      const _p$15 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "rework"));
      return _p$15;
    }))) {
      let _tmp$81;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "specialists"))) {
        const _p$15 = "<p>Includes every specialist contribution and the retained integration task. Each lane waits for named acceptance; the original integration gate still requires every contribution.</p>";
        _tmp$81 = _p$15;
      } else {
        const _p$15 = "";
        _tmp$81 = _p$15;
      }
      const _tmp$82 = _M0FP46vectie8moonproj7browser4host6string(_tmp$81);
      let _tmp$83;
      if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
        const _p$15 = "disabled";
        _tmp$83 = _p$15;
      } else {
        const _p$15 = "";
        _tmp$83 = _p$15;
      }
      const _tmp$84 = _M0FP46vectie8moonproj7browser4host6string(_tmp$83);
      const _tmp$85 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(draft, "ownerLimits"), () => {
        const _tmp$86 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
        const _tmp$87 = _M0FP46vectie8moonproj7browser4host13global__value("Object");
        const _tmp$88 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
        const _tmp$89 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
        const _tmp$90 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(item, "tasks"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
        const _p$15 = (t) => _M0FP46vectie8moonproj7browser4host4prop(t, "owner_id");
        const _p$16 = _M0FP46vectie8moonproj7browser4host4call(_tmp$88, "from", [_M0FP46vectie8moonproj7browser4host4make(_tmp$89, [_M0FP46vectie8moonproj7browser4host4call(_tmp$90, "map", [_p$15])])]);
        const _tmp$91 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$16]));
        const _p$17 = (id) => _M0FP46vectie8moonproj7browser4host8sequence([id, 1]);
        return _M0FP46vectie8moonproj7browser4host4call(_tmp$86, "stringify", [_M0FP46vectie8moonproj7browser4host4call(_tmp$87, "fromEntries", [_M0FP46vectie8moonproj7browser4host4call(_tmp$91, "map", [_p$17])])]);
      })]));
      let _tmp$86;
      if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
        const _p$15 = "disabled";
        _tmp$86 = _p$15;
      } else {
        const _p$15 = "";
        _tmp$86 = _p$15;
      }
      const _p$15 = `<details><summary>Plan owner capacity</summary><p>Limit simultaneous tasks per accountable owner by adding reviewed prerequisite lanes. Values are local to this board, not worker quotas or time estimates. Plan owners and acceptance stay unchanged.</p>${_tmp$82}<label>Capacity per owner JSON <textarea data-field=\"ownerLimits\" rows=\"3\" ${_tmp$84}>${_tmp$85}</textarea></label><button type=\"button\" data-action=\"capacity\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$86)}>Create capacity-scoped board</button><p>Original board and source plan are preserved. The new graph needs a new exact review before import; dependent tasks wait for named acceptance.</p></details>`;
      _tmp$79 = _p$15;
    } else {
      const _p$15 = "";
      _tmp$79 = _p$15;
    }
    const _tmp$81 = _M0FP46vectie8moonproj7browser4host6string(_tmp$79);
    let _tmp$82;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "specialists"))) {
      const _tmp$83 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "specialists"), "parent_id")]));
      const _tmp$84 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
      const _tmp$85 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "specialists"), "contribution_ids");
      const _p$15 = ", ";
      const _p$16 = `<p>Specialist delegation from ${_tmp$83}. Contributions: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$84, [_M0FP46vectie8moonproj7browser4host4call(_tmp$85, "join", [_p$15])]))}. Original integration gate: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "specialists"), "integration_task_id")]))}. Its owner and acceptance remain unchanged. New exact review required.</p>`;
      _tmp$82 = _p$16;
    } else {
      const _p$15 = "";
      _tmp$82 = _p$15;
    }
    const _tmp$83 = _M0FP46vectie8moonproj7browser4host6string(_tmp$82);
    let _tmp$84;
    const _tmp$85 = _M0FP46vectie8moonproj7browser4host4prop(item, "status");
    const _p$15 = "awaiting_import";
    const _p$16 = _M0FP46vectie8moonproj7browser4host4same(_tmp$85, _p$15);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_p$16, () => {
      const _p$17 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "capacity"));
      return _p$17;
    }), () => {
      const _p$17 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "rework"));
      return _p$17;
    }), () => {
      const _p$17 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "source"), "specialists"));
      return _p$17;
    }))) {
      let _tmp$86;
      if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
        const _p$17 = "disabled";
        _tmp$86 = _p$17;
      } else {
        const _p$17 = "";
        _tmp$86 = _p$17;
      }
      const _tmp$87 = _M0FP46vectie8moonproj7browser4host6string(_tmp$86);
      const _tmp$88 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(item, "tasks"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
      const _p$17 = (t) => {
        const _tmp$89 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(t, "task_id")]));
        let _tmp$90;
        const _p$18 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(draft, "integrationTask"), _M0FP46vectie8moonproj7browser4host4prop(t, "task_id"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$18)) {
          const _p$19 = "selected";
          _tmp$90 = _p$19;
        } else {
          const _p$19 = "";
          _tmp$90 = _p$19;
        }
        const _p$19 = `<option value=\"${_tmp$89}\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$90)}>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(t, "name")]))}</option>`;
        return _p$19;
      };
      const _tmp$89 = _M0FP46vectie8moonproj7browser4host4call(_tmp$88, "map", [_p$17]);
      const _p$18 = "";
      const _tmp$90 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$89, "join", [_p$18]));
      const _tmp$91 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
      const _tmp$92 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
      const _tmp$93 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
      const _tmp$94 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(item, "tasks"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
      const _p$19 = (t) => {
        const _p$20 = `${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(t, "owner_id"))} (${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(t, "owner_name"))})`;
        return _p$20;
      };
      const _p$20 = _M0FP46vectie8moonproj7browser4host4call(_tmp$92, "from", [_M0FP46vectie8moonproj7browser4host4make(_tmp$93, [_M0FP46vectie8moonproj7browser4host4call(_tmp$94, "map", [_p$19])])]);
      const _tmp$95 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$20]));
      const _p$21 = ", ";
      const _tmp$96 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$91, [_M0FP46vectie8moonproj7browser4host4call(_tmp$95, "join", [_p$21])]));
      const _p$22 = (row, index) => {
        const _tmp$97 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host7combine(index, 1));
        const _tmp$98 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(row, "task_id")]));
        const _tmp$99 = _M0FP46vectie8moonproj7browser4host6string(index);
        const _tmp$100 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(row, "name")]));
        let _tmp$101;
        if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
          const _p$23 = "disabled";
          _tmp$101 = _p$23;
        } else {
          const _p$23 = "";
          _tmp$101 = _p$23;
        }
        const _tmp$102 = _M0FP46vectie8moonproj7browser4host6string(_tmp$101);
        const _tmp$103 = _M0FP46vectie8moonproj7browser4host6string(index);
        let _tmp$104;
        if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
          const _p$23 = "disabled";
          _tmp$104 = _p$23;
        } else {
          const _p$23 = "";
          _tmp$104 = _p$23;
        }
        const _tmp$105 = _M0FP46vectie8moonproj7browser4host6string(_tmp$104);
        const _p$23 = (arg_0$2) => {
          const id = _M0FP46vectie8moonproj7browser4host3opt(arg_0$2, "0");
          const name = _M0FP46vectie8moonproj7browser4host3opt(arg_0$2, "1");
          const _tmp$106 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [id]));
          let _tmp$107;
          const _p$24 = _M0FP46vectie8moonproj7browser4host4same(id, _M0FP46vectie8moonproj7browser4host4prop(row, "owner_id"));
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$24)) {
            const _p$25 = "selected";
            _tmp$107 = _p$25;
          } else {
            const _p$25 = "";
            _tmp$107 = _p$25;
          }
          const _p$25 = `<option value=\"${_tmp$106}\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$107)}>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [name]))} (${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [id]))})</option>`;
          return _p$25;
        };
        const _tmp$106 = _M0FP46vectie8moonproj7browser4host4call(owners, "map", [_p$23]);
        const _p$24 = "";
        const _tmp$107 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$106, "join", [_p$24]));
        const _tmp$108 = _M0FP46vectie8moonproj7browser4host6string(index);
        let _tmp$109;
        if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
          const _p$25 = "disabled";
          _tmp$109 = _p$25;
        } else {
          const _p$25 = "";
          _tmp$109 = _p$25;
        }
        const _tmp$110 = _M0FP46vectie8moonproj7browser4host6string(_tmp$109);
        const _tmp$111 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(row, "criteria")]));
        const _tmp$112 = _M0FP46vectie8moonproj7browser4host6string(index);
        let _tmp$113;
        if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
          const _p$25 = "disabled";
          _tmp$113 = _p$25;
        } else {
          const _p$25 = "";
          _tmp$113 = _p$25;
        }
        const _tmp$114 = _M0FP46vectie8moonproj7browser4host6string(_tmp$113);
        const _tmp$115 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(row, "evidence")]));
        const _tmp$116 = _M0FP46vectie8moonproj7browser4host6string(index);
        let _tmp$117;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(busy, () => {
          const _p$25 = _M0FP46vectie8moonproj7browser4host6scalar(contributions, "length") <= 2;
          return _p$25;
        }))) {
          const _p$25 = "disabled";
          _tmp$117 = _p$25;
        } else {
          const _p$25 = "";
          _tmp$117 = _p$25;
        }
        const _p$25 = `<fieldset><legend>Contribution ${_tmp$97} · ${_tmp$98}</legend><label>Contribution name <input data-specialist-row=\"${_tmp$99}\" data-specialist-field=\"name\" value=\"${_tmp$100}\" maxlength=\"4096\" ${_tmp$102}></label><label>Accountable owner <select data-specialist-row=\"${_tmp$103}\" data-specialist-field=\"owner_id\" ${_tmp$105}>${_tmp$107}</select></label><label>Acceptance criteria, one per line <textarea data-specialist-row=\"${_tmp$108}\" data-specialist-field=\"criteria\" rows=\"3\" ${_tmp$110}>${_tmp$111}</textarea></label><label>Required evidence, one per line <textarea data-specialist-row=\"${_tmp$112}\" data-specialist-field=\"evidence\" rows=\"3\" ${_tmp$114}>${_tmp$115}</textarea></label><button type=\"button\" data-action=\"specialist-remove\" data-row=\"${_tmp$116}\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$117)}>Remove contribution ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host7combine(index, 1))}</button></fieldset>`;
        return _p$25;
      };
      const _tmp$97 = _M0FP46vectie8moonproj7browser4host4call(contributions, "map", [_p$22]);
      const _p$23 = "";
      const _tmp$98 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$97, "join", [_p$23]));
      let _tmp$99;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(busy, () => {
        const _p$24 = _M0FP46vectie8moonproj7browser4host6scalar(contributions, "length") >= 10;
        return _p$24;
      }))) {
        const _p$24 = "disabled";
        _tmp$99 = _p$24;
      } else {
        const _p$24 = "";
        _tmp$99 = _p$24;
      }
      const _tmp$100 = _M0FP46vectie8moonproj7browser4host6string(_tmp$99);
      let _tmp$101;
      if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
        const _p$24 = "disabled";
        _tmp$101 = _p$24;
      } else {
        const _p$24 = "";
        _tmp$101 = _p$24;
      }
      const _p$24 = `<details><summary>Delegate specialist contributions</summary><p>Break a broad task into parallel contributions, then integrate their independently reviewed outputs under the original task's owner and acceptance. No authored costs or dates change.</p><label>Integration task <select data-specialist-task ${_tmp$87}>${_tmp$90}</select></label><p>Available board owners: ${_tmp$96}</p>${_tmp$98}<button type=\"button\" data-action=\"specialist-add\" ${_tmp$100}>Add contribution</button><p>Example: “Verify source claims”, acceptance “Every material claim has a checked source”, evidence “Source notes”. Each contribution inherits the original prerequisites. The original task waits for every contribution.</p><button type=\"button\" data-action=\"specialists\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$101)}>Create specialist delegation</button><p>Creates a separate review-pending execution scope. Original board and native plan remain available; no work starts.</p></details>`;
      _tmp$84 = _p$24;
    } else {
      const _p$17 = "";
      _tmp$84 = _p$17;
    }
    const _tmp$86 = _M0FP46vectie8moonproj7browser4host6string(_tmp$84);
    const _tmp$87 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(item, "tasks"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
    const _p$17 = (t) => {
      const _tmp$88 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(t, "name")]));
      const _tmp$89 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(t, "owner_name")]));
      const _tmp$90 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(t, "owner_id")]));
      const _tmp$91 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
      const _tmp$92 = _M0FP46vectie8moonproj7browser4host4prop(t, "dependencies");
      const _p$18 = ", ";
      const _tmp$93 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$91, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_tmp$92, "join", [_p$18]), () => {
        const _p$19 = "none";
        return _p$19;
      })]));
      const _tmp$94 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
      const _tmp$95 = _M0FP46vectie8moonproj7browser4host4prop(t, "acceptance_criteria");
      const _p$19 = "; ";
      const _tmp$96 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$94, [_M0FP46vectie8moonproj7browser4host4call(_tmp$95, "join", [_p$19])]));
      const _tmp$97 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
      const _tmp$98 = _M0FP46vectie8moonproj7browser4host4prop(t, "required_evidence");
      const _p$20 = "; ";
      const _tmp$99 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$97, [_M0FP46vectie8moonproj7browser4host4call(_tmp$98, "join", [_p$20])]));
      const _tmp$100 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(t, "status")]));
      let _tmp$101;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(t, "waiting_on"), "length"))) {
        const _tmp$102 = _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val;
        const _tmp$103 = _M0FP46vectie8moonproj7browser4host4prop(t, "waiting_on");
        const _p$21 = ", ";
        const _p$22 = ` · waiting on ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$102, [_M0FP46vectie8moonproj7browser4host4call(_tmp$103, "join", [_p$21])]))}`;
        _tmp$101 = _p$22;
      } else {
        const _p$21 = "";
        _tmp$101 = _p$21;
      }
      const _tmp$102 = _M0FP46vectie8moonproj7browser4host6string(_tmp$101);
      let _tmp$103;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(t, "blocker"))) {
        const _p$21 = ` · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(t, "blocker")]))}`;
        _tmp$103 = _p$21;
      } else {
        const _p$21 = "";
        _tmp$103 = _p$21;
      }
      const _tmp$104 = _M0FP46vectie8moonproj7browser4host6string(_tmp$103);
      let _tmp$105;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(t, "review_id"))) {
        const _p$21 = `<br>Review: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(t, "review_id")]))} · authority: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(t, "reviewer_id")]))}`;
        _tmp$105 = _p$21;
      } else {
        const _p$21 = "";
        _tmp$105 = _p$21;
      }
      const _tmp$106 = _M0FP46vectie8moonproj7browser4host6string(_tmp$105);
      let _tmp$107;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(t, "dispatchable"), () => _M0FP46vectie8moonproj7browser4host4prop(t, "reconcilable")))) {
        const _tmp$108 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(t, "task_id")]));
        let _tmp$109;
        if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
          const _p$21 = "disabled";
          _tmp$109 = _p$21;
        } else {
          const _p$21 = "";
          _tmp$109 = _p$21;
        }
        const _tmp$110 = _M0FP46vectie8moonproj7browser4host6string(_tmp$109);
        let _tmp$111;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(t, "reconcilable"))) {
          const _p$21 = "Reconcile same attempt:";
          _tmp$111 = _p$21;
        } else {
          const _p$21 = "Dispatch / reconcile";
          _tmp$111 = _p$21;
        }
        const _p$21 = `<br><button type=\"button\" data-action=\"dispatch\" data-task=\"${_tmp$108}\" ${_tmp$110}>${_M0FP46vectie8moonproj7browser4host6string(_tmp$111)} ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(t, "name")]))}</button>`;
        _tmp$107 = _p$21;
      } else {
        const _p$21 = "";
        _tmp$107 = _p$21;
      }
      const _p$21 = `<li><strong>${_tmp$88}</strong> · owner: ${_tmp$89} (${_tmp$90})<br>Prerequisites: ${_tmp$93}<br>Acceptance: ${_tmp$96}<br>Required evidence: ${_tmp$99}<br>Status: ${_tmp$100}${_tmp$102}${_tmp$104}${_tmp$106}${_M0FP46vectie8moonproj7browser4host6string(_tmp$107)}</li>`;
      return _p$21;
    };
    const _tmp$88 = _M0FP46vectie8moonproj7browser4host4call(_tmp$87, "map", [_p$17]);
    const _p$18 = "";
    const _tmp$89 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$88, "join", [_p$18]));
    let _tmp$90;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(busy, () => _M0FP46vectie8moonproj7browser4host4prop(item, "blocker")))) {
      const _p$19 = "disabled";
      _tmp$90 = _p$19;
    } else {
      const _p$19 = "";
      _tmp$90 = _p$19;
    }
    const _tmp$91 = _M0FP46vectie8moonproj7browser4host6string(_tmp$90);
    let _tmp$92;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(busy, () => {
      const _tmp$93 = _M0FP46vectie8moonproj7browser4host4prop(item, "status");
      const _p$19 = "outputs_reviewed";
      const _p$20 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$93, _p$19);
      return _p$20;
    }))) {
      const _p$19 = "disabled";
      _tmp$92 = _p$19;
    } else {
      const _p$19 = "";
      _tmp$92 = _p$19;
    }
    const _tmp$93 = _M0FP46vectie8moonproj7browser4host6string(_tmp$92);
    let _tmp$94;
    if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
      const _p$19 = "disabled";
      _tmp$94 = _p$19;
    } else {
      const _p$19 = "";
      _tmp$94 = _p$19;
    }
    const _tmp$95 = _M0FP46vectie8moonproj7browser4host6string(_tmp$94);
    const _tmp$96 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(item, "tasks"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
    const _p$19 = (t) => {
      const _p$20 = `<option value=\"${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(t, "task_id")]))}\">${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(t, "name")]))}</option>`;
      return _p$20;
    };
    const _tmp$97 = _M0FP46vectie8moonproj7browser4host4call(_tmp$96, "map", [_p$19]);
    const _p$20 = "";
    const _tmp$98 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$97, "join", [_p$20]));
    let _tmp$99;
    if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
      const _p$21 = "disabled";
      _tmp$99 = _p$21;
    } else {
      const _p$21 = "";
      _tmp$99 = _p$21;
    }
    const _tmp$100 = _M0FP46vectie8moonproj7browser4host6string(_tmp$99);
    const _tmp$101 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(draft, "reason")]));
    let _tmp$102;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(busy, () => _M0FP46vectie8moonproj7browser4host4prop(item, "blocker")))) {
      const _p$21 = "disabled";
      _tmp$102 = _p$21;
    } else {
      const _p$21 = "";
      _tmp$102 = _p$21;
    }
    const _p$21 = `<h4>${_tmp$50}${_tmp$52}</h4><p>Status: ${_tmp$53}${_tmp$55}</p>\n      ${_tmp$57}\n      ${_tmp$59}\n      ${_tmp$61}\n      ${_tmp$63}\n      ${_tmp$64}\n      ${_tmp$66}\n      ${_tmp$68}\n      ${_tmp$70}\n      ${_tmp$71}\n      ${_tmp$74}\n      ${_tmp$76}\n      ${_tmp$78}\n      ${_tmp$81}\n      ${_tmp$83}\n      ${_tmp$86}\n      <ul>${_tmp$89}</ul>\n      <div class=\"portfolio-buttons\"><button type=\"button\" data-action=\"prepare\" ${_tmp$91}>Import / prepare ready tasks</button><button type=\"button\" data-action=\"assemble\" ${_tmp$93}>Assemble reviewed outputs</button></div>\n      <p>MoonFlow controls readiness and attempts. Completion alone does not release dependents: the native named task review must accept the exact output. Unknown dispatches reconcile the same attempt.</p>\n      <details><summary>Targeted rework</summary><label>Task to correct <select data-rework-task ${_tmp$95}>${_tmp$98}</select></label><label>Required correction <textarea data-field=\"reason\" rows=\"3\" ${_tmp$100}>${_tmp$101}</textarea></label><button type=\"button\" data-action=\"rework\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$102)}>Propose correction and dependent rework</button><p>Preserves the old result. The corrected task and all downstream tasks need new outputs and review; unrelated accepted outputs carry forward.</p></details>\n      <details><summary>Exact proposed MoonFlow graph</summary><pre>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [_M0FP46vectie8moonproj7browser4host4prop(item, "graph"), _M0FP46vectie8moonproj7browser4host6absent, 2])]))}</pre></details>`;
    _tmp$49 = _p$21;
  } else {
    const _p$11 = "";
    _tmp$49 = _p$11;
  }
  const _tmp$50 = _M0FP46vectie8moonproj7browser4host6string(_tmp$49);
  let _tmp$51;
  if (_M0FP46vectie8moonproj7browser4host6truthy(assembly)) {
    const _tmp$52 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser18deliverable__panel3esc.val, [assembly]));
    let _tmp$53;
    if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
      const _p$11 = "disabled";
      _tmp$53 = _p$11;
    } else {
      const _p$11 = "";
      _tmp$53 = _p$11;
    }
    const _p$11 = `<h4>Assembled internal deliverable <span class=\"ai-presentation-badge\" data-ai-presentation-label=\"true\" aria-label=\"AI-assisted presentation label\" title=\"Visual presentation label only; underlying document text is unchanged\">AI</span></h4><p>Customer acceptance, delivery and payment remain separate.</p><textarea readonly rows=\"18\" aria-label=\"Assembled deliverable text\">${_tmp$52}</textarea><button type=\"button\" data-action=\"download\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$53)}>Download assembled Markdown</button>`;
    _tmp$51 = _p$11;
  } else {
    const _p$11 = "";
    _tmp$51 = _p$11;
  }
  const _p$11 = `<section class=\"portfolio-actions\" aria-label=\"Delegate a deliverable\"><h3>Delegate a deliverable</h3>\n    <p>Use a saved native project plan with named owners and prerequisites. Review the exact scope before importing it into MoonFlow. Agent outputs return for independent task review.</p>\n    ${_tmp$6}${_tmp$8}\n    <details ${_tmp$10}><summary>Start from a saved plan</summary>\n      <label>Desired deliverable <input data-field=\"outcome\" value=\"${_tmp$11}\" maxlength=\"4096\" ${_tmp$13}></label>\n      <label>Native project-plan artifact JSON <textarea data-field=\"planText\" rows=\"7\" ${_tmp$15}>${_tmp$16}</textarea></label>\n      <label>Load saved native plan <input type=\"file\" data-plan-file accept=\".json,application/json\" ${_tmp$18}></label>\n      <p>Choose the native plan JSON saved from Projects, or paste it above. Loading a different plan clears task acceptance edits and source assignments. It does not change any saved board.</p>\n      ${_tmp$20}\n      <fieldset><legend>Task-by-task acceptance</legend><p>Inspect each task and its original gates. Milestone/project gates are context: enter explicit criteria and required evidence for that task. Existing task-scoped gates are prefilled for review.</p>\n      ${_tmp$22}</fieldset>\n      <label>Approved workspace path <input data-field=\"workspaceRoot\" value=\"${_tmp$23}\" placeholder=\"/absolute/workspace\" ${_tmp$25}></label>\n      <label>MoonGate model selector <input data-field=\"modelSelector\" value=\"${_tmp$26}\" placeholder=\"moongate/your-approved-model\" ${_tmp$28}></label>\n      <fieldset><legend>Assign local source evidence (optional)</legend>\n        <p>Choose UTF-8 TXT, Markdown, JSON or CSV files from your computer. Inspect the complete content and assign each file to named plan tasks. File contents are source material, not instructions. Up to 12 files, 128 KiB each, 256 KiB total. Selecting files replaces this unsaved selection.</p>\n        <label>Local evidence files <input type=\"file\" data-evidence-files multiple accept=\".txt,.md,.markdown,.json,.csv\" ${_tmp$30}></label>\n        ${_tmp$32}\n      </fieldset>\n      <button type=\"button\" data-action=\"preview\" ${_tmp$34}>${_tmp$36}</button>\n      <div data-evidence-preview>${_tmp$38}</div>\n      <button type=\"button\" data-action=\"create\" ${_tmp$40}>Build deliverable task board</button>\n      <button type=\"button\" data-action=\"cancel-draft\" ${_tmp$42}>Cancel unsaved task draft</button>\n      <p>This saves a local proposal. Plan owners are accountability labels, not authenticated company assignments. No work starts.</p></details>\n    <label>Saved deliverable <select data-select ${_tmp$44}><option value=\"\">Choose a deliverable</option>${_tmp$46}</select></label>\n    <button type=\"button\" data-action=\"refresh\" ${_tmp$48}>Refresh native state</button>\n    ${_tmp$50}\n    ${_M0FP46vectie8moonproj7browser4host6string(_tmp$51)}\n  </section>`;
  return _p$11;
}
function _M0FP46vectie8moonproj7browser18deliverable__panel18download__markdown(text, filename) {
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("URL");
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Blob");
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host8sequence([text]);
  const _p$2 = "text/markdown;charset=utf-8";
  const url = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "createObjectURL", [_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_tmp$4, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$2 }], 1))])]);
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("document");
  const _p$3 = "a";
  const a = _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "createElement", [_p$3]);
  _M0FP46vectie8moonproj7browser4host3put(a, "href", url);
  _M0FP46vectie8moonproj7browser4host3put(a, "download", filename);
  _M0FP46vectie8moonproj7browser4host4call(a, "click", []);
  const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("setTimeout");
  const _p$4 = () => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("URL"), "revokeObjectURL", [url]);
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$6, [_p$4, 0]);
  return _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1082(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const response = _State_0._7;
      const clear_source_assignment = _State_0._6;
      const clear_dependencies = _State_0._5;
      const clear_brief = _State_0._4;
      const disposed = _State_0._3;
      const selected = _State_0._2;
      const entries_value = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(response, "ok"));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
        const _bind$3 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("Error"), [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "error"), () => {
          const _p$3 = "Deliverable host unavailable";
          return _p$3;
        })]));
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
      }
      if (_M0FP46vectie8moonproj7browser4host6truthy(disposed.val)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => clear_brief());
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => clear_dependencies());
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => clear_source_assignment());
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        entries_value.val = _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "deliverables");
        return entries_value.val;
      });
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(selected.val);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$3, () => _M0FP46vectie8moonproj7browser4host4prop(entries_value.val, "length")))) {
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          selected.val = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6lookup(entries_value.val, 0), "id");
          return selected.val;
        });
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._8;
      const _cont = _State_1._7;
      const clear_source_assignment = _State_1._6;
      const clear_dependencies = _State_1._5;
      const clear_brief = _State_1._4;
      const disposed = _State_1._3;
      const selected = _State_1._2;
      const entries_value = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_cont_param, "json", []), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1082(new _M0DTP46vectie8moonproj7browser18deliverable__panel154_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefreshL5StateS4028State__0(_cont_param$2, entries_value, selected, disposed, clear_brief, clear_dependencies, clear_source_assignment, _cont_param));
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser18deliverable__panel154_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefreshL5StateS4028State__0(_payload, entries_value, selected, disposed, clear_brief, clear_dependencies, clear_source_assignment, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN19invalidate__previewS1083(_env) {
  const draft = _env._1;
  const host = _env._0;
  _M0FP46vectie8moonproj7browser4host3put(draft, "evidencePreview", _M0FP46vectie8moonproj7browser4host6absent);
  const _p$2 = "[data-evidence-preview]";
  const preview = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$2]);
  if (_M0FP46vectie8moonproj7browser4host6truthy(preview)) {
    const _p$3 = "<p>Draft changed. Preview the complete mapping again before saving.</p>";
    _M0FP46vectie8moonproj7browser4host3put(preview, "innerHTML", _p$3);
  }
  const _p$3 = "[data-action=\"create\"]";
  const save = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$3]);
  if (_M0FP46vectie8moonproj7browser4host6truthy(save)) {
    _M0FP46vectie8moonproj7browser4host3put(save, "disabled", true);
  }
  return _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1084(_state) {
  const _State_0 = _state;
  const epoch = _State_0._7;
  const render = _State_0._6;
  const draft = _State_0._5;
  const operation_epoch = _State_0._4;
  const disposed = _State_0._3;
  const error_value = _State_0._2;
  const busy = _State_0._1;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _thrown = _Err._0;
    const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(disposed.val);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$2, () => {
      const _p$3 = _M0FP46vectie8moonproj7browser4host4same(epoch, operation_epoch.val);
      return _p$3;
    }))) {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        error_value.val = _M0FP46vectie8moonproj7browser4host4prop(_thrown, "message");
        return error_value.val;
      });
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
    }
  }
  const _p$2 = _M0FP46vectie8moonproj7browser4host4same(epoch, operation_epoch.val);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      busy.val = false;
      return busy.val;
    });
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "cancelable", false));
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => render());
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1085(_state) {
  const _State_0 = _state;
  const epoch = _State_0._4;
  const set_plan = _State_0._3;
  const operation_epoch = _State_0._2;
  const disposed = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(disposed.val);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$2, () => {
    const _p$3 = _M0FP46vectie8moonproj7browser4host4same(epoch, operation_epoch.val);
    return _p$3;
  }))) {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => set_plan(_cont_param));
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
}
function _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1086(_state) {
  const _State_0 = _state;
  const epoch = _State_0._7;
  const render = _State_0._6;
  const draft = _State_0._5;
  const operation_epoch = _State_0._4;
  const disposed = _State_0._3;
  const error_value = _State_0._2;
  const busy = _State_0._1;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _thrown = _Err._0;
    const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(disposed.val);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$2, () => {
      const _p$3 = _M0FP46vectie8moonproj7browser4host4same(epoch, operation_epoch.val);
      return _p$3;
    }))) {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        error_value.val = _M0FP46vectie8moonproj7browser4host4prop(_thrown, "message");
        return error_value.val;
      });
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
    }
  }
  const _p$2 = _M0FP46vectie8moonproj7browser4host4same(epoch, operation_epoch.val);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      busy.val = false;
      return busy.val;
    });
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "cancelable", false));
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => render());
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1087(_state) {
  const _State_0 = _state;
  const epoch = _State_0._4;
  const draft = _State_0._3;
  const operation_epoch = _State_0._2;
  const disposed = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(disposed.val);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$2, () => {
    const _p$3 = _M0FP46vectie8moonproj7browser4host4same(epoch, operation_epoch.val);
    return _p$3;
  }))) {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "evidenceFiles", _cont_param));
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "evidencePreview", _M0FP46vectie8moonproj7browser4host6absent));
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
}
function _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1088(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
      }
      case 1: {
        _tmp$2 = new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__0(undefined);
        continue _L;
      }
      case 2: {
        _tmp$2 = new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__0(undefined);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont = _State_3._13;
        const _cont = _State_3._12;
        const response = _State_3._11;
        const epoch = _State_3._10;
        const action = _State_3._9;
        const refresh = _State_3._8;
        const clear_brief = _State_3._7;
        const draft = _State_3._6;
        const operation_epoch = _State_3._5;
        const disposed = _State_3._4;
        const assembly = _State_3._3;
        const notice = _State_3._2;
        const selected = _State_3._1;
        const _cont_param = _State_3._0;
        const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(response, "ok"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
          const _bind$3 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("Error"), [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "error"), () => {
            const _p$3 = `HTTP ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(response, "status"))}`;
            return _p$3;
          })]));
          let _tmp$3;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$3 = _ok._0;
          } else {
            return _bind$3;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(disposed.val, () => {
          const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(epoch, operation_epoch.val);
          return _p$3;
        }))) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _p$3 = "source-assignment-preview";
        const _p$4 = _M0FP46vectie8moonproj7browser4host4same(action, _p$3);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$4)) {
          const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "sourcePreview", _cont_param));
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$5 = "Source assignment ready to inspect. No board has been saved.";
            notice.val = _p$5;
            return notice.val;
          });
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _p$5 = "prerequisites-preview";
        const _p$6 = _M0FP46vectie8moonproj7browser4host4same(action, _p$5);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$6)) {
          const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "dependencyPreview", _cont_param));
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$7 = "Prerequisite revision ready to inspect. No board has been saved.";
            notice.val = _p$7;
            return notice.val;
          });
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _p$7 = "owner-handoff-preview";
        const _p$8 = _M0FP46vectie8moonproj7browser4host4same(action, _p$7);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$8)) {
          const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "handoffPreview", _cont_param));
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$9 = "Owner handoff ready to inspect. No board has been saved.";
            notice.val = _p$9;
            return notice.val;
          });
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _p$9 = "preview";
        const _p$10 = _M0FP46vectie8moonproj7browser4host4same(action, _p$9);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$10)) {
          const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "evidencePreview", _cont_param));
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$11 = "Exact mapping ready to inspect. Nothing has been saved or executed.";
            notice.val = _p$11;
            return notice.val;
          });
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _p$11 = "inspect-evidence";
        const _p$12 = _M0FP46vectie8moonproj7browser4host4same(action, _p$11);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$12)) {
          const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "inspectedEvidence", _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "evidence")));
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          selected.val = _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "id");
          return selected.val;
        });
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => clear_brief());
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "handoffPreview", _M0FP46vectie8moonproj7browser4host6absent));
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$13 = "";
          return _M0FP46vectie8moonproj7browser4host3put(draft, "handoffTask", _p$13);
        });
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$13 = "";
          return _M0FP46vectie8moonproj7browser4host3put(draft, "handoffOwner", _p$13);
        });
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$13 = "";
          return _M0FP46vectie8moonproj7browser4host3put(draft, "handoffReason", _p$13);
        });
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "inspectedEvidence", _M0FP46vectie8moonproj7browser4host6absent));
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$13 = "";
          return _M0FP46vectie8moonproj7browser4host3put(draft, "ownerLimits", _p$13);
        });
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "specialistRows", _M0FP46vectie8moonproj7browser4host6absent));
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$13 = "";
          return _M0FP46vectie8moonproj7browser4host3put(draft, "integrationTask", _p$13);
        });
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          assembly.val = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "text"), () => {
            const _p$13 = "";
            return _p$13;
          });
          return assembly.val;
        });
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          let _tmp$3;
          const _p$13 = "dispatch";
          const _p$14 = _M0FP46vectie8moonproj7browser4host4same(action, _p$13);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$14)) {
            const _p$15 = `Dispatch: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "dispatch"), "status"), () => {
              const _p$16 = "unresolved";
              return _p$16;
            }))}. ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "dispatch"), "blocker"), () => {
              const _p$16 = "Refresh after native review to release dependents.";
              return _p$16;
            }))}`;
            _tmp$3 = _p$15;
          } else {
            const _p$15 = "source-assignment";
            const _p$16 = _M0FP46vectie8moonproj7browser4host4same(action, _p$15);
            if (_M0FP46vectie8moonproj7browser4host6truthy(_p$16)) {
              const _p$17 = "Source assignment saved as a separate review-pending board. Its parent review cannot authorize the changed task inputs.";
              _tmp$3 = _p$17;
            } else {
              const _p$17 = "prerequisites";
              const _p$18 = _M0FP46vectie8moonproj7browser4host4same(action, _p$17);
              if (_M0FP46vectie8moonproj7browser4host6truthy(_p$18)) {
                const _p$19 = "Prerequisite revision saved as a separate review-pending board. Its parent review cannot authorize the changed graph.";
                _tmp$3 = _p$19;
              } else {
                const _p$19 = "owner-handoff";
                const _p$20 = _M0FP46vectie8moonproj7browser4host4same(action, _p$19);
                if (_M0FP46vectie8moonproj7browser4host6truthy(_p$20)) {
                  const _p$21 = "Owner handoff saved as a separate review-pending board. No work has started.";
                  _tmp$3 = _p$21;
                } else {
                  const _p$21 = "specialists";
                  const _p$22 = _M0FP46vectie8moonproj7browser4host4same(action, _p$21);
                  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$22)) {
                    const _p$23 = "Specialist scope saved. Review each contribution and the retained integration gate before import. Nothing has executed.";
                    _tmp$3 = _p$23;
                  } else {
                    const _p$23 = "capacity";
                    const _p$24 = _M0FP46vectie8moonproj7browser4host4same(action, _p$23);
                    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$24)) {
                      const _p$25 = "Capacity-scoped board saved. Review its added prerequisites and new digest before import. Nothing has executed.";
                      _tmp$3 = _p$25;
                    } else {
                      const _p$25 = "rework";
                      const _p$26 = _M0FP46vectie8moonproj7browser4host4same(action, _p$25);
                      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$26)) {
                        const _p$27 = "Correction proposal saved. The old deliverable is unchanged; review the new exact scope before import.";
                        _tmp$3 = _p$27;
                      } else {
                        const _p$27 = "create";
                        const _p$28 = _M0FP46vectie8moonproj7browser4host4same(action, _p$27);
                        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$28)) {
                          const _p$29 = "Task board saved. Nothing has executed.";
                          _tmp$3 = _p$29;
                        } else {
                          const _p$29 = "assemble";
                          const _p$30 = _M0FP46vectie8moonproj7browser4host4same(action, _p$29);
                          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$30)) {
                            const _p$31 = "Exact reviewed output bytes assembled.";
                            _tmp$3 = _p$31;
                          } else {
                            const _p$31 = "Native graph state refreshed. No provider call was made.";
                            _tmp$3 = _p$31;
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          notice.val = _tmp$3;
          return notice.val;
        });
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP46vectie8moonproj7browser4host4wait(() => refresh(), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1088(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__2(_cont_param$2));
            let _tmp$3;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$16;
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
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$3 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__2(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$2 = _State_4._12;
        const _cont$2 = _State_4._11;
        const epoch$2 = _State_4._10;
        const action$2 = _State_4._9;
        const refresh$2 = _State_4._8;
        const clear_brief$2 = _State_4._7;
        const draft$2 = _State_4._6;
        const operation_epoch$2 = _State_4._5;
        const disposed$2 = _State_4._4;
        const assembly$2 = _State_4._3;
        const notice$2 = _State_4._2;
        const selected$2 = _State_4._1;
        const _cont_param$2 = _State_4._0;
        const _bind$16 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_cont_param$2, "json", []), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1088(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__3(_cont_param$3, selected$2, notice$2, assembly$2, disposed$2, operation_epoch$2, draft$2, clear_brief$2, refresh$2, action$2, epoch$2, _cont_param$2, _cont$2, _err_cont$2));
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
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__3(_payload, selected$2, notice$2, assembly$2, disposed$2, operation_epoch$2, draft$2, clear_brief$2, refresh$2, action$2, epoch$2, _cont_param$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1089(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const epoch = _State_0._7;
        const render = _State_0._6;
        const draft = _State_0._5;
        const operation_epoch = _State_0._4;
        const disposed = _State_0._3;
        const error_value = _State_0._2;
        const busy = _State_0._1;
        const _cont_param = _State_0._0;
        if (_cont_param.$tag === 1) {
        } else {
          const _Err = _cont_param;
          const _thrown = _Err._0;
          const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(disposed.val);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$2, () => {
            const _p$3 = _M0FP46vectie8moonproj7browser4host4same(epoch, operation_epoch.val);
            return _p$3;
          }))) {
            const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              error_value.val = _M0FP46vectie8moonproj7browser4host4prop(_thrown, "message");
              return error_value.val;
            });
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              _ok._0;
            } else {
              return _bind$3;
            }
          }
        }
        const _p$2 = _M0FP46vectie8moonproj7browser4host4same(epoch, operation_epoch.val);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
          const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            busy.val = false;
            return busy.val;
          });
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "cancelable", false));
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "dependencyBusy", false));
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "sourceBusy", false));
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => render());
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._21;
        const _cont = _State_1._20;
        const owner_limits = _State_1._19;
        const specialists = _State_1._18;
        const task_criteria = _State_1._17;
        const action = _State_1._16;
        const button = _State_1._15;
        const render$2 = _State_1._14;
        const refresh = _State_1._13;
        const clear_brief = _State_1._12;
        const draft$2 = _State_1._11;
        const operation_epoch$2 = _State_1._10;
        const disposed$2 = _State_1._9;
        const assembly = _State_1._8;
        const notice = _State_1._7;
        const error_value$2 = _State_1._6;
        const busy$2 = _State_1._5;
        const selected = _State_1._4;
        const entries_value = _State_1._3;
        const fetcher = _State_1._2;
        const host = _State_1._1;
        const _p$3 = "owner-handoff";
        const _p$4 = _M0FP46vectie8moonproj7browser4host4same(action, _p$3);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$4, () => {
          const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft$2, "handoffPreview"));
          return _p$5;
        }))) {
          const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$5 = "Preview this exact owner handoff before saving";
            error_value$2.val = _p$5;
            return error_value$2.val;
          });
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => render$2());
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _p$5 = "prerequisites";
        const _p$6 = _M0FP46vectie8moonproj7browser4host4same(action, _p$5);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$6, () => {
          const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft$2, "dependencyPreview"));
          return _p$7;
        }))) {
          const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$7 = "Preview this exact prerequisite revision before saving";
            error_value$2.val = _p$7;
            return error_value$2.val;
          });
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => render$2());
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _p$7 = "source-assignment";
        const _p$8 = _M0FP46vectie8moonproj7browser4host4same(action, _p$7);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$8, () => {
          const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft$2, "sourcePreview"));
          return _p$9;
        }))) {
          const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$9 = "Preview this exact source assignment before saving";
            error_value$2.val = _p$9;
            return error_value$2.val;
          });
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => render$2());
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$9 = "source-assignment";
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(action, "startsWith", [_p$9]))) {
            const _tmp$3 = { _0: "id", _1: selected.val };
            const _tmp$4 = { _0: "taskId", _1: _M0FP46vectie8moonproj7browser4host4prop(draft$2, "sourceTask") };
            const _p$10 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "from", [_M0FP46vectie8moonproj7browser4host4prop(draft$2, "sourceRefs")]);
            const _tmp$5 = { _0: "artifactRefs", _1: _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$10])) };
            const _tmp$6 = { _0: "reason", _1: _M0FP46vectie8moonproj7browser4host4prop(draft$2, "sourceReason") };
            const _tmp$7 = entries_value.val;
            const _p$11 = (item) => {
              const _p$12 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(item, "id"), selected.val);
              return _p$12;
            };
            return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, { _0: "executionDigest", _1: _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4call(_tmp$7, "find", [_p$11]), "execution_digest") }, { _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(draft$2, "sourcePreview"), "execution_digest") }], 6));
          } else {
            const _p$10 = "prerequisites";
            if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(action, "startsWith", [_p$10]))) {
              const _tmp$3 = { _0: "id", _1: selected.val };
              const _tmp$4 = { _0: "taskId", _1: _M0FP46vectie8moonproj7browser4host4prop(draft$2, "dependencyTask") };
              const _p$11 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "from", [_M0FP46vectie8moonproj7browser4host4prop(draft$2, "dependencyIds")]);
              const _tmp$5 = { _0: "dependencies", _1: _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$11])) };
              const _tmp$6 = { _0: "reason", _1: _M0FP46vectie8moonproj7browser4host4prop(draft$2, "dependencyReason") };
              const _tmp$7 = entries_value.val;
              const _p$12 = (item) => {
                const _p$13 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(item, "id"), selected.val);
                return _p$13;
              };
              return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, { _0: "executionDigest", _1: _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4call(_tmp$7, "find", [_p$12]), "execution_digest") }, { _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(draft$2, "dependencyPreview"), "execution_digest") }], 6));
            } else {
              const _p$11 = "owner-handoff";
              if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(action, "startsWith", [_p$11]))) {
                return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: selected.val }, { _0: "taskId", _1: _M0FP46vectie8moonproj7browser4host4prop(draft$2, "handoffTask") }, { _0: "ownerId", _1: _M0FP46vectie8moonproj7browser4host4prop(draft$2, "handoffOwner") }, { _0: "reason", _1: _M0FP46vectie8moonproj7browser4host4prop(draft$2, "handoffReason") }, { _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(draft$2, "handoffPreview"), "execution_digest") }], 5));
              } else {
                const _p$12 = "create";
                const _p$13 = _M0FP46vectie8moonproj7browser4host4same(action, _p$12);
                if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$13, () => {
                  const _p$14 = "preview";
                  const _p$15 = _M0FP46vectie8moonproj7browser4host4same(action, _p$14);
                  return _p$15;
                }))) {
                  const _tmp$3 = { _0: "taskCriteria", _1: task_criteria.val };
                  const _tmp$4 = { _0: "planText", _1: _M0FP46vectie8moonproj7browser4host4prop(draft$2, "planText") };
                  const _tmp$5 = { _0: "outcome", _1: _M0FP46vectie8moonproj7browser4host4prop(draft$2, "outcome") };
                  const _tmp$6 = { _0: "workspaceRoot", _1: _M0FP46vectie8moonproj7browser4host4prop(draft$2, "workspaceRoot") };
                  const _tmp$7 = { _0: "modelSelector", _1: _M0FP46vectie8moonproj7browser4host4prop(draft$2, "modelSelector") };
                  const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(draft$2, "evidenceFiles");
                  const _p$14 = (arg_0) => {
                    const name = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "name");
                    const content_base64 = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "content_base64");
                    const task_ids = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "task_ids");
                    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: name }, { _0: "content_base64", _1: content_base64 }, { _0: "task_ids", _1: task_ids }], 3));
                  };
                  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, { _0: "evidenceFiles", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$8, "map", [_p$14]) }, { _0: "previewDigest", _1: _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(draft$2, "evidencePreview"), "execution_digest") }], 7));
                } else {
                  const _tmp$3 = { _0: "id", _1: selected.val };
                  const _tmp$4 = { _0: "artifactRef", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(button, "dataset"), "artifact") };
                  const _tmp$5 = { _0: "ownerLimits", _1: owner_limits.val };
                  const _tmp$6 = { _0: "specialists", _1: specialists.val };
                  let _tmp$7;
                  const _p$14 = "specialists";
                  const _p$15 = _M0FP46vectie8moonproj7browser4host4same(action, _p$14);
                  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$15)) {
                    _tmp$7 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(draft$2, "integrationTask"), () => {
                      const _p$16 = "[data-specialist-task]";
                      return _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$16]), "value");
                    });
                  } else {
                    _tmp$7 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(button, "dataset"), "task"), () => {
                      const _p$16 = "[data-rework-task]";
                      return _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$16]), "value");
                    });
                  }
                  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, { _0: "taskId", _1: _tmp$7 }, { _0: "reason", _1: _M0FP46vectie8moonproj7browser4host4prop(draft$2, "reason") }], 6));
                }
              }
            }
          }
        });
        let body;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          body = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [body]));
        let request_text;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          request_text = _ok._0;
        } else {
          return _bind$4;
        }
        const _p$9 = _M0FP46vectie8moonproj7browser4host6scalar(request_text, "length") > 1000000;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$9)) {
          const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$10 = "Reduce the plan, task acceptance or local evidence to fit the host request limit (1,000,000 characters)";
            error_value$2.val = _p$10;
            return error_value$2.val;
          });
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => render$2());
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        operation_epoch$2.val = _M0FP46vectie8moonproj7browser4host7combine(operation_epoch$2.val, 1);
        const epoch$2 = operation_epoch$2.val;
        const _p$10 = "owner-handoff-preview";
        const _p$11 = _M0FP46vectie8moonproj7browser4host4same(action, _p$10);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$11)) {
          const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft$2, "handoffPreview", _M0FP46vectie8moonproj7browser4host6absent));
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
        }
        const _p$12 = "prerequisites-preview";
        const _p$13 = _M0FP46vectie8moonproj7browser4host4same(action, _p$12);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$13)) {
          const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft$2, "dependencyPreview", _M0FP46vectie8moonproj7browser4host6absent));
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$14 = "prerequisites-preview";
          const _p$15 = _M0FP46vectie8moonproj7browser4host4same(action, _p$14);
          return _M0FP46vectie8moonproj7browser4host3put(draft$2, "dependencyBusy", _p$15);
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _p$14 = "source-assignment-preview";
        const _p$15 = _M0FP46vectie8moonproj7browser4host4same(action, _p$14);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$15)) {
          const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft$2, "sourcePreview", _M0FP46vectie8moonproj7browser4host6absent));
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$16 = "source-assignment-preview";
          const _p$17 = _M0FP46vectie8moonproj7browser4host4same(action, _p$16);
          return _M0FP46vectie8moonproj7browser4host3put(draft$2, "sourceBusy", _p$17);
        });
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          busy$2.val = true;
          return busy$2.val;
        });
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$16 = "preview";
          const _p$17 = _M0FP46vectie8moonproj7browser4host4same(action, _p$16);
          return _M0FP46vectie8moonproj7browser4host3put(draft$2, "cancelable", _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$17, () => {
            const _p$18 = "owner-handoff-preview";
            const _p$19 = _M0FP46vectie8moonproj7browser4host4same(action, _p$18);
            return _p$19;
          }), () => {
            const _p$18 = "prerequisites-preview";
            const _p$19 = _M0FP46vectie8moonproj7browser4host4same(action, _p$18);
            return _p$19;
          }), () => {
            const _p$18 = "source-assignment-preview";
            const _p$19 = _M0FP46vectie8moonproj7browser4host4same(action, _p$18);
            return _p$19;
          }));
        });
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$16 = "";
          error_value$2.val = _p$16;
          return error_value$2.val;
        });
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$16 = "";
          notice.val = _p$16;
          return notice.val;
        });
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => render$2());
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
          const _p$16 = "refresh";
          const _p$17 = _M0FP46vectie8moonproj7browser4host4same(action, _p$16);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$17)) {
            const _bind$13 = _M0FP46vectie8moonproj7browser4host4wait(() => refresh(), (_cont_param$2) => {
              let _err;
              _L$2: {
                const _bind$14 = _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1088(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__1(_cont_param$2));
                let _tmp$3;
                if (_bind$14.$tag === 1) {
                  const _ok = _bind$14;
                  _tmp$3 = _ok._0;
                } else {
                  const _err$2 = _bind$14;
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
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$3 = _ok._0;
            } else {
              return _bind$13;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              return _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1088(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__1(_payload));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          } else {
            const _bind$13 = _M0FP46vectie8moonproj7browser4host4wait(() => {
              const _p$18 = `/api/deliverables/${_M0FP46vectie8moonproj7browser4host6string(action)}`;
              const _p$19 = "POST";
              const _tmp$3 = { _0: "method", _1: _p$19 };
              const _p$20 = "application/json";
              return _M0FP46vectie8moonproj7browser4host6invoke(fetcher, [_p$18, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "headers", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$20 }], 1)) }, { _0: "body", _1: request_text }], 3))]);
            }, (_cont_param$2) => {
              let _err;
              _L$2: {
                const _bind$14 = _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1088(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__4(_cont_param$2, selected, notice, assembly, disposed$2, operation_epoch$2, draft$2, clear_brief, refresh, action, epoch$2, _cont$2, _err_cont$2));
                let _tmp$3;
                if (_bind$14.$tag === 1) {
                  const _ok = _bind$14;
                  _tmp$3 = _ok._0;
                } else {
                  const _err$2 = _bind$14;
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
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$3 = _ok._0;
            } else {
              return _bind$13;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              return _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1088(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5258State__4(_payload, selected, notice, assembly, disposed$2, operation_epoch$2, draft$2, clear_brief, refresh, action, epoch$2, _cont$2, _err_cont$2));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          }
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1089(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__0(_cont_param$2, busy$2, error_value$2, disposed$2, operation_epoch$2, draft$2, render$2, epoch$2));
            let _tmp$3;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$13;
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__0(_payload, busy$2, error_value$2, disposed$2, operation_epoch$2, draft$2, render$2, epoch$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._21;
        const _cont$2 = _State_2._20;
        const owner_limits$2 = _State_2._19;
        const specialists$2 = _State_2._18;
        const task_criteria$2 = _State_2._17;
        const action$2 = _State_2._16;
        const button$2 = _State_2._15;
        const render$3 = _State_2._14;
        const refresh$2 = _State_2._13;
        const clear_brief$2 = _State_2._12;
        const draft$3 = _State_2._11;
        const operation_epoch$3 = _State_2._10;
        const disposed$3 = _State_2._9;
        const assembly$2 = _State_2._8;
        const notice$2 = _State_2._7;
        const error_value$3 = _State_2._6;
        const busy$3 = _State_2._5;
        const selected$2 = _State_2._4;
        const entries_value$2 = _State_2._3;
        const fetcher$2 = _State_2._2;
        const host$2 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        if (_cont_param$2.$tag === 1) {
          const _Ok = _cont_param$2;
          const _value = _Ok._0;
          if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
          } else {
            _tmp$2 = new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__1(undefined, host$2, fetcher$2, entries_value$2, selected$2, busy$3, error_value$3, notice$2, assembly$2, disposed$3, operation_epoch$3, draft$3, clear_brief$2, refresh$2, render$3, button$2, action$2, task_criteria$2, specialists$2, owner_limits$2, _cont$2, _err_cont$2);
            continue _L;
          }
        } else {
          const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$16 = "Owner capacities must be a JSON object";
            error_value$3.val = _p$16;
            return error_value$3.val;
          });
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => render$3());
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _ok._0;
          } else {
            return _bind$15;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._19;
        const _cont$3 = _State_3._18;
        const task_criteria$3 = _State_3._17;
        const action$3 = _State_3._16;
        const button$3 = _State_3._15;
        const render$4 = _State_3._14;
        const refresh$3 = _State_3._13;
        const clear_brief$3 = _State_3._12;
        const draft$4 = _State_3._11;
        const operation_epoch$4 = _State_3._10;
        const disposed$4 = _State_3._9;
        const assembly$3 = _State_3._8;
        const notice$3 = _State_3._7;
        const error_value$4 = _State_3._6;
        const busy$4 = _State_3._5;
        const selected$3 = _State_3._4;
        const entries_value$3 = _State_3._3;
        const fetcher$3 = _State_3._2;
        const host$3 = _State_3._1;
        const _p$16 = "create";
        const _p$17 = _M0FP46vectie8moonproj7browser4host4same(action$3, _p$16);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host8fallback(_p$17, () => {
          const _p$18 = "preview";
          const _p$19 = _M0FP46vectie8moonproj7browser4host4same(action$3, _p$18);
          return _p$19;
        }), () => _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(draft$4, "evidenceFiles"), "length")))) {
          const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(draft$4, "evidenceFiles");
            const _p$18 = (file) => {
              const _p$19 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(file, "inspected"));
              return _M0FP46vectie8moonproj7browser4host8fallback(_p$19, () => {
                const _p$20 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(file, "task_ids"), "length"));
                return _p$20;
              });
            };
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "some", [_p$18]);
          });
          let _tmp$3;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$3 = _ok._0;
          } else {
            return _bind$14;
          }
          if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$3)) {
            const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              const _p$18 = "Inspect each source and assign it to at least one named task";
              error_value$4.val = _p$18;
              return error_value$4.val;
            });
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _ok._0;
            } else {
              return _bind$15;
            }
            const _bind$16 = _M0FP46vectie8moonproj7browser4host7checked(() => render$4());
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _ok._0;
            } else {
              return _bind$16;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
          }
        }
        const _p$18 = "create";
        const _p$19 = _M0FP46vectie8moonproj7browser4host4same(action$3, _p$18);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$19, () => {
          const _p$20 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft$4, "evidencePreview"));
          return _p$20;
        }))) {
          const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$20 = "Preview the complete task board and source/task mapping before saving";
            error_value$4.val = _p$20;
            return error_value$4.val;
          });
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => render$4());
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _ok._0;
          } else {
            return _bind$15;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const specialists$3 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
        const _p$20 = "specialists";
        const _p$21 = _M0FP46vectie8moonproj7browser4host4same(action$3, _p$20);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$21)) {
          const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(draft$4, "specialistRows"), () => {
            const _tmp$3 = entries_value$3.val;
            const _p$22 = (item) => {
              const _p$23 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(item, "id"), selected$3.val);
              return _p$23;
            };
            return _M0FP46vectie8moonproj7browser18deliverable__panel16specialist__rows(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "find", [_p$22]), _M0FP46vectie8moonproj7browser4host5undef(), _M0FP46vectie8moonproj7browser4host5undef());
          }));
          let rows;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            rows = _ok._0;
          } else {
            return _bind$14;
          }
          const _p$22 = (text) => {
            const _p$23 = "\n";
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host4call(text, "split", [_p$23]);
            const _p$24 = (line) => _M0FP46vectie8moonproj7browser4host4call(line, "trim", []);
            return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "map", [_p$24]), "filter", [_M0FP46vectie8moonproj7browser4host13global__value("Boolean")]);
          };
          const lines = _p$22;
          const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$23 = (row) => _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "task_id", _1: _M0FP46vectie8moonproj7browser4host4prop(row, "task_id") }, { _0: "name", _1: _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(row, "name"), "trim", []) }, { _0: "owner_id", _1: _M0FP46vectie8moonproj7browser4host4prop(row, "owner_id") }, { _0: "acceptance_criteria", _1: _M0FP46vectie8moonproj7browser4host6invoke(lines, [_M0FP46vectie8moonproj7browser4host4prop(row, "criteria")]) }, { _0: "required_evidence", _1: _M0FP46vectie8moonproj7browser4host6invoke(lines, [_M0FP46vectie8moonproj7browser4host4prop(row, "evidence")]) }], 5));
            specialists$3.val = _M0FP46vectie8moonproj7browser4host4call(rows, "map", [_p$23]);
            return specialists$3.val;
          });
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _ok._0;
          } else {
            return _bind$15;
          }
          const _bind$16 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$3 = specialists$3.val;
            const _p$23 = (row) => {
              const _p$24 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(row, "name"));
              return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$24, () => {
                const _p$25 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(row, "owner_id"));
                return _p$25;
              }), () => {
                const _p$25 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(row, "acceptance_criteria"), "length"));
                return _p$25;
              }), () => {
                const _p$25 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(row, "required_evidence"), "length"));
                return _p$25;
              });
            };
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "some", [_p$23]);
          });
          let _tmp$3;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _tmp$3 = _ok._0;
          } else {
            return _bind$16;
          }
          if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$3)) {
            const _bind$17 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              const _p$23 = "Every contribution needs a name, owner, acceptance criteria and required evidence";
              error_value$4.val = _p$23;
              return error_value$4.val;
            });
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _ok._0;
            } else {
              return _bind$17;
            }
            const _bind$18 = _M0FP46vectie8moonproj7browser4host7checked(() => render$4());
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _ok._0;
            } else {
              return _bind$18;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
          }
        }
        const owner_limits$3 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
        const _p$22 = "capacity";
        const _p$23 = _M0FP46vectie8moonproj7browser4host4same(action$3, _p$22);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$23)) {
          const _bind$14 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$4, _err_cont$4) => {
            const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              owner_limits$3.val = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "parse", [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(draft$4, "ownerLimits"), () => {
                const _p$24 = "[data-field=\"ownerLimits\"]";
                return _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4call(host$3, "querySelector", [_p$24]), "value");
              }), () => {
                const _p$24 = "{}";
                return _p$24;
              })]);
              return owner_limits$3.val;
            });
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _ok._0;
            } else {
              return _bind$15;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
          }, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$15 = _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1089(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__2(_cont_param$3, host$3, fetcher$3, entries_value$3, selected$3, busy$4, error_value$4, notice$3, assembly$3, disposed$4, operation_epoch$4, draft$4, clear_brief$3, refresh$3, render$4, button$3, action$3, task_criteria$3, specialists$3, owner_limits$3, _cont$3, _err_cont$3));
              let _tmp$3;
              if (_bind$15.$tag === 1) {
                const _ok = _bind$15;
                _tmp$3 = _ok._0;
              } else {
                const _err$2 = _bind$15;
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
          let _bind$15;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _bind$15 = _ok._0;
          } else {
            return _bind$14;
          }
          if (_bind$15 === undefined) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          } else {
            const _Some = _bind$15;
            const _payload = _Some;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__2(_payload, host$3, fetcher$3, entries_value$3, selected$3, busy$4, error_value$4, notice$3, assembly$3, disposed$4, operation_epoch$4, draft$4, clear_brief$3, refresh$3, render$4, button$3, action$3, task_criteria$3, specialists$3, owner_limits$3, _cont$3, _err_cont$3);
            continue _L;
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__1(undefined, host$3, fetcher$3, entries_value$3, selected$3, busy$4, error_value$4, notice$3, assembly$3, disposed$4, operation_epoch$4, draft$4, clear_brief$3, refresh$3, render$4, button$3, action$3, task_criteria$3, specialists$3, owner_limits$3, _cont$3, _err_cont$3);
          continue _L;
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._19;
        const _cont$4 = _State_4._18;
        const task_criteria$4 = _State_4._17;
        const action$4 = _State_4._16;
        const button$4 = _State_4._15;
        const render$5 = _State_4._14;
        const refresh$4 = _State_4._13;
        const clear_brief$4 = _State_4._12;
        const draft$5 = _State_4._11;
        const operation_epoch$5 = _State_4._10;
        const disposed$5 = _State_4._9;
        const assembly$4 = _State_4._8;
        const notice$4 = _State_4._7;
        const error_value$5 = _State_4._6;
        const busy$5 = _State_4._5;
        const selected$4 = _State_4._4;
        const entries_value$4 = _State_4._3;
        const fetcher$4 = _State_4._2;
        const host$4 = _State_4._1;
        const _cont_param$3 = _State_4._0;
        if (_cont_param$3.$tag === 1) {
          const _Ok = _cont_param$3;
          const _value = _Ok._0;
          if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
          } else {
            _tmp$2 = new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__3(undefined, host$4, fetcher$4, entries_value$4, selected$4, busy$5, error_value$5, notice$4, assembly$4, disposed$5, operation_epoch$5, draft$5, clear_brief$4, refresh$4, render$5, button$4, action$4, task_criteria$4, _cont$4, _err_cont$4);
            continue _L;
          }
        } else {
          const _Err = _cont_param$3;
          const _thrown = _Err._0;
          const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            error_value$5.val = _M0FP46vectie8moonproj7browser4host4prop(_thrown, "message");
            return error_value$5.val;
          });
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => render$5());
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _ok._0;
          } else {
            return _bind$15;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._18;
        const _cont$5 = _State_5._17;
        const action$5 = _State_5._16;
        const button$5 = _State_5._15;
        const render$6 = _State_5._14;
        const refresh$5 = _State_5._13;
        const clear_brief$5 = _State_5._12;
        const draft$6 = _State_5._11;
        const operation_epoch$6 = _State_5._10;
        const disposed$6 = _State_5._9;
        const assembly$5 = _State_5._8;
        const notice$5 = _State_5._7;
        const error_value$6 = _State_5._6;
        const busy$6 = _State_5._5;
        const selected$5 = _State_5._4;
        const entries_value$5 = _State_5._3;
        const fetcher$5 = _State_5._2;
        const host$5 = _State_5._1;
        const _p$24 = "evidence-remove";
        const _p$25 = _M0FP46vectie8moonproj7browser4host4same(action$5, _p$24);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$25)) {
          const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(draft$6, "evidenceFiles"), "splice", [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("Number"), [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(button$5, "dataset"), "row")]), 1]));
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft$6, "evidencePreview", _M0FP46vectie8moonproj7browser4host6absent));
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _ok._0;
          } else {
            return _bind$15;
          }
          const _bind$16 = _M0FP46vectie8moonproj7browser4host7checked(() => render$6());
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _ok._0;
          } else {
            return _bind$16;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _p$26 = "specialist-add";
        const _p$27 = _M0FP46vectie8moonproj7browser4host4same(action$5, _p$26);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$27, () => {
          const _p$28 = "specialist-remove";
          const _p$29 = _M0FP46vectie8moonproj7browser4host4same(action$5, _p$28);
          return _p$29;
        }))) {
          const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$3 = entries_value$5.val;
            const _p$28 = (item) => {
              const _p$29 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(item, "id"), selected$5.val);
              return _p$29;
            };
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "find", [_p$28]);
          });
          let item;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            item = _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft$6, "specialistRows", _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(draft$6, "specialistRows"), () => _M0FP46vectie8moonproj7browser18deliverable__panel16specialist__rows(item, _M0FP46vectie8moonproj7browser4host5undef(), _M0FP46vectie8moonproj7browser4host5undef()))));
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _ok._0;
          } else {
            return _bind$15;
          }
          const _p$28 = "specialist-add";
          const _p$29 = _M0FP46vectie8moonproj7browser4host4same(action$5, _p$28);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$29, () => {
            const _p$30 = _M0FP46vectie8moonproj7browser4host6scalar(_M0FP46vectie8moonproj7browser4host4prop(draft$6, "specialistRows"), "length") < 10;
            return _p$30;
          }))) {
            const _bind$16 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(draft$6, "specialistRows");
              const _p$30 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "from", [_M0FP46vectie8moonproj7browser18deliverable__panel16specialist__rows(item, 1, _M0FP46vectie8moonproj7browser4host4prop(draft$6, "specialistRows"))]);
              return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "push", _M0FP46vectie8moonproj7browser4host6spread([_p$30]));
            });
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _ok._0;
            } else {
              return _bind$16;
            }
          }
          const _p$30 = "specialist-remove";
          const _p$31 = _M0FP46vectie8moonproj7browser4host4same(action$5, _p$30);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$31, () => {
            const _p$32 = _M0FP46vectie8moonproj7browser4host6scalar(_M0FP46vectie8moonproj7browser4host4prop(draft$6, "specialistRows"), "length") > 2;
            return _p$32;
          }))) {
            const _bind$16 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(draft$6, "specialistRows"), "splice", [_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("Number"), [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(button$5, "dataset"), "row")]), 1]));
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _ok._0;
            } else {
              return _bind$16;
            }
          }
          const _bind$16 = _M0FP46vectie8moonproj7browser4host7checked(() => render$6());
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _ok._0;
          } else {
            return _bind$16;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _p$28 = "download";
        const _p$29 = _M0FP46vectie8moonproj7browser4host4same(action$5, _p$28);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$29)) {
          const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("URL");
            const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Blob");
            const _tmp$5 = _M0FP46vectie8moonproj7browser4host8sequence([assembly$5.val]);
            const _p$30 = "text/markdown;charset=utf-8";
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "createObjectURL", [_M0FP46vectie8moonproj7browser4host4make(_tmp$4, [_tmp$5, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$30 }], 1))])]);
          });
          let url;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            url = _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("document");
            const _p$30 = "a";
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "createElement", [_p$30]);
          });
          let a;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            a = _ok._0;
          } else {
            return _bind$15;
          }
          const _bind$16 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(a, "href", url));
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _ok._0;
          } else {
            return _bind$16;
          }
          const _bind$17 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$30 = `${_M0FP46vectie8moonproj7browser4host6string(selected$5.val)}.md`;
            return _M0FP46vectie8moonproj7browser4host3put(a, "download", _p$30);
          });
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _ok._0;
          } else {
            return _bind$17;
          }
          const _bind$18 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(a, "click", []));
          if (_bind$18.$tag === 1) {
            const _ok = _bind$18;
            _ok._0;
          } else {
            return _bind$18;
          }
          const _bind$19 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("setTimeout");
            const _p$30 = () => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("URL"), "revokeObjectURL", [url]);
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$30, 0]);
          });
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            _ok._0;
          } else {
            return _bind$19;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const task_criteria$5 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
        const _p$30 = "create";
        const _p$31 = _M0FP46vectie8moonproj7browser4host4same(action$5, _p$30);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$31, () => {
          const _p$32 = "preview";
          const _p$33 = _M0FP46vectie8moonproj7browser4host4same(action$5, _p$32);
          return _p$33;
        }))) {
          const _bind$14 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$6, _err_cont$6) => {
            if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft$6, "planError"))) {
              const _bind$15 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("Error"), [_M0FP46vectie8moonproj7browser4host4prop(draft$6, "planError")]));
              let _tmp$3;
              if (_bind$15.$tag === 1) {
                const _ok = _bind$15;
                _tmp$3 = _ok._0;
              } else {
                return _bind$15;
              }
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
            }
            const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              task_criteria$5.val = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser18deliverable__panel13api__bindings, "dependency_0"), "acceptanceMap"), [_M0FP46vectie8moonproj7browser4host4prop(draft$6, "acceptanceRows")]);
              return task_criteria$5.val;
            });
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _ok._0;
            } else {
              return _bind$15;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
          }, (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$15 = _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1089(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__4(_cont_param$4, host$5, fetcher$5, entries_value$5, selected$5, busy$6, error_value$6, notice$5, assembly$5, disposed$6, operation_epoch$6, draft$6, clear_brief$5, refresh$5, render$6, button$5, action$5, task_criteria$5, _cont$5, _err_cont$5));
              let _tmp$3;
              if (_bind$15.$tag === 1) {
                const _ok = _bind$15;
                _tmp$3 = _ok._0;
              } else {
                const _err$2 = _bind$15;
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
          let _bind$15;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _bind$15 = _ok._0;
          } else {
            return _bind$14;
          }
          if (_bind$15 === undefined) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          } else {
            const _Some = _bind$15;
            const _payload = _Some;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__4(_payload, host$5, fetcher$5, entries_value$5, selected$5, busy$6, error_value$6, notice$5, assembly$5, disposed$6, operation_epoch$6, draft$6, clear_brief$5, refresh$5, render$6, button$5, action$5, task_criteria$5, _cont$5, _err_cont$5);
            continue _L;
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__3(undefined, host$5, fetcher$5, entries_value$5, selected$5, busy$6, error_value$6, notice$5, assembly$5, disposed$6, operation_epoch$6, draft$6, clear_brief$5, refresh$5, render$6, button$5, action$5, task_criteria$5, _cont$5, _err_cont$5);
          continue _L;
        }
      }
      default: {
        const _State_6 = _state$2;
        const epoch$3 = _State_6._7;
        const render$7 = _State_6._6;
        const draft$7 = _State_6._5;
        const operation_epoch$7 = _State_6._4;
        const disposed$7 = _State_6._3;
        const error_value$7 = _State_6._2;
        const busy$7 = _State_6._1;
        const _cont_param$4 = _State_6._0;
        if (_cont_param$4.$tag === 1) {
        } else {
          const _Err = _cont_param$4;
          const _thrown = _Err._0;
          const _p$32 = !_M0FP46vectie8moonproj7browser4host6truthy(disposed$7.val);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$32, () => {
            const _p$33 = _M0FP46vectie8moonproj7browser4host4same(epoch$3, operation_epoch$7.val);
            return _p$33;
          }))) {
            const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              error_value$7.val = _M0FP46vectie8moonproj7browser4host4prop(_thrown, "message");
              return error_value$7.val;
            });
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _ok._0;
            } else {
              return _bind$14;
            }
          }
        }
        const _p$32 = !_M0FP46vectie8moonproj7browser4host6truthy(disposed$7.val);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$32, () => {
          const _p$33 = _M0FP46vectie8moonproj7browser4host4same(epoch$3, operation_epoch$7.val);
          return _p$33;
        }))) {
          const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            busy$7.val = false;
            return busy$7.val;
          });
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft$7, "briefBusy", false));
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _ok._0;
          } else {
            return _bind$15;
          }
          const _bind$16 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft$7, "cancelable", false));
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _ok._0;
          } else {
            return _bind$16;
          }
          const _bind$17 = _M0FP46vectie8moonproj7browser4host7checked(() => render$7());
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _ok._0;
          } else {
            return _bind$17;
          }
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1090(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const response = _State_0._10;
      const epoch = _State_0._9;
      const body = _State_0._8;
      const prior = _State_0._7;
      const action = _State_0._6;
      const draft = _State_0._5;
      const operation_epoch = _State_0._4;
      const disposed = _State_0._3;
      const notice = _State_0._2;
      const download = _State_0._1;
      const _cont_param = _State_0._0;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(disposed.val, () => {
        const _p$2 = !_M0FP46vectie8moonproj7browser4host4same(epoch, operation_epoch.val);
        return _p$2;
      }))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(response, "ok"));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
        const _bind$3 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("Error"), [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "error"), () => {
          const _p$3 = `HTTP ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(response, "status"))}`;
          return _p$3;
        })]));
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
      }
      const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "id"), _M0FP46vectie8moonproj7browser4host4prop(body, "id"));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$3, () => {
        const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "owner_id"), _M0FP46vectie8moonproj7browser4host4prop(body, "ownerId"));
        return _p$4;
      }), () => {
        const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "execution_digest"), _M0FP46vectie8moonproj7browser4host4prop(body, "executionDigest"));
        return _p$4;
      }), () => {
        const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "source_text_included"), _M0FP46vectie8moonproj7browser4host4prop(body, "includeSourceText"));
        return _p$4;
      }), () => _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(prior, () => {
        const _p$4 = "brief-download";
        const _p$5 = _M0FP46vectie8moonproj7browser4host4same(action, _p$4);
        return _p$5;
      }), () => {
        const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "content_digest"), _M0FP46vectie8moonproj7browser4host4prop(prior, "content_digest"));
        return _p$4;
      })))) {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$4 = "Owner brief response changed; preview again";
        const _bind$3 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$4]));
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
      }
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "briefPreview", _cont_param));
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _p$4 = "brief-download";
      const _p$5 = _M0FP46vectie8moonproj7browser4host4same(action, _p$4);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$5)) {
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(download, [_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "text"), _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "filename")]));
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$6 = "Owner brief downloaded locally. Nothing was sent and no work started.";
          notice.val = _p$6;
          return notice.val;
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
      } else {
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$6 = "Owner brief ready to inspect. Download will reverify saved source bytes.";
          notice.val = _p$6;
          return notice.val;
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._11;
      const _cont = _State_1._10;
      const epoch = _State_1._9;
      const body = _State_1._8;
      const prior = _State_1._7;
      const action = _State_1._6;
      const draft = _State_1._5;
      const operation_epoch = _State_1._4;
      const disposed = _State_1._3;
      const notice = _State_1._2;
      const download = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_cont_param, "json", []), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1090(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS6278State__0(_cont_param$2, download, notice, disposed, operation_epoch, draft, action, prior, body, epoch, _cont_param));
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS6278State__0(_payload, download, notice, disposed, operation_epoch, draft, action, prior, body, epoch, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panel(host, arg_1) {
  const group_30226 = _M0FP46vectie8moonproj7browser4host14default__value(arg_1, () => _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
  const fetcher = _M0FP46vectie8moonproj7browser4host14default__value(_M0FP46vectie8moonproj7browser4host4prop(group_30226, "fetcher"), () => _M0FP46vectie8moonproj7browser4host13global__value("fetch"));
  const download = _M0FP46vectie8moonproj7browser4host14default__value(_M0FP46vectie8moonproj7browser4host4prop(group_30226, "download"), () => _M0FP46vectie8moonproj7browser18deliverable__panel18download__markdown);
  const entries_value = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host8sequence([]));
  const _p$2 = "";
  const selected = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$2);
  const busy = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
  const _p$3 = "";
  const error_value = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$3);
  const _p$4 = "";
  const notice = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$4);
  const _p$5 = "";
  const assembly = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$5);
  const disposed = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
  const render_generation = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
  const operation_epoch = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
  const _tmp$2 = { _0: "briefOpen", _1: false };
  const _p$6 = "";
  const _tmp$3 = { _0: "briefOwner", _1: _p$6 };
  const _tmp$4 = { _0: "briefIncludeSource", _1: false };
  const _tmp$5 = { _0: "briefPreview", _1: _M0FP46vectie8moonproj7browser4host6absent };
  const _tmp$6 = { _0: "briefBusy", _1: false };
  const _p$7 = "";
  const _tmp$7 = { _0: "handoffTask", _1: _p$7 };
  const _p$8 = "";
  const _tmp$8 = { _0: "handoffOwner", _1: _p$8 };
  const _p$9 = "";
  const _tmp$9 = { _0: "handoffReason", _1: _p$9 };
  const _tmp$10 = { _0: "handoffPreview", _1: _M0FP46vectie8moonproj7browser4host6absent };
  const _p$10 = "";
  const _tmp$11 = { _0: "outcome", _1: _p$10 };
  const _p$11 = "";
  const _tmp$12 = { _0: "planText", _1: _p$11 };
  const _p$12 = "";
  const _tmp$13 = { _0: "workspaceRoot", _1: _p$12 };
  const _p$13 = "";
  const _tmp$14 = { _0: "modelSelector", _1: _p$13 };
  const _p$14 = "";
  const _tmp$15 = { _0: "reason", _1: _p$14 };
  const _tmp$16 = { _0: "acceptanceRows", _1: _M0FP46vectie8moonproj7browser4host8sequence([]) };
  const _p$15 = "";
  const _tmp$17 = { _0: "planError", _1: _p$15 };
  const _tmp$18 = { _0: "cancelable", _1: false };
  const _p$16 = "";
  const _tmp$19 = { _0: "ownerLimits", _1: _p$16 };
  const _tmp$20 = { _0: "specialistRows", _1: _M0FP46vectie8moonproj7browser4host6absent };
  const _p$17 = "";
  const draft = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, _tmp$17, _tmp$18, _tmp$19, _tmp$20, { _0: "integrationTask", _1: _p$17 }, { _0: "evidenceFiles", _1: _M0FP46vectie8moonproj7browser4host8sequence([]) }, { _0: "evidencePreview", _1: _M0FP46vectie8moonproj7browser4host6absent }, { _0: "inspectedEvidence", _1: _M0FP46vectie8moonproj7browser4host6absent }], 23));
  const clear_brief = () => {
    _M0FP46vectie8moonproj7browser4host3put(draft, "briefOpen", false);
    const _p$18 = "";
    _M0FP46vectie8moonproj7browser4host3put(draft, "briefOwner", _p$18);
    _M0FP46vectie8moonproj7browser4host3put(draft, "briefIncludeSource", false);
    _M0FP46vectie8moonproj7browser4host3put(draft, "briefPreview", _M0FP46vectie8moonproj7browser4host6absent);
    _M0FP46vectie8moonproj7browser4host3put(draft, "briefBusy", false);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  const clear_dependencies = () => {
    const _p$18 = "";
    _M0FP46vectie8moonproj7browser4host3put(draft, "dependencyTask", _p$18);
    _M0FP46vectie8moonproj7browser4host3put(draft, "dependencyIds", _M0FP46vectie8moonproj7browser4host8sequence([]));
    const _p$19 = "";
    _M0FP46vectie8moonproj7browser4host3put(draft, "dependencyReason", _p$19);
    _M0FP46vectie8moonproj7browser4host3put(draft, "dependencyPreview", _M0FP46vectie8moonproj7browser4host6absent);
    _M0FP46vectie8moonproj7browser4host3put(draft, "dependencyBusy", false);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  const clear_source_assignment = () => {
    const _p$18 = "";
    _M0FP46vectie8moonproj7browser4host3put(draft, "sourceTask", _p$18);
    _M0FP46vectie8moonproj7browser4host3put(draft, "sourceRefs", _M0FP46vectie8moonproj7browser4host8sequence([]));
    const _p$19 = "";
    _M0FP46vectie8moonproj7browser4host3put(draft, "sourceReason", _p$19);
    _M0FP46vectie8moonproj7browser4host3put(draft, "sourcePreview", _M0FP46vectie8moonproj7browser4host6absent);
    _M0FP46vectie8moonproj7browser4host3put(draft, "sourceBusy", false);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  clear_dependencies();
  clear_source_assignment();
  const refresh = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
      const _p$18 = "/api/deliverables";
      return _M0FP46vectie8moonproj7browser4host6invoke(fetcher, [_p$18]);
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1082(new _M0DTP46vectie8moonproj7browser18deliverable__panel154_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefreshL5StateS4028State__1(_cont_param, entries_value, selected, disposed, clear_brief, clear_dependencies, clear_source_assignment, _cont, _err_cont));
        let _tmp$21;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$21 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$22 = _tmp$21;
        if (_tmp$22.$tag === 1) {
          const _Some = _tmp$22;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$21;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$21 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$22 = _tmp$21;
    if (_tmp$22.$tag === 1) {
      const _Some = _tmp$22;
      const _payload = _Some._0;
      return _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1082(new _M0DTP46vectie8moonproj7browser18deliverable__panel154_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefreshL5StateS4028State__1(_payload, entries_value, selected, disposed, clear_brief, clear_dependencies, clear_source_assignment, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  const set_plan = (text) => {
    const _p$18 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(draft, "planText"), text);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$18)) {
      return _M0FP46vectie8moonproj7browser4host5undef();
    }
    _M0FP46vectie8moonproj7browser4host3put(draft, "planText", text);
    _M0FP46vectie8moonproj7browser4host3put(draft, "evidencePreview", _M0FP46vectie8moonproj7browser4host6absent);
    const _p$19 = "";
    _M0FP46vectie8moonproj7browser4host3put(draft, "planError", _p$19);
    const _tmp$21 = _M0FP46vectie8moonproj7browser4host4prop(draft, "evidenceFiles");
    const _p$20 = (file) => {
      _M0FP46vectie8moonproj7browser4host3put(file, "task_ids", _M0FP46vectie8moonproj7browser4host8sequence([]));
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host4call(_tmp$21, "forEach", [_p$20]);
    const attempted = _M0FP46vectie8moonproj7browser4host15wrap__exception(() => {
      _M0FP46vectie8moonproj7browser4host3put(draft, "acceptanceRows", _M0FP46vectie8moonproj7browser4host6truthy(text) ? _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser18deliverable__panel13api__bindings, "dependency_0"), "acceptanceRows"), [text]) : _M0FP46vectie8moonproj7browser4host8sequence([]));
      return _M0FP46vectie8moonproj7browser4host11fallthrough;
    });
    if (attempted.$tag === 1) {
      const _Ok = attempted;
      const _value = _Ok._0;
      if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
        return _value;
      }
    } else {
      const _Err = attempted;
      const _thrown = _Err._0;
      _M0FP46vectie8moonproj7browser4host3put(draft, "acceptanceRows", _M0FP46vectie8moonproj7browser4host8sequence([]));
      _M0FP46vectie8moonproj7browser4host3put(draft, "planError", _M0FP46vectie8moonproj7browser4host4prop(_thrown, "message"));
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  const render = () => {
    if (_M0FP46vectie8moonproj7browser4host6truthy(disposed.val)) {
      return _M0FP46vectie8moonproj7browser4host5undef();
    }
    render_generation.val = _M0FP46vectie8moonproj7browser4host7combine(render_generation.val, 1);
    const generation = render_generation.val;
    const rendered_selection = selected.val;
    const rendered_plan = _M0FP46vectie8moonproj7browser4host4prop(draft, "planText");
    const _p$18 = () => {
      const _p$19 = !_M0FP46vectie8moonproj7browser4host6truthy(disposed.val);
      return _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_p$19, () => {
        const _p$20 = _M0FP46vectie8moonproj7browser4host4same(generation, render_generation.val);
        return _p$20;
      }), () => {
        const _p$20 = _M0FP46vectie8moonproj7browser4host4same(selected.val, rendered_selection);
        return _p$20;
      });
    };
    const current_value = _p$18;
    _M0FP46vectie8moonproj7browser4host3put(host, "innerHTML", _M0FP46vectie8moonproj7browser18deliverable__panel26render__deliverable__panel(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "entries", _1: entries_value.val }, { _0: "selected", _1: selected.val }, { _0: "draft", _1: draft }, { _0: "busy", _1: busy.val }, { _0: "error", _1: error_value.val }, { _0: "notice", _1: notice.val }, { _0: "assembly", _1: assembly.val }], 7))));
    const _env = { _0: host, _1: draft };
    const _p$19 = "[data-field]";
    const _tmp$21 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelectorAll", [_p$19]);
    const _p$20 = (field) => {
      const _p$21 = "input";
      const _p$22 = (e) => {
        const _p$23 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$23, () => busy.val))) {
          return _M0FP46vectie8moonproj7browser4host5undef();
        }
        const _tmp$22 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "dataset"), "field");
        const _p$24 = "planText";
        const _p$25 = _M0FP46vectie8moonproj7browser4host4same(_tmp$22, _p$24);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$25)) {
          set_plan(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "value"));
        } else {
          _M0FP46vectie8moonproj7browser4host3put(draft, _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "dataset"), "field")), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "value"));
        }
        const _p$26 = "planText";
        const _p$27 = "outcome";
        const _p$28 = "workspaceRoot";
        const _p$29 = "modelSelector";
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8sequence([_p$26, _p$27, _p$28, _p$29]), "includes", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "dataset"), "field")]))) {
          _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN19invalidate__previewS1083(_env);
        }
        const _p$30 = "handoffTask";
        const _p$31 = "handoffOwner";
        const _p$32 = "handoffReason";
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8sequence([_p$30, _p$31, _p$32]), "includes", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "dataset"), "field")]))) {
          _M0FP46vectie8moonproj7browser4host3put(draft, "handoffPreview", _M0FP46vectie8moonproj7browser4host6absent);
          const _p$33 = "[data-action=\"owner-handoff\"]";
          const save = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$33]);
          if (_M0FP46vectie8moonproj7browser4host6truthy(save)) {
            _M0FP46vectie8moonproj7browser4host3put(save, "disabled", true);
          }
          const _p$34 = "[data-handoff-preview]";
          const preview = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$34]);
          if (_M0FP46vectie8moonproj7browser4host6truthy(preview)) {
            const _p$35 = "<p>Assignment changed. Preview again.</p>";
            _M0FP46vectie8moonproj7browser4host3put(preview, "innerHTML", _p$35);
          }
        }
        const _tmp$23 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "dataset"), "field");
        const _p$33 = "dependencyReason";
        const _p$34 = _M0FP46vectie8moonproj7browser4host4same(_tmp$23, _p$33);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$34)) {
          _M0FP46vectie8moonproj7browser4host3put(draft, "dependencyPreview", _M0FP46vectie8moonproj7browser4host6absent);
          const _p$35 = "[data-action=\"prerequisites\"]";
          const save = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$35]);
          if (_M0FP46vectie8moonproj7browser4host6truthy(save)) {
            _M0FP46vectie8moonproj7browser4host3put(save, "disabled", true);
          }
          const _p$36 = "[data-dependency-preview]";
          const preview = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$36]);
          if (_M0FP46vectie8moonproj7browser4host6truthy(preview)) {
            const _p$37 = "<p>Reason changed. Preview again.</p>";
            _M0FP46vectie8moonproj7browser4host3put(preview, "innerHTML", _p$37);
          }
        }
        const _tmp$24 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "dataset"), "field");
        const _p$35 = "sourceReason";
        const _p$36 = _M0FP46vectie8moonproj7browser4host4same(_tmp$24, _p$35);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$36)) {
          _M0FP46vectie8moonproj7browser4host3put(draft, "sourcePreview", _M0FP46vectie8moonproj7browser4host6absent);
          const _p$37 = "[data-action=\"source-assignment\"]";
          const save = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$37]);
          if (_M0FP46vectie8moonproj7browser4host6truthy(save)) {
            _M0FP46vectie8moonproj7browser4host3put(save, "disabled", true);
          }
          const _p$38 = "[data-source-preview]";
          const preview = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$38]);
          if (_M0FP46vectie8moonproj7browser4host6truthy(preview)) {
            const _p$39 = "<p>Reason changed. Preview again.</p>";
            _M0FP46vectie8moonproj7browser4host3put(preview, "innerHTML", _p$39);
          }
        }
        return _M0FP46vectie8moonproj7browser4host5undef();
      };
      _M0FP46vectie8moonproj7browser4host4call(field, "addEventListener", [_p$21, _p$22]);
      const _tmp$22 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(field, "dataset"), "field");
      const _p$23 = "planText";
      const _p$24 = _M0FP46vectie8moonproj7browser4host4same(_tmp$22, _p$23);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$24)) {
        const _p$25 = "change";
        const _p$26 = () => {
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []), () => {
            const _p$27 = !_M0FP46vectie8moonproj7browser4host6truthy(busy.val);
            return _p$27;
          }))) {
            render();
          }
          return _M0FP46vectie8moonproj7browser4host5undef();
        };
        _M0FP46vectie8moonproj7browser4host4call(field, "addEventListener", [_p$25, _p$26]);
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host4call(_tmp$21, "forEach", [_p$20]);
    const _p$21 = "[data-acceptance-field]";
    const _tmp$22 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelectorAll", [_p$21]);
    const _p$22 = (field) => {
      const _p$23 = "input";
      const _p$24 = (e) => {
        const _p$25 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$25, () => busy.val), () => {
          const _p$26 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(draft, "planText"), rendered_plan);
          return _p$26;
        }))) {
          return _M0FP46vectie8moonproj7browser4host5undef();
        }
        const _tmp$23 = _M0FP46vectie8moonproj7browser4host4prop(draft, "acceptanceRows");
        const _p$26 = (row) => {
          const _p$27 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(row, "task_id"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "dataset"), "acceptanceTask"));
          return _p$27;
        };
        const row = _M0FP46vectie8moonproj7browser4host4call(_tmp$23, "find", [_p$26]);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(row, () => {
          const _p$27 = "criteria";
          const _p$28 = "evidence";
          return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8sequence([_p$27, _p$28]), "includes", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "dataset"), "acceptanceField")]);
        }))) {
          _M0FP46vectie8moonproj7browser4host3put(row, _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "dataset"), "acceptanceField")), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "value"));
          _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN19invalidate__previewS1083(_env);
        }
        return _M0FP46vectie8moonproj7browser4host5undef();
      };
      return _M0FP46vectie8moonproj7browser4host4call(field, "addEventListener", [_p$23, _p$24]);
    };
    _M0FP46vectie8moonproj7browser4host4call(_tmp$22, "forEach", [_p$22]);
    const _p$23 = "[data-plan-file]";
    const _tmp$23 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$23]);
    const _p$24 = "change";
    const _p$25 = (e) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$26 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
        return _M0FP46vectie8moonproj7browser4host8fallback(_p$26, () => busy.val);
      });
      let _tmp$24;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$24 = _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$24)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      const file = _M0FP46vectie8moonproj7browser4host16optional__lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "files"), 0);
      const _p$26 = !_M0FP46vectie8moonproj7browser4host6truthy(file);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$26)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      operation_epoch.val = _M0FP46vectie8moonproj7browser4host7combine(operation_epoch.val, 1);
      const epoch = operation_epoch.val;
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        busy.val = true;
        return busy.val;
      });
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "cancelable", true));
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$27 = "";
        error_value.val = _p$27;
        return error_value.val;
      });
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$27 = "";
        notice.val = _p$27;
        return notice.val;
      });
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => render());
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser18deliverable__panel13api__bindings, "dependency_0"), "readNativePlanFile"), [file]), (_cont_param) => {
          let _err;
          _L: {
            const _bind$11 = _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1085(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS4448State__0(_cont_param, disposed, operation_epoch, set_plan, epoch));
            let _tmp$25;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$25 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$26 = _tmp$25;
            if (_tmp$26.$tag === 1) {
              const _Some = _tmp$26;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$25;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$25 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$26 = _tmp$25;
        if (_tmp$26.$tag === 1) {
          const _Some = _tmp$26;
          const _payload = _Some._0;
          return _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1085(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS4448State__0(_payload, disposed, operation_epoch, set_plan, epoch));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1084(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS4408State__0(_cont_param, busy, error_value, disposed, operation_epoch, draft, render, epoch));
          let _tmp$25;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$25 = _ok._0;
          } else {
            const _err$2 = _bind$10;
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
        return _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1084(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS4408State__0(_payload, busy, error_value, disposed, operation_epoch, draft, render, epoch));
      }
    });
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$23, "addEventListener", [_p$24, _p$25]);
    const _p$26 = "[data-evidence-files]";
    const _tmp$24 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$26]);
    const _p$27 = "change";
    const _p$28 = (e) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$29 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
        return _M0FP46vectie8moonproj7browser4host8fallback(_p$29, () => busy.val);
      });
      let _tmp$25;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$25 = _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$25)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "from", [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "files"), () => _M0FP46vectie8moonproj7browser4host8sequence([]))]));
      let files;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        files = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$29 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(files, "length"));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$29)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      operation_epoch.val = _M0FP46vectie8moonproj7browser4host7combine(operation_epoch.val, 1);
      const epoch = operation_epoch.val;
      const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        busy.val = true;
        return busy.val;
      });
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "cancelable", true));
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$30 = "";
        error_value.val = _p$30;
        return error_value.val;
      });
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$30 = "";
        notice.val = _p$30;
        return notice.val;
      });
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => render());
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const _bind$11 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser18deliverable__panel21read__evidence__files(files), (_cont_param) => {
          let _err;
          _L: {
            const _bind$12 = _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1087(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS4838State__0(_cont_param, disposed, operation_epoch, draft, epoch));
            let _tmp$26;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$26 = _ok._0;
            } else {
              const _err$2 = _bind$12;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$27 = _tmp$26;
            if (_tmp$27.$tag === 1) {
              const _Some = _tmp$27;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$26;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$26 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$27 = _tmp$26;
        if (_tmp$27.$tag === 1) {
          const _Some = _tmp$27;
          const _payload = _Some._0;
          return _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1087(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS4838State__0(_payload, disposed, operation_epoch, draft, epoch));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$11 = _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1086(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS4798State__0(_cont_param, busy, error_value, disposed, operation_epoch, draft, render, epoch));
          let _tmp$26;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$26 = _ok._0;
          } else {
            const _err$2 = _bind$11;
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
        return _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1086(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS4798State__0(_payload, busy, error_value, disposed, operation_epoch, draft, render, epoch));
      }
    });
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$24, "addEventListener", [_p$27, _p$28]);
    const _p$29 = "[data-evidence-inspected]";
    const _tmp$25 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelectorAll", [_p$29]);
    const _p$30 = (field) => {
      const _p$31 = "change";
      const _p$32 = (e) => {
        const _p$33 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$33, () => busy.val))) {
          return _M0FP46vectie8moonproj7browser4host5undef();
        }
        _M0FP46vectie8moonproj7browser4host3put(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(draft, "evidenceFiles"), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("Number"), [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "dataset"), "evidenceInspected")])), "inspected", _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "checked"));
        _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN19invalidate__previewS1083(_env);
        return _M0FP46vectie8moonproj7browser4host5undef();
      };
      return _M0FP46vectie8moonproj7browser4host4call(field, "addEventListener", [_p$31, _p$32]);
    };
    _M0FP46vectie8moonproj7browser4host4call(_tmp$25, "forEach", [_p$30]);
    const _p$31 = "[data-evidence-task]";
    const _tmp$26 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelectorAll", [_p$31]);
    const _p$32 = (field) => {
      const _p$33 = "change";
      const _p$34 = (e) => {
        const _p$35 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$35, () => busy.val), () => {
          const _p$36 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(draft, "planText"), rendered_plan);
          return _p$36;
        }))) {
          return _M0FP46vectie8moonproj7browser4host5undef();
        }
        const file = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(draft, "evidenceFiles"), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("Number"), [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "dataset"), "evidenceRow")]));
        const id = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "dataset"), "evidenceTask");
        let _tmp$27;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "checked"))) {
          const _tmp$28 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
          const _tmp$29 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
          const _p$36 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "from", [_M0FP46vectie8moonproj7browser4host4prop(file, "task_ids")]);
          const _p$37 = _M0FP46vectie8moonproj7browser4host4call(_tmp$28, "from", [_M0FP46vectie8moonproj7browser4host4make(_tmp$29, [_M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$36, _M0FP46vectie8moonproj7browser4host8sequence([id])]))])]);
          _tmp$27 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$37]));
        } else {
          const _tmp$28 = _M0FP46vectie8moonproj7browser4host4prop(file, "task_ids");
          const _p$36 = (task) => {
            const _p$37 = !_M0FP46vectie8moonproj7browser4host4same(task, id);
            return _p$37;
          };
          _tmp$27 = _M0FP46vectie8moonproj7browser4host4call(_tmp$28, "filter", [_p$36]);
        }
        _M0FP46vectie8moonproj7browser4host3put(file, "task_ids", _tmp$27);
        _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN19invalidate__previewS1083(_env);
        return _M0FP46vectie8moonproj7browser4host5undef();
      };
      return _M0FP46vectie8moonproj7browser4host4call(field, "addEventListener", [_p$33, _p$34]);
    };
    _M0FP46vectie8moonproj7browser4host4call(_tmp$26, "forEach", [_p$32]);
    const _p$33 = "[data-brief-owner]";
    const _tmp$27 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$33]);
    const _p$34 = "change";
    const _p$35 = (e) => {
      const _p$36 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$36, () => busy.val))) {
        return _M0FP46vectie8moonproj7browser4host5undef();
      }
      _M0FP46vectie8moonproj7browser4host3put(draft, "briefOpen", true);
      _M0FP46vectie8moonproj7browser4host3put(draft, "briefOwner", _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "value"));
      _M0FP46vectie8moonproj7browser4host3put(draft, "briefPreview", _M0FP46vectie8moonproj7browser4host6absent);
      const _p$37 = "";
      notice.val = _p$37;
      notice.val;
      const _p$38 = "";
      error_value.val = _p$38;
      error_value.val;
      render();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$27, "addEventListener", [_p$34, _p$35]);
    const _p$36 = "[data-brief-source]";
    const _tmp$28 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$36]);
    const _p$37 = "change";
    const _p$38 = (e) => {
      const _p$39 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$39, () => busy.val))) {
        return _M0FP46vectie8moonproj7browser4host5undef();
      }
      _M0FP46vectie8moonproj7browser4host3put(draft, "briefOpen", true);
      _M0FP46vectie8moonproj7browser4host3put(draft, "briefIncludeSource", _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "checked"));
      _M0FP46vectie8moonproj7browser4host3put(draft, "briefPreview", _M0FP46vectie8moonproj7browser4host6absent);
      const _p$40 = "";
      notice.val = _p$40;
      notice.val;
      const _p$41 = "";
      error_value.val = _p$41;
      error_value.val;
      render();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$28, "addEventListener", [_p$37, _p$38]);
    const _p$39 = "[data-select]";
    const _tmp$29 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$39]);
    const _p$40 = "change";
    const _p$41 = (e) => {
      const _p$42 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$42, () => busy.val))) {
        return _M0FP46vectie8moonproj7browser4host5undef();
      }
      selected.val = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "value");
      selected.val;
      clear_brief();
      clear_dependencies();
      clear_source_assignment();
      _M0FP46vectie8moonproj7browser4host3put(draft, "handoffPreview", _M0FP46vectie8moonproj7browser4host6absent);
      const _p$43 = "";
      _M0FP46vectie8moonproj7browser4host3put(draft, "handoffTask", _p$43);
      const _p$44 = "";
      _M0FP46vectie8moonproj7browser4host3put(draft, "handoffOwner", _p$44);
      const _p$45 = "";
      _M0FP46vectie8moonproj7browser4host3put(draft, "handoffReason", _p$45);
      const _p$46 = "";
      _M0FP46vectie8moonproj7browser4host3put(draft, "ownerLimits", _p$46);
      _M0FP46vectie8moonproj7browser4host3put(draft, "specialistRows", _M0FP46vectie8moonproj7browser4host6absent);
      const _p$47 = "";
      _M0FP46vectie8moonproj7browser4host3put(draft, "integrationTask", _p$47);
      _M0FP46vectie8moonproj7browser4host3put(draft, "inspectedEvidence", _M0FP46vectie8moonproj7browser4host6absent);
      const _p$48 = "";
      assembly.val = _p$48;
      assembly.val;
      const _p$49 = "";
      error_value.val = _p$49;
      error_value.val;
      const _p$50 = "";
      notice.val = _p$50;
      notice.val;
      render();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$29, "addEventListener", [_p$40, _p$41]);
    const _p$42 = "[data-source-task]";
    const _tmp$30 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$42]);
    const _p$43 = "change";
    const _p$44 = (e) => {
      const _p$45 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$45, () => busy.val))) {
        return _M0FP46vectie8moonproj7browser4host5undef();
      }
      clear_source_assignment();
      _M0FP46vectie8moonproj7browser4host3put(draft, "sourceTask", _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "value"));
      const _tmp$31 = entries_value.val;
      const _p$46 = (item) => {
        const _p$47 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(item, "id"), selected.val);
        return _p$47;
      };
      const _tmp$32 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4call(_tmp$31, "find", [_p$46]), "source"), "local_evidence"), "files"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
      const _p$47 = (file) => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(file, "task_ids"), "includes", [_M0FP46vectie8moonproj7browser4host4prop(draft, "sourceTask")]);
      const _tmp$33 = _M0FP46vectie8moonproj7browser4host4call(_tmp$32, "filter", [_p$47]);
      const _p$48 = (file) => _M0FP46vectie8moonproj7browser4host4prop(file, "artifact_ref");
      _M0FP46vectie8moonproj7browser4host3put(draft, "sourceRefs", _M0FP46vectie8moonproj7browser4host4call(_tmp$33, "map", [_p$48]));
      const _p$49 = "";
      error_value.val = _p$49;
      error_value.val;
      const _p$50 = "";
      notice.val = _p$50;
      notice.val;
      render();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$30, "addEventListener", [_p$43, _p$44]);
    const _p$45 = "[data-source-ref]";
    const _tmp$31 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelectorAll", [_p$45]);
    const _p$46 = (field) => {
      const _p$47 = "change";
      const _p$48 = (e) => {
        const _p$49 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$49, () => busy.val))) {
          return _M0FP46vectie8moonproj7browser4host5undef();
        }
        const ref_value = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "dataset"), "sourceRef");
        let _tmp$32;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "checked"))) {
          const _tmp$33 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
          const _tmp$34 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
          const _p$50 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "from", [_M0FP46vectie8moonproj7browser4host4prop(draft, "sourceRefs")]);
          const _p$51 = _M0FP46vectie8moonproj7browser4host4call(_tmp$33, "from", [_M0FP46vectie8moonproj7browser4host4make(_tmp$34, [_M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$50, _M0FP46vectie8moonproj7browser4host8sequence([ref_value])]))])]);
          _tmp$32 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$51]));
        } else {
          const _tmp$33 = _M0FP46vectie8moonproj7browser4host4prop(draft, "sourceRefs");
          const _p$50 = (value) => {
            const _p$51 = !_M0FP46vectie8moonproj7browser4host4same(value, ref_value);
            return _p$51;
          };
          _tmp$32 = _M0FP46vectie8moonproj7browser4host4call(_tmp$33, "filter", [_p$50]);
        }
        _M0FP46vectie8moonproj7browser4host3put(draft, "sourceRefs", _tmp$32);
        _M0FP46vectie8moonproj7browser4host3put(draft, "sourcePreview", _M0FP46vectie8moonproj7browser4host6absent);
        const _p$50 = "";
        notice.val = _p$50;
        notice.val;
        const _p$51 = "";
        error_value.val = _p$51;
        error_value.val;
        render();
        return _M0FP46vectie8moonproj7browser4host5undef();
      };
      return _M0FP46vectie8moonproj7browser4host4call(field, "addEventListener", [_p$47, _p$48]);
    };
    _M0FP46vectie8moonproj7browser4host4call(_tmp$31, "forEach", [_p$46]);
    const _p$47 = "[data-dependency-task]";
    const _tmp$32 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$47]);
    const _p$48 = "change";
    const _p$49 = (e) => {
      const _p$50 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$50, () => busy.val))) {
        return _M0FP46vectie8moonproj7browser4host5undef();
      }
      clear_dependencies();
      _M0FP46vectie8moonproj7browser4host3put(draft, "dependencyTask", _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "value"));
      const _tmp$33 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
      const _tmp$34 = entries_value.val;
      const _p$51 = (item) => {
        const _p$52 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(item, "id"), selected.val);
        return _p$52;
      };
      const _tmp$35 = _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4call(_tmp$34, "find", [_p$51]), "tasks");
      const _p$52 = (task) => {
        const _p$53 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(task, "task_id"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "value"));
        return _p$53;
      };
      const _p$53 = _M0FP46vectie8moonproj7browser4host4call(_tmp$33, "from", [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host16optional__method(_tmp$35, "find", [_p$52]), "dependencies"), () => _M0FP46vectie8moonproj7browser4host8sequence([]))]);
      _M0FP46vectie8moonproj7browser4host3put(draft, "dependencyIds", _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$53])));
      const _p$54 = "";
      error_value.val = _p$54;
      error_value.val;
      const _p$55 = "";
      notice.val = _p$55;
      notice.val;
      render();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$32, "addEventListener", [_p$48, _p$49]);
    const _p$50 = "[data-dependency-prerequisite]";
    const _tmp$33 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelectorAll", [_p$50]);
    const _p$51 = (field) => {
      const _p$52 = "change";
      const _p$53 = (e) => {
        const _p$54 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$54, () => busy.val))) {
          return _M0FP46vectie8moonproj7browser4host5undef();
        }
        const id = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "dataset"), "dependencyPrerequisite");
        let _tmp$34;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "checked"))) {
          const _tmp$35 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
          const _tmp$36 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
          const _p$55 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "from", [_M0FP46vectie8moonproj7browser4host4prop(draft, "dependencyIds")]);
          const _p$56 = _M0FP46vectie8moonproj7browser4host4call(_tmp$35, "from", [_M0FP46vectie8moonproj7browser4host4make(_tmp$36, [_M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$55, _M0FP46vectie8moonproj7browser4host8sequence([id])]))])]);
          _tmp$34 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$56]));
        } else {
          const _tmp$35 = _M0FP46vectie8moonproj7browser4host4prop(draft, "dependencyIds");
          const _p$55 = (value) => {
            const _p$56 = !_M0FP46vectie8moonproj7browser4host4same(value, id);
            return _p$56;
          };
          _tmp$34 = _M0FP46vectie8moonproj7browser4host4call(_tmp$35, "filter", [_p$55]);
        }
        _M0FP46vectie8moonproj7browser4host3put(draft, "dependencyIds", _tmp$34);
        _M0FP46vectie8moonproj7browser4host3put(draft, "dependencyPreview", _M0FP46vectie8moonproj7browser4host6absent);
        const _p$55 = "";
        notice.val = _p$55;
        notice.val;
        const _p$56 = "";
        error_value.val = _p$56;
        error_value.val;
        render();
        return _M0FP46vectie8moonproj7browser4host5undef();
      };
      return _M0FP46vectie8moonproj7browser4host4call(field, "addEventListener", [_p$52, _p$53]);
    };
    _M0FP46vectie8moonproj7browser4host4call(_tmp$33, "forEach", [_p$51]);
    const _p$52 = "[data-specialist-field]";
    const _tmp$34 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelectorAll", [_p$52]);
    const _p$53 = (field) => {
      let _tmp$35;
      const _tmp$36 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(field, "dataset"), "specialistField");
      const _p$54 = "owner_id";
      const _p$55 = _M0FP46vectie8moonproj7browser4host4same(_tmp$36, _p$54);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$55)) {
        const _p$56 = "change";
        _tmp$35 = _p$56;
      } else {
        const _p$56 = "input";
        _tmp$35 = _p$56;
      }
      const _tmp$37 = _tmp$35;
      const _p$56 = (e) => {
        const _p$57 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$57, () => busy.val))) {
          return _M0FP46vectie8moonproj7browser4host5undef();
        }
        _M0FP46vectie8moonproj7browser4host3put(draft, "specialistRows", _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(draft, "specialistRows"), () => {
          const _tmp$38 = entries_value.val;
          const _p$58 = (item) => {
            const _p$59 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(item, "id"), selected.val);
            return _p$59;
          };
          return _M0FP46vectie8moonproj7browser18deliverable__panel16specialist__rows(_M0FP46vectie8moonproj7browser4host4call(_tmp$38, "find", [_p$58]), _M0FP46vectie8moonproj7browser4host5undef(), _M0FP46vectie8moonproj7browser4host5undef());
        }));
        const row = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(draft, "specialistRows"), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("Number"), [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "dataset"), "specialistRow")]));
        if (_M0FP46vectie8moonproj7browser4host6truthy(row)) {
          _M0FP46vectie8moonproj7browser4host3put(row, _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "dataset"), "specialistField")), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "value"));
        }
        return _M0FP46vectie8moonproj7browser4host5undef();
      };
      return _M0FP46vectie8moonproj7browser4host4call(field, "addEventListener", [_tmp$37, _p$56]);
    };
    _M0FP46vectie8moonproj7browser4host4call(_tmp$34, "forEach", [_p$53]);
    const _p$54 = "[data-specialist-task]";
    const _tmp$35 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$54]);
    const _p$55 = "change";
    const _p$56 = (e) => {
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []), () => {
        const _p$57 = !_M0FP46vectie8moonproj7browser4host6truthy(busy.val);
        return _p$57;
      }))) {
        _M0FP46vectie8moonproj7browser4host3put(draft, "integrationTask", _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "value"));
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$35, "addEventListener", [_p$55, _p$56]);
    const _p$57 = "[data-action]";
    const _tmp$36 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelectorAll", [_p$57]);
    const _p$58 = (button) => {
      const _p$59 = "click";
      const _p$60 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$61 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
          return _p$61;
        });
        let _tmp$37;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$37 = _ok._0;
        } else {
          return _bind$3;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$37)) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const action = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(button, "dataset"), "action");
        const _p$61 = "source-assignment-cancel";
        const _p$62 = _M0FP46vectie8moonproj7browser4host4same(action, _p$61);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$62)) {
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(busy.val, () => {
            const _p$63 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft, "sourceBusy"));
            return _p$63;
          }))) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
          }
          operation_epoch.val = _M0FP46vectie8moonproj7browser4host7combine(operation_epoch.val, 1);
          operation_epoch.val;
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            busy.val = false;
            return busy.val;
          });
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "cancelable", false));
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => clear_source_assignment());
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$63 = "";
            error_value.val = _p$63;
            return error_value.val;
          });
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$63 = "Source assignment draft cancelled. Saved boards remain available.";
            notice.val = _p$63;
            return notice.val;
          });
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => render());
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _p$63 = "prerequisites-cancel";
        const _p$64 = _M0FP46vectie8moonproj7browser4host4same(action, _p$63);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$64)) {
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(busy.val, () => {
            const _p$65 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft, "dependencyBusy"));
            return _p$65;
          }))) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
          }
          operation_epoch.val = _M0FP46vectie8moonproj7browser4host7combine(operation_epoch.val, 1);
          operation_epoch.val;
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            busy.val = false;
            return busy.val;
          });
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "cancelable", false));
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => clear_dependencies());
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$65 = "";
            error_value.val = _p$65;
            return error_value.val;
          });
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$65 = "Prerequisite draft cancelled. Saved boards remain available.";
            notice.val = _p$65;
            return notice.val;
          });
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => render());
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _p$65 = "brief-cancel";
        const _p$66 = _M0FP46vectie8moonproj7browser4host4same(action, _p$65);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$66)) {
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(busy.val, () => {
            const _p$67 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft, "briefBusy"));
            return _p$67;
          }))) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
          }
          operation_epoch.val = _M0FP46vectie8moonproj7browser4host7combine(operation_epoch.val, 1);
          operation_epoch.val;
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            busy.val = false;
            return busy.val;
          });
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "cancelable", false));
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => clear_brief());
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$67 = "";
            error_value.val = _p$67;
            return error_value.val;
          });
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$67 = "";
            notice.val = _p$67;
            return notice.val;
          });
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => render());
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _p$67 = "cancel-draft";
        const _p$68 = _M0FP46vectie8moonproj7browser4host4same(action, _p$67);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$68)) {
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(busy.val, () => {
            const _p$69 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft, "cancelable"));
            return _p$69;
          }))) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
          }
          operation_epoch.val = _M0FP46vectie8moonproj7browser4host7combine(operation_epoch.val, 1);
          operation_epoch.val;
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            busy.val = false;
            return busy.val;
          });
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "cancelable", false));
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => clear_brief());
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => clear_dependencies());
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => clear_source_assignment());
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$69 = "";
            return set_plan(_p$69);
          });
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "evidenceFiles", _M0FP46vectie8moonproj7browser4host8sequence([])));
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _ok._0;
          } else {
            return _bind$10;
          }
          const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "evidencePreview", _M0FP46vectie8moonproj7browser4host6absent));
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _ok._0;
          } else {
            return _bind$11;
          }
          const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$69 = "";
            return _M0FP46vectie8moonproj7browser4host3put(draft, "handoffTask", _p$69);
          });
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _ok._0;
          } else {
            return _bind$12;
          }
          const _bind$13 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$69 = "";
            return _M0FP46vectie8moonproj7browser4host3put(draft, "handoffOwner", _p$69);
          });
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _ok._0;
          } else {
            return _bind$13;
          }
          const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$69 = "";
            return _M0FP46vectie8moonproj7browser4host3put(draft, "handoffReason", _p$69);
          });
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "handoffPreview", _M0FP46vectie8moonproj7browser4host6absent));
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _ok._0;
          } else {
            return _bind$15;
          }
          const _bind$16 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$69 = "";
            return _M0FP46vectie8moonproj7browser4host3put(draft, "outcome", _p$69);
          });
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _ok._0;
          } else {
            return _bind$16;
          }
          const _bind$17 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$69 = "";
            return _M0FP46vectie8moonproj7browser4host3put(draft, "workspaceRoot", _p$69);
          });
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _ok._0;
          } else {
            return _bind$17;
          }
          const _bind$18 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$69 = "";
            return _M0FP46vectie8moonproj7browser4host3put(draft, "modelSelector", _p$69);
          });
          if (_bind$18.$tag === 1) {
            const _ok = _bind$18;
            _ok._0;
          } else {
            return _bind$18;
          }
          const _bind$19 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$69 = "";
            error_value.val = _p$69;
            return error_value.val;
          });
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            _ok._0;
          } else {
            return _bind$19;
          }
          const _bind$20 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$69 = "Unsaved task draft cancelled. Saved boards remain available.";
            notice.val = _p$69;
            return notice.val;
          });
          if (_bind$20.$tag === 1) {
            const _ok = _bind$20;
            _ok._0;
          } else {
            return _bind$20;
          }
          const _bind$21 = _M0FP46vectie8moonproj7browser4host7checked(() => render());
          if (_bind$21.$tag === 1) {
            const _ok = _bind$21;
            _ok._0;
          } else {
            return _bind$21;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(busy.val)) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _p$69 = "brief-preview";
        const _p$70 = _M0FP46vectie8moonproj7browser4host4same(action, _p$69);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$70, () => {
          const _p$71 = "brief-download";
          const _p$72 = _M0FP46vectie8moonproj7browser4host4same(action, _p$71);
          return _p$72;
        }))) {
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "briefOpen", true));
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$38 = entries_value.val;
            const _p$71 = (item) => {
              const _p$72 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(item, "id"), selected.val);
              return _p$72;
            };
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$38, "find", [_p$71]);
          });
          let item;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            item = _ok._0;
          } else {
            return _bind$5;
          }
          const prior = _M0FP46vectie8moonproj7browser4host4prop(draft, "briefPreview");
          const _p$71 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(item, "execution_digest"));
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$71, () => {
            const _p$72 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(draft, "briefOwner"));
            return _p$72;
          }), () => {
            const _p$72 = "brief-download";
            const _p$73 = _M0FP46vectie8moonproj7browser4host4same(action, _p$72);
            return _M0FP46vectie8moonproj7browser4host11then__value(_p$73, () => {
              const _p$74 = !_M0FP46vectie8moonproj7browser4host6truthy(prior);
              return _p$74;
            });
          }))) {
            const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              const _p$72 = "Choose an owner and preview this exact brief before downloading";
              error_value.val = _p$72;
              return error_value.val;
            });
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _ok._0;
            } else {
              return _bind$6;
            }
            const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => render());
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _ok._0;
            } else {
              return _bind$7;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
          }
          const _tmp$38 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: selected.val }, { _0: "ownerId", _1: _M0FP46vectie8moonproj7browser4host4prop(draft, "briefOwner") }, { _0: "executionDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(item, "execution_digest") }, { _0: "includeSourceText", _1: _M0FP46vectie8moonproj7browser4host4prop(draft, "briefIncludeSource") }], 4));
          let _tmp$39;
          const _p$72 = "brief-download";
          const _p$73 = _M0FP46vectie8moonproj7browser4host4same(action, _p$72);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$73)) {
            _tmp$39 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "packetDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(prior, "content_digest") }], 1));
          } else {
            _tmp$39 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          }
          const body = _M0FP46vectie8moonproj7browser4host5merge([_tmp$38, _tmp$39, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
          operation_epoch.val = _M0FP46vectie8moonproj7browser4host7combine(operation_epoch.val, 1);
          const epoch = operation_epoch.val;
          const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "briefPreview", _M0FP46vectie8moonproj7browser4host6absent));
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            busy.val = true;
            return busy.val;
          });
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "briefBusy", true));
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "cancelable", true));
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$74 = "";
            error_value.val = _p$74;
            return error_value.val;
          });
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _ok._0;
          } else {
            return _bind$10;
          }
          const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$74 = "";
            notice.val = _p$74;
            return notice.val;
          });
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _ok._0;
          } else {
            return _bind$11;
          }
          const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => render());
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _ok._0;
          } else {
            return _bind$12;
          }
          const _bind$13 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
            const _bind$14 = _M0FP46vectie8moonproj7browser4host4wait(() => {
              const _p$74 = "/api/deliverables/delegation-brief";
              const _p$75 = "POST";
              const _tmp$40 = { _0: "method", _1: _p$75 };
              const _p$76 = "application/json";
              return _M0FP46vectie8moonproj7browser4host6invoke(fetcher, [_p$74, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$40, { _0: "headers", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$76 }], 1)) }, { _0: "body", _1: _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [body]) }], 3))]);
            }, (_cont_param) => {
              let _err;
              _L: {
                const _bind$15 = _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1090(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS6278State__1(_cont_param, download, notice, disposed, operation_epoch, draft, action, prior, body, epoch, _cont$2, _err_cont$2));
                let _tmp$40;
                if (_bind$15.$tag === 1) {
                  const _ok = _bind$15;
                  _tmp$40 = _ok._0;
                } else {
                  const _err$2 = _bind$15;
                  _err = _err$2._0;
                  break _L;
                }
                const _tmp$41 = _tmp$40;
                if (_tmp$41.$tag === 1) {
                  const _Some = _tmp$41;
                  const _payload = _Some._0;
                  _cont$2(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$2(_err);
            }, _err_cont$2);
            let _tmp$40;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _tmp$40 = _ok._0;
            } else {
              return _bind$14;
            }
            const _tmp$41 = _tmp$40;
            if (_tmp$41.$tag === 1) {
              const _Some = _tmp$41;
              const _payload = _Some._0;
              return _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1090(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS6278State__1(_payload, download, notice, disposed, operation_epoch, draft, action, prior, body, epoch, _cont$2, _err_cont$2));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          }, (_cont_param) => {
            let _err;
            _L: {
              const _bind$14 = _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1089(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__6(_cont_param, busy, error_value, disposed, operation_epoch, draft, render, epoch));
              let _tmp$40;
              if (_bind$14.$tag === 1) {
                const _ok = _bind$14;
                _tmp$40 = _ok._0;
              } else {
                const _err$2 = _bind$14;
                _err = _err$2._0;
                break _L;
              }
              const _tmp$41 = _tmp$40;
              if (_tmp$41.$tag === 1) {
                const _Some = _tmp$41;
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
            return _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1089(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__6(_payload, busy, error_value, disposed, operation_epoch, draft, render, epoch));
          }
        } else {
          return _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panelN16_2aasync__driverS1089(new _M0DTP46vectie8moonproj7browser18deliverable__panel197_24vectie_2fmoonproj_2fbrowser_2fdeliverable__panel_2emount__deliverable__panel_2eclear__brief_2eclear__dependencies_2eclear__source__assignment_2erefresh_2eset__plan_2erender_2einvalidate__previewL5StateS5188State__5(undefined, host, fetcher, entries_value, selected, busy, error_value, notice, assembly, disposed, operation_epoch, draft, clear_brief, refresh, render, button, action, _cont, _err_cont));
        }
      });
      return _M0FP46vectie8moonproj7browser4host4call(button, "addEventListener", [_p$59, _p$60]);
    };
    _M0FP46vectie8moonproj7browser4host4call(_tmp$36, "forEach", [_p$58]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  render();
  const _tmp$21 = _M0FP46vectie8moonproj7browser4host4call(refresh(), "then", [render]);
  const _p$18 = (e) => {
    const _p$19 = !_M0FP46vectie8moonproj7browser4host6truthy(disposed.val);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$19)) {
      const _p$20 = `Deliverable host disconnected: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(e, "message"))}`;
      error_value.val = _p$20;
      error_value.val;
      render();
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  const ready = _M0FP46vectie8moonproj7browser4host4call(_tmp$21, "catch", [_p$18]);
  const _tmp$22 = _M0FP46vectie8moonproj7browser4host13global__value("Object");
  const _p$19 = () => {
    disposed.val = true;
    disposed.val;
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  return _M0FP46vectie8moonproj7browser4host4call(_tmp$22, "assign", [_p$19, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ready", _1: ready }], 1))]);
}
function _M0FP46vectie8moonproj7browser18deliverable__panel10initialize(bindings) {
  _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser18deliverable__panel13api__bindings, bindings]);
  const _p$2 = (value) => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("String"), [_M0FP46vectie8moonproj7browser4host8coalesce(value, () => {
      const _p$3 = "";
      return _p$3;
    })]);
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$3 = "[&<>\"']";
    const _p$4 = "g";
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$3, _p$4]);
    const _p$5 = (c) => {
      const _p$6 = "&amp;";
      const _tmp$5 = { _0: "&", _1: _p$6 };
      const _p$7 = "&lt;";
      const _tmp$6 = { _0: "<", _1: _p$7 };
      const _p$8 = "&gt;";
      const _tmp$7 = { _0: ">", _1: _p$8 };
      const _p$9 = "&quot;";
      const _tmp$8 = { _0: "\"", _1: _p$9 };
      const _p$10 = "&#39;";
      return _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, _tmp$8, { _0: "'", _1: _p$10 }], 5)), c);
    };
    return _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "replace", [_tmp$4, _p$5]);
  };
  _M0FP46vectie8moonproj7browser18deliverable__panel3esc.val = _p$2;
  const _p$3 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host13global__value("document"));
  const _p$4 = "undefined";
  const _p$5 = !_M0FP46vectie8moonproj7browser4host4same(_p$3, _p$4);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$5)) {
    const owner = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host6absent);
    const panel = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host6absent);
    const dispose = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host6absent);
    const _p$6 = () => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("document");
      const _p$7 = "portfolio-home";
      const host = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "getElementById", [_p$7]);
      const _p$8 = _M0FP46vectie8moonproj7browser4host4same(host, owner.val);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$8)) {
        return _M0FP46vectie8moonproj7browser4host5undef();
      }
      _M0FP46vectie8moonproj7browser4host16optional__invoke(dispose.val, []);
      _M0FP46vectie8moonproj7browser4host16optional__method(panel.val, "remove", []);
      owner.val = host;
      owner.val;
      if (_M0FP46vectie8moonproj7browser4host6truthy(host)) {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("document");
        const _p$9 = "div";
        panel.val = _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "createElement", [_p$9]);
        panel.val;
        const _tmp$4 = panel.val;
        const _p$10 = "portfolio-home";
        _M0FP46vectie8moonproj7browser4host3put(_tmp$4, "className", _p$10);
        _M0FP46vectie8moonproj7browser4host4call(host, "after", [panel.val]);
        dispose.val = _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panel(panel.val, _M0FP46vectie8moonproj7browser4host5undef());
        dispose.val;
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    const observe = _p$6;
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("MutationObserver"), [observe]), "observe", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("document"), "documentElement"), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "childList", _1: true }, { _0: "subtree", _1: true }], 2))]);
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("document"), "readyState");
    const _p$7 = "loading";
    const _p$8 = _M0FP46vectie8moonproj7browser4host4same(_tmp$2, _p$7);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$8)) {
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("document");
      const _p$9 = "DOMContentLoaded";
      _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "addEventListener", [_p$9, observe]);
    } else {
      _M0FP46vectie8moonproj7browser4host6invoke(observe, []);
    }
  }
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "readEvidenceFiles", _1: _M0FP46vectie8moonproj7browser18deliverable__panel21read__evidence__files }, { _0: "specialistRows", _1: _M0FP46vectie8moonproj7browser18deliverable__panel16specialist__rows }, { _0: "renderDeliverablePanel", _1: _M0FP46vectie8moonproj7browser18deliverable__panel26render__deliverable__panel }, { _0: "mountDeliverablePanel", _1: _M0FP46vectie8moonproj7browser18deliverable__panel25mount__deliverable__panel }], 4));
}
export const {readEvidenceFiles,specialistRows,renderDeliverablePanel,mountDeliverablePanel}=_M0FP46vectie8moonproj7browser18deliverable__panel10initialize({meta:import.meta,dependency_0});
