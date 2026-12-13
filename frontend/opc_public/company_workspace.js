// Generated from browser/company_workspace by moon run scripts/build_platform.mbtx
import * as dependency_0 from "./founder_studio.js";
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
function _M0DTP46vectie8moonproj7browser18company__workspace60_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2elocateL5StateS4788State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser18company__workspace60_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2elocateL5StateS4788State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser18company__workspace60_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2elocateL5StateS4788State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser18company__workspace60_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2elocateL5StateS4788State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser18company__workspace60_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2elocateL5StateS4788State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP46vectie8moonproj7browser18company__workspace60_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2elocateL5StateS4788State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser18company__workspace60_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2elocateL5StateS4748State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser18company__workspace60_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2elocateL5StateS4748State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5578State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5578State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5528State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5528State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5528State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5528State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5458State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5458State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5458State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5458State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5458State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5458State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5418State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5418State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS6518State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS6518State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS6518State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS6518State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS6478State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS6478State__0.prototype.$tag = 0;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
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
var _M0FP46vectie8moonproj7browser18company__workspace13api__bindings = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
var _M0FP46vectie8moonproj7browser18company__workspace12launch__rect = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser4host11fallthrough = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
var _M0FP46vectie8moonproj7browser18company__workspace6k__svg = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS412 = 1;
var _M0FP46vectie8moonproj7browser18company__workspace9scheduled = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser18company__workspace8sessions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP46vectie8moonproj7browser4host6absent = _p;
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
function _M0FP46vectie8moonproj7browser4host6spread(items) {
  return _M0FP46vectie8moonproj7browser4host4call(items, "flat", []);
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
function _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS798(_state) {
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
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS798(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS798(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
}
function _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS820(_state) {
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
      const _bind$5 = _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS820(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS820(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_payload));
  }
}
function _M0FP46vectie8moonproj7browser4host6scalar(target, key) {
  return _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(target, key));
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
function _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS849(_state) {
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS849(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_cont_param));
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS849(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_cont_param));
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
      return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS849(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS849(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_err));
}
function _M0FP46vectie8moonproj7browser4host6reject(reason) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP46vectie8moonproj7browser4host12BrowserErrorE3Err(new _M0DTPC15error5Error64vectie_2fmoonproj_2fbrowser_2fhost_2eBrowserError_2eBrowserError(reason));
}
function _M0FP46vectie8moonproj7browser18company__workspace17job__app__u__r__l(reference, page_u_r_l) {
  const attempted = _M0FP46vectie8moonproj7browser4host15wrap__exception(() => {
    const url = _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("URL"), [reference]);
    const page = _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("URL"), [page_u_r_l]);
    const _p$2 = (host) => {
      const _p$3 = "127.0.0.1";
      const _p$4 = "localhost";
      const _p$5 = "[::1]";
      return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8sequence([_p$3, _p$4, _p$5]), "includes", [host]);
    };
    const loopback = _p$2;
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(url, "protocol");
    const _p$3 = "http:";
    const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$2, _p$3);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$4, () => {
      const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(loopback, [_M0FP46vectie8moonproj7browser4host4prop(url, "hostname")]));
      return _p$5;
    }), () => {
      const _p$5 = "4201";
      const _p$6 = "4199";
      const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8sequence([_p$5, _p$6]), "includes", [_M0FP46vectie8moonproj7browser4host4prop(url, "port")]));
      return _p$7;
    }), () => {
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(url, "pathname");
      const _p$5 = "/";
      const _p$6 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$5);
      return _p$6;
    }), () => _M0FP46vectie8moonproj7browser4host4prop(url, "username")), () => _M0FP46vectie8moonproj7browser4host4prop(url, "password")), () => {
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(url, "searchParams");
      const _p$5 = "workspace";
      const _tmp$4 = _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "get", [_p$5]);
      const _p$6 = "book-";
      const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host16optional__method(_tmp$4, "startsWith", [_p$6]));
      return _p$7;
    }), () => {
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(url, "searchParams");
      const _p$5 = "path";
      const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "get", [_p$5]));
      return _p$6;
    }), () => {
      const _p$5 = "wiki";
      const _p$6 = "code";
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host8sequence([_p$5, _p$6]);
      const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(url, "searchParams");
      const _p$7 = "activity";
      const _p$8 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "includes", [_M0FP46vectie8moonproj7browser4host4call(_tmp$4, "get", [_p$7])]));
      return _p$8;
    }))) {
      const _p$5 = "";
      return _p$5;
    }
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(loopback, [_M0FP46vectie8moonproj7browser4host4prop(page, "hostname")]))) {
      _M0FP46vectie8moonproj7browser4host3put(url, "hostname", _M0FP46vectie8moonproj7browser4host4prop(page, "hostname"));
    }
    return _M0FP46vectie8moonproj7browser4host4prop(url, "href");
  });
  if (attempted.$tag === 1) {
    const _Ok = attempted;
    return _Ok._0;
  } else {
    const _p$2 = "";
    return _p$2;
  }
}
function _M0FP46vectie8moonproj7browser18company__workspace23new__delivery__receipts(previous, next) {
  const _p$2 = (job) => _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(job, "parent"), () => _M0FP46vectie8moonproj7browser4host4prop(job, "receipt")), () => _M0FP46vectie8moonproj7browser4host4call(previous, "has", [_M0FP46vectie8moonproj7browser4host4prop(job, "id")])), () => {
    const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4call(previous, "get", [_M0FP46vectie8moonproj7browser4host4prop(job, "id")]), _M0FP46vectie8moonproj7browser4host4prop(job, "receipt"));
    return _p$3;
  });
  return _M0FP46vectie8moonproj7browser4host4call(next, "filter", [_p$2]);
}
function _M0FP46vectie8moonproj7browser18company__workspace7reduced(root) {
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "motion");
  const _p$2 = "paused";
  const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_tmp$2, _p$2);
  return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$3, () => {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("window");
    const _p$4 = "(prefers-reduced-motion: reduce)";
    return _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "matchMedia", [_p$4]), "matches");
  }), () => _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("document"), "hidden"));
}
function _M0FP46vectie8moonproj7browser18company__workspace3svg(tag, attrs) {
  const element = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("document"), "createElementNS", [_M0FP46vectie8moonproj7browser18company__workspace6k__svg.val, tag]);
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "entries", [_M0FP46vectie8moonproj7browser4host8fallback(attrs, () => _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)))]));
  const _bind$4 = _bind$3.length;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const element_1550 = _bind$3[_];
      const key = _M0FP46vectie8moonproj7browser4host3opt(element_1550, "0");
      const value = _M0FP46vectie8moonproj7browser4host3opt(element_1550, "1");
      _M0FP46vectie8moonproj7browser4host4call(element, "setAttribute", [key, value]);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return element;
}
function _M0FP46vectie8moonproj7browser18company__workspace20sync__tab__indicator(root) {
  const _p$2 = "[data-workspace-tabs]";
  const nav = _M0FP46vectie8moonproj7browser4host4call(root, "querySelector", [_p$2]);
  const _p$3 = "[data-workspace-tabs-indicator]";
  const indicator = _M0FP46vectie8moonproj7browser4host16optional__method(nav, "querySelector", [_p$3]);
  const _p$4 = "[data-workspace-tab][aria-pressed=\"true\"]";
  const active = _M0FP46vectie8moonproj7browser4host16optional__method(nav, "querySelector", [_p$4]);
  const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(nav);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$5, () => {
    const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(indicator);
    return _p$6;
  }), () => {
    const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(active);
    return _p$6;
  }))) {
    return _M0FP46vectie8moonproj7browser4host5undef();
  }
  const nav_box = _M0FP46vectie8moonproj7browser4host4call(nav, "getBoundingClientRect", []);
  const tab_box = _M0FP46vectie8moonproj7browser4host4call(active, "getBoundingClientRect", []);
  const _p$6 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(tab_box, "width")) <= 0;
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$6)) {
    return _M0FP46vectie8moonproj7browser4host5undef();
  }
  const _p$7 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(tab_box, "left")) - _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(nav_box, "left"));
  const x = _M0FP46vectie8moonproj7browser4host7combine(_p$7, _M0FP46vectie8moonproj7browser4host4prop(nav, "scrollLeft"));
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(indicator, "style");
  const _p$8 = `${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(tab_box, "width"))}px`;
  _M0FP46vectie8moonproj7browser4host3put(_tmp$2, "width", _p$8);
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(indicator, "style");
  const _p$9 = `translateX(${_M0FP46vectie8moonproj7browser4host6string(x)}px)`;
  _M0FP46vectie8moonproj7browser4host3put(_tmp$3, "transform", _p$9);
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(indicator, "style");
  const _p$10 = "1";
  _M0FP46vectie8moonproj7browser4host3put(_tmp$4, "opacity", _p$10);
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(nav, "dataset");
  const _p$11 = "true";
  _M0FP46vectie8moonproj7browser4host3put(_tmp$5, "indicatorReady", _p$11);
  return _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser18company__workspace17work__transitions(previous, job) {
  const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(previous);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
    return _M0FP46vectie8moonproj7browser4host8sequence([]);
  }
  const events = _M0FP46vectie8moonproj7browser4host8sequence([]);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(job, "decision"), () => {
    const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(previous, "decision"), _M0FP46vectie8moonproj7browser4host4prop(job, "decision"));
    return _p$3;
  }))) {
    const _p$3 = "decision";
    _M0FP46vectie8moonproj7browser4host4call(events, "push", [_M0FP46vectie8moonproj7browser4host8sequence([_p$3, _M0FP46vectie8moonproj7browser4host4prop(job, "command")])]);
  }
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4prop(job, "members"));
  const _bind$4 = _bind$3.length;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const element_2494 = _bind$3[_];
      _L: {
        const command = _M0FP46vectie8moonproj7browser4host3opt(element_2494, "0");
        const done = _M0FP46vectie8moonproj7browser4host3opt(element_2494, "1");
        const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(command);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
          break _L;
        }
        const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(done);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$4, () => {
          const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(previous, "members"), "has", [command]));
          return _p$5;
        }))) {
          const _p$5 = "assigned";
          _M0FP46vectie8moonproj7browser4host4call(events, "push", [_M0FP46vectie8moonproj7browser4host8sequence([_p$5, command])]);
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(done, () => {
          const _p$5 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(previous, "members"), "get", [command]), false);
          return _p$5;
        }))) {
          const _p$5 = "returned";
          _M0FP46vectie8moonproj7browser4host4call(events, "push", [_M0FP46vectie8moonproj7browser4host8sequence([_p$5, command])]);
        }
        break _L;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(job, "command"), () => {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(job, "report");
    const _p$3 = "DELIVERY-";
    const _p$4 = _M0FP46vectie8moonproj7browser4host4same(_tmp$3, _M0FP46vectie8moonproj7browser4host7combine(_p$3, _M0FP46vectie8moonproj7browser4host4prop(job, "command")));
    return _p$4;
  }), () => {
    const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(previous, "report"), _M0FP46vectie8moonproj7browser4host4prop(job, "report"));
    return _p$3;
  }))) {
    const _p$3 = "integrated";
    _M0FP46vectie8moonproj7browser4host4call(events, "push", [_M0FP46vectie8moonproj7browser4host8sequence([_p$3, _M0FP46vectie8moonproj7browser4host4prop(job, "command")])]);
  }
  return events;
}
function _M0FP46vectie8moonproj7browser18company__workspace12job__changes(before, now) {
  const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(before);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$2, () => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(now, "stage");
    const _p$3 = "unknown";
    const _p$4 = _M0FP46vectie8moonproj7browser4host4same(_tmp$2, _p$3);
    return _p$4;
  }))) {
    return _M0FP46vectie8moonproj7browser4host8sequence([]);
  }
  const changes = _M0FP46vectie8moonproj7browser4host8sequence([]);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(now, "receipt"), () => {
    const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(before, "receipt"), _M0FP46vectie8moonproj7browser4host4prop(now, "receipt"));
    return _p$3;
  }))) {
    const _p$3 = "目标已采纳";
    _M0FP46vectie8moonproj7browser4host4call(changes, "push", [_p$3]);
  }
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(now, "report"), () => {
    const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(before, "report"), _M0FP46vectie8moonproj7browser4host4prop(now, "report"));
    return _p$3;
  }))) {
    const _p$3 = "新交付版";
    _M0FP46vectie8moonproj7browser4host4call(changes, "push", [_p$3]);
  }
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(now, "command"), () => {
    const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(before, "command"), _M0FP46vectie8moonproj7browser4host4prop(now, "command"));
    return _p$3;
  }))) {
    const prior = _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Map"), [_M0FP46vectie8moonproj7browser4host4prop(before, "members")]);
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(now, "members");
    const _p$3 = (arg_0) => {
      const id = _M0FP46vectie8moonproj7browser4host3opt(arg_0, "0");
      const done = _M0FP46vectie8moonproj7browser4host3opt(arg_0, "1");
      return _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(id, () => done), () => {
        const _p$4 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4call(prior, "get", [id]), false);
        return _p$4;
      });
    };
    const count = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$2, "filter", [_p$3]), "length");
    if (_M0FP46vectie8moonproj7browser4host6truthy(count)) {
      const _p$4 = " 位专员交回";
      _M0FP46vectie8moonproj7browser4host4call(changes, "push", [_M0FP46vectie8moonproj7browser4host7combine(count, _p$4)]);
    }
  }
  const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(now, "stage"), _M0FP46vectie8moonproj7browser4host4prop(before, "stage"));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_p$3, () => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(before, "stage");
    const _p$4 = "unknown";
    const _p$5 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$2, _p$4);
    return _p$5;
  }), () => {
    const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(changes, "length"));
    return _p$4;
  }))) {
    _M0FP46vectie8moonproj7browser4host4call(changes, "push", [_M0FP46vectie8moonproj7browser4host4prop(now, "label")]);
  }
  return changes;
}
function _M0FP46vectie8moonproj7browser18company__workspace9seen__key(actor, project, id) {
  const _p$2 = "moonproj.seen.1:";
  return _M0FP46vectie8moonproj7browser4host7combine(_p$2, _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [_M0FP46vectie8moonproj7browser4host8sequence([actor, project, id])]));
}
function _M0FP46vectie8moonproj7browser18company__workspace13show__changes(root, board, jobs, state) {
  const _p$2 = ".workspace-changes";
  const host = _M0FP46vectie8moonproj7browser4host4call(board, "querySelector", [_p$2]);
  const actor = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "actor");
  const project = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(board, "dataset"), "projectId");
  const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(host);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
    return _M0FP46vectie8moonproj7browser4host5undef();
  }
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(board, "dataset"), "ready");
  const _p$4 = (j) => {
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(j, "id");
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(j, "command");
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(j, "report");
    const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(j, "receipt");
    const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(j, "node"), "dataset"), "stage");
    const _p$5 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "from", [_M0FP46vectie8moonproj7browser4host4prop(j, "members")]);
    return _M0FP46vectie8moonproj7browser4host8sequence([_tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$5]))]);
  };
  const signature = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "stringify", [_M0FP46vectie8moonproj7browser4host8sequence([actor, project, _tmp$3, _M0FP46vectie8moonproj7browser4host4call(jobs, "map", [_p$4])])]);
  const _p$5 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(state, "history"), signature);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$5, () => {
    const _p$6 = _M0FP46vectie8moonproj7browser4host4same(host, _M0FP46vectie8moonproj7browser4host4prop(state, "host"));
    return _p$6;
  }))) {
    return _M0FP46vectie8moonproj7browser4host5undef();
  }
  _M0FP46vectie8moonproj7browser4host3put(state, "history", signature);
  _M0FP46vectie8moonproj7browser4host3put(state, "host", host);
  const view = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(host, "shadowRoot"), () => {
    const _p$6 = "open";
    return _M0FP46vectie8moonproj7browser4host4call(host, "attachShadow", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "mode", _1: _p$6 }], 1))]);
  });
  const updates = _M0FP46vectie8moonproj7browser4host8sequence([]);
  _M0FP46vectie8moonproj7browser4host3put(state, "unread", _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Map"), []));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(actor, () => project), () => {
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(board, "dataset"), "ready");
    const _p$6 = "true";
    const _p$7 = _M0FP46vectie8moonproj7browser4host4same(_tmp$4, _p$6);
    return _p$7;
  }))) {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(jobs);
    const _bind$4 = _bind$3.length;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$4) {
        const job = _bind$3[_];
        _L: {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(job, "node"), "dataset"), "stage");
          const _p$6 = "unknown";
          const _p$7 = _M0FP46vectie8moonproj7browser4host4same(_tmp$5, _p$6);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$7)) {
            break _L;
          }
          const key = _M0FP46vectie8moonproj7browser18company__workspace9seen__key(actor, project, _M0FP46vectie8moonproj7browser4host4prop(job, "id"));
          const _tmp$6 = { _0: "stage", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(job, "node"), "dataset"), "stage") };
          const _tmp$7 = { _0: "command", _1: _M0FP46vectie8moonproj7browser4host4prop(job, "command") };
          const _tmp$8 = { _0: "report", _1: _M0FP46vectie8moonproj7browser4host4prop(job, "report") };
          const _tmp$9 = { _0: "receipt", _1: _M0FP46vectie8moonproj7browser4host4prop(job, "receipt") };
          const _p$8 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "from", [_M0FP46vectie8moonproj7browser4host4prop(job, "members")]);
          const _tmp$10 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$8]));
          const _p$9 = (arg_0) => {
            const id = _M0FP46vectie8moonproj7browser4host3opt(arg_0, "0");
            return _M0FP46vectie8moonproj7browser4host11then__value(id, () => {
              const _p$10 = !_M0FP46vectie8moonproj7browser4host4same(id, _M0FP46vectie8moonproj7browser4host4prop(job, "command"));
              return _p$10;
            });
          };
          const now = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, _tmp$8, _tmp$9, { _0: "members", _1: _M0FP46vectie8moonproj7browser4host4call(_tmp$10, "filter", [_p$9]) }], 5));
          const attempted = _M0FP46vectie8moonproj7browser4host15wrap__exception(() => {
            const before = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "parse", [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("localStorage"), "getItem", [key])]);
            const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(job, "node");
            const _p$10 = ".job-status";
            const label = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$11, "querySelector", [_p$10]), "textContent");
            const changes = _M0FP46vectie8moonproj7browser18company__workspace12job__changes(before, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), now, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "label", _1: label }], 1))]));
            const _p$11 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(changes, "length"));
            if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$11, () => {
              const _p$12 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [before]), _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [now]));
              return _p$12;
            }))) {
              _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("localStorage"), "setItem", [key, _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [now])]);
            }
            if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(changes, "length"))) {
              _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state, "unread"), "set", [_M0FP46vectie8moonproj7browser4host4prop(job, "id"), _M0FP46vectie8moonproj7browser4host8sequence([key, _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [now])])]);
              const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(job, "node");
              const _p$12 = "、";
              _M0FP46vectie8moonproj7browser4host4call(updates, "push", [_M0FP46vectie8moonproj7browser4host8sequence([_tmp$12, _M0FP46vectie8moonproj7browser4host4call(changes, "join", [_p$12])])]);
            }
            return _M0FP46vectie8moonproj7browser4host11fallthrough;
          });
          if (attempted.$tag === 1) {
            const _Ok = attempted;
            const _value = _Ok._0;
            if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
              return _value;
            }
          }
          break _L;
        }
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  _M0FP46vectie8moonproj7browser4host4call(view, "replaceChildren", []);
  const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(updates, "length"));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$6)) {
    return _M0FP46vectie8moonproj7browser4host5undef();
  }
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("document");
  const _p$7 = "style";
  const style = _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "createElement", [_p$7]);
  const _p$8 = "details{margin-block:12px;color:var(--ink);font-size:14px}summary{cursor:pointer}button{display:block;text-align:left;overflow-wrap:anywhere;padding:6px 0;background:none;border:0;color:var(--accent);cursor:pointer;font:inherit}button:hover{text-decoration:underline}";
  _M0FP46vectie8moonproj7browser4host3put(style, "textContent", _p$8);
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("document");
  const _p$9 = "details";
  const list = _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "createElement", [_p$9]);
  const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("document");
  const _p$10 = "summary";
  const title = _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "createElement", [_p$10]);
  const _p$11 = "自上次查看以来 · ";
  const _tmp$7 = _M0FP46vectie8moonproj7browser4host7combine(_p$11, _M0FP46vectie8moonproj7browser4host4prop(updates, "length"));
  const _p$12 = " 项变化";
  _M0FP46vectie8moonproj7browser4host3put(title, "textContent", _M0FP46vectie8moonproj7browser4host7combine(_tmp$7, _p$12));
  _M0FP46vectie8moonproj7browser4host3put(list, "open", false);
  _M0FP46vectie8moonproj7browser4host4call(list, "append", [title]);
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(updates);
  const _bind$4 = _bind$3.length;
  let _tmp$8 = 0;
  while (true) {
    const _ = _tmp$8;
    if (_ < _bind$4) {
      const element_5955 = _bind$3[_];
      const node = _M0FP46vectie8moonproj7browser4host3opt(element_5955, "0");
      const label = _M0FP46vectie8moonproj7browser4host3opt(element_5955, "1");
      const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("document");
      const _p$13 = "button";
      const item = _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "createElement", [_p$13]);
      const _p$14 = "button";
      _M0FP46vectie8moonproj7browser4host3put(item, "type", _p$14);
      const _p$15 = "h3";
      const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(node, "querySelector", [_p$15]), "textContent");
      const _p$16 = " · ";
      _M0FP46vectie8moonproj7browser4host3put(item, "textContent", _M0FP46vectie8moonproj7browser4host7combine(_M0FP46vectie8moonproj7browser4host7combine(_tmp$10, _p$16), label));
      const id = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(node, "dataset"), "jobId");
      const _p$17 = () => {
        const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
        const _p$18 = ".flow-job";
        const _p$19 = _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "from", [_M0FP46vectie8moonproj7browser4host4call(board, "querySelectorAll", [_p$18])]);
        const _tmp$12 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$19]));
        const _p$20 = (n) => {
          const _p$21 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(n, "dataset"), "jobId"), id);
          return _p$21;
        };
        return _M0FP46vectie8moonproj7browser4host16optional__method(_M0FP46vectie8moonproj7browser4host4call(_tmp$12, "find", [_p$20]), "click", []);
      };
      _M0FP46vectie8moonproj7browser4host3put(item, "onclick", _p$17);
      _M0FP46vectie8moonproj7browser4host4call(list, "append", [item]);
      _tmp$8 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0FP46vectie8moonproj7browser4host4call(view, "append", [style, list]);
  return _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser18company__workspace11draw__wires(root, state, board, hover) {
  const _p$2 = ".flow-wires";
  const host = _M0FP46vectie8moonproj7browser4host4call(board, "querySelector", [_p$2]);
  const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(board);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$3, () => {
    const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(host);
    return _p$4;
  }), () => {
    const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(board, "getClientRects", []), "length"));
    return _p$4;
  }))) {
    return _M0FP46vectie8moonproj7browser4host5undef();
  }
  const box = _M0FP46vectie8moonproj7browser4host4call(board, "getBoundingClientRect", []);
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
  const _p$4 = ".flow-job";
  const _p$5 = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "from", [_M0FP46vectie8moonproj7browser4host4call(board, "querySelectorAll", [_p$4])]);
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$5]));
  const _p$6 = (node) => {
    const _tmp$4 = { _0: "node", _1: node };
    const _p$7 = ".work-chain";
    const _tmp$5 = { _0: "rect", _1: _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(node, "closest", [_p$7]), "getBoundingClientRect", []) };
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("Map");
    const _tmp$7 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
    const _p$8 = ".work-chain";
    const _tmp$8 = _M0FP46vectie8moonproj7browser4host4call(node, "closest", [_p$8]);
    const _p$9 = "[data-assignment]";
    const _p$10 = _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "from", [_M0FP46vectie8moonproj7browser4host4call(_tmp$8, "querySelectorAll", [_p$9])]);
    const _tmp$9 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$10]));
    const _p$11 = (row) => {
      const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(row, "dataset"), "assignment");
      const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(row, "dataset"), "completed");
      const _p$12 = "true";
      const _p$13 = _M0FP46vectie8moonproj7browser4host4same(_tmp$11, _p$12);
      return _M0FP46vectie8moonproj7browser4host8sequence([_tmp$10, _p$13]);
    };
    const _tmp$10 = { _0: "members", _1: _M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_M0FP46vectie8moonproj7browser4host4call(_tmp$9, "map", [_p$11])]) };
    const _tmp$11 = { _0: "command", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(node, "dataset"), "command") };
    const _tmp$12 = { _0: "decision", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(node, "dataset"), "decision") };
    const _tmp$13 = { _0: "report", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(node, "dataset"), "report") };
    const _tmp$14 = { _0: "id", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(node, "dataset"), "jobId") };
    const _tmp$15 = { _0: "parent", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(node, "dataset"), "parent") };
    const _tmp$16 = { _0: "receipt", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(node, "dataset"), "receipt") };
    const _tmp$17 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(node, "dataset"), "stageSpotlight");
    const _p$12 = "true";
    const _p$13 = _M0FP46vectie8moonproj7browser4host4same(_tmp$17, _p$12);
    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, { _0: "spotlight", _1: _p$13 }], 10));
  };
  const jobs = _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "map", [_p$6]);
  _M0FP46vectie8moonproj7browser18company__workspace13show__changes(root, board, jobs, state);
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Map");
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
  const _p$7 = ".flow-goal";
  const _p$8 = _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "from", [_M0FP46vectie8moonproj7browser4host4call(board, "querySelectorAll", [_p$7])]);
  const _tmp$6 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$8]));
  const _p$9 = (node) => _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(node, "dataset"), "goalId"), _M0FP46vectie8moonproj7browser4host4call(node, "getBoundingClientRect", [])]);
  const goals = _M0FP46vectie8moonproj7browser4host4make(_tmp$4, [_M0FP46vectie8moonproj7browser4host4call(_tmp$6, "map", [_p$9])]);
  const _p$10 = ".office-agent-row[aria-pressed=\"true\"]";
  const _tmp$7 = _M0FP46vectie8moonproj7browser4host4call(board, "querySelector", [_p$10]);
  const _p$11 = ".work-chain";
  const active_id = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host16optional__method(_tmp$7, "closest", [_p$11]), "dataset"), "chain"), () => hover), () => {
    const _p$12 = (j) => _M0FP46vectie8moonproj7browser4host4prop(j, "spotlight");
    return _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4call(jobs, "find", [_p$12]), "id");
  }), () => {
    const _p$12 = "";
    return _p$12;
  });
  const _p$12 = (job) => {
    const goal = _M0FP46vectie8moonproj7browser4host4call(goals, "get", [_M0FP46vectie8moonproj7browser4host4prop(job, "parent")]);
    const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(job, "node");
    const _p$13 = ".work-chain";
    const chain = _M0FP46vectie8moonproj7browser4host4call(_tmp$8, "closest", [_p$13]);
    const _p$14 = "data-highlight";
    const _p$15 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(job, "id"), active_id);
    _M0FP46vectie8moonproj7browser4host4call(chain, "toggleAttribute", [_p$14, _p$15]);
    const _p$16 = !_M0FP46vectie8moonproj7browser4host6truthy(goal);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$16, () => {
      const _p$17 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(job, "rect"), "width"));
      return _p$17;
    }), () => {
      const _p$17 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(job, "rect"), "top")) - _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(goal, "bottom")) > 64;
      return _p$17;
    }))) {
      return _M0FP46vectie8moonproj7browser4host8sequence([]);
    }
    const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(job, "rect"), "left");
    const _p$17 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(job, "rect"), "width")) / 2;
    const _p$18 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host7combine(_tmp$9, _p$17)) - _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(box, "left"));
    const x1 = _p$18;
    const _p$19 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(job, "rect"), "top")) - _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(box, "top"));
    const y1 = _p$19;
    const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(goal, "left");
    const _p$20 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(goal, "width")) / 2;
    const _p$21 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host7combine(_tmp$10, _p$20)) - _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(box, "left"));
    const x2 = _p$21;
    const _p$22 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(goal, "bottom")) - _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(box, "top"));
    const y2 = _p$22;
    const _p$23 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host7combine(y1, y2)) / 2;
    const middle = _p$23;
    const _p$24 = !_M0FP46vectie8moonproj7browser4host6truthy(active_id);
    const focused = _M0FP46vectie8moonproj7browser4host8fallback(_p$24, () => {
      const _p$25 = _M0FP46vectie8moonproj7browser4host4same(active_id, _M0FP46vectie8moonproj7browser4host4prop(job, "id"));
      return _p$25;
    });
    const _p$25 = _M0FP46vectie8moonproj7browser4host4same(active_id, _M0FP46vectie8moonproj7browser4host4prop(job, "id"));
    const emphasized = _p$25;
    const _tmp$11 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$12 = { _0: "focused", _1: focused };
    const _tmp$13 = { _0: "emphasized", _1: emphasized };
    const _p$26 = `M ${_M0FP46vectie8moonproj7browser4host6string(x1)} ${_M0FP46vectie8moonproj7browser4host6string(y1)} C ${_M0FP46vectie8moonproj7browser4host6string(x1)} ${_M0FP46vectie8moonproj7browser4host6string(middle)}, ${_M0FP46vectie8moonproj7browser4host6string(x2)} ${_M0FP46vectie8moonproj7browser4host6string(middle)}, ${_M0FP46vectie8moonproj7browser4host6string(x2)} ${_M0FP46vectie8moonproj7browser4host6string(y2)}`;
    return _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host5merge([_tmp$11, job, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, { _0: "path", _1: _p$26 }], 3))])]);
  };
  const lines = _M0FP46vectie8moonproj7browser4host4call(jobs, "flatMap", [_p$12]);
  const changed = _M0FP46vectie8moonproj7browser18company__workspace23new__delivery__receipts(_M0FP46vectie8moonproj7browser4host4prop(state, "receipts"), jobs);
  const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("Map");
  const _p$13 = (job) => _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host4prop(job, "id"), _M0FP46vectie8moonproj7browser4host4prop(job, "receipt")]);
  _M0FP46vectie8moonproj7browser4host3put(state, "receipts", _M0FP46vectie8moonproj7browser4host4make(_tmp$8, [_M0FP46vectie8moonproj7browser4host4call(jobs, "map", [_p$13])]));
  const _p$14 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser18company__workspace7reduced(root));
  const live_motion = _p$14;
  if (_M0FP46vectie8moonproj7browser4host6truthy(live_motion)) {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(jobs);
    const _bind$4 = _bind$3.length;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$4) {
        const job = _bind$3[_];
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser18company__workspace17work__transitions(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state, "jobs"), "get", [_M0FP46vectie8moonproj7browser4host4prop(job, "id")]), job));
        const _bind$6 = _bind$5.length;
        let _tmp$10 = 0;
        while (true) {
          const _$2 = _tmp$10;
          if (_$2 < _bind$6) {
            const element_8399 = _bind$5[_$2];
            const event = _M0FP46vectie8moonproj7browser4host3opt(element_8399, "0");
            const command = _M0FP46vectie8moonproj7browser4host3opt(element_8399, "1");
            const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
            const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(job, "node");
            const _p$15 = ".work-chain";
            const _tmp$13 = _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "closest", [_p$15]);
            const _p$16 = "[data-assignment]";
            const _p$17 = _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "from", [_M0FP46vectie8moonproj7browser4host4call(_tmp$13, "querySelectorAll", [_p$16])]);
            const _tmp$14 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$17]));
            const _p$18 = (row) => {
              const _p$19 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(row, "dataset"), "assignment"), command);
              return _p$19;
            };
            const member_value = _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "find", [_p$18]);
            let parts;
            const _p$19 = "integrated";
            const _p$20 = _M0FP46vectie8moonproj7browser4host4same(event, _p$19);
            if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$20, () => {
              const _p$21 = "decision";
              const _p$22 = _M0FP46vectie8moonproj7browser4host4same(event, _p$21);
              return _p$22;
            }))) {
              parts = _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host4prop(job, "node")]);
            } else {
              parts = _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host4prop(job, "node"), member_value]);
            }
            const _p$21 = "returned";
            const _p$22 = _M0FP46vectie8moonproj7browser4host4same(event, _p$21);
            if (_M0FP46vectie8moonproj7browser4host6truthy(_p$22)) {
              _M0FP46vectie8moonproj7browser4host4call(parts, "reverse", []);
            }
            const _p$23 = (part, i) => {
              const _p$24 = "var(--accent-soft)";
              const _tmp$15 = { _0: "backgroundColor", _1: _p$24 };
              const _p$25 = "translateY(-2px)";
              const _tmp$16 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, { _0: "transform", _1: _p$25 }], 2));
              const _p$26 = "translateY(0)";
              const _tmp$17 = _M0FP46vectie8moonproj7browser4host8sequence([_tmp$16, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "transform", _1: _p$26 }], 1))]);
              const _tmp$18 = { _0: "duration", _1: 620 };
              const _p$27 = _M0FP46vectie8moonproj7browser4host6number(i) * 150;
              const _tmp$19 = { _0: "delay", _1: _p$27 };
              const _p$28 = "cubic-bezier(.22,1,.36,1)";
              return _M0FP46vectie8moonproj7browser4host16optional__method(part, "animate", [_tmp$17, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$18, _tmp$19, { _0: "easing", _1: _p$28 }], 3))]);
            };
            _M0FP46vectie8moonproj7browser4host4call(parts, "forEach", [_p$23]);
            _tmp$10 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("Map");
  const _p$15 = (job) => _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host4prop(job, "id"), job]);
  _M0FP46vectie8moonproj7browser4host3put(state, "jobs", _M0FP46vectie8moonproj7browser4host4make(_tmp$9, [_M0FP46vectie8moonproj7browser4host4call(jobs, "map", [_p$15])]));
  const _tmp$10 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
  const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(box, "width");
  const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(box, "height");
  const _p$16 = (line) => _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host4prop(line, "path"), _M0FP46vectie8moonproj7browser4host4prop(line, "receipt")]);
  const signature = _M0FP46vectie8moonproj7browser4host4call(_tmp$10, "stringify", [_M0FP46vectie8moonproj7browser4host8sequence([_tmp$11, _tmp$12, active_id, live_motion, _M0FP46vectie8moonproj7browser4host4call(lines, "map", [_p$16])])]);
  const _p$17 = !_M0FP46vectie8moonproj7browser4host4same(signature, _M0FP46vectie8moonproj7browser4host4prop(state, "wires"));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$17, () => {
    const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(host, "shadowRoot");
    const _p$18 = "svg";
    const _p$19 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host16optional__method(_tmp$13, "querySelector", [_p$18]));
    return _p$19;
  }))) {
    _M0FP46vectie8moonproj7browser4host3put(state, "wires", signature);
    const shadow = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(host, "shadowRoot"), () => {
      const _p$18 = "open";
      return _M0FP46vectie8moonproj7browser4host4call(host, "attachShadow", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "mode", _1: _p$18 }], 1))]);
    });
    const _p$18 = "svg";
    const _p$19 = "100%";
    const _tmp$13 = { _0: "width", _1: _p$19 };
    const _p$20 = "100%";
    const _tmp$14 = { _0: "height", _1: _p$20 };
    const _p$21 = `0 0 ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(box, "width"))} ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(box, "height"))}`;
    const _tmp$15 = { _0: "viewBox", _1: _p$21 };
    const _p$22 = "true";
    const canvas = _M0FP46vectie8moonproj7browser18company__workspace3svg(_p$18, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$14, _tmp$15, { _0: "aria-hidden", _1: _p$22 }], 4)));
    const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(canvas, "style");
    const _p$23 = "position:absolute;inset:0;overflow:visible;pointer-events:none;color:var(--ink-muted)";
    _M0FP46vectie8moonproj7browser4host3put(_tmp$16, "cssText", _p$23);
    const _p$24 = "defs";
    const defs = _M0FP46vectie8moonproj7browser18company__workspace3svg(_p$24, _M0FP46vectie8moonproj7browser4host5undef());
    const _p$25 = "marker";
    const _p$26 = "job-contribution-arrow";
    const _tmp$17 = { _0: "id", _1: _p$26 };
    const _tmp$18 = { _0: "markerWidth", _1: 7 };
    const _tmp$19 = { _0: "markerHeight", _1: 7 };
    const _tmp$20 = { _0: "refX", _1: 6 };
    const _tmp$21 = { _0: "refY", _1: 3.5 };
    const _p$27 = "auto";
    const arrow_value = _M0FP46vectie8moonproj7browser18company__workspace3svg(_p$25, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, _tmp$18, _tmp$19, _tmp$20, _tmp$21, { _0: "orient", _1: _p$27 }], 6)));
    const _p$28 = "path";
    const _p$29 = "M 0 0 L 6 3.5 L 0 7";
    const _tmp$22 = { _0: "d", _1: _p$29 };
    const _p$30 = "none";
    const _tmp$23 = { _0: "fill", _1: _p$30 };
    const _p$31 = "currentColor";
    _M0FP46vectie8moonproj7browser4host4call(arrow_value, "append", [_M0FP46vectie8moonproj7browser18company__workspace3svg(_p$28, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$22, _tmp$23, { _0: "stroke", _1: _p$31 }, { _0: "stroke-width", _1: 1.2 }], 4)))]);
    const _p$32 = "marker";
    const _p$33 = "job-contribution-arrow-active";
    const _tmp$24 = { _0: "id", _1: _p$33 };
    const _tmp$25 = { _0: "markerWidth", _1: 7 };
    const _tmp$26 = { _0: "markerHeight", _1: 7 };
    const _tmp$27 = { _0: "refX", _1: 6 };
    const _tmp$28 = { _0: "refY", _1: 3.5 };
    const _p$34 = "auto";
    const arrow_active = _M0FP46vectie8moonproj7browser18company__workspace3svg(_p$32, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$24, _tmp$25, _tmp$26, _tmp$27, _tmp$28, { _0: "orient", _1: _p$34 }], 6)));
    const _p$35 = "path";
    const _p$36 = "M 0 0 L 6 3.5 L 0 7";
    const _tmp$29 = { _0: "d", _1: _p$36 };
    const _p$37 = "none";
    const _tmp$30 = { _0: "fill", _1: _p$37 };
    const _p$38 = "var(--accent)";
    _M0FP46vectie8moonproj7browser4host4call(arrow_active, "append", [_M0FP46vectie8moonproj7browser18company__workspace3svg(_p$35, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$29, _tmp$30, { _0: "stroke", _1: _p$38 }, { _0: "stroke-width", _1: 1.4 }], 4)))]);
    _M0FP46vectie8moonproj7browser4host4call(defs, "append", [arrow_value, arrow_active]);
    _M0FP46vectie8moonproj7browser4host4call(canvas, "append", [defs]);
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(lines);
    const _bind$4 = _bind$3.length;
    let _tmp$31 = 0;
    while (true) {
      const _ = _tmp$31;
      if (_ < _bind$4) {
        const line = _bind$3[_];
        const _tmp$32 = { _0: "d", _1: _M0FP46vectie8moonproj7browser4host4prop(line, "path") };
        const _p$39 = "wire-path";
        const _tmp$33 = { _0: "class", _1: _p$39 };
        const _p$40 = "none";
        const _tmp$34 = { _0: "fill", _1: _p$40 };
        let _tmp$35;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(line, "emphasized"))) {
          const _p$41 = "var(--accent)";
          _tmp$35 = _p$41;
        } else {
          const _p$41 = "currentColor";
          _tmp$35 = _p$41;
        }
        const _tmp$36 = { _0: "stroke", _1: _tmp$35 };
        const _tmp$37 = { _0: "stroke-width", _1: _M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(line, "emphasized")) ? 2.1 : 1.4 };
        const _tmp$38 = { _0: "opacity", _1: _M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(line, "focused")) ? 1 : 0.28 };
        let _tmp$39;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(line, "receipt"))) {
          const _p$41 = "";
          _tmp$39 = _p$41;
        } else {
          const _p$41 = "4 5";
          _tmp$39 = _p$41;
        }
        const _tmp$40 = { _0: "stroke-dasharray", _1: _tmp$39 };
        let _tmp$41;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(line, "emphasized"))) {
          const _p$41 = "url(#job-contribution-arrow-active)";
          _tmp$41 = _p$41;
        } else {
          const _p$41 = "url(#job-contribution-arrow)";
          _tmp$41 = _p$41;
        }
        const attrs = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$32, _tmp$33, _tmp$34, _tmp$36, _tmp$37, _tmp$38, _tmp$40, { _0: "marker-end", _1: _tmp$41 }], 8));
        const _p$41 = "path";
        _M0FP46vectie8moonproj7browser4host4call(canvas, "append", [_M0FP46vectie8moonproj7browser18company__workspace3svg(_p$41, attrs)]);
        _tmp$31 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP46vectie8moonproj7browser4host4call(shadow, "replaceChildren", [canvas]);
  }
  if (_M0FP46vectie8moonproj7browser4host6truthy(live_motion)) {
    const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(host, "shadowRoot");
    const _p$18 = "svg";
    const canvas = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$13, "querySelector", [_p$18]);
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(changed, "slice", [0, 2]));
    const _bind$4 = _bind$3.length;
    let _tmp$14 = 0;
    while (true) {
      const _ = _tmp$14;
      if (_ < _bind$4) {
        const job = _bind$3[_];
        _L: {
          const _p$19 = (line) => {
            const _p$20 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(line, "id"), _M0FP46vectie8moonproj7browser4host4prop(job, "id"));
            return _p$20;
          };
          const line = _M0FP46vectie8moonproj7browser4host4call(lines, "find", [_p$19]);
          const _p$20 = !_M0FP46vectie8moonproj7browser4host6truthy(canvas);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$20, () => {
            const _p$21 = !_M0FP46vectie8moonproj7browser4host6truthy(line);
            return _p$21;
          }))) {
            break _L;
          }
          const _p$21 = "circle";
          const _tmp$15 = { _0: "r", _1: 4 };
          const _p$22 = "var(--accent)";
          const _tmp$16 = { _0: "fill", _1: _p$22 };
          const _p$23 = "true";
          const dot = _M0FP46vectie8moonproj7browser18company__workspace3svg(_p$21, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$16, { _0: "data-transfer", _1: _p$23 }], 3)));
          const _p$24 = "animateMotion";
          const _tmp$17 = { _0: "path", _1: _M0FP46vectie8moonproj7browser4host4prop(line, "path") };
          const _p$25 = "900ms";
          const _tmp$18 = { _0: "dur", _1: _p$25 };
          const _tmp$19 = { _0: "repeatCount", _1: 1 };
          const _p$26 = "freeze";
          const motion = _M0FP46vectie8moonproj7browser18company__workspace3svg(_p$24, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, _tmp$18, _tmp$19, { _0: "fill", _1: _p$26 }], 4)));
          _M0FP46vectie8moonproj7browser4host4call(dot, "append", [motion]);
          _M0FP46vectie8moonproj7browser4host4call(canvas, "append", [dot]);
          _M0FP46vectie8moonproj7browser4host16optional__method(motion, "beginElement", []);
          const _tmp$20 = _M0FP46vectie8moonproj7browser4host13global__value("setTimeout");
          const _p$27 = () => _M0FP46vectie8moonproj7browser4host4call(dot, "remove", []);
          _M0FP46vectie8moonproj7browser4host6invoke(_tmp$20, [_p$27, 1000]);
          break _L;
        }
        _tmp$14 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser18company__workspace6locateN16_2aasync__driverS1041(_state) {
  const _State_0 = _state;
  const current_value = _State_0._2;
  const output = _State_0._1;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _value = _Ok._0;
    if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
    }
  } else {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$2)) {
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$2 = "无法在此版唯一定位，请打开交回文件核对。";
        return _M0FP46vectie8moonproj7browser4host3put(output, "textContent", _p$2);
      });
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser18company__workspace6locateN16_2aasync__driverS1042(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const current_value = _State_0._4;
        const output = _State_0._3;
        const quote = _State_0._2;
        const filename = _State_0._1;
        const _cont_param = _State_0._0;
        const number_value = _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "number");
        const before = _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "before");
        const after = _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "after");
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
          return _p$2;
        });
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$3)) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("document");
          const _p$2 = "mark";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "createElement", [_p$2]);
        });
        let match_value;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          match_value = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(match_value, "textContent", quote));
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "第 ";
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host7combine(_p$2, number_value);
          let _tmp$5;
          const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
          const _p$3 = "\\.docx$";
          const _p$4 = "i";
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_p$3, _p$4]), "test", [filename]))) {
            const _p$5 = " 段";
            _tmp$5 = _p$5;
          } else {
            const _p$5 = " 行";
            _tmp$5 = _p$5;
          }
          const _tmp$7 = _M0FP46vectie8moonproj7browser4host7combine(_tmp$4, _tmp$5);
          const _p$5 = " · ";
          return _M0FP46vectie8moonproj7browser4host4call(output, "replaceChildren", [_M0FP46vectie8moonproj7browser4host7combine(_M0FP46vectie8moonproj7browser4host7combine(_tmp$7, _p$5), before), match_value, after]);
        });
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._8;
        const _cont = _State_1._7;
        const locate_passage = _State_1._6;
        const current_value$2 = _State_1._5;
        const output$2 = _State_1._4;
        const quote$2 = _State_1._3;
        const filename$2 = _State_1._2;
        const path = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const data = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "data");
        const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$2 = "/";
          return _M0FP46vectie8moonproj7browser4host6invoke(locate_passage, [filename$2, data, _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(path, "split", [_p$2]), "at", [-1]), quote$2]);
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP46vectie8moonproj7browser18company__workspace6locateN16_2aasync__driverS1042(new _M0DTP46vectie8moonproj7browser18company__workspace60_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2elocateL5StateS4788State__0(_cont_param$3, filename$2, quote$2, output$2, current_value$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser18company__workspace60_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2elocateL5StateS4788State__0(_payload, filename$2, quote$2, output$2, current_value$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const current_value$3 = _State_2._5;
        const output$3 = _State_2._4;
        const quote$3 = _State_2._3;
        const filename$3 = _State_2._2;
        const path$2 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const group_18466 = _M0FP46vectie8moonproj7browser4host3opt(_cont_param$3, "0");
        const locate_passage$2 = _M0FP46vectie8moonproj7browser4host4prop(group_18466, "locatePassage");
        const response = _M0FP46vectie8moonproj7browser4host3opt(_cont_param$3, "1");
        const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(response, "ok"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
          const _bind$8 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Error"), []));
          let _tmp$6;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$6 = _ok._0;
          } else {
            return _bind$8;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(response, "json", []), (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP46vectie8moonproj7browser18company__workspace6locateN16_2aasync__driverS1042(new _M0DTP46vectie8moonproj7browser18company__workspace60_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2elocateL5StateS4788State__1(_cont_param$4, path$2, filename$3, quote$3, output$3, current_value$3, locate_passage$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser18company__workspace60_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2elocateL5StateS4788State__1(_payload, path$2, filename$3, quote$3, output$3, current_value$3, locate_passage$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser18company__workspace6locate(button) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const group_17969 = _M0FP46vectie8moonproj7browser4host4prop(button, "dataset");
    const path = _M0FP46vectie8moonproj7browser4host4prop(group_17969, "passagePath");
    const filename = _M0FP46vectie8moonproj7browser4host4prop(group_17969, "filename");
    const quote = _M0FP46vectie8moonproj7browser4host4prop(group_17969, "quote");
    const result_value = _M0FP46vectie8moonproj7browser4host4prop(button, "nextElementSibling");
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(result_value);
      return _M0FP46vectie8moonproj7browser4host8fallback(_p$2, () => {
        const _p$3 = "/api/company/delivery/file/";
        const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(path, "startsWith", [_p$3]));
        return _p$4;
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
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
    }
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(result_value, "shadowRoot"), () => {
      const _p$2 = "open";
      return _M0FP46vectie8moonproj7browser4host4call(result_value, "attachShadow", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "mode", _1: _p$2 }], 1))]);
    }));
    let output;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      output = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(output, "host"), "dataset"), "sourcePath", path));
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(output, "host"), "dataset"), "sourceQuote", quote));
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    const _p$2 = () => _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(button, "isConnected"), () => {
      const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(button, "dataset"), "passagePath"), path);
      return _p$3;
    }), () => {
      const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(button, "dataset"), "quote"), quote);
      return _p$3;
    });
    const current_value = _p$2;
    const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _p$3 = "正在核对交回版…";
      return _M0FP46vectie8moonproj7browser4host3put(output, "textContent", _p$3);
    });
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _ok._0;
    } else {
      return _bind$7;
    }
    const _bind$8 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
      const _bind$9 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Promise"), "all", [_M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser18company__workspace13api__bindings, "load_0"), []), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("fetch"), [path])])]), (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP46vectie8moonproj7browser18company__workspace6locateN16_2aasync__driverS1042(new _M0DTP46vectie8moonproj7browser18company__workspace60_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2elocateL5StateS4788State__2(_cont_param, path, filename, quote, output, current_value, _cont$2, _err_cont$2));
          let _tmp$3;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$10;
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
        return _M0FP46vectie8moonproj7browser18company__workspace6locateN16_2aasync__driverS1042(new _M0DTP46vectie8moonproj7browser18company__workspace60_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2elocateL5StateS4788State__2(_payload, path, filename, quote, output, current_value, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$9 = _M0FP46vectie8moonproj7browser18company__workspace6locateN16_2aasync__driverS1041(new _M0DTP46vectie8moonproj7browser18company__workspace60_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2elocateL5StateS4748State__0(_cont_param, output, current_value));
        let _tmp$3;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$3 = _ok._0;
        } else {
          const _err$2 = _bind$9;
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
      return _M0FP46vectie8moonproj7browser18company__workspace6locateN16_2aasync__driverS1041(new _M0DTP46vectie8moonproj7browser18company__workspace60_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2elocateL5StateS4748State__0(_payload, output, current_value));
    }
  });
}
function _M0FP46vectie8moonproj7browser18company__workspace13read__archiveN16_2aasync__driverS1126(_state) {
  const _State_0 = _state;
  const current_value = _State_0._2;
  const view = _State_0._1;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _value = _Ok._0;
    if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
    }
  } else {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$2)) {
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$2 = "无法读取或核对这一版。请重新展开或下载原文件。";
        return _M0FP46vectie8moonproj7browser4host3put(view, "textContent", _p$2);
      });
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser18company__workspace13read__archiveN16_2aasync__driverS1127(_state) {
  if (_state.$tag === 0) {
    const _State_0 = _state;
    const draft = _State_0._3;
    const quote = _State_0._2;
    const host = _State_0._1;
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(draft, "value", quote));
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Event");
      const _p$2 = "input";
      return _M0FP46vectie8moonproj7browser4host4call(draft, "dispatchEvent", [_M0FP46vectie8moonproj7browser4host4make(_tmp$2, [_p$2, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    });
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("requestAnimationFrame");
      const _p$2 = () => {
        const _p$3 = ".job-app-window";
        const pane = _M0FP46vectie8moonproj7browser4host4call(host, "closest", [_p$3]);
        const _p$4 = "#founder-reply, #delivery-revision";
        const field = _M0FP46vectie8moonproj7browser4host16optional__method(pane, "querySelector", [_p$4]);
        const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(field);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$5)) {
          return _M0FP46vectie8moonproj7browser4host5undef();
        }
        const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(field, "getClientRects", []), "length"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$6)) {
          const _p$7 = ".job-app-panes button:nth-child(2)";
          _M0FP46vectie8moonproj7browser4host16optional__method(_M0FP46vectie8moonproj7browser4host4call(pane, "querySelector", [_p$7]), "click", []);
        }
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("requestAnimationFrame");
        const _p$7 = () => {
          _M0FP46vectie8moonproj7browser4host4call(field, "focus", []);
          const _p$8 = "center";
          _M0FP46vectie8moonproj7browser4host4call(field, "scrollIntoView", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$8 }], 1))]);
          return _M0FP46vectie8moonproj7browser4host5undef();
        };
        _M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$7]);
        return _M0FP46vectie8moonproj7browser4host5undef();
      };
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [_p$2]);
    });
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
  } else {
    const _State_1 = _state;
    const note = _State_1._2;
    const body = _State_1._1;
    const _cont_param = _State_1._0;
    if (_cont_param.$tag === 1) {
      const _Ok = _cont_param;
      const _value = _Ok._0;
      if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
      }
    } else {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(body, "focus", []));
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$2 = "未能复制，请手动复制选中文字。";
        return _M0FP46vectie8moonproj7browser4host3put(note, "textContent", _p$2);
      });
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
  }
}
function _M0FP46vectie8moonproj7browser18company__workspace13read__archiveN16_2aasync__driverS1128(_state) {
  const _State_0 = _state;
  const note = _State_0._1;
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
    const _p$2 = "已复制选段与出处。";
    return _M0FP46vectie8moonproj7browser4host3put(note, "textContent", _p$2);
  });
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
}
function _M0FP46vectie8moonproj7browser18company__workspace13read__archiveN16_2aasync__driverS1129(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const current_value = _State_0._5;
        const view = _State_0._4;
        const version = _State_0._3;
        const filename = _State_0._2;
        const host = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
          return _p$2;
        });
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$3)) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("document");
          const _p$2 = "style";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "createElement", [_p$2]);
        });
        let style;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          style = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "textarea{box-sizing:border-box;display:block;width:100%;min-height:clamp(180px,40vh,560px);resize:vertical;border:1px solid var(--line);background:var(--paper);color:var(--ink);font:15px/1.8 system-ui;padding:1em}button{background:var(--accent);color:var(--paper);border:0;border-radius:6px;padding:8px 12px;cursor:pointer;margin:8px 0}small{display:block;color:var(--ink-soft)}";
          return _M0FP46vectie8moonproj7browser4host3put(style, "textContent", _p$2);
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("document");
          const _p$2 = "textarea";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "createElement", [_p$2]);
        });
        let body;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          body = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(body, "readOnly", true));
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "\n";
          return _M0FP46vectie8moonproj7browser4host3put(body, "value", _M0FP46vectie8moonproj7browser4host4call(_cont_param, "join", [_p$2]));
        });
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "aria-label";
          const _p$3 = " · 只读正文";
          return _M0FP46vectie8moonproj7browser4host4call(body, "setAttribute", [_p$2, _M0FP46vectie8moonproj7browser4host7combine(filename, _p$3)]);
        });
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("document");
          const _p$2 = "button";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "createElement", [_p$2]);
        });
        let action;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          action = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("document");
          const _p$2 = "small";
          return _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "createElement", [_p$2]);
        });
        let note;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          note = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "button";
          return _M0FP46vectie8moonproj7browser4host3put(action, "type", _p$2);
        });
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          let _tmp$4;
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(host, "nextElementSibling"))) {
            const _p$2 = "选段写入反馈";
            _tmp$4 = _p$2;
          } else {
            const _p$2 = "复制选段与出处";
            _tmp$4 = _p$2;
          }
          return _M0FP46vectie8moonproj7browser4host3put(action, "textContent", _tmp$4);
        });
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "role";
          const _p$3 = "status";
          return _M0FP46vectie8moonproj7browser4host4call(note, "setAttribute", [_p$2, _p$3]);
        });
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "只读正文 · 选中文字可引用";
          return _M0FP46vectie8moonproj7browser4host3put(note, "textContent", _p$2);
        });
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _p$2 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
          const _bind$16 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(current_value, []));
            return _p$3;
          });
          let _tmp$4;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _tmp$4 = _ok._0;
          } else {
            return _bind$16;
          }
          if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$4)) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
          }
          const _bind$17 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(body, "value"), "slice", [_M0FP46vectie8moonproj7browser4host4prop(body, "selectionStart"), _M0FP46vectie8moonproj7browser4host4prop(body, "selectionEnd")]));
          let selection;
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            selection = _ok._0;
          } else {
            return _bind$17;
          }
          const _bind$18 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(selection, "trim", []));
            return _p$3;
          });
          let _tmp$5;
          if (_bind$18.$tag === 1) {
            const _ok = _bind$18;
            _tmp$5 = _ok._0;
          } else {
            return _bind$18;
          }
          if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$5)) {
            const _bind$19 = _M0FP46vectie8moonproj7browser4host7checked(() => {
              const _p$3 = "请先在正文中选一段文字。";
              return _M0FP46vectie8moonproj7browser4host3put(note, "textContent", _p$3);
            });
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _ok._0;
            } else {
              return _bind$19;
            }
            const _bind$20 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(body, "focus", []));
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _ok._0;
            } else {
              return _bind$20;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
          }
          const _bind$19 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _tmp$6 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(body, "value"), "slice", [0, _M0FP46vectie8moonproj7browser4host4prop(body, "selectionStart")]);
            const _p$3 = "\n";
            return _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$6, "split", [_p$3]), "length");
          });
          let index;
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            index = _ok._0;
          } else {
            return _bind$19;
          }
          const _bind$20 = _M0FP46vectie8moonproj7browser4host7checked(() => {
            const _p$3 = "\n";
            const _tmp$6 = _M0FP46vectie8moonproj7browser4host7combine(_p$3, filename);
            const _p$4 = " · ";
            const _tmp$7 = _M0FP46vectie8moonproj7browser4host7combine(_M0FP46vectie8moonproj7browser4host7combine(_tmp$6, _p$4), version);
            const _p$5 = " · 第 ";
            const _tmp$8 = _M0FP46vectie8moonproj7browser4host7combine(_M0FP46vectie8moonproj7browser4host7combine(_tmp$7, _p$5), index);
            let _tmp$9;
            const _tmp$10 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
            const _p$6 = "\\.docx$";
            const _p$7 = "i";
            if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$10, [_p$6, _p$7]), "test", [filename]))) {
              const _p$8 = " 段";
              _tmp$9 = _p$8;
            } else {
              const _p$8 = " 行";
              _tmp$9 = _p$8;
            }
            const _tmp$11 = _M0FP46vectie8moonproj7browser4host7combine(_tmp$8, _tmp$9);
            const _p$8 = "起：「";
            const _tmp$12 = _M0FP46vectie8moonproj7browser4host7combine(_M0FP46vectie8moonproj7browser4host7combine(_tmp$11, _p$8), selection);
            const _p$9 = "」\n";
            return _M0FP46vectie8moonproj7browser4host7combine(_tmp$12, _p$9);
          });
          let quote;
          if (_bind$20.$tag === 1) {
            const _ok = _bind$20;
            quote = _ok._0;
          } else {
            return _bind$20;
          }
          const draft = _M0FP46vectie8moonproj7browser4host4prop(host, "nextElementSibling");
          const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(draft);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
            const _bind$21 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
              const _bind$22 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("navigator"), "clipboard"), "writeText", [quote]), (_cont_param$2) => {
                let _err;
                _L$2: {
                  const _bind$23 = _M0FP46vectie8moonproj7browser18company__workspace13read__archiveN16_2aasync__driverS1128(new _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5578State__0(_cont_param$2, note));
                  let _tmp$6;
                  if (_bind$23.$tag === 1) {
                    const _ok = _bind$23;
                    _tmp$6 = _ok._0;
                  } else {
                    const _err$2 = _bind$23;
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
              if (_bind$22.$tag === 1) {
                const _ok = _bind$22;
                _tmp$6 = _ok._0;
              } else {
                return _bind$22;
              }
              const _tmp$7 = _tmp$6;
              if (_tmp$7.$tag === 1) {
                const _Some = _tmp$7;
                const _payload = _Some._0;
                return _M0FP46vectie8moonproj7browser18company__workspace13read__archiveN16_2aasync__driverS1128(new _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5578State__0(_payload, note));
              } else {
                return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
              }
            }, (_cont_param$2) => {
              let _err;
              _L$2: {
                const _bind$22 = _M0FP46vectie8moonproj7browser18company__workspace13read__archiveN16_2aasync__driverS1127(new _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5528State__1(_cont_param$2, body, note));
                let _tmp$6;
                if (_bind$22.$tag === 1) {
                  const _ok = _bind$22;
                  _tmp$6 = _ok._0;
                } else {
                  const _err$2 = _bind$22;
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
            let _bind$22;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _bind$22 = _ok._0;
            } else {
              return _bind$21;
            }
            if (_bind$22 === undefined) {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            } else {
              const _Some = _bind$22;
              const _payload = _Some;
              return _M0FP46vectie8moonproj7browser18company__workspace13read__archiveN16_2aasync__driverS1127(new _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5528State__1(_payload, body, note));
            }
          } else {
            return _M0FP46vectie8moonproj7browser18company__workspace13read__archiveN16_2aasync__driverS1127(new _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5528State__0(undefined, host, quote, draft));
          }
        });
        _M0FP46vectie8moonproj7browser4host3put(action, "onclick", _p$2);
        const _bind$16 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(view, "replaceChildren", [style, body, action, note]));
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._9;
        const _cont = _State_1._8;
        const archive_lines = _State_1._7;
        const current_value$2 = _State_1._6;
        const view$2 = _State_1._5;
        const version$2 = _State_1._4;
        const filename$2 = _State_1._3;
        const path = _State_1._2;
        const host$2 = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const data = _M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "data");
        const _bind$17 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$3 = "/";
          return _M0FP46vectie8moonproj7browser4host6invoke(archive_lines, [filename$2, data, _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(path, "split", [_p$3]), "at", [-1])]);
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$18 = _M0FP46vectie8moonproj7browser18company__workspace13read__archiveN16_2aasync__driverS1129(new _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5458State__0(_cont_param$3, host$2, filename$2, version$2, view$2, current_value$2));
            let _tmp$4;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _tmp$4 = _ok._0;
            } else {
              const _err$2 = _bind$18;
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
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$4 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$5 = _tmp$4;
        if (_tmp$5.$tag === 1) {
          const _Some = _tmp$5;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5458State__0(_payload, host$2, filename$2, version$2, view$2, current_value$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const current_value$3 = _State_2._6;
        const view$3 = _State_2._5;
        const version$3 = _State_2._4;
        const filename$3 = _State_2._3;
        const path$2 = _State_2._2;
        const host$3 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const group_20770 = _M0FP46vectie8moonproj7browser4host3opt(_cont_param$3, "0");
        const archive_lines$2 = _M0FP46vectie8moonproj7browser4host4prop(group_20770, "archiveLines");
        const response = _M0FP46vectie8moonproj7browser4host3opt(_cont_param$3, "1");
        const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(response, "ok"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
          const _bind$18 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Error"), []));
          let _tmp$6;
          if (_bind$18.$tag === 1) {
            const _ok = _bind$18;
            _tmp$6 = _ok._0;
          } else {
            return _bind$18;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
        }
        const _bind$18 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(response, "json", []), (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$19 = _M0FP46vectie8moonproj7browser18company__workspace13read__archiveN16_2aasync__driverS1129(new _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5458State__1(_cont_param$4, host$3, path$2, filename$3, version$3, view$3, current_value$3, archive_lines$2, _cont$2, _err_cont$2));
            let _tmp$6;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$6 = _ok._0;
            } else {
              const _err$2 = _bind$19;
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
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$6 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$7 = _tmp$6;
        if (_tmp$7.$tag === 1) {
          const _Some = _tmp$7;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5458State__1(_payload, host$3, path$2, filename$3, version$3, view$3, current_value$3, archive_lines$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser18company__workspace13read__archive(host) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const group_20405 = _M0FP46vectie8moonproj7browser4host4prop(host, "dataset");
    const path = _M0FP46vectie8moonproj7browser4host4prop(group_20405, "archivePath");
    const filename = _M0FP46vectie8moonproj7browser4host4prop(group_20405, "filename");
    const version = _M0FP46vectie8moonproj7browser4host4prop(group_20405, "version");
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(host, "shadowRoot"), () => {
      const _p$2 = "open";
      return _M0FP46vectie8moonproj7browser4host4call(host, "attachShadow", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "mode", _1: _p$2 }], 1))]);
    }));
    let view;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      view = _ok._0;
    } else {
      return _bind$3;
    }
    const _p$2 = () => _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(host, "isConnected"), () => {
      const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(host, "dataset"), "archivePath"), path);
      return _p$3;
    }), () => {
      const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(host, "dataset"), "filename"), filename);
      return _p$3;
    });
    const current_value = _p$2;
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _p$3 = "正在核对文件版本…";
      return _M0FP46vectie8moonproj7browser4host3put(view, "textContent", _p$3);
    });
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
      const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$3 = "/api/company/delivery/file/";
        const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(path, "startsWith", [_p$3]));
        return _p$4;
      });
      let _tmp$2;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$2 = _ok._0;
      } else {
        return _bind$6;
      }
      if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$2)) {
        const _bind$7 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Error"), []));
        let _tmp$3;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$3 = _ok._0;
        } else {
          return _bind$7;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
      }
      const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Promise"), "all", [_M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser18company__workspace13api__bindings, "load_1"), []), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("fetch"), [path])])]), (_cont_param) => {
        let _err;
        _L: {
          const _bind$8 = _M0FP46vectie8moonproj7browser18company__workspace13read__archiveN16_2aasync__driverS1129(new _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5458State__2(_cont_param, host, path, filename, version, view, current_value, _cont$2, _err_cont$2));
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
        return _M0FP46vectie8moonproj7browser18company__workspace13read__archiveN16_2aasync__driverS1129(new _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5458State__2(_payload, host, path, filename, version, view, current_value, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP46vectie8moonproj7browser18company__workspace13read__archiveN16_2aasync__driverS1126(new _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5418State__0(_cont_param, view, current_value));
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
      return _M0FP46vectie8moonproj7browser18company__workspace13read__archiveN16_2aasync__driverS1126(new _M0DTP46vectie8moonproj7browser18company__workspace67_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eread__archiveL5StateS5418State__0(_payload, view, current_value));
    }
  });
}
function _M0FP46vectie8moonproj7browser18company__workspace12reveal__file(root, state) {
  const _p$2 = ".passage-result[data-source-path]";
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(root, "querySelectorAll", [_p$2]));
  const _bind$4 = _bind$3.length;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const result_value = _bind$3[_];
      const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(result_value, "previousElementSibling"), "dataset"), "passagePath"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(result_value, "dataset"), "sourcePath"));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$3, () => {
        const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(result_value, "previousElementSibling"), "dataset"), "quote"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(result_value, "dataset"), "sourceQuote"));
        return _p$4;
      }))) {
        _M0FP46vectie8moonproj7browser4host16optional__method(_M0FP46vectie8moonproj7browser4host4prop(result_value, "shadowRoot"), "replaceChildren", []);
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Reflect");
        const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(result_value, "dataset");
        const _p$4 = "sourcePath";
        _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "deleteProperty", [_tmp$4, _p$4]);
        const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Reflect");
        const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(result_value, "dataset");
        const _p$5 = "sourceQuote";
        _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "deleteProperty", [_tmp$6, _p$5]);
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$3 = ".packet-output[data-located]:not([data-located=\"\"])";
  const target = _M0FP46vectie8moonproj7browser4host4call(root, "querySelector", [_p$3]);
  const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(target);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$4)) {
    const _p$5 = "";
    _M0FP46vectie8moonproj7browser4host3put(state, "anchor", _p$5);
    return _M0FP46vectie8moonproj7browser4host5undef();
  }
  const _p$5 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(state, "anchor"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(target, "dataset"), "located"));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$5, () => {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "active");
    const _p$6 = "true";
    const _p$7 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$6);
    return _p$7;
  }))) {
    return _M0FP46vectie8moonproj7browser4host5undef();
  }
  let _tmp$3 = target;
  while (true) {
    const node = _tmp$3;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(node, () => {
      const _p$6 = !_M0FP46vectie8moonproj7browser4host4same(node, root);
      return _p$6;
    }))) {
      const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(node, "tagName");
      const _p$6 = "DETAILS";
      const _p$7 = _M0FP46vectie8moonproj7browser4host4same(_tmp$4, _p$6);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$7)) {
        _M0FP46vectie8moonproj7browser4host3put(node, "open", true);
      }
      _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(node, "parentElement");
      continue;
    } else {
      break;
    }
  }
  const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(target, "getClientRects", []), "length"));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$6)) {
    return _M0FP46vectie8moonproj7browser4host5undef();
  }
  _M0FP46vectie8moonproj7browser4host3put(state, "anchor", _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(target, "dataset"), "located"));
  const _p$7 = ".packet-notes details";
  const evidence = _M0FP46vectie8moonproj7browser4host4call(target, "querySelector", [_p$7]);
  if (_M0FP46vectie8moonproj7browser4host6truthy(evidence)) {
    _M0FP46vectie8moonproj7browser4host3put(evidence, "open", true);
  }
  _M0FP46vectie8moonproj7browser4host4call(target, "focus", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
  const _p$8 = "center";
  _M0FP46vectie8moonproj7browser4host4call(target, "scrollIntoView", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$8 }], 1))]);
  const _p$9 = "[data-passage-path]";
  const button = _M0FP46vectie8moonproj7browser4host4call(target, "querySelector", [_p$9]);
  if (_M0FP46vectie8moonproj7browser4host6truthy(button)) {
    _M0FP46vectie8moonproj7browser18company__workspace6locate(button);
    _M0FP46vectie8moonproj7browser4host5undef();
  }
  return _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser18company__workspace18ensure__moon__deskN16_2aasync__driverS1265(_state) {
  const _State_0 = _state;
  const state = _State_0._1;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
  } else {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _p$2 = "offline";
      return _M0FP46vectie8moonproj7browser4host3put(state, "deskStatus", _p$2);
    });
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _p$2 = "未能检查本地 MoonDesk 服务状态，请确认 MoonDesk 已启动。";
      return _M0FP46vectie8moonproj7browser4host3put(state, "deskError", _p$2);
    });
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(state, "deskChecking", false));
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser18company__workspace8schedule());
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser18company__workspace18ensure__moon__deskN16_2aasync__driverS1266(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const response = _State_0._2;
      const state = _State_0._1;
      const _cont_param = _State_0._0;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(response, "ok"), () => _cont_param), () => _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "reachable")))) {
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "ready";
          return _M0FP46vectie8moonproj7browser4host3put(state, "deskStatus", _p$2);
        });
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "";
          return _M0FP46vectie8moonproj7browser4host3put(state, "deskError", _p$2);
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      } else {
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "offline";
          return _M0FP46vectie8moonproj7browser4host3put(state, "deskStatus", _p$2);
        });
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(state, "deskError", _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(_cont_param, "error"), () => {
          const _p$2 = "本地 MoonDesk 服务（127.0.0.1:4201）暂不可用。";
          return _p$2;
        })));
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
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const state = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host4call(_cont_param, "json", []);
        const _p$2 = () => _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "catch", [_p$2]);
      }, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser18company__workspace18ensure__moon__deskN16_2aasync__driverS1266(new _M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS6518State__0(_cont_param$2, state, _cont_param));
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS6518State__0(_payload, state, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser18company__workspace18ensure__moon__desk(_root, state, arg_2) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const force = _M0FP46vectie8moonproj7browser4host14default__value(arg_2, () => false);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(state, "deskChecking"))) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
    }
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(state, "deskStatus");
    const _p$2 = "ready";
    const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_tmp$2, _p$2);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$3, () => {
      const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(force);
      return _p$4;
    }))) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
    }
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(state, "deskChecking", true));
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _p$4 = "connecting";
      return _M0FP46vectie8moonproj7browser4host3put(state, "deskStatus", _p$4);
    });
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _p$4 = "";
      return _M0FP46vectie8moonproj7browser4host3put(state, "deskError", _p$4);
    });
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser18company__workspace8schedule());
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
      const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("fetch");
        const _p$4 = "/api/company/moondesk/ensure";
        const _p$5 = "POST";
        const _tmp$4 = { _0: "method", _1: _p$5 };
        const _p$6 = "same-origin";
        const _tmp$5 = { _0: "credentials", _1: _p$6 };
        const _p$7 = "application/json";
        const _tmp$6 = { _0: "headers", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$7 }], 1)) };
        const _p$8 = "{}";
        return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$4, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, { _0: "body", _1: _p$8 }], 4))]);
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$9 = _M0FP46vectie8moonproj7browser18company__workspace18ensure__moon__deskN16_2aasync__driverS1266(new _M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS6518State__1(_cont_param, state, _cont$2, _err_cont$2));
          let _tmp$3;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$9;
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
        return _M0FP46vectie8moonproj7browser18company__workspace18ensure__moon__deskN16_2aasync__driverS1266(new _M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS6518State__1(_payload, state, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$8 = _M0FP46vectie8moonproj7browser18company__workspace18ensure__moon__deskN16_2aasync__driverS1265(new _M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS6478State__0(_cont_param, state));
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
      return _M0FP46vectie8moonproj7browser18company__workspace18ensure__moon__deskN16_2aasync__driverS1265(new _M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS6478State__0(_payload, state));
    }
  });
}
function _M0FP46vectie8moonproj7browser18company__workspace8schedule() {
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser18company__workspace9scheduled.val)) {
    return _M0FP46vectie8moonproj7browser4host5undef();
  }
  _M0FP46vectie8moonproj7browser18company__workspace9scheduled.val = true;
  _M0FP46vectie8moonproj7browser18company__workspace9scheduled.val;
  _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("requestAnimationFrame"), [_M0FP46vectie8moonproj7browser18company__workspace7enhance]);
  return _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser18company__workspace7enhance() {
  _M0FP46vectie8moonproj7browser18company__workspace9scheduled.val = false;
  _M0FP46vectie8moonproj7browser18company__workspace9scheduled.val;
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("document");
  const _p$2 = "[data-company-workspace]";
  const root = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "querySelector", [_p$2]);
  const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(root);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
    return _M0FP46vectie8moonproj7browser4host5undef();
  }
  const state = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser18company__workspace8sessions.val, "get", [root]));
  const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(state.val);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$4)) {
    const _tmp$3 = { _0: "actor", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "actor") };
    const _tmp$4 = { _0: "frames", _1: _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Map"), []) };
    const _tmp$5 = { _0: "boards", _1: _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Map"), []) };
    const _p$5 = "";
    const _tmp$6 = { _0: "lastJob", _1: _p$5 };
    const _p$6 = "";
    state.val = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, { _0: "hoveredJob", _1: _p$6 }], 5));
    state.val;
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser18company__workspace8sessions.val, "set", [root, state.val]);
    const attempted = _M0FP46vectie8moonproj7browser4host15wrap__exception(() => {
      const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(root, "dataset");
      let _tmp$8;
      const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("localStorage");
      const _p$7 = "moonproj.workspace.motion";
      const _tmp$10 = _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "getItem", [_p$7]);
      const _p$8 = "paused";
      const _p$9 = _M0FP46vectie8moonproj7browser4host4same(_tmp$10, _p$8);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$9)) {
        const _p$10 = "paused";
        _tmp$8 = _p$10;
      } else {
        const _p$10 = "enabled";
        _tmp$8 = _p$10;
      }
      _M0FP46vectie8moonproj7browser4host3put(_tmp$7, "motion", _tmp$8);
      return _M0FP46vectie8moonproj7browser4host11fallthrough;
    });
    if (attempted.$tag === 1) {
      const _Ok = attempted;
      const _value = _Ok._0;
      if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
        return _value;
      }
    } else {
      const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(root, "dataset");
      const _p$7 = "enabled";
      _M0FP46vectie8moonproj7browser4host3put(_tmp$7, "motion", _p$7);
    }
    const observer = _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("ResizeObserver"), [_M0FP46vectie8moonproj7browser18company__workspace8schedule]);
    const _p$7 = "toggle";
    const _p$8 = (event) => {
      const reader = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
      const _p$9 = ".archive-reader";
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(reader, "matches", [_p$9]))) {
        const _p$10 = "[data-archive-path]";
        const host = _M0FP46vectie8moonproj7browser4host4call(reader, "querySelector", [_p$10]);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(host, () => _M0FP46vectie8moonproj7browser4host4prop(reader, "open")))) {
          _M0FP46vectie8moonproj7browser18company__workspace13read__archive(host);
          _M0FP46vectie8moonproj7browser4host5undef();
        } else {
          _M0FP46vectie8moonproj7browser4host16optional__method(_M0FP46vectie8moonproj7browser4host3opt(host, "shadowRoot"), "replaceChildren", []);
        }
      }
      _M0FP46vectie8moonproj7browser18company__workspace8schedule();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host4call(root, "addEventListener", [_p$7, _p$8, true]);
    _M0FP46vectie8moonproj7browser4host4call(observer, "observe", [root]);
    _M0FP46vectie8moonproj7browser4host3put(state.val, "observer", observer);
    const _p$9 = (job_id) => {
      const _p$10 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(state.val, "hoveredJob"), job_id);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$10)) {
        return _M0FP46vectie8moonproj7browser4host5undef();
      }
      _M0FP46vectie8moonproj7browser4host3put(state.val, "hoveredJob", job_id);
      _M0FP46vectie8moonproj7browser18company__workspace8schedule();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    const update_hover = _p$9;
    const _p$10 = "click";
    const _p$11 = (event) => {
      const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
      const _p$12 = ".flow-job, .work-chain, [data-dock-job], [data-focus-job-id]";
      const card = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$7, "closest", [_p$12]);
      const job = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host3opt(card, "dataset"), "jobId"), () => _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host3opt(card, "dataset"), "chain")), () => _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host3opt(card, "dataset"), "dockJob")), () => _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host3opt(card, "dataset"), "focusJobId"));
      const _p$13 = !_M0FP46vectie8moonproj7browser4host6truthy(job);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$13, () => {
        const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
        const _p$14 = ".office-agent-row";
        return _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$8, "closest", [_p$14]);
      }))) {
        return _M0FP46vectie8moonproj7browser4host5undef();
      }
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state.val, "boards"), "values", []));
      const _bind$4 = _bind$3.length;
      let _tmp$8 = 0;
      while (true) {
        const _ = _tmp$8;
        if (_ < _bind$4) {
          const board = _bind$3[_];
          const marker = _M0FP46vectie8moonproj7browser4host16optional__method(_M0FP46vectie8moonproj7browser4host4prop(board, "unread"), "get", [job]);
          if (_M0FP46vectie8moonproj7browser4host6truthy(marker)) {
            const attempted$2 = _M0FP46vectie8moonproj7browser4host15wrap__exception(() => {
              const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("localStorage");
              const _p$14 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "from", [marker]);
              _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "setItem", _M0FP46vectie8moonproj7browser4host6spread([_p$14]));
              return _M0FP46vectie8moonproj7browser4host11fallthrough;
            });
            if (attempted$2.$tag === 1) {
              const _Ok = attempted$2;
              const _value = _Ok._0;
              if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
                return _value;
              }
            }
          }
          _tmp$8 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host4call(root, "addEventListener", [_p$10, _p$11, true]);
    const _p$12 = "pointerover";
    const _p$13 = (event) => {
      const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
      const _p$14 = ".work-chain";
      const card = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$7, "closest", [_p$14]);
      if (_M0FP46vectie8moonproj7browser4host6truthy(card)) {
        _M0FP46vectie8moonproj7browser4host6invoke(update_hover, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(card, "dataset"), "chain"), () => {
          const _p$15 = "";
          return _p$15;
        })]);
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host4call(root, "addEventListener", [_p$12, _p$13]);
    const _p$14 = "pointerout";
    const _p$15 = (event) => {
      const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
      const _p$16 = ".work-chain";
      const card = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$7, "closest", [_p$16]);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(card, () => {
        const _p$17 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(card, "contains", [_M0FP46vectie8moonproj7browser4host4prop(event, "relatedTarget")]));
        return _p$17;
      }))) {
        const _p$17 = "";
        _M0FP46vectie8moonproj7browser4host6invoke(update_hover, [_p$17]);
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host4call(root, "addEventListener", [_p$14, _p$15]);
    const _p$16 = "focusin";
    const _p$17 = (event) => {
      const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
      const _p$18 = ".work-chain";
      const card = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$7, "closest", [_p$18]);
      if (_M0FP46vectie8moonproj7browser4host6truthy(card)) {
        _M0FP46vectie8moonproj7browser4host6invoke(update_hover, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(card, "dataset"), "chain"), () => {
          const _p$19 = "";
          return _p$19;
        })]);
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host4call(root, "addEventListener", [_p$16, _p$17]);
    const _p$18 = "focusout";
    const _p$19 = (event) => {
      const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
      const _p$20 = ".work-chain";
      const card = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$7, "closest", [_p$20]);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(card, () => {
        const _p$21 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(card, "contains", [_M0FP46vectie8moonproj7browser4host4prop(event, "relatedTarget")]));
        return _p$21;
      }))) {
        const _p$21 = "";
        _M0FP46vectie8moonproj7browser4host6invoke(update_hover, [_p$21]);
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host4call(root, "addEventListener", [_p$18, _p$19]);
    const _p$20 = "click";
    const _p$21 = (event) => {
      const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
      const _p$22 = "[data-passage-path]";
      const lookup_value = _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "closest", [_p$22]);
      if (_M0FP46vectie8moonproj7browser4host6truthy(lookup_value)) {
        _M0FP46vectie8moonproj7browser18company__workspace6locate(lookup_value);
        _M0FP46vectie8moonproj7browser4host5undef();
      }
      const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
      const _p$23 = "[data-workspace-source-link]";
      const ext_link = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$8, "closest", [_p$23]);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(ext_link, () => _M0FP46vectie8moonproj7browser4host4prop(ext_link, "href")), () => {
        const _p$24 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("window"), "lepusa"), "invoke"));
        const _p$25 = "function";
        const _p$26 = _M0FP46vectie8moonproj7browser4host4same(_p$24, _p$25);
        return _p$26;
      }))) {
        _M0FP46vectie8moonproj7browser4host4call(event, "preventDefault", []);
        const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("window"), "lepusa");
        const _p$24 = "opener.openUrl";
        const _tmp$10 = _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "invoke", [_p$24, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "url", _1: _M0FP46vectie8moonproj7browser4host4prop(ext_link, "href") }], 1))]);
        const _p$25 = () => {
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("window");
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(ext_link, "href");
          const _p$26 = "_blank";
          const _p$27 = "noopener,noreferrer";
          _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "open", [_tmp$12, _p$26, _p$27]);
          return _M0FP46vectie8moonproj7browser4host5undef();
        };
        _M0FP46vectie8moonproj7browser4host4call(_tmp$10, "catch", [_p$25]);
        _M0FP46vectie8moonproj7browser4host5undef();
        return _M0FP46vectie8moonproj7browser4host5undef();
      }
      const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
      const _p$24 = ".workspace-tools button";
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$9, "closest", [_p$24]))) {
        const _p$25 = ".workspace-tools";
        const _tmp$10 = _M0FP46vectie8moonproj7browser4host4call(root, "querySelector", [_p$25]);
        const _p$26 = "open";
        _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$10, "removeAttribute", [_p$26]);
      }
      const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
      const _p$25 = "[data-workspace-motion-toggle]";
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$10, "closest", [_p$25]))) {
        const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "motion");
        const _p$26 = "paused";
        const _p$27 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$11, _p$26);
        const paused = _p$27;
        const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(root, "dataset");
        let _tmp$13;
        if (_M0FP46vectie8moonproj7browser4host6truthy(paused)) {
          const _p$28 = "paused";
          _tmp$13 = _p$28;
        } else {
          const _p$28 = "enabled";
          _tmp$13 = _p$28;
        }
        _M0FP46vectie8moonproj7browser4host3put(_tmp$12, "motion", _tmp$13);
        const attempted$2 = _M0FP46vectie8moonproj7browser4host15wrap__exception(() => {
          const _tmp$14 = _M0FP46vectie8moonproj7browser4host13global__value("localStorage");
          const _p$28 = "moonproj.workspace.motion";
          _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "setItem", [_p$28, _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "motion")]);
          return _M0FP46vectie8moonproj7browser4host11fallthrough;
        });
        if (attempted$2.$tag === 1) {
          const _Ok = attempted$2;
          const _value = _Ok._0;
          if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
            return _value;
          }
        }
        if (_M0FP46vectie8moonproj7browser4host6truthy(paused)) {
          const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(root, "getAnimations", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "subtree", _1: true }], 1))]));
          const _bind$4 = _bind$3.length;
          let _tmp$14 = 0;
          while (true) {
            const _ = _tmp$14;
            if (_ < _bind$4) {
              const animation = _bind$3[_];
              _M0FP46vectie8moonproj7browser4host4call(animation, "cancel", []);
              _tmp$14 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _p$28 = ".flow-wires";
          const _bind$5 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(root, "querySelectorAll", [_p$28]));
          const _bind$6 = _bind$5.length;
          let _tmp$15 = 0;
          while (true) {
            const _ = _tmp$15;
            if (_ < _bind$6) {
              const host = _bind$5[_];
              const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(host, "shadowRoot");
              const _p$29 = "[data-transfer]";
              const _bind$7 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host16optional__method(_tmp$16, "querySelectorAll", [_p$29]), () => _M0FP46vectie8moonproj7browser4host8sequence([])));
              const _bind$8 = _bind$7.length;
              let _tmp$17 = 0;
              while (true) {
                const _$2 = _tmp$17;
                if (_$2 < _bind$8) {
                  const dot = _bind$7[_$2];
                  _M0FP46vectie8moonproj7browser4host4call(dot, "remove", []);
                  _tmp$17 = _$2 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              _tmp$15 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
        _M0FP46vectie8moonproj7browser18company__workspace8schedule();
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host4call(root, "addEventListener", [_p$20, _p$21]);
  }
  const _p$5 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(state.val, "actor"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "actor"));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$5)) {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state.val, "frames"), "values", []));
    const _bind$4 = _bind$3.length;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$4) {
        const frame = _bind$3[_];
        _M0FP46vectie8moonproj7browser4host4call(frame, "remove", []);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state.val, "frames"), "clear", []);
    const _bind$5 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state.val, "boards"), "keys", []));
    const _bind$6 = _bind$5.length;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$6) {
        const board = _bind$5[_];
        _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state.val, "observer"), "unobserve", [board]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state.val, "boards"), "clear", []);
    const _tmp$5 = state.val;
    const _p$6 = "";
    _M0FP46vectie8moonproj7browser4host3put(_tmp$5, "hoveredJob", _p$6);
    const _tmp$6 = state.val;
    const _p$7 = "";
    _M0FP46vectie8moonproj7browser4host3put(_tmp$6, "lastJob", _p$7);
    _M0FP46vectie8moonproj7browser4host3put(state.val, "actor", _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "actor"));
  }
  const _p$6 = "[data-workspace-motion-toggle]";
  const toggle = _M0FP46vectie8moonproj7browser4host4call(root, "querySelector", [_p$6]);
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "motion");
  const _p$7 = "paused";
  const _p$8 = _M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$7);
  const paused = _p$8;
  if (_M0FP46vectie8moonproj7browser4host6truthy(toggle)) {
    const _p$9 = "aria-pressed";
    _M0FP46vectie8moonproj7browser4host4call(toggle, "setAttribute", [_p$9, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("String"), [paused])]);
    const _p$10 = "aria-label";
    let _tmp$4;
    if (_M0FP46vectie8moonproj7browser4host6truthy(paused)) {
      const _p$11 = "启用动态效果";
      _tmp$4 = _p$11;
    } else {
      const _p$11 = "暂停动态效果";
      _tmp$4 = _p$11;
    }
    _M0FP46vectie8moonproj7browser4host4call(toggle, "setAttribute", [_p$10, _tmp$4]);
    let _tmp$5;
    if (_M0FP46vectie8moonproj7browser4host6truthy(paused)) {
      const _p$11 = "动态效果已暂停";
      _tmp$5 = _p$11;
    } else {
      const _p$11 = "暂停动态效果";
      _tmp$5 = _p$11;
    }
    _M0FP46vectie8moonproj7browser4host3put(toggle, "title", _tmp$5);
  }
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser18company__workspace7reduced(root))) {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(root, "getAnimations", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "subtree", _1: true }], 1))]));
    const _bind$4 = _bind$3.length;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$4) {
        const animation = _bind$3[_];
        _M0FP46vectie8moonproj7browser4host4call(animation, "cancel", []);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$9 = ".flow-wires";
    const _bind$5 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(root, "querySelectorAll", [_p$9]));
    const _bind$6 = _bind$5.length;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$6) {
        const host = _bind$5[_];
        const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(host, "shadowRoot");
        const _p$10 = "[data-transfer]";
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host16optional__method(_tmp$6, "querySelectorAll", [_p$10]), () => _M0FP46vectie8moonproj7browser4host8sequence([])));
        const _bind$8 = _bind$7.length;
        let _tmp$7 = 0;
        while (true) {
          const _$2 = _tmp$7;
          if (_$2 < _bind$8) {
            const dot = _bind$7[_$2];
            _M0FP46vectie8moonproj7browser4host4call(dot, "remove", []);
            _tmp$7 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const _p$9 = ".archive-reader[open] [data-archive-path]";
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(root, "querySelectorAll", [_p$9]));
  const _bind$4 = _bind$3.length;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$4) {
      const host = _bind$3[_];
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(host, "dataset"), "displaying"), () => {
        const _p$10 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(host, "dataset"), "displaying"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(host, "dataset"), "archivePath"));
        return _p$10;
      }))) {
        _M0FP46vectie8moonproj7browser4host16optional__method(_M0FP46vectie8moonproj7browser4host4prop(host, "shadowRoot"), "replaceChildren", []);
        _M0FP46vectie8moonproj7browser4host3put(_M0FP46vectie8moonproj7browser4host4prop(host, "parentElement"), "open", false);
      }
      _M0FP46vectie8moonproj7browser4host3put(_M0FP46vectie8moonproj7browser4host4prop(host, "dataset"), "displaying", _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(host, "dataset"), "archivePath"));
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$10 = "[data-app-page]";
  const surface = _M0FP46vectie8moonproj7browser4host4call(root, "querySelector", [_p$10]);
  const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(state.val, "route"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "page"));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$11)) {
    if (_M0FP46vectie8moonproj7browser4host6truthy(surface)) {
      _M0FP46vectie8moonproj7browser4host3put(surface, "scrollTop", 0);
    }
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(state.val, "route"))) {
      const _p$12 = "#main-content";
      _M0FP46vectie8moonproj7browser4host16optional__method(_M0FP46vectie8moonproj7browser4host4call(root, "querySelector", [_p$12]), "focus", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
    }
    _M0FP46vectie8moonproj7browser4host3put(state.val, "route", _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "page"));
  }
  _M0FP46vectie8moonproj7browser18company__workspace10app__views(root, state.val);
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser18company__workspace13api__bindings, "dependency_0"), "mountStudio");
  const _p$12 = () => {
    const _p$13 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser18company__workspace7reduced(root));
    return _p$13;
  };
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [root, _p$12]);
  _M0FP46vectie8moonproj7browser18company__workspace12reveal__file(root, state.val);
  _M0FP46vectie8moonproj7browser18company__workspace20sync__tab__indicator(root);
  const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
  let _tmp$7;
  const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "active");
  const _p$13 = "true";
  const _p$14 = _M0FP46vectie8moonproj7browser4host4same(_tmp$8, _p$13);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$14)) {
    const _p$15 = ".flow-board";
    _tmp$7 = _M0FP46vectie8moonproj7browser4host4call(root, "querySelectorAll", [_p$15]);
  } else {
    _tmp$7 = _M0FP46vectie8moonproj7browser4host8sequence([]);
  }
  const boards = _M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_tmp$7]);
  const _bind$5 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state.val, "boards"), "keys", []));
  const _bind$6 = _bind$5.length;
  let _tmp$9 = 0;
  while (true) {
    const _ = _tmp$9;
    if (_ < _bind$6) {
      const board = _bind$5[_];
      const _p$15 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(boards, "has", [board]));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$15)) {
        _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state.val, "observer"), "unobserve", [board]);
        _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state.val, "boards"), "delete", [board]);
      }
      _tmp$9 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$7 = _M0FP46vectie8moonproj7browser4host7entries(boards);
  const _bind$8 = _bind$7.length;
  let _tmp$10 = 0;
  while (true) {
    const _ = _tmp$10;
    if (_ < _bind$8) {
      const board = _bind$7[_];
      const _p$15 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state.val, "boards"), "has", [board]));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$15)) {
        _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state.val, "observer"), "observe", [board]);
        const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(state.val, "boards");
        const _tmp$12 = { _0: "receipts", _1: _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Map"), []) };
        const _tmp$13 = { _0: "jobs", _1: _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Map"), []) };
        const _p$16 = "";
        _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "set", [board, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, { _0: "wires", _1: _p$16 }], 3))]);
      }
      _M0FP46vectie8moonproj7browser18company__workspace11draw__wires(root, _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state.val, "boards"), "get", [board]), board, _M0FP46vectie8moonproj7browser4host4prop(state.val, "hoveredJob"));
      _tmp$10 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser18company__workspace10app__views(root, state) {
  const _p$2 = "[data-job-app-host]";
  const host = _M0FP46vectie8moonproj7browser4host4call(root, "querySelector", [_p$2]);
  const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(host);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
    return _M0FP46vectie8moonproj7browser4host5undef();
  }
  const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(state, "appStyle"));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$4)) {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("document");
    const _p$5 = "style";
    const style = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "createElement", [_p$5]);
    const _p$6 = ".job-app-host iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:var(--paper,#fff)}.job-app-host [hidden]{display:none!important}.job-app-host .app-message{position:absolute;inset:0;display:grid;align-content:center;justify-items:center;gap:10px;padding:24px;color:var(--ink-soft,#48546a);font:14px/1.6 system-ui;text-align:center}.job-app-host .app-message strong{color:var(--ink,#172033);font-size:15px}.job-app-host .app-message p{margin:0;max-width:440px}.job-app-host .app-retry-btn{margin-top:6px;min-height:34px;padding:0 14px;border-radius:7px;border:0;background:var(--accent,#087f8c);color:#fff;font:500 13px/1 system-ui;cursor:pointer}.job-app-host .app-retry-btn:hover{background:var(--accent-dark,#08616a)}";
    _M0FP46vectie8moonproj7browser4host3put(style, "textContent", _p$6);
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("document");
    const _p$7 = "div";
    const message = _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "createElement", [_p$7]);
    const _p$8 = "app-message";
    _M0FP46vectie8moonproj7browser4host3put(message, "className", _p$8);
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("document");
    const _p$9 = "strong";
    const heading = _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "createElement", [_p$9]);
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("document");
    const _p$10 = "p";
    const body = _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "createElement", [_p$10]);
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("document");
    const _p$11 = "button";
    const retry_value = _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "createElement", [_p$11]);
    const _p$12 = "button";
    _M0FP46vectie8moonproj7browser4host3put(retry_value, "type", _p$12);
    const _p$13 = "app-retry-btn";
    _M0FP46vectie8moonproj7browser4host3put(retry_value, "className", _p$13);
    const _p$14 = "启动并连接 MoonDesk";
    _M0FP46vectie8moonproj7browser4host3put(retry_value, "textContent", _p$14);
    _M0FP46vectie8moonproj7browser4host3put(retry_value, "hidden", true);
    const _p$15 = "click";
    const _p$16 = () => {
      _M0FP46vectie8moonproj7browser18company__workspace18ensure__moon__desk(root, state, true);
      _M0FP46vectie8moonproj7browser4host5undef();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host4call(retry_value, "addEventListener", [_p$15, _p$16]);
    _M0FP46vectie8moonproj7browser4host4call(message, "append", [heading, body, retry_value]);
    _M0FP46vectie8moonproj7browser4host4call(host, "append", [style, message]);
    _M0FP46vectie8moonproj7browser4host3put(state, "appStyle", style);
    _M0FP46vectie8moonproj7browser4host3put(state, "appMessage", message);
    _M0FP46vectie8moonproj7browser4host3put(state, "appRetry", retry_value);
  }
  const job = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(host, "dataset"), "job");
  const url = _M0FP46vectie8moonproj7browser18company__workspace17job__app__u__r__l(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(host, "dataset"), "source"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("window"), "location"), "href"));
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(host, "dataset"), "visible");
  const _p$5 = "true";
  const _p$6 = _M0FP46vectie8moonproj7browser4host4same(_tmp$2, _p$5);
  const visible = _M0FP46vectie8moonproj7browser4host11then__value(_p$6, () => {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "active");
    const _p$7 = "true";
    const _p$8 = _M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$7);
    return _p$8;
  });
  const identity = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [_M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "project"), job, url])]);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(visible, () => job), () => url), () => {
    const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state, "frames"), "has", [identity]));
    return _p$7;
  }), () => {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(state, "deskStatus");
    const _p$7 = "ready";
    const _p$8 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$7);
    return _p$8;
  }), () => {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(state, "deskStatus");
    const _p$7 = "offline";
    const _p$8 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$7);
    return _p$8;
  }), () => {
    const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(state, "deskChecking"));
    return _p$7;
  }))) {
    _M0FP46vectie8moonproj7browser18company__workspace18ensure__moon__desk(root, state, false);
    _M0FP46vectie8moonproj7browser4host5undef();
  }
  const can_mount_frame = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("Boolean"), [_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(visible, () => job), () => url), () => _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state, "frames"), "has", [identity]), () => {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(state, "deskStatus");
    const _p$7 = "ready";
    const _p$8 = _M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$7);
    return _p$8;
  }))]);
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4prop(state, "frames"));
  const _bind$4 = _bind$3.length;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$4) {
      const element_14747 = _bind$3[_];
      const key = _M0FP46vectie8moonproj7browser4host3opt(element_14747, "0");
      const frame = _M0FP46vectie8moonproj7browser4host3opt(element_14747, "1");
      const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(can_mount_frame);
      _M0FP46vectie8moonproj7browser4host3put(frame, "hidden", _M0FP46vectie8moonproj7browser4host8fallback(_p$7, () => {
        const _p$8 = !_M0FP46vectie8moonproj7browser4host4same(key, identity);
        return _p$8;
      }));
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0FP46vectie8moonproj7browser4host3put(_M0FP46vectie8moonproj7browser4host4prop(state, "appRetry"), "hidden", true);
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(state, "appMessage");
  const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(visible);
  _M0FP46vectie8moonproj7browser4host3put(_tmp$4, "hidden", _M0FP46vectie8moonproj7browser4host8fallback(_p$7, () => _M0FP46vectie8moonproj7browser4host11then__value(can_mount_frame, () => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state, "frames"), "has", [identity]))));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(visible, () => job), () => {
    const _p$8 = !_M0FP46vectie8moonproj7browser4host6truthy(url);
    return _p$8;
  }))) {
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(host, "dataset"), "readState");
    const _p$8 = "loading";
    const _p$9 = _M0FP46vectie8moonproj7browser4host4same(_tmp$5, _p$8);
    const loading = _p$9;
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(host, "dataset"), "readState");
    const _p$10 = "unavailable";
    const _p$11 = _M0FP46vectie8moonproj7browser4host4same(_tmp$6, _p$10);
    const unavailable = _p$11;
    const _tmp$7 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(state, "appMessage"), "children"), 0);
    let _tmp$8;
    if (_M0FP46vectie8moonproj7browser4host6truthy(loading)) {
      const _p$12 = "正在读取这项工作…";
      _tmp$8 = _p$12;
    } else {
      if (_M0FP46vectie8moonproj7browser4host6truthy(unavailable)) {
        const _p$12 = "这项工作尚未载入";
        _tmp$8 = _p$12;
      } else {
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(host, "dataset"), "source"))) {
          const _p$12 = "此任务关联了外部来源";
          _tmp$8 = _p$12;
        } else {
          const _p$12 = "这项工作尚未关联可编辑材料";
          _tmp$8 = _p$12;
        }
      }
    }
    _M0FP46vectie8moonproj7browser4host3put(_tmp$7, "textContent", _tmp$8);
    const _tmp$9 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(state, "appMessage"), "children"), 1);
    let _tmp$10;
    if (_M0FP46vectie8moonproj7browser4host6truthy(loading)) {
      const _p$12 = "保留已经打开的编辑器。";
      _tmp$10 = _p$12;
    } else {
      if (_M0FP46vectie8moonproj7browser4host6truthy(unavailable)) {
        const _p$12 = "请刷新工作状态，或进入“团队与交付”核对读取结果。";
        _tmp$10 = _p$12;
      } else {
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(host, "dataset"), "source"))) {
          const _p$12 = "用“独立打开”查看来源，或进入“团队与交付”。";
          _tmp$10 = _p$12;
        } else {
          const _p$12 = "可以先在“团队与交付”中确认任务、工作区与交付要求。";
          _tmp$10 = _p$12;
        }
      }
    }
    _M0FP46vectie8moonproj7browser4host3put(_tmp$9, "textContent", _tmp$10);
  } else {
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(visible, () => job), () => url), () => {
      const _p$8 = !_M0FP46vectie8moonproj7browser4host6truthy(can_mount_frame);
      return _p$8;
    }))) {
      const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(state, "deskStatus");
      const _p$8 = "offline";
      const _p$9 = _M0FP46vectie8moonproj7browser4host4same(_tmp$5, _p$8);
      const offline = _p$9;
      const _tmp$6 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(state, "appMessage"), "children"), 0);
      let _tmp$7;
      if (_M0FP46vectie8moonproj7browser4host6truthy(offline)) {
        const _p$10 = "无法连接本地 MoonDesk";
        _tmp$7 = _p$10;
      } else {
        const _p$10 = "正在连接本地 MoonDesk…";
        _tmp$7 = _p$10;
      }
      _M0FP46vectie8moonproj7browser4host3put(_tmp$6, "textContent", _tmp$7);
      const _tmp$8 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(state, "appMessage"), "children"), 1);
      let _tmp$9;
      if (_M0FP46vectie8moonproj7browser4host6truthy(offline)) {
        _tmp$9 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(state, "deskError"), () => {
          const _p$10 = "请确认 MoonDesk.app 已安装并运行在 127.0.0.1:4201。";
          return _p$10;
        });
      } else {
        const _p$10 = "如果 MoonDesk 尚未启动，将自动在后台唤醒并载入当前工作材料。";
        _tmp$9 = _p$10;
      }
      _M0FP46vectie8moonproj7browser4host3put(_tmp$8, "textContent", _tmp$9);
      const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(state, "appRetry");
      const _p$10 = !_M0FP46vectie8moonproj7browser4host6truthy(offline);
      _M0FP46vectie8moonproj7browser4host3put(_tmp$10, "hidden", _p$10);
    }
  }
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(can_mount_frame, () => {
    const _p$8 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state, "frames"), "has", [identity]));
    return _p$8;
  }))) {
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("document");
    const _p$8 = "iframe";
    const frame = _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "createElement", [_p$8]);
    const frame_url = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(url);
    const attempted = _M0FP46vectie8moonproj7browser4host15wrap__exception(() => {
      const parsed = _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("URL"), [url, _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("window"), "location"), "origin")]);
      const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(parsed, "searchParams");
      const _p$9 = "locale";
      const _p$10 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$6, "has", [_p$9]));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$10)) {
        const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(parsed, "searchParams");
        const _p$11 = "locale";
        const _p$12 = "zh-Hans";
        _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "set", [_p$11, _p$12]);
      }
      frame_url.val = _M0FP46vectie8moonproj7browser4host4call(parsed, "toString", []);
      frame_url.val;
      return _M0FP46vectie8moonproj7browser4host11fallthrough;
    });
    if (attempted.$tag === 1) {
      const _Ok = attempted;
      const _value = _Ok._0;
      if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
        return _value;
      }
    }
    _M0FP46vectie8moonproj7browser4host3put(frame, "src", frame_url.val);
    const _p$9 = `MoonDesk · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(host, "dataset"), "title"), () => job))}`;
    _M0FP46vectie8moonproj7browser4host3put(frame, "title", _p$9);
    const _p$10 = "sandbox";
    const _p$11 = "allow-scripts allow-same-origin allow-forms allow-downloads allow-modals allow-popups";
    _M0FP46vectie8moonproj7browser4host4call(frame, "setAttribute", [_p$10, _p$11]);
    _M0FP46vectie8moonproj7browser4host3put(_M0FP46vectie8moonproj7browser4host4prop(frame, "dataset"), "jobApp", job);
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state, "frames"), "set", [identity, frame]);
    _M0FP46vectie8moonproj7browser4host4call(host, "append", [frame]);
    _M0FP46vectie8moonproj7browser4host3put(_M0FP46vectie8moonproj7browser4host4prop(state, "appMessage"), "hidden", true);
  }
  const _p$8 = "[data-workspace-source-link]";
  const external_value = _M0FP46vectie8moonproj7browser4host4call(root, "querySelector", [_p$8]);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(external_value, () => url))) {
    _M0FP46vectie8moonproj7browser4host3put(external_value, "href", url);
  }
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(visible, () => {
    const _p$9 = !_M0FP46vectie8moonproj7browser4host4same(job, _M0FP46vectie8moonproj7browser4host4prop(state, "lastJob"));
    return _p$9;
  }), () => {
    const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser18company__workspace7reduced(root));
    return _p$9;
  }))) {
    const _p$9 = ".job-app-window";
    const pane = _M0FP46vectie8moonproj7browser4host4call(root, "querySelector", [_p$9]);
    const _bind$5 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(pane, "getAnimations", []));
    const _bind$6 = _bind$5.length;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$6) {
        const animation = _bind$5[_];
        _M0FP46vectie8moonproj7browser4host4call(animation, "cancel", []);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const box = _M0FP46vectie8moonproj7browser4host4call(pane, "getBoundingClientRect", []);
    let origin;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser18company__workspace12launch__rect.val)) {
      const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("Math");
      const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser18company__workspace12launch__rect.val, "x");
      const _p$10 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser18company__workspace12launch__rect.val, "width")) / 2;
      const _p$11 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host7combine(_tmp$7, _p$10)) - _M0FP46vectie8moonproj7browser4host6scalar(box, "x");
      const _p$12 = `${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$6, "max", [0, _p$11]))}px ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(box, "height"))}px`;
      origin = _p$12;
    } else {
      const _p$10 = "50% 100%";
      origin = _p$10;
    }
    const _tmp$6 = { _0: "opacity", _1: 0.35 };
    const _p$10 = "translateY(12px) scale(.96)";
    const _tmp$7 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, { _0: "transform", _1: _p$10 }, { _0: "transformOrigin", _1: origin }], 3));
    const _tmp$8 = { _0: "opacity", _1: 1 };
    const _p$11 = "none";
    const _tmp$9 = _M0FP46vectie8moonproj7browser4host8sequence([_tmp$7, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "transform", _1: _p$11 }, { _0: "transformOrigin", _1: origin }], 3))]);
    const _tmp$10 = { _0: "duration", _1: 240 };
    const _p$12 = "cubic-bezier(.2,.8,.2,1)";
    _M0FP46vectie8moonproj7browser4host4call(pane, "animate", [_tmp$9, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, { _0: "easing", _1: _p$12 }], 2))]);
  }
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(job, () => {
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "active");
    const _p$9 = "true";
    const _p$10 = _M0FP46vectie8moonproj7browser4host4same(_tmp$5, _p$9);
    return _p$10;
  }))) {
    _M0FP46vectie8moonproj7browser4host3put(state, "lastJob", job);
  }
  const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(job);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_p$9, () => _M0FP46vectie8moonproj7browser4host4prop(state, "lastJob")), () => {
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "active");
    const _p$10 = "true";
    const _p$11 = _M0FP46vectie8moonproj7browser4host4same(_tmp$5, _p$10);
    return _p$11;
  }))) {
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
    const _p$10 = ".flow-job";
    const _p$11 = _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "from", [_M0FP46vectie8moonproj7browser4host4call(root, "querySelectorAll", [_p$10])]);
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$11]));
    const _p$12 = (n) => {
      const _p$13 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(n, "dataset"), "jobId"), _M0FP46vectie8moonproj7browser4host4prop(state, "lastJob"));
      return _p$13;
    };
    const card = _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "find", [_p$12]);
    if (_M0FP46vectie8moonproj7browser4host6truthy(card)) {
      let target;
      const _p$13 = "[hidden]";
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(card, "closest", [_p$13]))) {
        const _p$14 = ".branch";
        const _tmp$7 = _M0FP46vectie8moonproj7browser4host4call(card, "closest", [_p$14]);
        const _p$15 = ".branch-row";
        target = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$7, "querySelector", [_p$15]);
      } else {
        target = card;
      }
      _M0FP46vectie8moonproj7browser4host16optional__method(target, "focus", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      const _p$14 = "nearest";
      _M0FP46vectie8moonproj7browser4host16optional__method(target, "scrollIntoView", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$14 }], 1))]);
      const _p$15 = "";
      _M0FP46vectie8moonproj7browser4host3put(state, "lastJob", _p$15);
    }
  }
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(state, "appVisible"), () => {
    const _p$10 = !_M0FP46vectie8moonproj7browser4host6truthy(job);
    return _p$10;
  }), () => {
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "active");
    const _p$10 = "true";
    const _p$11 = _M0FP46vectie8moonproj7browser4host4same(_tmp$5, _p$10);
    return _p$11;
  }), () => {
    const _p$10 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser18company__workspace7reduced(root));
    return _p$10;
  }))) {
    const _p$10 = ".company-flow";
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host4call(root, "querySelector", [_p$10]);
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "opacity", _1: 0.45 }], 1)), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "opacity", _1: 1 }], 1))]);
    const _tmp$7 = { _0: "duration", _1: 180 };
    const _p$11 = "ease-out";
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$5, "animate", [_tmp$6, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "easing", _1: _p$11 }], 2))]);
  }
  _M0FP46vectie8moonproj7browser4host3put(state, "appVisible", visible);
  return _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser18company__workspace27install__company__workspace() {
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("document");
  const _p$2 = "keydown";
  const _p$3 = (event) => {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(event, "key");
    const _p$4 = "Escape";
    const _p$5 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$4);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$5)) {
      return _M0FP46vectie8moonproj7browser4host5undef();
    }
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("document");
    const _p$6 = ".app-launch[aria-expanded=\"true\"]";
    const launch = _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "querySelector", [_p$6]);
    if (_M0FP46vectie8moonproj7browser4host6truthy(launch)) {
      _M0FP46vectie8moonproj7browser4host4call(event, "preventDefault", []);
      _M0FP46vectie8moonproj7browser4host4call(launch, "click", []);
      _M0FP46vectie8moonproj7browser4host4call(launch, "focus", []);
      return _M0FP46vectie8moonproj7browser4host5undef();
    }
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("document");
    const _p$7 = ".workspace-tools[open]";
    const tools = _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "querySelector", [_p$7]);
    if (_M0FP46vectie8moonproj7browser4host6truthy(tools)) {
      _M0FP46vectie8moonproj7browser4host4call(event, "preventDefault", []);
      _M0FP46vectie8moonproj7browser4host3put(tools, "open", false);
      const _p$8 = "summary";
      _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(tools, "querySelector", [_p$8]), "focus", []);
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "addEventListener", [_p$2, _p$3]);
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("document");
  const _p$4 = "focusin";
  const _p$5 = (event) => {
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
    const _p$6 = ".app-launcher";
    const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host16optional__method(_tmp$4, "closest", [_p$6]));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$7)) {
      const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("document");
      const _p$8 = ".app-launch[aria-expanded=\"true\"]";
      _M0FP46vectie8moonproj7browser4host16optional__method(_M0FP46vectie8moonproj7browser4host4call(_tmp$5, "querySelector", [_p$8]), "click", []);
    }
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("document");
    const _p$8 = ".workspace-tools[open]";
    const tools = _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "querySelector", [_p$8]);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(tools, () => {
      const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(tools, "contains", [_M0FP46vectie8moonproj7browser4host4prop(event, "target")]));
      return _p$9;
    }))) {
      _M0FP46vectie8moonproj7browser4host3put(tools, "open", false);
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "addEventListener", [_p$4, _p$5]);
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("document");
  const _p$6 = "pointerdown";
  const _p$7 = (event) => {
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("document");
    const _p$8 = ".workspace-tools[open]";
    const tools = _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "querySelector", [_p$8]);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(tools, () => {
      const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(tools, "contains", [_M0FP46vectie8moonproj7browser4host4prop(event, "target")]));
      return _p$9;
    }))) {
      _M0FP46vectie8moonproj7browser4host3put(tools, "open", false);
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "addEventListener", [_p$6, _p$7]);
  _M0FP46vectie8moonproj7browser18company__workspace8schedule();
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("MutationObserver"), [_M0FP46vectie8moonproj7browser18company__workspace8schedule]);
  const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("document");
  const _p$8 = "app";
  const _tmp$7 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_tmp$6, "getElementById", [_p$8]), () => _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("document"), "body"));
  const _tmp$8 = { _0: "childList", _1: true };
  const _tmp$9 = { _0: "subtree", _1: true };
  const _tmp$10 = { _0: "attributes", _1: true };
  const _p$9 = "data-page";
  const _p$10 = "data-studio";
  const _p$11 = "data-job";
  const _p$12 = "data-source";
  const _p$13 = "data-visible";
  const _p$14 = "data-active";
  const _p$15 = "data-parent";
  const _p$16 = "data-stage";
  const _p$17 = "data-receipt";
  const _p$18 = "data-project";
  const _p$19 = "data-actor";
  const _p$20 = "data-read-state";
  const _p$21 = "data-located";
  const _p$22 = "data-command";
  const _p$23 = "data-decision";
  const _p$24 = "data-report";
  const _p$25 = "data-layout";
  const _p$26 = "data-ready";
  const _p$27 = "data-project-id";
  const _p$28 = "data-archive-path";
  const _p$29 = "data-assignment";
  const _p$30 = "data-completed";
  const _p$31 = "data-stage-spotlight";
  const _p$32 = "aria-pressed";
  _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "observe", [_tmp$7, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, _tmp$10, { _0: "attributeFilter", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$9, _p$10, _p$11, _p$12, _p$13, _p$14, _p$15, _p$16, _p$17, _p$18, _p$19, _p$20, _p$21, _p$22, _p$23, _p$24, _p$25, _p$26, _p$27, _p$28, _p$29, _p$30, _p$31, _p$32]) }], 4))]);
  const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("document");
  const _p$33 = "click";
  const _p$34 = (event) => {
    const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
    const _p$35 = "[data-dock-job],.flow-job";
    const target = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$12, "closest", [_p$35]);
    if (_M0FP46vectie8moonproj7browser4host6truthy(target)) {
      _M0FP46vectie8moonproj7browser18company__workspace12launch__rect.val = _M0FP46vectie8moonproj7browser4host4call(target, "getBoundingClientRect", []);
      _M0FP46vectie8moonproj7browser18company__workspace12launch__rect.val;
    }
    const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
    const _p$36 = "[data-open-external]";
    const external_value = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$13, "closest", [_p$36]);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(external_value, () => _M0FP46vectie8moonproj7browser4host4prop(external_value, "href")))) {
      const _p$37 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("window"), "lepusa"), "invoke"));
      const _p$38 = "function";
      const _p$39 = _M0FP46vectie8moonproj7browser4host4same(_p$37, _p$38);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$39)) {
        _M0FP46vectie8moonproj7browser4host4call(event, "preventDefault", []);
        const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("window"), "lepusa");
        const _p$40 = "opener.openUrl";
        const _tmp$15 = _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "invoke", [_p$40, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "url", _1: _M0FP46vectie8moonproj7browser4host4prop(external_value, "href") }], 1))]);
        const _p$41 = () => {
          const _tmp$16 = _M0FP46vectie8moonproj7browser4host13global__value("window");
          const _tmp$17 = _M0FP46vectie8moonproj7browser4host4prop(external_value, "href");
          const _p$42 = "_blank";
          const _p$43 = "noopener,noreferrer";
          _M0FP46vectie8moonproj7browser4host4call(_tmp$16, "open", [_tmp$17, _p$42, _p$43]);
          return _M0FP46vectie8moonproj7browser4host5undef();
        };
        _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "catch", [_p$41]);
      }
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "addEventListener", [_p$33, _p$34, true]);
  const _tmp$12 = _M0FP46vectie8moonproj7browser4host13global__value("window");
  const _p$35 = "resize";
  _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "addEventListener", [_p$35, _M0FP46vectie8moonproj7browser18company__workspace8schedule]);
  const _tmp$13 = _M0FP46vectie8moonproj7browser4host13global__value("document");
  const _p$36 = "keydown";
  const _p$37 = (event) => {
    const _p$38 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(event, "defaultPrevented"));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$38, () => {
      const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(event, "key");
      const _p$39 = "Escape";
      const _p$40 = _M0FP46vectie8moonproj7browser4host4same(_tmp$14, _p$39);
      return _p$40;
    }))) {
      const _tmp$14 = _M0FP46vectie8moonproj7browser4host13global__value("document");
      const _p$39 = ".member-sheet .office-inspector-head button, .desktop-sheet-close";
      _M0FP46vectie8moonproj7browser4host16optional__method(_M0FP46vectie8moonproj7browser4host4call(_tmp$14, "querySelector", [_p$39]), "click", []);
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host4call(_tmp$13, "addEventListener", [_p$36, _p$37]);
  const _tmp$14 = _M0FP46vectie8moonproj7browser4host13global__value("window");
  const _p$38 = "message";
  const _p$39 = (event) => {
    const data = _M0FP46vectie8moonproj7browser4host3opt(event, "data");
    const _p$40 = !_M0FP46vectie8moonproj7browser4host6truthy(data);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$40, () => {
      const _p$41 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host4prop(data, "url"));
      const _p$42 = "string";
      const _p$43 = !_M0FP46vectie8moonproj7browser4host4same(_p$41, _p$42);
      return _p$43;
    }))) {
      return _M0FP46vectie8moonproj7browser4host5undef();
    }
    const _tmp$15 = _M0FP46vectie8moonproj7browser4host4prop(data, "type");
    const _p$41 = "moonsuite:open-url";
    const _p$42 = _M0FP46vectie8moonproj7browser4host4same(_tmp$15, _p$41);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$42, () => {
      const _tmp$16 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
      const _p$43 = "^http:\\/\\/127\\.0\\.0\\.1:(4201|15721)\\b";
      const _p$44 = "";
      return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$16, [_p$43, _p$44]), "test", [_M0FP46vectie8moonproj7browser4host4prop(data, "url")]);
    }))) {
      const _p$43 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("window"), "lepusa"), "invoke"));
      const _p$44 = "function";
      const _p$45 = _M0FP46vectie8moonproj7browser4host4same(_p$43, _p$44);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$45)) {
        const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("window"), "lepusa");
        const _p$46 = "opener.openUrl";
        const _tmp$17 = _M0FP46vectie8moonproj7browser4host4call(_tmp$16, "invoke", [_p$46, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "url", _1: _M0FP46vectie8moonproj7browser4host4prop(data, "url") }], 1))]);
        const _p$47 = () => {
          const _tmp$18 = _M0FP46vectie8moonproj7browser4host13global__value("window");
          const _tmp$19 = _M0FP46vectie8moonproj7browser4host4prop(data, "url");
          const _p$48 = "_blank";
          const _p$49 = "noopener,noreferrer";
          _M0FP46vectie8moonproj7browser4host4call(_tmp$18, "open", [_tmp$19, _p$48, _p$49]);
          return _M0FP46vectie8moonproj7browser4host5undef();
        };
        _M0FP46vectie8moonproj7browser4host4call(_tmp$17, "catch", [_p$47]);
      } else {
        const _tmp$16 = _M0FP46vectie8moonproj7browser4host13global__value("window");
        const _tmp$17 = _M0FP46vectie8moonproj7browser4host4prop(data, "url");
        const _p$46 = "_blank";
        const _p$47 = "noopener,noreferrer";
        _M0FP46vectie8moonproj7browser4host4call(_tmp$16, "open", [_tmp$17, _p$46, _p$47]);
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    }
    const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(data, "type");
    const _p$43 = "moonsuite:navigate";
    const _p$44 = _M0FP46vectie8moonproj7browser4host4same(_tmp$16, _p$43);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$44, () => {
      const _tmp$17 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
      const _p$45 = "^http:\\/\\/127\\.0\\.0\\.1:4173\\b";
      const _p$46 = "";
      return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$17, [_p$45, _p$46]), "test", [_M0FP46vectie8moonproj7browser4host4prop(data, "url")]);
    }))) {
      _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("window"), "location"), "assign", [_M0FP46vectie8moonproj7browser4host4prop(data, "url")]);
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "addEventListener", [_p$38, _p$39]);
  const _tmp$15 = _M0FP46vectie8moonproj7browser4host13global__value("document");
  const _p$40 = "visibilitychange";
  _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "addEventListener", [_p$40, _M0FP46vectie8moonproj7browser18company__workspace8schedule]);
  const _tmp$16 = _M0FP46vectie8moonproj7browser4host13global__value("window");
  const _p$41 = "(prefers-reduced-motion: reduce)";
  const _tmp$17 = _M0FP46vectie8moonproj7browser4host4call(_tmp$16, "matchMedia", [_p$41]);
  const _p$42 = "change";
  _M0FP46vectie8moonproj7browser4host4call(_tmp$17, "addEventListener", [_p$42, _M0FP46vectie8moonproj7browser18company__workspace8schedule]);
  return _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser18company__workspace10initialize(bindings) {
  _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser18company__workspace13api__bindings, bindings]);
  const _p$2 = "http://www.w3.org/2000/svg";
  _M0FP46vectie8moonproj7browser18company__workspace6k__svg.val = _p$2;
  _M0FP46vectie8moonproj7browser18company__workspace8sessions.val = _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("WeakMap"), []);
  _M0FP46vectie8moonproj7browser18company__workspace9scheduled.val = false;
  _M0FP46vectie8moonproj7browser18company__workspace12launch__rect.val = _M0FP46vectie8moonproj7browser4host6absent;
  const _p$3 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host13global__value("document"));
  const _p$4 = "undefined";
  const _p$5 = !_M0FP46vectie8moonproj7browser4host4same(_p$3, _p$4);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$5)) {
    _M0FP46vectie8moonproj7browser4host3put(_M0FP46vectie8moonproj7browser4host13global__value("window"), "moonprojLoadPacketEdits", _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser18company__workspace13api__bindings, "load_0"));
    _M0FP46vectie8moonproj7browser18company__workspace27install__company__workspace();
  }
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "jobAppURL", _1: _M0FP46vectie8moonproj7browser18company__workspace17job__app__u__r__l }, { _0: "newDeliveryReceipts", _1: _M0FP46vectie8moonproj7browser18company__workspace23new__delivery__receipts }, { _0: "workTransitions", _1: _M0FP46vectie8moonproj7browser18company__workspace17work__transitions }, { _0: "jobChanges", _1: _M0FP46vectie8moonproj7browser18company__workspace12job__changes }, { _0: "seenKey", _1: _M0FP46vectie8moonproj7browser18company__workspace9seen__key }, { _0: "installCompanyWorkspace", _1: _M0FP46vectie8moonproj7browser18company__workspace27install__company__workspace }], 6));
}
export const {jobAppURL,newDeliveryReceipts,workTransitions,jobChanges,seenKey,installCompanyWorkspace}=_M0FP46vectie8moonproj7browser18company__workspace10initialize({meta:import.meta,dependency_0,load_0:()=>import("./packet_edits.js"),load_1:()=>import("./packet_edits.js")});
