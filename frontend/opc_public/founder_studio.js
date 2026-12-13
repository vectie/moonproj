// Generated from browser/founder_studio by moon run scripts/build_platform.mbtx
import * as dependency_0 from "./packet_edits.js";
import * as dependency_1 from "./manuscript.js";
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
function _M0DTP46vectie8moonproj7browser15founder__studio55_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ejsonL5StateS3068State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser15founder__studio55_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ejsonL5StateS3068State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15founder__studio55_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ejsonL5StateS3068State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15founder__studio55_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ejsonL5StateS3068State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3368State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3368State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3368State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3368State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3368State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3368State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3368State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3368State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS4688State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS4688State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS4688State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS4688State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5018State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5018State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5018State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5018State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5018State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5018State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5828State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5828State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5828State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5828State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS6288State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS6288State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS6289_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS6289_2afor__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS6288State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS6288State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS6288State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS6288State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser15founder__studio163_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuild_2eshow__passage_2edecideL5StateS6958State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15founder__studio163_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuild_2eshow__passage_2edecideL5StateS6958State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15founder__studio163_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuild_2eshow__passage_2edecideL5StateS6958State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser15founder__studio163_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuild_2eshow__passage_2edecideL5StateS6958State__1.prototype.$tag = 1;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3328State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3328State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS4978State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS4978State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5788State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5788State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS6248State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS6248State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15founder__studio163_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuild_2eshow__passage_2edecideL5StateS7308State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser15founder__studio163_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuild_2eshow__passage_2edecideL5StateS7308State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15founder__studio163_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuild_2eshow__passage_2edecideL5StateS7268State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser15founder__studio163_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuild_2eshow__passage_2edecideL5StateS7268State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15founder__studio61_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2einitializeL5StateS7558State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser15founder__studio61_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2einitializeL5StateS7558State__0.prototype.$tag = 0;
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
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP46vectie8moonproj7browser15founder__studio9file__key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser4host7thrower = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15founder__studio7editors = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15founder__studio12version__key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15founder__studio5actor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser4host11fallthrough = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
var _M0FP46vectie8moonproj7browser15founder__studio4read = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15founder__studio13api__bindings = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
var _M0FP46vectie8moonproj7browser15founder__studio6slides = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15founder__studio7archive = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP46vectie8moonproj7browser4host6absent = _p;
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS412 = 1;
var _M0FP46vectie8moonproj7browser15founder__studio6button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15founder__studio8remember = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser15founder__studio4node = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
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
function _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS799(_state) {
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
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS799(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS799(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
}
function _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS821(_state) {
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
      const _bind$5 = _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS821(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS821(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_payload));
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
function _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS852(_state) {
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
function _M0FP46vectie8moonproj7browser15founder__studio14choose__source(spec, last) {
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(spec, "sources");
  const _p$2 = (f) => {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(f, "kind");
    const _p$3 = "source";
    const _p$4 = _M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$3);
    return _p$4;
  };
  const sources = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "filter", [_p$2]);
  const _p$3 = (f) => {
    const _p$4 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio9file__key.val, [f]), last);
    return _p$4;
  };
  return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(sources, "find", [_p$3]), () => {
    const _p$4 = (f) => _M0FP46vectie8moonproj7browser4host4prop(f, "primary");
    return _M0FP46vectie8moonproj7browser4host4call(sources, "find", [_p$4]);
  }), () => _M0FP46vectie8moonproj7browser4host6lookup(sources, 0));
}
function _M0FP46vectie8moonproj7browser15founder__studio14locate__change(spec, file, suggestion, lines) {
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(spec, "reports");
  const _p$2 = (r) => _M0FP46vectie8moonproj7browser4host4prop(r, "team");
  const current_value = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "find", [_p$2]);
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host3opt(current_value, "id");
  const _p$3 = "DELIVERY-";
  const _p$4 = _M0FP46vectie8moonproj7browser4host4same(_tmp$3, _M0FP46vectie8moonproj7browser4host7combine(_p$3, _M0FP46vectie8moonproj7browser4host4prop(spec, "execution")));
  const pinned = _M0FP46vectie8moonproj7browser4host11then__value(_p$4, () => {
    const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(spec, "execution"));
    const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(_p$5);
    return _p$6;
  });
  const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(current_value);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$5, () => {
    const _p$6 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(suggestion, "report"), _M0FP46vectie8moonproj7browser4host4prop(current_value, "id"));
    return _p$6;
  }), () => {
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(current_value, "files");
    const _p$6 = (f) => {
      const _p$7 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio12version__key.val, [f]), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio12version__key.val, [suggestion]));
      return _p$7;
    };
    const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$4, "some", [_p$6]));
    return _p$7;
  }), () => {
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(file, "kind");
    const _p$6 = "source";
    const _p$7 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$4, _p$6);
    return _p$7;
  }), () => {
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(spec, "sources");
    const _p$6 = (f) => {
      const _p$7 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio9file__key.val, [f]), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio9file__key.val, [file]));
      return _p$7;
    };
    const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$4, "some", [_p$6]));
    return _p$7;
  }), () => {
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(suggestion, "base"))) {
      const _p$6 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(suggestion, "base"), _M0FP46vectie8moonproj7browser4host4prop(file, "sha256"));
      return _p$6;
    } else {
      const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(pinned);
      return _M0FP46vectie8moonproj7browser4host8fallback(_p$6, () => {
        const _p$7 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(suggestion, "name"), _M0FP46vectie8moonproj7browser4host4prop(file, "name"));
        return _p$7;
      });
    }
  }))) {
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$6 = "建议未绑定这份原稿。请对照交回版手动核对。";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$6]));
  }
  const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(suggestion, "replacement"), "trim", []));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$6, () => {
    const _p$7 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(suggestion, "original"), _M0FP46vectie8moonproj7browser4host4prop(suggestion, "replacement"));
    return _p$7;
  }))) {
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$7 = "没有可应用的替换文字。";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$7]));
  }
  return _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15founder__studio13api__bindings, "dependency_0"), "unique"), [lines, _M0FP46vectie8moonproj7browser4host4prop(suggestion, "original")]);
}
function _M0FP46vectie8moonproj7browser15founder__studio4jsonN16_2aasync__driverS897(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const res = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(res, "ok"));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        let _tmp$4;
        const _p$3 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "error"));
        const _p$4 = "string";
        const _p$5 = _M0FP46vectie8moonproj7browser4host4same(_p$3, _p$4);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$5)) {
          _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "error");
        } else {
          const _p$6 = "读取失败，请重试。";
          _tmp$4 = _p$6;
        }
        const _bind$3 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_tmp$4]));
        let _tmp$5;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$5 = _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_cont_param));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._2;
      const _cont = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_cont_param, "json", []), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser15founder__studio4jsonN16_2aasync__driverS897(new _M0DTP46vectie8moonproj7browser15founder__studio55_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ejsonL5StateS3068State__0(_cont_param$2, _cont_param));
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15founder__studio55_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ejsonL5StateS3068State__0(_payload, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15founder__studio4json(url, data) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("fetch");
      let _tmp$3;
      if (_M0FP46vectie8moonproj7browser4host6truthy(data)) {
        const _p$2 = "POST";
        const _tmp$4 = { _0: "method", _1: _p$2 };
        const _p$3 = "application/json";
        _tmp$3 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, { _0: "headers", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$3 }], 1)) }, { _0: "body", _1: _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [data]) }], 3));
      } else {
        _tmp$3 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      }
      return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [url, _tmp$3]);
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser15founder__studio4jsonN16_2aasync__driverS897(new _M0DTP46vectie8moonproj7browser15founder__studio55_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ejsonL5StateS3068State__1(_cont_param, _cont, _err_cont));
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
      return _M0FP46vectie8moonproj7browser15founder__studio4jsonN16_2aasync__driverS897(new _M0DTP46vectie8moonproj7browser15founder__studio55_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ejsonL5StateS3068State__1(_payload, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}
function _M0FP46vectie8moonproj7browser15founder__studio4copy(spec, file, action, arg_3) {
  const fields = _M0FP46vectie8moonproj7browser4host14default__value(arg_3, () => _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
  const _p$2 = "/api/company/plan/tasks/";
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host7combine(_p$2, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("encodeURIComponent"), [_M0FP46vectie8moonproj7browser4host4prop(spec, "task")]));
  const _p$3 = "/";
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host7combine(_M0FP46vectie8moonproj7browser4host7combine(_tmp$2, _p$3), action);
  const _p$4 = "-copy";
  return _M0FP46vectie8moonproj7browser15founder__studio4json(_M0FP46vectie8moonproj7browser4host7combine(_tmp$3, _p$4), _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "file_source", _1: _M0FP46vectie8moonproj7browser4host4prop(file, "source") }, { _0: "name", _1: _M0FP46vectie8moonproj7browser4host4prop(file, "name") }, { _0: "sha256", _1: _M0FP46vectie8moonproj7browser4host4prop(file, "sha256") }, { _0: "authority", _1: _M0FP46vectie8moonproj7browser4host4prop(spec, "authority") }], 4)), fields, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]));
}
function _M0FP46vectie8moonproj7browser15founder__studio14create__studioN4jumpS931(_env, index) {
  const outline = _env._4;
  const paragraphs = _env._3;
  const view = _env._2;
  const paper = _env._1;
  const dir = _env._0;
  const p = _M0FP46vectie8moonproj7browser4host6lookup(paragraphs.val, index);
  const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(p);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
    return _M0FP46vectie8moonproj7browser4host5undef();
  }
  const _p$3 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(view, "clientWidth")) < 700;
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$3, () => {
    const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(outline, "hidden"));
    return _p$4;
  }))) {
    _M0FP46vectie8moonproj7browser4host4call(dir.val, "click", []);
  }
  const _p$4 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(p, "offsetTop")) - 12;
  _M0FP46vectie8moonproj7browser4host3put(paper, "scrollTop", _p$4);
  return _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS932(_state) {
  const _State_0 = _state;
  const serial = _State_0._10;
  const kind = _State_0._9;
  const next = _State_0._8;
  const controls = _State_0._7;
  const notify = _State_0._6;
  const token = _State_0._5;
  const bytes = _State_0._4;
  const note = _State_0._3;
  const suggestions = _State_0._2;
  const open_value = _State_0._1;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _value = _Ok._0;
    if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
    }
  } else {
    const _Err = _cont_param;
    const _thrown = _Err._0;
    const _p$2 = !_M0FP46vectie8moonproj7browser4host4same(serial, token.val);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
    }
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(notify, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_thrown, "message"), () => {
      const _p$3 = "无法读取，请重试。";
      return _p$3;
    })]));
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _p$3 = "work";
    const _p$4 = _M0FP46vectie8moonproj7browser4host4same(kind, _p$3);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$4, () => {
      const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(bytes.val);
      return _p$5;
    }))) {
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$2 = _M0FP46vectie8moonproj7browser15founder__studio6button.val;
        const _p$5 = "查看原件";
        const _p$6 = () => {
          const _tmp$3 = open_value.val;
          const _p$7 = "source";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [next, _p$7]);
        };
        return _M0FP46vectie8moonproj7browser4host4call(note, "append", [_M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [_p$5, _p$6])]);
      });
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
    }
  }
  const _p$2 = _M0FP46vectie8moonproj7browser4host4same(serial, token.val);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => controls());
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(suggestions.val, []));
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS933(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const serial = _State_0._14;
        const kind = _State_0._13;
        const navigate = _State_0._12;
        const restore = _State_0._11;
        const notify = _State_0._10;
        const last_position = _State_0._9;
        const editable = _State_0._8;
        const spot = _State_0._7;
        const paragraphs = _State_0._6;
        const token = _State_0._5;
        const previous = _State_0._4;
        const doc = _State_0._3;
        const paper = _State_0._2;
        const file = _State_0._1;
        const _cont_param = _State_0._0;
        const _p$2 = !_M0FP46vectie8moonproj7browser4host4same(serial, token.val);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          doc.val = _cont_param;
          return doc.val;
        });
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(doc.val, "rows");
          const _p$3 = (arg_0, i) => {
            const text = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "text");
            const depth = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "depth");
            const editable$2 = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "editable");
            const _tmp$4 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
            const _p$4 = "p";
            const p = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$4, text]);
            if (_M0FP46vectie8moonproj7browser4host6truthy(depth)) {
              _M0FP46vectie8moonproj7browser4host3put(_M0FP46vectie8moonproj7browser4host4prop(p, "dataset"), "depth", depth);
            }
            const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(doc.val, "type");
            const _p$5 = "slides";
            const _p$6 = _M0FP46vectie8moonproj7browser4host4same(_tmp$5, _p$5);
            if (_M0FP46vectie8moonproj7browser4host6truthy(_p$6)) {
              _M0FP46vectie8moonproj7browser4host3put(_M0FP46vectie8moonproj7browser4host4prop(p, "dataset"), "page", _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("String"), [_M0FP46vectie8moonproj7browser4host7combine(i, 1)]));
            }
            _M0FP46vectie8moonproj7browser4host3put(_M0FP46vectie8moonproj7browser4host4prop(p, "dataset"), "editable", _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("String"), [editable$2]));
            const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(editable$2);
            if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$7, () => {
              const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(doc.val, "type");
              const _p$8 = "word";
              const _p$9 = _M0FP46vectie8moonproj7browser4host4same(_tmp$6, _p$8);
              return _p$9;
            }))) {
              const _p$8 = "复杂格式 · 请在 MoonDesk 编辑";
              _M0FP46vectie8moonproj7browser4host3put(p, "title", _p$8);
            }
            if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(editable$2, () => {
              const _p$8 = "work";
              const _p$9 = _M0FP46vectie8moonproj7browser4host4same(kind, _p$8);
              return _p$9;
            }))) {
              const _p$8 = "aria-label";
              const _p$9 = "正文第 ";
              const _tmp$6 = _M0FP46vectie8moonproj7browser4host7combine(_p$9, _M0FP46vectie8moonproj7browser4host7combine(i, 1));
              const _p$10 = " 段";
              _M0FP46vectie8moonproj7browser4host4call(p, "setAttribute", [_p$8, _M0FP46vectie8moonproj7browser4host7combine(_tmp$6, _p$10)]);
            }
            return p;
          };
          paragraphs.val = _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "map", [_p$3]);
          return paragraphs.val;
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$3 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "from", [paragraphs.val]);
          return _M0FP46vectie8moonproj7browser4host4call(paper, "replaceChildren", _M0FP46vectie8moonproj7browser4host6spread([_p$3]));
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          let _tmp$3;
          const _p$3 = "work";
          const _p$4 = _M0FP46vectie8moonproj7browser4host4same(kind, _p$3);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$4)) {
            _tmp$3 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio4read.val, [_M0FP46vectie8moonproj7browser4host6invoke(last_position, [])]), () => 0);
          } else {
            _tmp$3 = 0;
          }
          spot.val = _tmp$3;
          return spot.val;
        });
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => restore());
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          let _tmp$3;
          const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(editable.val, []));
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
            const _p$4 = "只读 · ";
            _tmp$3 = _M0FP46vectie8moonproj7browser4host7combine(_p$4, _M0FP46vectie8moonproj7browser4host4prop(file.val, "name"));
          } else {
            const _p$4 = _M0FP46vectie8moonproj7browser4host4same(previous.val, _M0FP46vectie8moonproj7browser4host4prop(file.val, "sha256"));
            if (_M0FP46vectie8moonproj7browser4host6truthy(_p$4)) {
              const _p$5 = "";
              _tmp$3 = _p$5;
            } else {
              const _p$5 = "已保存至 MoonDesk";
              _tmp$3 = _p$5;
            }
          }
          return _M0FP46vectie8moonproj7browser4host6invoke(notify, [_tmp$3]);
        });
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => navigate());
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._19;
        const _cont = _State_1._18;
        const saved = _State_1._17;
        const serial$2 = _State_1._16;
        const kind$2 = _State_1._15;
        const next = _State_1._14;
        const navigate$2 = _State_1._13;
        const restore$2 = _State_1._12;
        const notify$2 = _State_1._11;
        const last_position$2 = _State_1._10;
        const editable$2 = _State_1._9;
        const spot$2 = _State_1._8;
        const paragraphs$2 = _State_1._7;
        const token$2 = _State_1._6;
        const previous$2 = _State_1._5;
        const bytes = _State_1._4;
        const doc$2 = _State_1._3;
        const paper$2 = _State_1._2;
        const file$2 = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(serial$2, token$2.val);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          bytes.val = _cont_param$2;
          return bytes.val;
        });
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          previous$2.val = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(saved.val, "sha256"), () => _M0FP46vectie8moonproj7browser4host4prop(next, "sha256"));
          return previous$2.val;
        });
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15founder__studio13api__bindings, "dependency_1"), "manuscript"), [_M0FP46vectie8moonproj7browser4host4prop(next, "name"), _cont_param$2]), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS933(new _M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3368State__0(_cont_param$3, file$2, paper$2, doc$2, previous$2, token$2, paragraphs$2, spot$2, editable$2, last_position$2, notify$2, restore$2, navigate$2, kind$2, serial$2));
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
        let _tmp$3;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$3 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3368State__0(_payload, file$2, paper$2, doc$2, previous$2, token$2, paragraphs$2, spot$2, editable$2, last_position$2, notify$2, restore$2, navigate$2, kind$2, serial$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._19;
        const _cont$2 = _State_2._18;
        const saved$2 = _State_2._17;
        const serial$3 = _State_2._16;
        const kind$3 = _State_2._15;
        const next$2 = _State_2._14;
        const navigate$3 = _State_2._13;
        const restore$3 = _State_2._12;
        const notify$3 = _State_2._11;
        const last_position$3 = _State_2._10;
        const editable$3 = _State_2._9;
        const spot$3 = _State_2._8;
        const paragraphs$3 = _State_2._7;
        const token$3 = _State_2._6;
        const previous$3 = _State_2._5;
        const bytes$2 = _State_2._4;
        const doc$3 = _State_2._3;
        const paper$3 = _State_2._2;
        const file$3 = _State_2._1;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(saved$2.val, "data"))) {
          const _bind$13 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15founder__studio13api__bindings, "dependency_1"), "verified"), [_M0FP46vectie8moonproj7browser4host4prop(saved$2.val, "data"), _M0FP46vectie8moonproj7browser4host4prop(saved$2.val, "sha256")]), (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$14 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS933(new _M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3368State__1(_cont_param$3, file$3, paper$3, doc$3, bytes$2, previous$3, token$3, paragraphs$3, spot$3, editable$3, last_position$3, notify$3, restore$3, navigate$3, next$2, kind$3, serial$3, saved$2, _cont$2, _err_cont$2));
              let _tmp$5;
              if (_bind$14.$tag === 1) {
                const _ok = _bind$14;
                _tmp$5 = _ok._0;
              } else {
                const _err$2 = _bind$14;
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
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$5 = _ok._0;
          } else {
            return _bind$13;
          }
          const _tmp$6 = _tmp$5;
          if (_tmp$6.$tag === 1) {
            const _Some = _tmp$6;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3368State__1(_payload, file$3, paper$3, doc$3, bytes$2, previous$3, token$3, paragraphs$3, spot$3, editable$3, last_position$3, notify$3, restore$3, navigate$3, next$2, kind$3, serial$3, saved$2, _cont$2, _err_cont$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          const _bind$13 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio7archive.val, [next$2]), (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$14 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS933(new _M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3368State__1(_cont_param$3, file$3, paper$3, doc$3, bytes$2, previous$3, token$3, paragraphs$3, spot$3, editable$3, last_position$3, notify$3, restore$3, navigate$3, next$2, kind$3, serial$3, saved$2, _cont$2, _err_cont$2));
              let _tmp$5;
              if (_bind$14.$tag === 1) {
                const _ok = _bind$14;
                _tmp$5 = _ok._0;
              } else {
                const _err$2 = _bind$14;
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
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$5 = _ok._0;
          } else {
            return _bind$13;
          }
          const _tmp$6 = _tmp$5;
          if (_tmp$6.$tag === 1) {
            const _Some = _tmp$6;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3368State__1(_payload, file$3, paper$3, doc$3, bytes$2, previous$3, token$3, paragraphs$3, spot$3, editable$3, last_position$3, notify$3, restore$3, navigate$3, next$2, kind$3, serial$3, saved$2, _cont$2, _err_cont$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._19;
        const _cont$3 = _State_3._18;
        const saved$3 = _State_3._17;
        const serial$4 = _State_3._16;
        const kind$4 = _State_3._15;
        const next$3 = _State_3._14;
        const navigate$4 = _State_3._13;
        const restore$4 = _State_3._12;
        const notify$4 = _State_3._11;
        const last_position$4 = _State_3._10;
        const editable$4 = _State_3._9;
        const spot$4 = _State_3._8;
        const paragraphs$4 = _State_3._7;
        const token$4 = _State_3._6;
        const previous$4 = _State_3._5;
        const bytes$3 = _State_3._4;
        const doc$4 = _State_3._3;
        const paper$4 = _State_3._2;
        const file$4 = _State_3._1;
        const _cont_param$3 = _State_3._0;
        saved$3.val = _cont_param$3;
        saved$3.val;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3368State__2(undefined, file$4, paper$4, doc$4, bytes$3, previous$4, token$4, paragraphs$4, spot$4, editable$4, last_position$4, notify$4, restore$4, navigate$4, next$3, kind$4, serial$4, saved$3, _cont$3, _err_cont$3);
        continue _L;
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS934(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const _arg = _State_0._2;
      const result_value = _State_0._1;
      const _cont_param = _State_0._0;
      const arguments$$ = [_arg, result_value, _cont_param];
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15founder__studio13api__bindings, "dependency_1"), "candidate"), arguments$$));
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
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const file = _State_1._1;
      const _cont_param = _State_1._0;
      const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "length"));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$2, () => {
        const _p$3 = _M0FP46vectie8moonproj7browser4host6scalar(_cont_param, "length") > 10485760;
        return _p$3;
      }))) {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$3 = "文件为空或超过 10 MiB。";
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
      const _arg = file.val;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15founder__studio13api__bindings, "dependency_1"), "digest"), [_cont_param]), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS934(new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS4688State__0(_cont_param$2, _cont_param, _arg));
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS4688State__0(_payload, _cont_param, _arg);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15founder__studio14create__studioN5buildS935(_env) {
  const doc = _env._4;
  const lines = _env._3;
  const bytes = _env._2;
  const dirty = _env._1;
  const file = _env._0;
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    if (_M0FP46vectie8moonproj7browser4host6truthy(dirty.val)) {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15founder__studio13api__bindings, "dependency_1"), "serialize"), [doc.val, bytes.val, _M0FP46vectie8moonproj7browser4host6invoke(lines, [])]), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS934(new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS4688State__1(_cont_param, file, _cont, _err_cont));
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
        return _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS934(new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS4688State__1(_payload, file, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    } else {
      return _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS934(new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS4688State__1(bytes.val, file, _cont, _err_cont));
    }
  });
}
function _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS936(_state) {
  const _State_0 = _state;
  const controls = _State_0._4;
  const notify = _State_0._3;
  const busy = _State_0._2;
  const suggestions = _State_0._1;
  const _cont_param = _State_0._0;
  let stored;
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    stored = _Ok._0;
  } else {
    const _Err = _cont_param;
    const _thrown = _Err._0;
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(notify, [_M0FP46vectie8moonproj7browser4host4prop(_thrown, "message")]));
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    stored = false;
  }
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
  const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => controls());
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(suggestions.val, []));
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(stored));
}
function _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS937(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const f = _State_0._9;
        const version_options = _State_0._8;
        const notify = _State_0._7;
        const work = _State_0._6;
        const dirty = _State_0._5;
        const previous = _State_0._4;
        const bytes = _State_0._3;
        const file = _State_0._2;
        const key = _State_0._1;
        const _cont_param = _State_0._0;
        bytes.val = _cont_param;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          previous.val = _M0FP46vectie8moonproj7browser4host4prop(f, "sha256");
          return previous.val;
        });
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          work.val = file.val;
          return work.val;
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio8remember.val, [key, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio9file__key.val, [work.val])]));
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          dirty.val = false;
          return dirty.val;
        });
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => version_options());
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "已保存至 MoonDesk";
          return _M0FP46vectie8moonproj7browser4host6invoke(notify, [_p$2]);
        });
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._11;
        const _cont = _State_1._10;
        const f$2 = _State_1._9;
        const version_options$2 = _State_1._8;
        const notify$2 = _State_1._7;
        const work$2 = _State_1._6;
        const dirty$2 = _State_1._5;
        const previous$2 = _State_1._4;
        const bytes$2 = _State_1._3;
        const file$2 = _State_1._2;
        const key$2 = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _p$2 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "sha256"), _M0FP46vectie8moonproj7browser4host4prop(f$2, "sha256"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$3 = "保存尚未确认，请保留本地副本。";
          const _bind$9 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$3]));
          let _tmp$4;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$4 = _ok._0;
          } else {
            return _bind$9;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
        }
        const _bind$9 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15founder__studio13api__bindings, "dependency_1"), "verified"), [_M0FP46vectie8moonproj7browser4host4prop(f$2, "data"), _M0FP46vectie8moonproj7browser4host4prop(f$2, "sha256")]), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS937(new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5018State__0(_cont_param$3, key$2, file$2, bytes$2, previous$2, dirty$2, work$2, notify$2, version_options$2, f$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5018State__0(_payload, key$2, file$2, bytes$2, previous$2, dirty$2, work$2, notify$2, version_options$2, f$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._11;
        const _cont$2 = _State_2._10;
        const version_options$3 = _State_2._9;
        const notify$3 = _State_2._8;
        const work$3 = _State_2._7;
        const dirty$3 = _State_2._6;
        const previous$3 = _State_2._5;
        const bytes$3 = _State_2._4;
        const file$3 = _State_2._3;
        const spec = _State_2._2;
        const key$3 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _bind$10 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$5 = spec.val;
          const _tmp$6 = file$3.val;
          const _p$3 = "save";
          return _M0FP46vectie8moonproj7browser15founder__studio4copy(_tmp$5, _tmp$6, _p$3, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "previous", _1: previous$3.val }, { _0: "digest", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param$3, "sha256") }, { _0: "data", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param$3, "data") }], 3)));
        }, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS937(new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5018State__1(_cont_param$4, key$3, file$3, bytes$3, previous$3, dirty$3, work$3, notify$3, version_options$3, _cont_param$3, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5018State__1(_payload, key$3, file$3, bytes$3, previous$3, dirty$3, work$3, notify$3, version_options$3, _cont_param$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS938(_state) {
  const _State_0 = _state;
  const notify = _State_0._1;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _value = _Ok._0;
    if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
    }
  } else {
    const _Err = _cont_param;
    const _thrown = _Err._0;
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(notify, [_M0FP46vectie8moonproj7browser4host4prop(_thrown, "message")]));
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS939(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const _arg = _State_0._4;
      const _arg$2 = _State_0._3;
      const link = _State_0._2;
      const f = _State_0._1;
      const _cont_param = _State_0._0;
      _M0FP46vectie8moonproj7browser4host3put(link, "href", _M0FP46vectie8moonproj7browser4host4call(_arg$2, "createObjectURL", [_M0FP46vectie8moonproj7browser4host4make(_arg, [_M0FP46vectie8moonproj7browser4host8sequence([_cont_param])])]));
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(link, "download", _M0FP46vectie8moonproj7browser4host4prop(f, "name")));
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(link, "click", []));
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("setTimeout");
        const _p$2 = () => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("URL"), "revokeObjectURL", [_M0FP46vectie8moonproj7browser4host4prop(link, "href")]);
        return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$2, 30000]);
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
      const _err_cont = _State_1._2;
      const _cont = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _tmp$3 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
        const _p$2 = "a";
        return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$2]);
      });
      let link;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        link = _ok._0;
      } else {
        return _bind$3;
      }
      const _arg = _M0FP46vectie8moonproj7browser4host13global__value("URL");
      const _arg$2 = _M0FP46vectie8moonproj7browser4host13global__value("Blob");
      const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15founder__studio13api__bindings, "dependency_1"), "verified"), [_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "data"), _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "sha256")]), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS939(new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5828State__0(_cont_param$2, _cont_param, link, _arg, _arg$2));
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5828State__0(_payload, _cont_param, link, _arg, _arg$2);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS940(_state) {
  const _State_0 = _state;
  const controls = _State_0._3;
  const notify = _State_0._2;
  const busy = _State_0._1;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _thrown = _Err._0;
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(notify, [_M0FP46vectie8moonproj7browser4host4prop(_thrown, "message")]));
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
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
  const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => controls());
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS941(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const result_value = _State_0._5;
        const notify = _State_0._4;
        const emit = _State_0._3;
        const view = _State_0._2;
        const spec = _State_0._1;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(spec.val, "candidate"));
          return _M0FP46vectie8moonproj7browser4host8fallback(_p$2, () => {
            const _p$3 = ".studio-candidate";
            const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(emit, [_p$3, _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [_M0FP46vectie8moonproj7browser4host4prop(result_value, "files")])]));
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
          const _p$2 = "请返回当前工作重试。";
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "已准备候选版，请核对交付内容。";
          return _M0FP46vectie8moonproj7browser4host6invoke(notify, [_p$2]);
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("requestAnimationFrame");
          const _p$2 = () => {
            const _p$3 = ".job-app-window";
            const _tmp$5 = _M0FP46vectie8moonproj7browser4host4call(view, "closest", [_p$3]);
            const _p$4 = "#packet-summary";
            const _tmp$6 = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$5, "querySelector", [_p$4]);
            const _p$5 = "center";
            return _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$6, "scrollIntoView", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$5 }], 1))]);
          };
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$2]);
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
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._8;
        const _bind$6 = _$42$for_1._7;
        const _bind$7 = _$42$for_1._6;
        const result_value$2 = _$42$for_1._5;
        const notify$2 = _$42$for_1._4;
        const emit$2 = _$42$for_1._3;
        const view$2 = _$42$for_1._2;
        const spec$2 = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$6) {
          const f = _bind$7[_];
          const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15founder__studio13api__bindings, "dependency_1"), "verified"), [_M0FP46vectie8moonproj7browser4host4prop(f, "data"), _M0FP46vectie8moonproj7browser4host4prop(f, "sha256")]), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$9 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS941(_cont, new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS6288State__2(_cont_param, spec$2, view$2, emit$2, notify$2, result_value$2, _, _bind$7, _bind$6, _err_cont));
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
            _tmp$2 = new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS6288State__2(_payload, spec$2, view$2, emit$2, notify$2, result_value$2, _, _bind$7, _bind$6, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS6288State__0(undefined, spec$2, view$2, emit$2, notify$2, result_value$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._9;
        const _bind$8 = _State_2._8;
        const _bind$9 = _State_2._7;
        const _$2 = _State_2._6;
        const result_value$3 = _State_2._5;
        const notify$3 = _State_2._4;
        const emit$3 = _State_2._3;
        const view$3 = _State_2._2;
        const spec$3 = _State_2._1;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS6289_2afor__1(_$2 + 1 | 0, spec$3, view$3, emit$3, notify$3, result_value$3, _bind$9, _bind$8, _err_cont$2);
        continue _L;
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const notify$4 = _State_3._5;
        const emit$4 = _State_3._4;
        const previous = _State_3._3;
        const view$4 = _State_3._2;
        const spec$4 = _State_3._1;
        const _cont_param = _State_3._0;
        const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "files"), "length"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$2, () => {
          const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(previous.val, _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "sha256"));
          return _p$3;
        }))) {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$3 = "已保存版本发生变化，请先重新读取。";
          const _bind$10 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$3]));
          let _tmp$5;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$5 = _ok._0;
          } else {
            return _bind$10;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
        }
        const _bind$10 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "files"));
        const _bind$11 = _bind$10.length;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS6289_2afor__1(0, spec$4, view$4, emit$4, notify$4, _cont_param, _bind$10, _bind$11, _err_cont$3);
        continue _L;
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15founder__studio14create__studioN13show__passageS942(_env, s) {
  const paragraphs = _env._7;
  const doc = _env._6;
  const lines = _env._5;
  const mode = _env._4;
  const _env$2 = _env._3;
  const paper = _env._2;
  const spec = _env._1;
  const file = _env._0;
  const _tmp$2 = mode.val;
  const _p$2 = "work";
  const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$2, _p$2);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$3, () => {
    const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(doc.val);
    return _p$4;
  }))) {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$4 = "请先返回工作稿。";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$4]));
  }
  const location = _M0FP46vectie8moonproj7browser15founder__studio14locate__change(spec.val, file.val, s, _M0FP46vectie8moonproj7browser4host6invoke(lines, []));
  const p = _M0FP46vectie8moonproj7browser4host6lookup(paragraphs.val, _M0FP46vectie8moonproj7browser4host4prop(location, "index"));
  const _p$4 = "[data-located]";
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(paper, "querySelectorAll", [_p$4]));
  const _bind$4 = _bind$3.length;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$4) {
      const row = _bind$3[_];
      const _p$5 = "data-located";
      _M0FP46vectie8moonproj7browser4host4call(row, "removeAttribute", [_p$5]);
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(p, "dataset");
  const _p$5 = "true";
  _M0FP46vectie8moonproj7browser4host3put(_tmp$4, "located", _p$5);
  _M0FP46vectie8moonproj7browser15founder__studio14create__studioN4jumpS931(_env$2, _M0FP46vectie8moonproj7browser4host4prop(location, "index"));
  return _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "p", _1: p }], 1)), location, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
}
function _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS943(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const history = _State_0._5;
      const apply_value = _State_0._4;
      const notify = _State_0._3;
      const previous = _State_0._2;
      const suggestions = _State_0._1;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio8remember.val, [history, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "applied", _1: apply_value }, { _0: "digest", _1: previous.val }, { _0: "time", _1: _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Date"), "now", []) }], 3))]));
      let recorded;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        recorded = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        let _tmp$3;
        if (_M0FP46vectie8moonproj7browser4host6truthy(recorded)) {
          if (_M0FP46vectie8moonproj7browser4host6truthy(apply_value)) {
            const _p$2 = "已写入工作稿，尚未验收。";
            _tmp$3 = _p$2;
          } else {
            const _p$2 = "已保留原文。";
            _tmp$3 = _p$2;
          }
        } else {
          const _p$2 = "无法保存处理记录，请核对工作稿。";
          _tmp$3 = _p$2;
        }
        return _M0FP46vectie8moonproj7browser4host6invoke(notify, [_tmp$3]);
      });
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(suggestions.val, []));
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
    } else {
      const _State_1 = _state$2;
      const original = _State_1._10;
      const p = _State_1._9;
      const history = _State_1._8;
      const apply_value = _State_1._7;
      const controls = _State_1._6;
      const notify = _State_1._5;
      const dirty = _State_1._4;
      const previous = _State_1._3;
      const suggestions = _State_1._2;
      const motion = _State_1._1;
      const _cont_param = _State_1._0;
      const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_cont_param);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(p, "textContent", original));
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          dirty.val = false;
          return dirty.val;
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => controls());
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
      }
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(motion, []));
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$3)) {
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$3 = "var(--accent-soft)";
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "backgroundColor", _1: _p$3 }], 1));
          const _p$4 = "transparent";
          return _M0FP46vectie8moonproj7browser4host4call(p, "animate", [_M0FP46vectie8moonproj7browser4host8sequence([_tmp$4, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "backgroundColor", _1: _p$4 }], 1))]), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "duration", _1: 650 }], 1))]);
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15founder__studio163_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuild_2eshow__passage_2edecideL5StateS6958State__0(undefined, suggestions, previous, notify, apply_value, history);
        continue;
      } else {
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15founder__studio163_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuild_2eshow__passage_2edecideL5StateS6958State__0(undefined, suggestions, previous, notify, apply_value, history);
        continue;
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15founder__studio14create__studioN6decideS944(_env, s, apply_value) {
  const history_key = _env._11;
  const mark = _env._10;
  const editable = _env._9;
  const dirty = _env._8;
  const notify = _env._7;
  const controls = _env._6;
  const busy = _env._5;
  const suggestions = _env._4;
  const previous = _env._3;
  const persist = _env._2;
  const motion = _env._1;
  const _env$2 = _env._0;
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(busy.val, () => dirty.val), () => {
      const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(editable.val, []));
      return _p$2;
    }));
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$2)) {
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$2 = "请先保存并返回工作稿。";
        return _M0FP46vectie8moonproj7browser4host6invoke(notify, [_p$2]);
      });
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
    }
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(history_key, [s]));
    let history;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      history = _ok._0;
    } else {
      return _bind$4;
    }
    if (_M0FP46vectie8moonproj7browser4host6truthy(apply_value)) {
      const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser15founder__studio14create__studioN13show__passageS942(_env$2, s));
      let group_12971;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        group_12971 = _ok._0;
      } else {
        return _bind$5;
      }
      const p = _M0FP46vectie8moonproj7browser4host4prop(group_12971, "p");
      const at = _M0FP46vectie8moonproj7browser4host4prop(group_12971, "at");
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(p, "dataset"), "editable");
      const _p$2 = "true";
      const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$2);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
        const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$4 = "此段包含复杂格式，请在 MoonDesk 处理。";
        const _bind$6 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$4]));
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
      }
      const original = _M0FP46vectie8moonproj7browser4host4prop(p, "textContent");
      const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(p, "textContent", _M0FP46vectie8moonproj7browser4host7combine(_M0FP46vectie8moonproj7browser4host7combine(_M0FP46vectie8moonproj7browser4host4call(original, "slice", [0, at]), _M0FP46vectie8moonproj7browser4host4prop(s, "replacement")), _M0FP46vectie8moonproj7browser4host4call(original, "slice", [_M0FP46vectie8moonproj7browser4host7combine(at, _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(s, "original"), "length"))]))));
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => mark());
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(persist.val, []), (_cont_param) => {
        let _err;
        _L: {
          const _bind$9 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS943(new _M0DTP46vectie8moonproj7browser15founder__studio163_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuild_2eshow__passage_2edecideL5StateS6958State__1(_cont_param, motion, suggestions, previous, dirty, notify, controls, apply_value, history, p, original));
          let _tmp$4;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$4 = _ok._0;
          } else {
            const _err$2 = _bind$9;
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
        return _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS943(new _M0DTP46vectie8moonproj7browser15founder__studio163_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuild_2eshow__passage_2edecideL5StateS6958State__1(_payload, motion, suggestions, previous, dirty, notify, controls, apply_value, history, p, original));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    } else {
      return _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS943(new _M0DTP46vectie8moonproj7browser15founder__studio163_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuild_2eshow__passage_2edecideL5StateS6958State__0(undefined, suggestions, previous, notify, apply_value, history));
    }
  });
}
function _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS945(_state) {
  const _State_0 = _state;
  const error_value = _State_0._1;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _value = _Ok._0;
    if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
    }
  } else {
    const _Err = _cont_param;
    const _thrown = _Err._0;
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host3put(error_value, "textContent", _M0FP46vectie8moonproj7browser4host4prop(_thrown, "message")));
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS946(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
}
function _M0FP46vectie8moonproj7browser15founder__studio14create__studio(spec, key, motion) {
  const spec$2 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(spec);
  const file = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
  const mode = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
  const dir = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
  const open_value = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
  const persist = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
  const download_draft = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
  const handoff = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
  const quote_selection = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
  const suggestions = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
  const _tmp$2 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
  const _p$2 = "div";
  const _p$3 = "manuscript";
  const view = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [_p$2, _M0FP46vectie8moonproj7browser4host6absent, _p$3]);
  const _tmp$3 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
  const _p$4 = "section";
  const _p$5 = "editor-suggestions";
  const aside = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$4, _M0FP46vectie8moonproj7browser4host6absent, _p$5]);
  const _tmp$4 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
  const _p$6 = "div";
  const _p$7 = "manuscript-bar";
  const bar = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$6, _M0FP46vectie8moonproj7browser4host6absent, _p$7]);
  const _tmp$5 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
  const _p$8 = "div";
  const _p$9 = "manuscript-body";
  const content = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_p$8, _M0FP46vectie8moonproj7browser4host6absent, _p$9]);
  const _tmp$6 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
  const _p$10 = "nav";
  const _p$11 = "manuscript-outline";
  const outline = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$6, [_p$10, _M0FP46vectie8moonproj7browser4host6absent, _p$11]);
  const _tmp$7 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
  const _p$12 = "article";
  const _p$13 = "paper";
  const paper = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [_p$12, _M0FP46vectie8moonproj7browser4host6absent, _p$13]);
  const _tmp$8 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
  const _p$14 = "div";
  const _p$15 = "manuscript-note";
  const note = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$8, [_p$14, _M0FP46vectie8moonproj7browser4host6absent, _p$15]);
  const _tmp$9 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
  const _p$16 = "select";
  const versions = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$9, [_p$16]);
  const _p$17 = "aria-label";
  const _p$18 = "查看版本";
  _M0FP46vectie8moonproj7browser4host4call(versions, "setAttribute", [_p$17, _p$18]);
  const _p$19 = "aria-label";
  const _p$20 = "文档与章节";
  _M0FP46vectie8moonproj7browser4host4call(outline, "setAttribute", [_p$19, _p$20]);
  const _p$21 = "role";
  const _p$22 = "status";
  _M0FP46vectie8moonproj7browser4host4call(note, "setAttribute", [_p$21, _p$22]);
  const _tmp$10 = _M0FP46vectie8moonproj7browser15founder__studio6button.val;
  const _p$23 = "目录";
  const _p$24 = () => {
    const _p$25 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(outline, "hidden"));
    _M0FP46vectie8moonproj7browser4host3put(outline, "hidden", _p$25);
    const _tmp$11 = dir.val;
    const _p$26 = "aria-expanded";
    const _tmp$12 = _M0FP46vectie8moonproj7browser4host13global__value("String");
    const _p$27 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(outline, "hidden"));
    _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "setAttribute", [_p$26, _M0FP46vectie8moonproj7browser4host6invoke(_tmp$12, [_p$27])]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  dir.val = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$10, [_p$23, _p$24]);
  const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("matchMedia");
  const _p$25 = "(max-width: 1250px)";
  _M0FP46vectie8moonproj7browser4host3put(outline, "hidden", _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$11, [_p$25]), "matches"));
  const _tmp$12 = dir.val;
  const _p$26 = "aria-expanded";
  const _tmp$13 = _M0FP46vectie8moonproj7browser4host13global__value("String");
  const _p$27 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(outline, "hidden"));
  _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "setAttribute", [_p$26, _M0FP46vectie8moonproj7browser4host6invoke(_tmp$13, [_p$27])]);
  const _tmp$14 = _M0FP46vectie8moonproj7browser15founder__studio6button.val;
  const _p$28 = "保存";
  const _p$29 = () => _M0FP46vectie8moonproj7browser4host6invoke(persist.val, []);
  const save = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$14, [_p$28, _p$29]);
  const _tmp$15 = _M0FP46vectie8moonproj7browser15founder__studio6button.val;
  const _p$30 = "重新读取";
  const _p$31 = () => _M0FP46vectie8moonproj7browser4host6invoke(open_value.val, [file.val, mode.val]);
  const refresh = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$15, [_p$30, _p$31]);
  const _tmp$16 = _M0FP46vectie8moonproj7browser15founder__studio6button.val;
  const _p$32 = "准备验收";
  const _p$33 = () => _M0FP46vectie8moonproj7browser4host6invoke(handoff.val, []);
  const submit = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$16, [_p$32, _p$33]);
  const _tmp$17 = _M0FP46vectie8moonproj7browser15founder__studio6button.val;
  const _p$34 = "下载此稿";
  const _p$35 = () => _M0FP46vectie8moonproj7browser4host6invoke(download_draft.val, []);
  const download = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$17, [_p$34, _p$35]);
  const _tmp$18 = _M0FP46vectie8moonproj7browser15founder__studio6button.val;
  const _p$36 = "选段问团队";
  const _p$37 = () => _M0FP46vectie8moonproj7browser4host6invoke(quote_selection.val, []);
  const quote = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$18, [_p$36, _p$37]);
  _M0FP46vectie8moonproj7browser4host4call(bar, "append", [dir.val, versions, save, quote, submit, download, refresh]);
  _M0FP46vectie8moonproj7browser4host4call(content, "append", [outline, paper]);
  _M0FP46vectie8moonproj7browser4host4call(view, "append", [bar, note, content]);
  const doc = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
  const bytes = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
  const previous = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
  const dirty = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
  const busy = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
  const token = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
  const paragraphs = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host8sequence([]));
  const spot = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
  const work = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser15founder__studio14choose__source(spec$2.val, _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio4read.val, [key])));
  const editable = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
  const _p$38 = () => _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(spec$2.val, "editable"), () => {
    const _tmp$19 = mode.val;
    const _p$39 = "work";
    const _p$40 = _M0FP46vectie8moonproj7browser4host4same(_tmp$19, _p$39);
    return _p$40;
  }), () => doc.val), () => {
    const _tmp$19 = _M0FP46vectie8moonproj7browser4host4prop(doc.val, "type");
    const _p$39 = "slides";
    const _p$40 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$19, _p$39);
    return _p$40;
  });
  editable.val = _p$38;
  const _p$39 = () => {
    const _tmp$19 = paragraphs.val;
    const _p$40 = (p) => _M0FP46vectie8moonproj7browser4host4prop(p, "textContent");
    return _M0FP46vectie8moonproj7browser4host4call(_tmp$19, "map", [_p$40]);
  };
  const lines = _p$39;
  const _p$40 = () => {
    const _p$41 = ".position.";
    return _M0FP46vectie8moonproj7browser4host7combine(_M0FP46vectie8moonproj7browser4host7combine(key, _p$41), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio9file__key.val, [file.val]));
  };
  const last_position = _p$40;
  const _p$41 = (s) => {
    const _p$42 = ".review.";
    const _tmp$19 = _M0FP46vectie8moonproj7browser4host7combine(key, _p$42);
    const _tmp$20 = _M0FP46vectie8moonproj7browser15founder__studio9file__key.val;
    let _tmp$21;
    const _tmp$22 = mode.val;
    const _p$43 = "work";
    const _p$44 = _M0FP46vectie8moonproj7browser4host4same(_tmp$22, _p$43);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$44)) {
      _tmp$21 = file.val;
    } else {
      _tmp$21 = work.val;
    }
    const _tmp$23 = _M0FP46vectie8moonproj7browser4host7combine(_tmp$19, _M0FP46vectie8moonproj7browser4host6invoke(_tmp$20, [_tmp$21]));
    const _p$45 = "/";
    return _M0FP46vectie8moonproj7browser4host7combine(_M0FP46vectie8moonproj7browser4host7combine(_tmp$23, _p$45), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio12version__key.val, [s]));
  };
  const history_key = _p$41;
  const _p$42 = (target, text) => {
    const _p$43 = ".working-studio";
    const field = _M0FP46vectie8moonproj7browser4host16optional__method(_M0FP46vectie8moonproj7browser4host4call(view, "closest", [_p$43]), "querySelector", [target]);
    const _p$44 = !_M0FP46vectie8moonproj7browser4host6truthy(field);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$44)) {
      return false;
    }
    _M0FP46vectie8moonproj7browser4host3put(field, "value", text);
    const _tmp$19 = _M0FP46vectie8moonproj7browser4host13global__value("Event");
    const _p$45 = "input";
    _M0FP46vectie8moonproj7browser4host4call(field, "dispatchEvent", [_M0FP46vectie8moonproj7browser4host4make(_tmp$19, [_p$45, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    return true;
  };
  const emit = _p$42;
  const _p$43 = (msg) => {
    _M0FP46vectie8moonproj7browser4host3put(note, "textContent", msg);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  const notify = _p$43;
  const controls = () => {
    const _p$44 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(editable.val, []));
    _M0FP46vectie8moonproj7browser4host3put(save, "hidden", _p$44);
    _M0FP46vectie8moonproj7browser4host3put(save, "disabled", _M0FP46vectie8moonproj7browser4host8fallback(busy.val, () => {
      const _p$45 = !_M0FP46vectie8moonproj7browser4host6truthy(dirty.val);
      return _p$45;
    }));
    const _p$45 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(editable.val, []));
    _M0FP46vectie8moonproj7browser4host3put(submit, "hidden", _M0FP46vectie8moonproj7browser4host8fallback(_p$45, () => {
      const _p$46 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(spec$2.val, "candidate"));
      return _p$46;
    }));
    _M0FP46vectie8moonproj7browser4host3put(submit, "disabled", _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(busy.val, () => dirty.val), () => {
      const _p$46 = _M0FP46vectie8moonproj7browser4host4same(previous.val, _M0FP46vectie8moonproj7browser4host3opt(file.val, "sha256"));
      return _p$46;
    }));
    let _tmp$19;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(submit, "disabled"))) {
      const _p$46 = "先保存修改，再准备候选版";
      _tmp$19 = _p$46;
    } else {
      const _p$46 = "形成候选版，仍需另行验收";
      _tmp$19 = _p$46;
    }
    _M0FP46vectie8moonproj7browser4host3put(submit, "title", _tmp$19);
    const _p$46 = !_M0FP46vectie8moonproj7browser4host6truthy(doc.val);
    _M0FP46vectie8moonproj7browser4host3put(quote, "hidden", _M0FP46vectie8moonproj7browser4host8fallback(_p$46, () => {
      const _p$47 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(spec$2.val, "editable"));
      return _p$47;
    }));
    const _p$47 = !_M0FP46vectie8moonproj7browser4host6truthy(bytes.val);
    _M0FP46vectie8moonproj7browser4host3put(download, "disabled", _M0FP46vectie8moonproj7browser4host8fallback(_p$47, () => busy.val));
    _M0FP46vectie8moonproj7browser4host3put(refresh, "disabled", busy.val);
    _M0FP46vectie8moonproj7browser4host3put(versions, "disabled", busy.val);
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(paragraphs.val);
    const _bind$4 = _bind$3.length;
    let _tmp$20 = 0;
    while (true) {
      const _ = _tmp$20;
      if (_ < _bind$4) {
        const p = _bind$3[_];
        let state;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host6invoke(editable.val, []), () => {
          const _tmp$21 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(p, "dataset"), "editable");
          const _p$48 = "true";
          const _p$49 = _M0FP46vectie8moonproj7browser4host4same(_tmp$21, _p$48);
          return _p$49;
        }), () => {
          const _p$48 = !_M0FP46vectie8moonproj7browser4host6truthy(busy.val);
          return _p$48;
        }))) {
          const _p$48 = "plaintext-only";
          state = _p$48;
        } else {
          const _p$48 = "false";
          state = _p$48;
        }
        const _p$48 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(p, "contentEditable"), state);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$48)) {
          _M0FP46vectie8moonproj7browser4host3put(p, "contentEditable", state);
        }
        _tmp$20 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  const version_options = () => {
    const _p$44 = "work";
    const _p$45 = "我的工作稿";
    let _tmp$19;
    const _tmp$20 = mode.val;
    const _p$46 = "work";
    const _p$47 = _M0FP46vectie8moonproj7browser4host4same(_tmp$20, _p$46);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$47)) {
      _tmp$19 = file.val;
    } else {
      _tmp$19 = work.val;
    }
    const options = _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host8sequence([_p$44, _p$45, _tmp$19])]);
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4prop(spec$2.val, "sources"));
    const _bind$4 = _bind$3.length;
    let _tmp$21 = 0;
    while (true) {
      const _ = _tmp$21;
      if (_ < _bind$4) {
        const f = _bind$3[_];
        const _p$48 = "source";
        const _p$49 = "原始材料";
        _M0FP46vectie8moonproj7browser4host4call(options, "push", [_M0FP46vectie8moonproj7browser4host8sequence([_p$48, _p$49, f])]);
        _tmp$21 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$5 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4prop(spec$2.val, "reports"));
    const _bind$6 = _bind$5.length;
    let _tmp$22 = 0;
    while (true) {
      const _ = _tmp$22;
      if (_ < _bind$6) {
        const r = _bind$5[_];
        const _bind$7 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4prop(r, "files"));
        const _bind$8 = _bind$7.length;
        let _tmp$23 = 0;
        while (true) {
          const _$2 = _tmp$23;
          if (_$2 < _bind$8) {
            const f = _bind$7[_$2];
            const _p$48 = "report";
            let _tmp$24;
            const _p$49 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(r, "id"), _M0FP46vectie8moonproj7browser4host4prop(spec$2.val, "accepted"));
            if (_M0FP46vectie8moonproj7browser4host6truthy(_p$49)) {
              const _p$50 = "已采纳版";
              _tmp$24 = _p$50;
            } else {
              if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(r, "team"))) {
                const _p$50 = "团队交回版";
                _tmp$24 = _p$50;
              } else {
                const _p$50 = "候选版";
                _tmp$24 = _p$50;
              }
            }
            _M0FP46vectie8moonproj7browser4host4call(options, "push", [_M0FP46vectie8moonproj7browser4host8sequence([_p$48, _tmp$24, f])]);
            _tmp$23 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$22 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$23 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
    const _p$48 = (arg_0, i) => {
      const m = _M0FP46vectie8moonproj7browser4host3opt(arg_0, "0");
      const label = _M0FP46vectie8moonproj7browser4host3opt(arg_0, "1");
      const f = _M0FP46vectie8moonproj7browser4host3opt(arg_0, "2");
      const _tmp$24 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
      const _p$49 = "option";
      const _p$50 = " · ";
      const option = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$24, [_p$49, _M0FP46vectie8moonproj7browser4host7combine(_M0FP46vectie8moonproj7browser4host7combine(label, _p$50), _M0FP46vectie8moonproj7browser4host4prop(f, "name"))]);
      _M0FP46vectie8moonproj7browser4host3put(option, "value", _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("String"), [i]));
      const _p$51 = _M0FP46vectie8moonproj7browser4host4same(m, mode.val);
      _M0FP46vectie8moonproj7browser4host3put(option, "selected", _M0FP46vectie8moonproj7browser4host11then__value(_p$51, () => {
        const _p$52 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio9file__key.val, [f]), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio9file__key.val, [file.val]));
        return _p$52;
      }));
      return option;
    };
    const _p$49 = _M0FP46vectie8moonproj7browser4host4call(_tmp$23, "from", [_M0FP46vectie8moonproj7browser4host4call(options, "map", [_p$48])]);
    _M0FP46vectie8moonproj7browser4host4call(versions, "replaceChildren", _M0FP46vectie8moonproj7browser4host6spread([_p$49]));
    const _p$50 = () => {
      const group_6371 = _M0FP46vectie8moonproj7browser4host6lookup(options, _M0FP46vectie8moonproj7browser4host4prop(versions, "selectedIndex"));
      const m = _M0FP46vectie8moonproj7browser4host3opt(group_6371, "0");
      const f = _M0FP46vectie8moonproj7browser4host3opt(group_6371, "2");
      _M0FP46vectie8moonproj7browser4host6invoke(open_value.val, [f, m]);
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host3put(versions, "onchange", _p$50);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  const mark = () => {
    const _p$44 = !_M0FP46vectie8moonproj7browser4host6truthy(dirty.val);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$44)) {
      dirty.val = true;
      dirty.val;
      const _p$45 = "尚未保存 · ⌘S / Ctrl+S";
      _M0FP46vectie8moonproj7browser4host6invoke(notify, [_p$45]);
      _M0FP46vectie8moonproj7browser4host3put(save, "disabled", false);
      _M0FP46vectie8moonproj7browser4host3put(submit, "disabled", true);
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  const _p$44 = "input";
  _M0FP46vectie8moonproj7browser4host4call(paper, "addEventListener", [_p$44, mark]);
  const _p$45 = "beforeinput";
  const _p$46 = (e) => {
    const _p$47 = "insertParagraph";
    const _p$48 = "insertLineBreak";
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8sequence([_p$47, _p$48]), "includes", [_M0FP46vectie8moonproj7browser4host4prop(e, "inputType")]))) {
      _M0FP46vectie8moonproj7browser4host4call(e, "preventDefault", []);
      const _p$49 = "此处可修改段落文字；增删段落请在 MoonDesk 编辑。";
      _M0FP46vectie8moonproj7browser4host6invoke(notify, [_p$49]);
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host4call(paper, "addEventListener", [_p$45, _p$46]);
  const _p$47 = "paste";
  const _p$48 = (e) => {
    const _tmp$19 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$49 = "[\\r\\n]";
    const _p$50 = "";
    const _tmp$20 = _M0FP46vectie8moonproj7browser4host4make(_tmp$19, [_p$49, _p$50]);
    const _tmp$21 = _M0FP46vectie8moonproj7browser4host4prop(e, "clipboardData");
    const _p$51 = "text/plain";
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$20, "test", [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host16optional__method(_tmp$21, "getData", [_p$51]), () => {
      const _p$52 = "";
      return _p$52;
    })]))) {
      _M0FP46vectie8moonproj7browser4host4call(e, "preventDefault", []);
      const _p$52 = "请一次粘贴一个段落，或在 MoonDesk 编辑。";
      _M0FP46vectie8moonproj7browser4host6invoke(notify, [_p$52]);
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host4call(paper, "addEventListener", [_p$47, _p$48]);
  const _p$49 = (e) => {
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(e, "metaKey"), () => _M0FP46vectie8moonproj7browser4host4prop(e, "ctrlKey")), () => {
      const _tmp$19 = _M0FP46vectie8moonproj7browser4host4prop(e, "key");
      const _p$50 = "s";
      const _p$51 = _M0FP46vectie8moonproj7browser4host4same(_tmp$19, _p$50);
      return _p$51;
    }))) {
      _M0FP46vectie8moonproj7browser4host4call(e, "preventDefault", []);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(dirty.val, () => {
        const _p$50 = !_M0FP46vectie8moonproj7browser4host6truthy(busy.val);
        return _p$50;
      }))) {
        _M0FP46vectie8moonproj7browser4host6invoke(persist.val, []);
        _M0FP46vectie8moonproj7browser4host5undef();
      }
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host3put(view, "onkeydown", _p$49);
  const _env = { _0: dir, _1: paper, _2: view, _3: paragraphs, _4: outline };
  const restore = () => {
    const _tmp$19 = _M0FP46vectie8moonproj7browser4host13global__value("requestAnimationFrame");
    const _p$50 = () => {
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(doc.val, () => _M0FP46vectie8moonproj7browser4host4prop(paper, "clientHeight")))) {
        _M0FP46vectie8moonproj7browser4host3put(paper, "scrollTop", spot.val);
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host6invoke(_tmp$19, [_p$50]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  const _p$50 = () => {
    const _p$51 = !_M0FP46vectie8moonproj7browser4host6truthy(doc.val);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$51, () => {
      const _p$52 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(paper, "clientHeight"));
      return _p$52;
    }))) {
      return _M0FP46vectie8moonproj7browser4host5undef();
    }
    spot.val = _M0FP46vectie8moonproj7browser4host4prop(paper, "scrollTop");
    spot.val;
    const _tmp$19 = mode.val;
    const _p$52 = "work";
    const _p$53 = _M0FP46vectie8moonproj7browser4host4same(_tmp$19, _p$52);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$53)) {
      _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio8remember.val, [_M0FP46vectie8moonproj7browser4host6invoke(last_position, []), spot.val]);
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host3put(paper, "onscroll", _p$50);
  const navigate = () => {
    const _tmp$19 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
    const _p$51 = "strong";
    const _p$52 = "材料";
    _M0FP46vectie8moonproj7browser4host4call(outline, "replaceChildren", [_M0FP46vectie8moonproj7browser4host6invoke(_tmp$19, [_p$51, _p$52])]);
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4prop(spec$2.val, "sources"));
    const _bind$4 = _bind$3.length;
    let _tmp$20 = 0;
    while (true) {
      const _ = _tmp$20;
      if (_ < _bind$4) {
        const f = _bind$3[_];
        const _tmp$21 = _M0FP46vectie8moonproj7browser15founder__studio6button.val;
        const _tmp$22 = _M0FP46vectie8moonproj7browser4host4prop(f, "name");
        const _p$53 = () => {
          const _tmp$23 = open_value.val;
          let _tmp$24;
          const _tmp$25 = _M0FP46vectie8moonproj7browser4host4prop(f, "kind");
          const _p$54 = "source";
          const _p$55 = _M0FP46vectie8moonproj7browser4host4same(_tmp$25, _p$54);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$55, () => {
            const _p$56 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio6slides.val, [f]));
            return _p$56;
          }))) {
            const _p$56 = "work";
            _tmp$24 = _p$56;
          } else {
            const _p$56 = "source";
            _tmp$24 = _p$56;
          }
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$23, [f, _tmp$24]);
        };
        const b = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$21, [_tmp$22, _p$53]);
        const _p$54 = "aria-current";
        const _tmp$23 = _M0FP46vectie8moonproj7browser4host13global__value("String");
        const _p$55 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio9file__key.val, [f]), _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio9file__key.val, [file.val]));
        _M0FP46vectie8moonproj7browser4host4call(b, "setAttribute", [_p$54, _M0FP46vectie8moonproj7browser4host6invoke(_tmp$23, [_p$55])]);
        _M0FP46vectie8moonproj7browser4host3put(b, "title", _M0FP46vectie8moonproj7browser4host4prop(f, "name"));
        _M0FP46vectie8moonproj7browser4host4call(outline, "append", [b]);
        _tmp$20 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const label = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const _tmp$21 = _M0FP46vectie8moonproj7browser4host3opt(doc.val, "rows");
    const _p$53 = (arg_0, i) => {
      const text = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "text");
      const depth = _M0FP46vectie8moonproj7browser4host4prop(arg_0, "depth");
      const _p$54 = !_M0FP46vectie8moonproj7browser4host6truthy(depth);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$54, () => {
        const _p$55 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(text, "trim", []));
        return _p$55;
      }))) {
        return _M0FP46vectie8moonproj7browser4host5undef();
      }
      const _p$55 = !_M0FP46vectie8moonproj7browser4host6truthy(label.val);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$55)) {
        const _tmp$22 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
        const _p$56 = "strong";
        let _tmp$23;
        const _tmp$24 = _M0FP46vectie8moonproj7browser4host4prop(doc.val, "type");
        const _p$57 = "slides";
        const _p$58 = _M0FP46vectie8moonproj7browser4host4same(_tmp$24, _p$57);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$58)) {
          const _p$59 = "幻灯片";
          _tmp$23 = _p$59;
        } else {
          const _p$59 = "章节";
          _tmp$23 = _p$59;
        }
        _M0FP46vectie8moonproj7browser4host4call(outline, "append", [_M0FP46vectie8moonproj7browser4host6invoke(_tmp$22, [_p$56, _tmp$23])]);
      }
      label.val = true;
      label.val;
      const _tmp$22 = _M0FP46vectie8moonproj7browser15founder__studio6button.val;
      const _p$56 = "\n";
      const _tmp$23 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4call(text, "split", [_p$56]), 0);
      const _p$57 = () => _M0FP46vectie8moonproj7browser15founder__studio14create__studioN4jumpS931(_env, i);
      const b = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$22, [_tmp$23, _p$57]);
      const _tmp$24 = _M0FP46vectie8moonproj7browser4host4prop(b, "style");
      const _p$58 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Math"), "min", [depth, 4])) * 8;
      const _p$59 = "px";
      _M0FP46vectie8moonproj7browser4host3put(_tmp$24, "paddingInlineStart", _M0FP46vectie8moonproj7browser4host7combine(_p$58, _p$59));
      _M0FP46vectie8moonproj7browser4host4call(outline, "append", [b]);
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$21, "forEach", [_p$53]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  const _p$51 = (next, kind) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    if (_M0FP46vectie8moonproj7browser4host6truthy(busy.val)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
    }
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host11then__value(dirty.val, () => {
      const _tmp$19 = _M0FP46vectie8moonproj7browser4host13global__value("confirm");
      const _p$52 = "有尚未保存的修改。放弃这些修改并重新读取？";
      const _p$53 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$19, [_p$52]));
      return _p$53;
    }));
    let _tmp$19;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$19 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$19)) {
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => version_options());
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
    }
    token.val = _M0FP46vectie8moonproj7browser4host7combine(token.val, 1);
    const serial = token.val;
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      file.val = next;
      return file.val;
    });
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      mode.val = kind;
      return mode.val;
    });
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      dirty.val = false;
      return dirty.val;
    });
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      doc.val = _M0FP46vectie8moonproj7browser4host6absent;
      bytes.val = doc.val;
      return bytes.val;
    });
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _ok._0;
    } else {
      return _bind$7;
    }
    const _bind$8 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      paragraphs.val = _M0FP46vectie8moonproj7browser4host8sequence([]);
      return paragraphs.val;
    });
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _ok._0;
    } else {
      return _bind$8;
    }
    const _bind$9 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      spot.val = 0;
      return spot.val;
    });
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _ok._0;
    } else {
      return _bind$9;
    }
    const _bind$10 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(paper, "replaceChildren", []));
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _ok._0;
    } else {
      return _bind$10;
    }
    const _bind$11 = _M0FP46vectie8moonproj7browser4host7checked(() => version_options());
    if (_bind$11.$tag === 1) {
      const _ok = _bind$11;
      _ok._0;
    } else {
      return _bind$11;
    }
    const _bind$12 = _M0FP46vectie8moonproj7browser4host7checked(() => navigate());
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _ok._0;
    } else {
      return _bind$12;
    }
    const _bind$13 = _M0FP46vectie8moonproj7browser4host7checked(() => controls());
    if (_bind$13.$tag === 1) {
      const _ok = _bind$13;
      _ok._0;
    } else {
      return _bind$13;
    }
    const _bind$14 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _p$52 = "正在读取 ";
      const _tmp$20 = _M0FP46vectie8moonproj7browser4host7combine(_p$52, _M0FP46vectie8moonproj7browser4host4prop(file.val, "name"));
      const _p$53 = "…";
      return _M0FP46vectie8moonproj7browser4host6invoke(notify, [_M0FP46vectie8moonproj7browser4host7combine(_tmp$20, _p$53)]);
    });
    if (_bind$14.$tag === 1) {
      const _ok = _bind$14;
      _ok._0;
    } else {
      return _bind$14;
    }
    const _bind$15 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
      const saved = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
      const _p$52 = "work";
      const _p$53 = _M0FP46vectie8moonproj7browser4host4same(kind, _p$52);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$53)) {
        const _bind$16 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _tmp$20 = spec$2.val;
          const _p$54 = "view";
          return _M0FP46vectie8moonproj7browser15founder__studio4copy(_tmp$20, next, _p$54, _M0FP46vectie8moonproj7browser4host5undef());
        }, (_cont_param) => {
          let _err;
          _L: {
            const _bind$17 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS933(new _M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3368State__3(_cont_param, file, paper, doc, bytes, previous, token, paragraphs, spot, editable, last_position, notify, restore, navigate, next, kind, serial, saved, _cont$2, _err_cont$2));
            let _tmp$20;
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _tmp$20 = _ok._0;
            } else {
              const _err$2 = _bind$17;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$21 = _tmp$20;
            if (_tmp$21.$tag === 1) {
              const _Some = _tmp$21;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$20;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$20 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$21 = _tmp$20;
        if (_tmp$21.$tag === 1) {
          const _Some = _tmp$21;
          const _payload = _Some._0;
          return _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS933(new _M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3368State__3(_payload, file, paper, doc, bytes, previous, token, paragraphs, spot, editable, last_position, notify, restore, navigate, next, kind, serial, saved, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      } else {
        return _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS933(new _M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3368State__2(undefined, file, paper, doc, bytes, previous, token, paragraphs, spot, editable, last_position, notify, restore, navigate, next, kind, serial, saved, _cont$2, _err_cont$2));
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$16 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS932(new _M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3328State__0(_cont_param, open_value, suggestions, note, bytes, token, notify, controls, next, kind, serial));
        let _tmp$20;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$20 = _ok._0;
        } else {
          const _err$2 = _bind$16;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$21 = _tmp$20;
        if (_tmp$21.$tag === 1) {
          const _Some = _tmp$21;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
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
      return _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS932(new _M0DTP46vectie8moonproj7browser15founder__studio130_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigateL5StateS3328State__0(_payload, open_value, suggestions, note, bytes, token, notify, controls, next, kind, serial));
    }
  });
  open_value.val = _p$51;
  const _env$2 = { _0: file, _1: dirty, _2: bytes, _3: lines, _4: doc };
  const _p$52 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(busy.val, () => {
      const _p$53 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(editable.val, []));
      return _p$53;
    }), () => {
      const _p$53 = !_M0FP46vectie8moonproj7browser4host6truthy(dirty.val);
      return _p$53;
    }));
    let _tmp$19;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$19 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$19)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
    }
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
    const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => controls());
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _p$53 = "正在保存…";
      return _M0FP46vectie8moonproj7browser4host6invoke(notify, [_p$53]);
    });
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
      const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15founder__studio14create__studioN5buildS935(_env$2), (_cont_param) => {
        let _err;
        _L: {
          const _bind$9 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS937(new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5018State__2(_cont_param, key, spec$2, file, bytes, previous, dirty, work, notify, version_options, _cont$2, _err_cont$2));
          let _tmp$20;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$20 = _ok._0;
          } else {
            const _err$2 = _bind$9;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$21 = _tmp$20;
          if (_tmp$21.$tag === 1) {
            const _Some = _tmp$21;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$20;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$20 = _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$21 = _tmp$20;
      if (_tmp$21.$tag === 1) {
        const _Some = _tmp$21;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS937(new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5018State__2(_payload, key, spec$2, file, bytes, previous, dirty, work, notify, version_options, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$8 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS936(new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS4978State__0(_cont_param, suggestions, busy, notify, controls));
        let _tmp$20;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$20 = _ok._0;
        } else {
          const _err$2 = _bind$8;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$21 = _tmp$20;
        if (_tmp$21.$tag === 1) {
          const _Some = _tmp$21;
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
      return _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS936(new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS4978State__0(_payload, suggestions, busy, notify, controls));
    }
  });
  persist.val = _p$52;
  const _p$53 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(busy.val, () => {
      const _p$54 = !_M0FP46vectie8moonproj7browser4host6truthy(bytes.val);
      return _p$54;
    }))) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
    }
    const _bind$3 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
      const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15founder__studio14create__studioN5buildS935(_env$2), (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS939(new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5828State__1(_cont_param, _cont$2, _err_cont$2));
          let _tmp$19;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$19 = _ok._0;
          } else {
            const _err$2 = _bind$5;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$20 = _tmp$19;
          if (_tmp$20.$tag === 1) {
            const _Some = _tmp$20;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$19;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$19 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$20 = _tmp$19;
      if (_tmp$20.$tag === 1) {
        const _Some = _tmp$20;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS939(new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5828State__1(_payload, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS938(new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5788State__0(_cont_param, notify));
        let _tmp$19;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$19 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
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
      return _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS938(new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS5788State__0(_payload, notify));
    }
  });
  download_draft.val = _p$53;
  const _p$54 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(busy.val, () => dirty.val), () => {
      const _p$55 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(spec$2.val, "candidate"));
      return _p$55;
    }), () => {
      const _p$55 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(editable.val, []));
      return _p$55;
    }));
    let _tmp$19;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$19 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$19)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
    }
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
    const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => controls());
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _p$55 = "正在核对已保存版本…";
      return _M0FP46vectie8moonproj7browser4host6invoke(notify, [_p$55]);
    });
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
      const _bind$8 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _tmp$20 = spec$2.val;
        const _tmp$21 = file.val;
        const _p$55 = "read";
        return _M0FP46vectie8moonproj7browser15founder__studio4copy(_tmp$20, _tmp$21, _p$55, _M0FP46vectie8moonproj7browser4host5undef());
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$9 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS941(_cont$2, new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS6288State__3(_cont_param, spec$2, view, previous, emit, notify, _err_cont$2));
          let _tmp$20;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$20 = _ok._0;
          } else {
            const _err$2 = _bind$9;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$21 = _tmp$20;
          if (_tmp$21.$tag === 1) {
            const _Some = _tmp$21;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$20;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$20 = _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$21 = _tmp$20;
      if (_tmp$21.$tag === 1) {
        const _Some = _tmp$21;
        const _payload = _Some._0;
        return _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS941(_cont$2, new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS6288State__3(_payload, spec$2, view, previous, emit, notify, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$8 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS940(new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS6248State__0(_cont_param, busy, notify, controls));
        let _tmp$20;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$20 = _ok._0;
        } else {
          const _err$2 = _bind$8;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$21 = _tmp$20;
        if (_tmp$21.$tag === 1) {
          const _Some = _tmp$21;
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
      return _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS940(new _M0DTP46vectie8moonproj7browser15founder__studio138_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuildL5StateS6248State__0(_payload, busy, notify, controls));
    }
  });
  handoff.val = _p$54;
  const _p$55 = () => {
    const sel = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("getSelection"), []);
    const _p$56 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(paper, "contains", [_M0FP46vectie8moonproj7browser4host4prop(sel, "anchorNode")]));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$56, () => {
      const _p$57 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(paper, "contains", [_M0FP46vectie8moonproj7browser4host4prop(sel, "focusNode")]));
      return _p$57;
    }), () => {
      const _p$57 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(sel, "toString", []), "trim", []));
      return _p$57;
    }))) {
      const _p$57 = "请先在正文中选择要讨论的文字。";
      _M0FP46vectie8moonproj7browser4host6invoke(notify, [_p$57]);
      return _M0FP46vectie8moonproj7browser4host5undef();
    }
    const _tmp$19 = paragraphs.val;
    const _p$57 = (p) => _M0FP46vectie8moonproj7browser4host4call(p, "contains", [_M0FP46vectie8moonproj7browser4host4prop(sel, "anchorNode")]);
    const first = _M0FP46vectie8moonproj7browser4host4call(_tmp$19, "findIndex", [_p$57]);
    const _tmp$20 = paragraphs.val;
    const _p$58 = (p) => _M0FP46vectie8moonproj7browser4host4call(p, "contains", [_M0FP46vectie8moonproj7browser4host4prop(sel, "focusNode")]);
    const last = _M0FP46vectie8moonproj7browser4host4call(_tmp$20, "findIndex", [_p$58]);
    const _tmp$21 = _M0FP46vectie8moonproj7browser4host4prop(file.val, "name");
    const _p$59 = " · ";
    const _tmp$22 = _M0FP46vectie8moonproj7browser4host7combine(_tmp$21, _p$59);
    let _tmp$23;
    if (_M0FP46vectie8moonproj7browser4host6truthy(dirty.val)) {
      const _p$60 = "未保存草稿";
      _tmp$23 = _p$60;
    } else {
      _tmp$23 = _M0FP46vectie8moonproj7browser4host4call(previous.val, "slice", [0, 10]);
    }
    const _tmp$24 = _M0FP46vectie8moonproj7browser4host7combine(_tmp$22, _tmp$23);
    const _p$60 = " · 第 ";
    const _tmp$25 = _M0FP46vectie8moonproj7browser4host7combine(_M0FP46vectie8moonproj7browser4host7combine(_tmp$24, _p$60), _M0FP46vectie8moonproj7browser4host7combine(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Math"), "min", [first, last]), 1));
    let _tmp$26;
    const _tmp$27 = _M0FP46vectie8moonproj7browser4host4prop(doc.val, "type");
    const _p$61 = "slides";
    const _p$62 = _M0FP46vectie8moonproj7browser4host4same(_tmp$27, _p$61);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$62)) {
      const _p$63 = " 页";
      _tmp$26 = _p$63;
    } else {
      const _p$63 = " 段";
      _tmp$26 = _p$63;
    }
    const source = _M0FP46vectie8moonproj7browser4host7combine(_tmp$25, _tmp$26);
    const _p$63 = ".studio-bridge";
    const _p$64 = "\n";
    const _tmp$28 = _M0FP46vectie8moonproj7browser4host7combine(_p$64, source);
    const _p$65 = "：「";
    const _tmp$29 = _M0FP46vectie8moonproj7browser4host7combine(_M0FP46vectie8moonproj7browser4host7combine(_tmp$28, _p$65), _M0FP46vectie8moonproj7browser4host4call(sel, "toString", []));
    const _p$66 = "」\n";
    _M0FP46vectie8moonproj7browser4host6invoke(emit, [_p$63, _M0FP46vectie8moonproj7browser4host7combine(_tmp$29, _p$66)]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  quote_selection.val = _p$55;
  const _p$56 = (e) => _M0FP46vectie8moonproj7browser4host4call(e, "preventDefault", []);
  _M0FP46vectie8moonproj7browser4host3put(quote, "onmousedown", _p$56);
  const _env$3 = { _0: file, _1: spec$2, _2: paper, _3: _env, _4: mode, _5: lines, _6: doc, _7: paragraphs };
  const _env$4 = { _0: _env$3, _1: motion, _2: persist, _3: previous, _4: suggestions, _5: busy, _6: controls, _7: notify, _8: dirty, _9: editable, _10: mark, _11: history_key };
  const _p$57 = () => {
    const _tmp$19 = _M0FP46vectie8moonproj7browser4host4prop(spec$2.val, "reports");
    const _p$58 = (r) => _M0FP46vectie8moonproj7browser4host4prop(r, "team");
    const report = _M0FP46vectie8moonproj7browser4host4call(_tmp$19, "find", [_p$58]);
    const _tmp$20 = _M0FP46vectie8moonproj7browser4host3opt(report, "files");
    const _p$59 = (f) => _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(f, "original"), () => _M0FP46vectie8moonproj7browser4host4prop(f, "replacement")), () => {
      const _p$60 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(f, "original"), _M0FP46vectie8moonproj7browser4host4prop(f, "replacement"));
      return _p$60;
    });
    const items = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host16optional__method(_tmp$20, "filter", [_p$59]), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
    _M0FP46vectie8moonproj7browser4host4call(aside, "replaceChildren", []);
    const _p$60 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(items, "length"));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$60, () => _M0FP46vectie8moonproj7browser4host4prop(spec$2.val, "accepted")))) {
      return _M0FP46vectie8moonproj7browser4host5undef();
    }
    const _tmp$21 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
    const _p$61 = "h2";
    const _p$62 = "团队建议";
    _M0FP46vectie8moonproj7browser4host4call(aside, "append", [_M0FP46vectie8moonproj7browser4host6invoke(_tmp$21, [_p$61, _p$62])]);
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(items);
    const _bind$4 = _bind$3.length;
    let _tmp$22 = 0;
    while (true) {
      const _ = _tmp$22;
      if (_ < _bind$4) {
        const s = _bind$3[_];
        const _tmp$23 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
        const _p$63 = "section";
        const row = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$23, [_p$63]);
        const result_value = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15founder__studio4read.val, [_M0FP46vectie8moonproj7browser4host6invoke(history_key, [s])]);
        const _tmp$24 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
        const _p$64 = "p";
        const _p$65 = "review-error";
        const error_value = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$24, [_p$64, _M0FP46vectie8moonproj7browser4host6absent, _p$65]);
        const _p$66 = (label, fn_value) => {
          const _tmp$25 = _M0FP46vectie8moonproj7browser15founder__studio6button.val;
          const _p$67 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
            const _bind$5 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
              const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
                const _p$68 = "";
                return _M0FP46vectie8moonproj7browser4host3put(error_value, "textContent", _p$68);
              });
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _ok._0;
              } else {
                return _bind$6;
              }
              const _bind$7 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(fn_value, []), (_cont_param) => {
                let _err;
                _L: {
                  const _bind$8 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS946(new _M0DTP46vectie8moonproj7browser15founder__studio163_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuild_2eshow__passage_2edecideL5StateS7308State__0(_cont_param));
                  let _tmp$26;
                  if (_bind$8.$tag === 1) {
                    const _ok = _bind$8;
                    _tmp$26 = _ok._0;
                  } else {
                    const _err$2 = _bind$8;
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
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$26 = _ok._0;
              } else {
                return _bind$7;
              }
              const _tmp$27 = _tmp$26;
              if (_tmp$27.$tag === 1) {
                const _Some = _tmp$27;
                const _payload = _Some._0;
                return _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS946(new _M0DTP46vectie8moonproj7browser15founder__studio163_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuild_2eshow__passage_2edecideL5StateS7308State__0(_payload));
              } else {
                return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
              }
            }, (_cont_param) => {
              let _err;
              _L: {
                const _bind$6 = _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS945(new _M0DTP46vectie8moonproj7browser15founder__studio163_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuild_2eshow__passage_2edecideL5StateS7268State__0(_cont_param, error_value));
                let _tmp$26;
                if (_bind$6.$tag === 1) {
                  const _ok = _bind$6;
                  _tmp$26 = _ok._0;
                } else {
                  const _err$2 = _bind$6;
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
              return _M0FP46vectie8moonproj7browser15founder__studio14create__studioN16_2aasync__driverS945(new _M0DTP46vectie8moonproj7browser15founder__studio163_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2ecreate__studio_2econtrols_2eversion__options_2emark_2ejump_2erestore_2enavigate_2ebuild_2eshow__passage_2edecideL5StateS7268State__0(_payload, error_value));
            }
          });
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$25, [label, _p$67]);
        };
        const action = _p$66;
        const _tmp$25 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
        const _p$67 = "strong";
        const _tmp$26 = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$25, [_p$67, _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(s, "change"), () => _M0FP46vectie8moonproj7browser4host4prop(s, "name"))]);
        const _tmp$27 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
        const _p$68 = "del";
        const _tmp$28 = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$27, [_p$68, _M0FP46vectie8moonproj7browser4host4prop(s, "original")]);
        const _tmp$29 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
        const _p$69 = "ins";
        _M0FP46vectie8moonproj7browser4host4call(row, "append", [_tmp$26, _tmp$28, _M0FP46vectie8moonproj7browser4host6invoke(_tmp$29, [_p$69, _M0FP46vectie8moonproj7browser4host4prop(s, "replacement")])]);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(s, "gap"))) {
          const _tmp$30 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
          const _p$70 = "p";
          _M0FP46vectie8moonproj7browser4host4call(row, "append", [_M0FP46vectie8moonproj7browser4host6invoke(_tmp$30, [_p$70, _M0FP46vectie8moonproj7browser4host4prop(s, "gap")])]);
        }
        const _tmp$30 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
        const _p$70 = "details";
        const context = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$30, [_p$70]);
        const _tmp$31 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
        const _p$71 = "summary";
        const _p$72 = "查看依据";
        const _tmp$32 = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$31, [_p$71, _p$72]);
        const _tmp$33 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
        const _p$73 = "p";
        const _tmp$34 = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$33, [_p$73, _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(s, "passage"), () => {
          const _p$74 = "未提供依据。";
          return _p$74;
        })]);
        const _tmp$35 = _M0FP46vectie8moonproj7browser15founder__studio6button.val;
        const _p$74 = "对照团队交回版";
        const _p$75 = () => {
          const _tmp$36 = open_value.val;
          const _p$76 = "report";
          return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$36, [s, _p$76]);
        };
        _M0FP46vectie8moonproj7browser4host4call(context, "append", [_tmp$32, _tmp$34, _M0FP46vectie8moonproj7browser4host6invoke(_tmp$35, [_p$74, _p$75])]);
        _M0FP46vectie8moonproj7browser4host4call(row, "append", [context]);
        const _tmp$36 = mode.val;
        const _p$76 = "work";
        const _p$77 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$36, _p$76);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$77)) {
          const _tmp$37 = _M0FP46vectie8moonproj7browser15founder__studio6button.val;
          const _p$78 = "返回工作稿";
          const _p$79 = () => {
            const _tmp$38 = open_value.val;
            const _tmp$39 = work.val;
            const _p$80 = "work";
            return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$38, [_tmp$39, _p$80]);
          };
          _M0FP46vectie8moonproj7browser4host4call(row, "append", [_M0FP46vectie8moonproj7browser4host6invoke(_tmp$37, [_p$78, _p$79])]);
        } else {
          if (_M0FP46vectie8moonproj7browser4host6truthy(result_value)) {
            const _tmp$37 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
            const _p$78 = "small";
            let _tmp$38;
            if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(result_value, "applied"))) {
              const _p$79 = "已采纳";
              _tmp$38 = _p$79;
            } else {
              const _p$79 = "保留原文";
              _tmp$38 = _p$79;
            }
            const _tmp$39 = _tmp$38;
            const _p$79 = " · ";
            _M0FP46vectie8moonproj7browser4host4call(row, "append", [_M0FP46vectie8moonproj7browser4host6invoke(_tmp$37, [_p$78, _M0FP46vectie8moonproj7browser4host7combine(_M0FP46vectie8moonproj7browser4host7combine(_tmp$39, _p$79), _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Date"), [_M0FP46vectie8moonproj7browser4host4prop(result_value, "time")]), "toLocaleString", []))])]);
          } else {
            if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(editable.val, []))) {
              const _p$78 = "定位原文";
              const _p$79 = () => _M0FP46vectie8moonproj7browser15founder__studio14create__studioN13show__passageS942(_env$3, s);
              const _tmp$37 = _M0FP46vectie8moonproj7browser4host6invoke(action, [_p$78, _p$79]);
              const _p$80 = "采纳到工作稿";
              const _p$81 = () => _M0FP46vectie8moonproj7browser15founder__studio14create__studioN6decideS944(_env$4, s, true);
              const _tmp$38 = _M0FP46vectie8moonproj7browser4host6invoke(action, [_p$80, _p$81]);
              const _p$82 = "保留原文";
              const _p$83 = () => _M0FP46vectie8moonproj7browser15founder__studio14create__studioN6decideS944(_env$4, s, false);
              _M0FP46vectie8moonproj7browser4host4call(row, "append", [_tmp$37, _tmp$38, _M0FP46vectie8moonproj7browser4host6invoke(action, [_p$82, _p$83])]);
            }
          }
        }
        _M0FP46vectie8moonproj7browser4host4call(row, "append", [error_value]);
        _M0FP46vectie8moonproj7browser4host4call(aside, "append", [row]);
        _tmp$22 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  suggestions.val = _p$57;
  const _tmp$19 = open_value.val;
  const _tmp$20 = work.val;
  const _p$58 = "work";
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$19, [_tmp$20, _p$58]);
  _M0FP46vectie8moonproj7browser4host5undef();
  const resume_value = () => {
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(doc.val, () => {
      const _p$59 = !_M0FP46vectie8moonproj7browser4host6truthy(busy.val);
      return _p$59;
    }), () => {
      const _p$59 = !_M0FP46vectie8moonproj7browser4host6truthy(dirty.val);
      return _p$59;
    }))) {
      const _tmp$21 = open_value.val;
      const _tmp$22 = work.val;
      const _p$59 = "work";
      _M0FP46vectie8moonproj7browser4host6invoke(_tmp$21, [_tmp$22, _p$59]);
      _M0FP46vectie8moonproj7browser4host5undef();
    } else {
      restore();
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  const _tmp$21 = { _0: "view", _1: view };
  const _tmp$22 = { _0: "aside", _1: aside };
  const _tmp$23 = { _0: "restore", _1: resume_value };
  const _p$59 = () => _M0FP46vectie8moonproj7browser4host8fallback(dirty.val, () => busy.val);
  const _tmp$24 = { _0: "dirty", _1: _p$59 };
  const _p$60 = (next) => {
    const _p$61 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(spec$2.val, "editable"), _M0FP46vectie8moonproj7browser4host4prop(next, "editable"));
    const changed = _p$61;
    const _p$62 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(spec$2.val, "accepted"), _M0FP46vectie8moonproj7browser4host4prop(next, "accepted"));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$62, () => _M0FP46vectie8moonproj7browser4host4prop(next, "accepted")))) {
      const _p$63 = "已验收指定版本。工作稿只读。";
      _M0FP46vectie8moonproj7browser4host6invoke(notify, [_p$63]);
    } else {
      const _p$63 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(spec$2.val, "candidate"));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_p$63, () => _M0FP46vectie8moonproj7browser4host4prop(next, "candidate")), () => {
        const _p$64 = !_M0FP46vectie8moonproj7browser4host6truthy(dirty.val);
        return _p$64;
      }))) {
        const _p$64 = "";
        _M0FP46vectie8moonproj7browser4host6invoke(notify, [_p$64]);
      }
    }
    spec$2.val = next;
    spec$2.val;
    version_options();
    _M0FP46vectie8moonproj7browser4host6invoke(suggestions.val, []);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(changed, () => dirty.val))) {
      const _p$63 = "工作状态已变，修改尚未提交，请下载保留。";
      _M0FP46vectie8moonproj7browser4host6invoke(notify, [_p$63]);
    }
    controls();
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, _tmp$22, _tmp$23, _tmp$24, { _0: "update", _1: _p$60 }], 5));
}
function _M0FP46vectie8moonproj7browser15founder__studio13mount__studio(root, motion) {
  const _p$2 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "actor"), _M0FP46vectie8moonproj7browser15founder__studio5actor.val);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser15founder__studio7editors.val, "clear", []);
    _M0FP46vectie8moonproj7browser15founder__studio5actor.val = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "actor");
    _M0FP46vectie8moonproj7browser15founder__studio5actor.val;
  }
  const _p$3 = "[data-studio]";
  const host = _M0FP46vectie8moonproj7browser4host4call(root, "querySelector", [_p$3]);
  const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(host);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$4)) {
    return _M0FP46vectie8moonproj7browser4host5undef();
  }
  const info = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(host, "dataset"), "studio");
  const spec = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "parse", [info]);
  const _p$5 = "moonproj.work.";
  const key = _M0FP46vectie8moonproj7browser4host7combine(_p$5, _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [_M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser15founder__studio5actor.val, _M0FP46vectie8moonproj7browser4host4prop(spec, "project"), _M0FP46vectie8moonproj7browser4host4prop(spec, "task"), _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(spec, "sources"), "map", [_M0FP46vectie8moonproj7browser15founder__studio9file__key.val])])]));
  const editor = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser15founder__studio7editors.val, "get", [key]));
  const _p$6 = ".studio-aside";
  const side = _M0FP46vectie8moonproj7browser4host4call(root, "querySelector", [_p$6]);
  const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(editor.val);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$7)) {
    editor.val = _M0FP46vectie8moonproj7browser15founder__studio14create__studio(spec, key, motion);
    editor.val;
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser15founder__studio7editors.val, "set", [key, editor.val]);
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser15founder__studio7editors.val);
    const _bind$4 = _bind$3.length;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const element_2985 = _bind$3[_];
        const id = _M0FP46vectie8moonproj7browser4host3opt(element_2985, "0");
        const entry = _M0FP46vectie8moonproj7browser4host3opt(element_2985, "1");
        const _p$8 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15founder__studio7editors.val, "size")) <= 4;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$8)) {
          break;
        }
        const _p$9 = !_M0FP46vectie8moonproj7browser4host4same(id, key);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$9, () => {
          const _p$10 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(entry, "dirty", []));
          return _p$10;
        }))) {
          _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser15founder__studio7editors.val, "delete", [id]);
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const _p$8 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(host, "firstChild"), _M0FP46vectie8moonproj7browser4host4prop(editor.val, "view"));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$8)) {
    _M0FP46vectie8moonproj7browser4host4call(host, "replaceChildren", [_M0FP46vectie8moonproj7browser4host4prop(editor.val, "view")]);
    _M0FP46vectie8moonproj7browser4host4call(editor.val, "restore", []);
  }
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(side, () => {
    const _p$9 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(side, "firstChild"), _M0FP46vectie8moonproj7browser4host4prop(editor.val, "aside"));
    return _p$9;
  }))) {
    _M0FP46vectie8moonproj7browser4host4call(side, "replaceChildren", [_M0FP46vectie8moonproj7browser4host4prop(editor.val, "aside")]);
  }
  const _p$9 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(editor.val, "info"), info);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$9)) {
    _M0FP46vectie8moonproj7browser4host3put(editor.val, "info", info);
    _M0FP46vectie8moonproj7browser4host4call(editor.val, "update", [spec]);
  }
  return _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser15founder__studio10initializeN16_2aasync__driverS1582(_state) {
  const _State_0 = _state;
  const file = _State_0._1;
  const _cont_param = _State_0._0;
  const arguments$$ = [_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "data"), _M0FP46vectie8moonproj7browser4host4prop(file, "sha256")];
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser15founder__studio13api__bindings, "dependency_1"), "verified"), arguments$$));
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
}
function _M0FP46vectie8moonproj7browser15founder__studio10initialize(bindings) {
  _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser15founder__studio13api__bindings, bindings]);
  const _p$2 = _M0FP46vectie8moonproj7browser4host4prop(bindings, "throwValue");
  _M0FP46vectie8moonproj7browser4host7thrower.val = _p$2;
  const _p$3 = (tag, text, cls) => {
    const el = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("document"), "createElement", [tag]);
    if (_M0FP46vectie8moonproj7browser4host6truthy(text)) {
      _M0FP46vectie8moonproj7browser4host3put(el, "textContent", text);
    }
    if (_M0FP46vectie8moonproj7browser4host6truthy(cls)) {
      _M0FP46vectie8moonproj7browser4host3put(el, "className", cls);
    }
    return el;
  };
  _M0FP46vectie8moonproj7browser15founder__studio4node.val = _p$3;
  const _p$4 = (label, handler) => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser15founder__studio4node.val;
    const _p$5 = "button";
    const el = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [_p$5, label]);
    const _p$6 = "button";
    _M0FP46vectie8moonproj7browser4host3put(el, "type", _p$6);
    _M0FP46vectie8moonproj7browser4host3put(el, "onclick", handler);
    return el;
  };
  _M0FP46vectie8moonproj7browser15founder__studio6button.val = _p$4;
  const _p$5 = (key) => {
    const attempted = _M0FP46vectie8moonproj7browser4host15wrap__exception(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "parse", [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("localStorage"), "getItem", [key])]));
    if (attempted.$tag === 1) {
      const _Ok = attempted;
      return _Ok._0;
    } else {
      return _M0FP46vectie8moonproj7browser4host6absent;
    }
  };
  _M0FP46vectie8moonproj7browser15founder__studio4read.val = _p$5;
  const _p$6 = (key, v_value) => {
    const attempted = _M0FP46vectie8moonproj7browser4host15wrap__exception(() => {
      _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("localStorage"), "setItem", [key, _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [v_value])]);
      return true;
    });
    if (attempted.$tag === 1) {
      const _Ok = attempted;
      return _Ok._0;
    } else {
      return false;
    }
  };
  _M0FP46vectie8moonproj7browser15founder__studio8remember.val = _p$6;
  const _p$7 = (f) => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host4prop(f, "path"), _M0FP46vectie8moonproj7browser4host4prop(f, "name")]);
    const _p$8 = "/";
    return _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "join", [_p$8]);
  };
  _M0FP46vectie8moonproj7browser15founder__studio9file__key.val = _p$7;
  const _p$8 = (f) => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host4prop(f, "report"), _M0FP46vectie8moonproj7browser4host4prop(f, "name"), _M0FP46vectie8moonproj7browser4host4prop(f, "sha256")]);
    const _p$9 = "/";
    return _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "join", [_p$9]);
  };
  _M0FP46vectie8moonproj7browser15founder__studio12version__key.val = _p$8;
  const _p$9 = (f) => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$10 = "\\.pptx$";
    const _p$11 = "i";
    return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$2, [_p$10, _p$11]), "test", [_M0FP46vectie8moonproj7browser4host4prop(f, "name")]);
  };
  _M0FP46vectie8moonproj7browser15founder__studio6slides.val = _p$9;
  const _p$10 = (file) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser15founder__studio4json(_M0FP46vectie8moonproj7browser4host4prop(file, "path"), _M0FP46vectie8moonproj7browser4host5undef()), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser15founder__studio10initializeN16_2aasync__driverS1582(new _M0DTP46vectie8moonproj7browser15founder__studio61_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2einitializeL5StateS7558State__0(_cont_param, file));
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
      return _M0FP46vectie8moonproj7browser15founder__studio10initializeN16_2aasync__driverS1582(new _M0DTP46vectie8moonproj7browser15founder__studio61_24vectie_2fmoonproj_2fbrowser_2ffounder__studio_2einitializeL5StateS7558State__0(_payload, file));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP46vectie8moonproj7browser15founder__studio7archive.val = _p$10;
  _M0FP46vectie8moonproj7browser15founder__studio7editors.val = _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Map"), []);
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "chooseSource", _1: _M0FP46vectie8moonproj7browser15founder__studio14choose__source }, { _0: "locateChange", _1: _M0FP46vectie8moonproj7browser15founder__studio14locate__change }, { _0: "mountStudio", _1: _M0FP46vectie8moonproj7browser15founder__studio13mount__studio }], 3));
}
export const {chooseSource,locateChange,mountStudio}=_M0FP46vectie8moonproj7browser15founder__studio10initialize({meta:import.meta,throwValue(error){throw error},dependency_0,dependency_1});
