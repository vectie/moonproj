// Generated from browser/portfolio_home by moon run scripts/build_platform.mbtx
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
function _M0DTP46vectie8moonproj7browser15portfolio__home67_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolioL5StateS1408State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser15portfolio__home67_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolioL5StateS1408State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__home67_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolioL5StateS1408State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__home67_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolioL5StateS1408State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2068State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2068State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2068State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2068State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2498State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2498State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2498State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2498State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2928State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2928State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2928State__1(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2928State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2928State__2(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2928State__2.prototype.$tag = 2;
function _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2928State__3(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2928State__3.prototype.$tag = 3;
function _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3478State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3478State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3478State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3478State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3898State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3898State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3898State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3898State__1.prototype.$tag = 1;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS1708State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS1708State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS1668State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS1668State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2028State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2028State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2458State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2458State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2888State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2888State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3438State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3438State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3858State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3858State__0.prototype.$tag = 0;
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
var _M0FP46vectie8moonproj7browser4host7thrower = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP46vectie8moonproj7browser4host11fallthrough = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP46vectie8moonproj7browser15portfolio__home3esc = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP46vectie8moonproj7browser4host6absent = _p;
var _M0FP46vectie8moonproj7browser15portfolio__home7catalog = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS412 = 1;
var _M0FP46vectie8moonproj7browser15portfolio__home16catalog__promise = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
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
function _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS783(_state) {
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
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS783(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS783(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
}
function _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS805(_state) {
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
      const _bind$5 = _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS805(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS805(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_payload));
  }
}
function _M0FP46vectie8moonproj7browser4host16optional__lookup(target, key) {
  return _M0FP46vectie8moonproj7browser4host6exists(target) ? _M0FP46vectie8moonproj7browser4host6lookup(target, key) : _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser4host12throw__value(err) {
  return _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host7thrower.val, [err]);
}
function _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS831(_state) {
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS831(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_cont_param));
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS831(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_cont_param));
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
      return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS831(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS831(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_err));
}
function _M0FP46vectie8moonproj7browser4host6reject(reason) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP46vectie8moonproj7browser4host12BrowserErrorE3Err(new _M0DTPC15error5Error64vectie_2fmoonproj_2fbrowser_2fhost_2eBrowserError_2eBrowserError(reason));
}
function _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS861(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const response = _State_0._1;
      const _cont_param = _State_0._0;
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
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_cont_param));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._2;
      const _cont = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(_cont_param, "json", []), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS861(new _M0DTP46vectie8moonproj7browser15portfolio__home67_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolioL5StateS1408State__0(_cont_param$2, _cont_param));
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__home67_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolioL5StateS1408State__0(_payload, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS862(_state) {
  const _State_0 = _state;
  const disposed = _State_0._3;
  const host_error = _State_0._2;
  const render = _State_0._1;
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
    if (_M0FP46vectie8moonproj7browser4host6truthy(disposed.val)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
    }
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      host_error.val = _M0FP46vectie8moonproj7browser4host4prop(_thrown, "message");
      return host_error.val;
    });
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(render.val, []));
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS863(_state) {
  const _State_0 = _state;
  const disposed = _State_0._5;
  const host_error = _State_0._4;
  const execution_configured = _State_0._3;
  const jobs = _State_0._2;
  const render = _State_0._1;
  const _cont_param = _State_0._0;
  if (_M0FP46vectie8moonproj7browser4host6truthy(disposed.val)) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
  }
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
    jobs.val = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "jobs"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
    return jobs.val;
  });
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
    const _p$2 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_cont_param, "executionConfigured"), true);
    execution_configured.val = _p$2;
    return execution_configured.val;
  });
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
    const _p$2 = "";
    host_error.val = _p$2;
    return host_error.val;
  });
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(render.val, []));
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
}
function _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS864(_state) {
  const _State_0 = _state;
  const error_value = _State_0._2;
  const render = _State_0._1;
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
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(render.val, []));
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS865(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const refresh = _State_1._2;
      const notice = _State_1._1;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$2 = "MoonFlow imported the exact work graph and prepared its attempt. No model call was made.";
        notice.val = _p$2;
        return notice.val;
      });
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => refresh(), (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS865(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2068State__0(_cont_param));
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2068State__0(_payload);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS866(_state) {
  const _State_0 = _state;
  const error_value = _State_0._2;
  const render = _State_0._1;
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
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(render.val, []));
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS867(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const refresh = _State_1._2;
      const notice = _State_1._1;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$2 = "Exact MoonFlow attempt bound to a MoonClaw dispatch packet. No model call was made.";
        notice.val = _p$2;
        return notice.val;
      });
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => refresh(), (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS867(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2498State__0(_cont_param));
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2498State__0(_payload);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS868(_state) {
  const _State_0 = _state;
  const error_value = _State_0._2;
  const render = _State_0._1;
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
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(render.val, []));
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS869(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
      }
      case 1: {
        const _State_1 = _state$2;
        const output = _State_1._1;
        const _cont_param = _State_1._0;
        output.val = _cont_param;
        output.val;
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2928State__0(undefined);
        continue _L;
      }
      case 2: {
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2928State__0(undefined);
        continue _L;
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont = _State_3._4;
        const _cont = _State_3._3;
        const refresh = _State_3._2;
        const notice = _State_3._1;
        const _cont_param$2 = _State_3._0;
        const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          let _tmp$3;
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_cont_param$2, "duplicate"))) {
            const _p$2 = "Existing attempt retained; no duplicate was created.";
            _tmp$3 = _p$2;
          } else {
            const _p$2 = "Local MoonProj adapter started. Its produced result will appear here.";
            _tmp$3 = _p$2;
          }
          notice.val = _tmp$3;
          return notice.val;
        });
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => refresh(), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS869(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2928State__2(_cont_param$3));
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
          _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2928State__2(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS870(_state) {
  const _State_0 = _state;
  const error_value = _State_0._2;
  const render = _State_0._1;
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
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(render.val, []));
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS871(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const refresh = _State_1._1;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => refresh(), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS871(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3478State__0(_cont_param));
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3478State__0(_payload);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS872(_state) {
  const _State_0 = _state;
  const error_value = _State_0._2;
  const render = _State_0._1;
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
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host6invoke(render.val, []));
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS873(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const refresh = _State_1._2;
      const notice = _State_1._1;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$2 = "Exact approved plan bound to a MoonFlow work graph. Provider calls and code promotion remain separate gates.";
        notice.val = _p$2;
        return notice.val;
      });
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => refresh(), (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS873(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3898State__0(_cont_param));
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3898State__0(_payload);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolio(host, arg_1) {
  const deps = _M0FP46vectie8moonproj7browser4host14default__value(arg_1, () => _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
  const render = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
  const get_catalog = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(deps, "catalog"), () => _M0FP46vectie8moonproj7browser15portfolio__home7catalog.val);
  const get_state = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(deps, "getState"), () => {
    const _p$2 = () => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("fetch");
      const _p$3 = "/api/portfolio/state";
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [_p$3]);
      const _p$4 = (response) => {
        const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(response, "ok"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$5)) {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$6 = `Local portfolio host returned ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(response, "status"))}`;
          return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$6]));
        }
        return _M0FP46vectie8moonproj7browser4host4call(response, "json", []);
      };
      return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "then", [_p$4]);
    };
    return _p$2;
  });
  const condition = _M0FP46vectie8moonproj7browser4host4prop(deps, "post");
  let post;
  if (_M0FP46vectie8moonproj7browser4host6truthy(condition)) {
    post = condition;
  } else {
    const _p$2 = (route, body) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => {
        const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("fetch");
        const _p$3 = `/api/portfolio/${_M0FP46vectie8moonproj7browser4host6string(route)}`;
        const _p$4 = "POST";
        const _tmp$3 = { _0: "method", _1: _p$4 };
        const _p$5 = "application/json";
        return _M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [_p$3, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "headers", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$5 }], 1)) }, { _0: "body", _1: _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [body]) }], 3))]);
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS861(new _M0DTP46vectie8moonproj7browser15portfolio__home67_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolioL5StateS1408State__1(_cont_param, _cont, _err_cont));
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
        return _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS861(new _M0DTP46vectie8moonproj7browser15portfolio__home67_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolioL5StateS1408State__1(_payload, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    post = _p$2;
  }
  const products = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host8sequence([]));
  const _p$2 = "moonproj";
  const selected = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$2);
  const _p$3 = "";
  const query = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$3);
  const _p$4 = "";
  const group_value = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$4);
  const _p$5 = "";
  const chosen_requirement = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$5);
  const jobs = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host8sequence([]));
  const execution_configured = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
  const _p$6 = "";
  const host_error = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$6);
  const _p$7 = "";
  const error_value = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$7);
  const _p$8 = "";
  const notice = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$8);
  const output = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host6absent);
  const disposed = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
  const _p$9 = () => {
    const _tmp$2 = products.val;
    const _p$10 = (item) => {
      const _p$11 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(item, "id"), selected.val);
      return _p$11;
    };
    return _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "find", [_p$10]);
  };
  const product = _p$9;
  const refresh = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
      const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host6invoke(get_state, []), (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS863(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS1708State__0(_cont_param, render, jobs, execution_configured, host_error, disposed));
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
        return _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS863(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS1708State__0(_payload, render, jobs, execution_configured, host_error, disposed));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS862(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS1668State__0(_cont_param, render, host_error, disposed));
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
      return _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS862(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS1668State__0(_payload, render, host_error, disposed));
    }
  });
  const _p$10 = () => {
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(disposed.val, () => {
      const _p$11 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(host, "isConnected"));
      return _p$11;
    }))) {
      return _M0FP46vectie8moonproj7browser4host5undef();
    }
    const item = _M0FP46vectie8moonproj7browser4host6invoke(product, []);
    const _tmp$2 = products.val;
    const _p$11 = (p) => {
      const _p$12 = !_M0FP46vectie8moonproj7browser4host6truthy(group_value.val);
      return _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host8fallback(_p$12, () => {
        const _p$13 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(p, "group"), group_value.val);
        return _p$13;
      }), () => {
        const _p$13 = !_M0FP46vectie8moonproj7browser4host6truthy(query.val);
        return _M0FP46vectie8moonproj7browser4host8fallback(_p$13, () => {
          const _p$14 = `${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(p, "name"))} ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(p, "job"))} ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(p, "role_intent"), "role"), () => {
            const _p$15 = "";
            return _p$15;
          }))}`;
          return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(_p$14, "toLowerCase", []), "includes", [_M0FP46vectie8moonproj7browser4host4call(query.val, "toLowerCase", [])]);
        });
      });
    };
    const filtered = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "filter", [_p$11]);
    const reqs = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(item, "requirements"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(item, () => {
      const _p$12 = (r) => {
        const _p$13 = "Requirement ID";
        const _p$14 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6lookup(r, _p$13), chosen_requirement.val);
        return _p$14;
      };
      const _p$13 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(reqs, "some", [_p$12]));
      return _p$13;
    }))) {
      const _p$12 = (r) => {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(r, "Scope");
        const _p$13 = "baseline";
        const _p$14 = _M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$13);
        return _M0FP46vectie8moonproj7browser4host11then__value(_p$14, () => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(r, "Priority");
          const _p$15 = "P0";
          const _p$16 = _M0FP46vectie8moonproj7browser4host4same(_tmp$4, _p$15);
          return _p$16;
        });
      };
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4call(reqs, "find", [_p$12]);
      const _p$13 = "Requirement ID";
      chosen_requirement.val = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host16optional__lookup(_tmp$3, _p$13), () => {
        const _tmp$4 = _M0FP46vectie8moonproj7browser4host6lookup(reqs, 0);
        const _p$14 = "Requirement ID";
        return _M0FP46vectie8moonproj7browser4host16optional__lookup(_tmp$4, _p$14);
      }), () => {
        const _p$14 = "";
        return _p$14;
      });
      chosen_requirement.val;
    }
    const _p$12 = (r) => {
      const _p$13 = "Requirement ID";
      const _p$14 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6lookup(r, _p$13), chosen_requirement.val);
      return _p$14;
    };
    const selected_row = _M0FP46vectie8moonproj7browser4host4call(reqs, "find", [_p$12]);
    const _tmp$3 = jobs.val;
    const _p$13 = (j) => {
      const _p$14 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(j, "productId"), selected.val);
      return _p$14;
    };
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "filter", [_p$13]);
    const _p$14 = (a, b) => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(b, "updatedAt"), "localeCompare", [_M0FP46vectie8moonproj7browser4host4prop(a, "updatedAt")]);
    const recent = _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "sort", [_p$14]);
    const _p$15 = (j) => {
      const _p$16 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(j, "requirementId"), chosen_requirement.val);
      return _p$16;
    };
    const current_value = _M0FP46vectie8moonproj7browser4host4call(recent, "find", [_p$15]);
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host3opt(current_value, "status");
    const _p$16 = "running";
    const _p$17 = _M0FP46vectie8moonproj7browser4host4same(_tmp$5, _p$16);
    const busy = _p$17;
    const implementation = _M0FP46vectie8moonproj7browser4host3opt(current_value, "implementation");
    let _tmp$6;
    if (_M0FP46vectie8moonproj7browser4host6truthy(error_value.val)) {
      const _p$18 = `<p role=\"alert\" class=\"prd-error\">${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [error_value.val]))}</p>`;
      _tmp$6 = _p$18;
    } else {
      const _p$18 = "";
      _tmp$6 = _p$18;
    }
    const _tmp$7 = _M0FP46vectie8moonproj7browser4host6string(_tmp$6);
    let _tmp$8;
    if (_M0FP46vectie8moonproj7browser4host6truthy(notice.val)) {
      const _p$18 = `<p role=\"status\">${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [notice.val]))}</p>`;
      _tmp$8 = _p$18;
    } else {
      const _p$18 = "";
      _tmp$8 = _p$18;
    }
    const _tmp$9 = _M0FP46vectie8moonproj7browser4host6string(_tmp$8);
    let _tmp$10;
    if (_M0FP46vectie8moonproj7browser4host6truthy(host_error.val)) {
      const _p$18 = `<p role=\"status\" class=\"prd-warning\">Local execution host disconnected: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [host_error.val]))}. Product information still works. Run scripts/run_portfolio_workspace.sh to enable durable work and artifacts.</p>`;
      _tmp$10 = _p$18;
    } else {
      const _p$18 = "";
      _tmp$10 = _p$18;
    }
    const _tmp$11 = _M0FP46vectie8moonproj7browser4host6string(_tmp$10);
    const _tmp$12 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [query.val]));
    const _tmp$13 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
    const _tmp$14 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
    const _tmp$15 = products.val;
    const _p$18 = (p) => _M0FP46vectie8moonproj7browser4host4prop(p, "group");
    const _p$19 = _M0FP46vectie8moonproj7browser4host4call(_tmp$13, "from", [_M0FP46vectie8moonproj7browser4host4make(_tmp$14, [_M0FP46vectie8moonproj7browser4host4call(_tmp$15, "map", [_p$18])])]);
    const _tmp$16 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$19]));
    const _p$20 = (g) => {
      const _tmp$17 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [g]));
      let _tmp$18;
      const _p$21 = _M0FP46vectie8moonproj7browser4host4same(group_value.val, g);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$21)) {
        const _p$22 = "selected";
        _tmp$18 = _p$22;
      } else {
        const _p$22 = "";
        _tmp$18 = _p$22;
      }
      const _p$22 = `<option value=\"${_tmp$17}\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$18)}>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [g]))}</option>`;
      return _p$22;
    };
    const _tmp$17 = _M0FP46vectie8moonproj7browser4host4call(_tmp$16, "map", [_p$20]);
    const _p$21 = "";
    const _tmp$18 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$17, "join", [_p$21]));
    const _tmp$19 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(filtered, "length"));
    const _p$22 = (p) => {
      const _tmp$20 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(p, "id")]));
      let _tmp$21;
      const _p$23 = _M0FP46vectie8moonproj7browser4host4same(selected.val, _M0FP46vectie8moonproj7browser4host4prop(p, "id"));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$23)) {
        const _p$24 = "active";
        _tmp$21 = _p$24;
      } else {
        const _p$24 = "";
        _tmp$21 = _p$24;
      }
      const _tmp$22 = _M0FP46vectie8moonproj7browser4host6string(_tmp$21);
      const _tmp$23 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(p, "name")]));
      let _tmp$24;
      const _tmp$25 = _M0FP46vectie8moonproj7browser4host4prop(p, "lifecycle");
      const _p$24 = "retired";
      const _p$25 = _M0FP46vectie8moonproj7browser4host4same(_tmp$25, _p$24);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$25)) {
        const _p$26 = "retired · ";
        _tmp$24 = _p$26;
      } else {
        const _p$26 = "";
        _tmp$24 = _p$26;
      }
      const _p$26 = `<button type=\"button\" data-product=\"${_tmp$20}\" class=\"portfolio-product ${_tmp$22}\"><b>${_tmp$23}</b><small>${_M0FP46vectie8moonproj7browser4host6string(_tmp$24)}${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(p, "group")]))}</small></button>`;
      return _p$26;
    };
    const _tmp$20 = _M0FP46vectie8moonproj7browser4host4call(filtered, "map", [_p$22]);
    const _p$23 = "";
    const _tmp$21 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$20, "join", [_p$23]));
    let _tmp$22;
    if (_M0FP46vectie8moonproj7browser4host6truthy(item)) {
      const _tmp$23 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(item, "lifecycle")]));
      const _tmp$24 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(item, "group")]));
      const _tmp$25 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(item, "class")]));
      const _tmp$26 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(item, "name")]));
      const _tmp$27 = _M0FP46vectie8moonproj7browser15portfolio__home3esc.val;
      const _tmp$28 = _M0FP46vectie8moonproj7browser4host4prop(item, "users");
      const _p$24 = ", ";
      const _tmp$29 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$27, [_M0FP46vectie8moonproj7browser4host4call(_tmp$28, "join", [_p$24])]));
      const _tmp$30 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(item, "job")]));
      const _tmp$31 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "role_intent"), "role"), () => _M0FP46vectie8moonproj7browser4host4prop(item, "philosophy_recommendation"))]));
      const _tmp$32 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "role_intent"), "handoff"), () => {
        const _p$25 = "";
        return _p$25;
      })]));
      const _tmp$33 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(item, "role_intent"), "status"), () => {
        const _p$25 = "Source analysis; founder review needed";
        return _p$25;
      })]));
      const _tmp$34 = _M0FP46vectie8moonproj7browser4host4prop(item, "boundaries");
      const _p$25 = (s) => {
        const _p$26 = `<li>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [s]))}</li>`;
        return _p$26;
      };
      const _tmp$35 = _M0FP46vectie8moonproj7browser4host4call(_tmp$34, "map", [_p$25]);
      const _p$26 = "";
      const _tmp$36 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$35, "join", [_p$26]));
      const _tmp$37 = _M0FP46vectie8moonproj7browser4host4prop(item, "known_gaps");
      const _p$27 = (s) => {
        const _p$28 = `<li>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [s]))}</li>`;
        return _p$28;
      };
      const _tmp$38 = _M0FP46vectie8moonproj7browser4host4call(_tmp$37, "map", [_p$27]);
      const _p$28 = "";
      const _tmp$39 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$38, "join", [_p$28]));
      let _tmp$40;
      const _tmp$41 = _M0FP46vectie8moonproj7browser4host4prop(item, "lifecycle");
      const _p$29 = "active";
      const _p$30 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$41, _p$29);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$30)) {
        const _p$31 = "disabled";
        _tmp$40 = _p$31;
      } else {
        const _p$31 = "";
        _tmp$40 = _p$31;
      }
      const _tmp$42 = _M0FP46vectie8moonproj7browser4host6string(_tmp$40);
      const _p$31 = (r) => {
        const _tmp$43 = _M0FP46vectie8moonproj7browser15portfolio__home3esc.val;
        const _p$32 = "Requirement ID";
        const _tmp$44 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$43, [_M0FP46vectie8moonproj7browser4host6lookup(r, _p$32)]));
        let _tmp$45;
        const _tmp$46 = chosen_requirement.val;
        const _p$33 = "Requirement ID";
        const _p$34 = _M0FP46vectie8moonproj7browser4host4same(_tmp$46, _M0FP46vectie8moonproj7browser4host6lookup(r, _p$33));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$34)) {
          const _p$35 = "selected";
          _tmp$45 = _p$35;
        } else {
          const _p$35 = "";
          _tmp$45 = _p$35;
        }
        const _tmp$47 = _M0FP46vectie8moonproj7browser4host6string(_tmp$45);
        const _tmp$48 = _M0FP46vectie8moonproj7browser15portfolio__home3esc.val;
        const _p$35 = "Requirement ID";
        const _tmp$49 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$48, [_M0FP46vectie8moonproj7browser4host6lookup(r, _p$35)]));
        const _tmp$50 = _M0FP46vectie8moonproj7browser15portfolio__home3esc.val;
        const _p$36 = "Requirement title";
        const _p$37 = `<option value=\"${_tmp$44}\" ${_tmp$47}>${_tmp$49} · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$50, [_M0FP46vectie8moonproj7browser4host6lookup(r, _p$36)]))}</option>`;
        return _p$37;
      };
      const _tmp$43 = _M0FP46vectie8moonproj7browser4host4call(reqs, "map", [_p$31]);
      const _p$32 = "";
      const _tmp$44 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$43, "join", [_p$32]));
      let _tmp$45;
      if (_M0FP46vectie8moonproj7browser4host6truthy(selected_row)) {
        const _tmp$46 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(selected_row, "Scope")]));
        const _tmp$47 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(selected_row, "Priority"), () => {
          const _p$33 = "unprioritized";
          return _p$33;
        })]));
        const _tmp$48 = _M0FP46vectie8moonproj7browser15portfolio__home3esc.val;
        const _p$33 = "Requirement statement";
        const _tmp$49 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$48, [_M0FP46vectie8moonproj7browser4host6lookup(selected_row, _p$33)]));
        const _tmp$50 = _M0FP46vectie8moonproj7browser15portfolio__home3esc.val;
        const _p$34 = "Acceptance criteria";
        const _tmp$51 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$50, [_M0FP46vectie8moonproj7browser4host6lookup(selected_row, _p$34)]));
        const _tmp$52 = _M0FP46vectie8moonproj7browser15portfolio__home3esc.val;
        const _p$35 = "Current assessment";
        const _p$36 = `<p><b>${_tmp$46} · ${_tmp$47}</b> — ${_tmp$49}</p><p>Acceptance: ${_tmp$51}</p><small>Imported assessment: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$52, [_M0FP46vectie8moonproj7browser4host6lookup(selected_row, _p$35)]))}. This is source provenance, not independent verification.</small>`;
        _tmp$45 = _p$36;
      } else {
        const _p$33 = "";
        _tmp$45 = _p$33;
      }
      const _tmp$46 = _M0FP46vectie8moonproj7browser4host6string(_tmp$45);
      let _tmp$47;
      const _p$33 = !_M0FP46vectie8moonproj7browser4host6truthy(selected_row);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$33, () => {
        const _tmp$48 = _M0FP46vectie8moonproj7browser4host4prop(item, "lifecycle");
        const _p$34 = "active";
        const _p$35 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$48, _p$34);
        return _p$35;
      }), () => {
        const _p$34 = !_M0FP46vectie8moonproj7browser4host6truthy(host_error.val);
        const _p$35 = !_M0FP46vectie8moonproj7browser4host6truthy(_p$34);
        return _p$35;
      }), () => busy))) {
        const _p$34 = "disabled";
        _tmp$47 = _p$34;
      } else {
        const _p$34 = "";
        _tmp$47 = _p$34;
      }
      const _tmp$48 = _M0FP46vectie8moonproj7browser4host6string(_tmp$47);
      let _tmp$49;
      const _tmp$50 = _M0FP46vectie8moonproj7browser4host3opt(current_value, "status");
      const _p$34 = "produced";
      const _p$35 = _M0FP46vectie8moonproj7browser4host4same(_tmp$50, _p$34);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$35)) {
        const _p$36 = "Open existing result";
        _tmp$49 = _p$36;
      } else {
        const _tmp$51 = _M0FP46vectie8moonproj7browser4host3opt(current_value, "status");
        const _p$36 = "failed";
        const _p$37 = _M0FP46vectie8moonproj7browser4host4same(_tmp$51, _p$36);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$37, () => {
          const _tmp$52 = _M0FP46vectie8moonproj7browser4host3opt(current_value, "status");
          const _p$38 = "cancelled";
          const _p$39 = _M0FP46vectie8moonproj7browser4host4same(_tmp$52, _p$38);
          return _p$39;
        }), () => {
          const _tmp$52 = _M0FP46vectie8moonproj7browser4host3opt(current_value, "status");
          const _p$38 = "interrupted";
          const _p$39 = _M0FP46vectie8moonproj7browser4host4same(_tmp$52, _p$38);
          return _p$39;
        }))) {
          const _p$38 = "Retry same plan";
          _tmp$49 = _p$38;
        } else {
          const _p$38 = "Generate review-pending plan";
          _tmp$49 = _p$38;
        }
      }
      const _tmp$51 = _M0FP46vectie8moonproj7browser4host6string(_tmp$49);
      let _tmp$52;
      if (_M0FP46vectie8moonproj7browser4host6truthy(busy)) {
        const _p$36 = "<button id=\"portfolio-cancel\">Cancel local run</button>";
        _tmp$52 = _p$36;
      } else {
        const _p$36 = "";
        _tmp$52 = _p$36;
      }
      const _tmp$53 = _M0FP46vectie8moonproj7browser4host6string(_tmp$52);
      let _tmp$54;
      if (_M0FP46vectie8moonproj7browser4host6truthy(current_value)) {
        const _p$36 = `<p class=\"portfolio-run\"><b>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(current_value, "status")]))}</b> · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(current_value, "message")]))} · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(current_value, "updatedAt")]))}</p>`;
        _tmp$54 = _p$36;
      } else {
        const _p$36 = "";
        _tmp$54 = _p$36;
      }
      const _tmp$55 = _M0FP46vectie8moonproj7browser4host6string(_tmp$54);
      let _tmp$56;
      if (_M0FP46vectie8moonproj7browser4host6truthy(output.val)) {
        const _tmp$57 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(output.val, "project"), "name")]));
        const _tmp$58 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(output.val, "workflow"), "status")]));
        const _tmp$59 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(output.val, "tasks"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
        const _p$36 = (t) => {
          const _p$37 = `<li>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(t, "task_id")]))} — ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(t, "name")]))} · owner: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(t, "owner_id")]))}</li>`;
          return _p$37;
        };
        const _tmp$60 = _M0FP46vectie8moonproj7browser4host4call(_tmp$59, "map", [_p$36]);
        const _p$37 = "";
        const _tmp$61 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$60, "join", [_p$37]));
        const _tmp$62 = _M0FP46vectie8moonproj7browser15portfolio__home3esc.val;
        const _tmp$63 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(output.val, "workflow"), "next_actions"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
        const _p$38 = " / ";
        const _p$39 = `<div class=\"portfolio-output\"><h4>Produced plan</h4><p>${_tmp$57} · ${_tmp$58}</p><ul>${_tmp$61}</ul><p>Next: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$62, [_M0FP46vectie8moonproj7browser4host4call(_tmp$63, "join", [_p$38])]))}</p><a target=\"_blank\" rel=\"noopener\" href=\"/api/portfolio/artifact/${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("encodeURIComponent"), [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(current_value, "id"), () => {
          const _p$40 = "";
          return _p$40;
        })]))}\">Open exact JSON artifact</a></div>`;
        _tmp$56 = _p$39;
      } else {
        const _p$36 = "";
        _tmp$56 = _p$36;
      }
      const _tmp$57 = _M0FP46vectie8moonproj7browser4host6string(_tmp$56);
      let _tmp$58;
      if (_M0FP46vectie8moonproj7browser4host6truthy(implementation)) {
        const _tmp$59 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(implementation, "status")]));
        let _tmp$60;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(implementation, "blocker"))) {
          const _p$36 = ` · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(implementation, "blocker")]))}`;
          _tmp$60 = _p$36;
        } else {
          const _p$36 = "";
          _tmp$60 = _p$36;
        }
        const _p$36 = `${_tmp$59}${_M0FP46vectie8moonproj7browser4host6string(_tmp$60)}`;
        _tmp$58 = _p$36;
      } else {
        const _p$36 = "Choose a requirement and produce its plan first.";
        _tmp$58 = _p$36;
      }
      const _tmp$59 = _M0FP46vectie8moonproj7browser4host6string(_tmp$58);
      let _tmp$60;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(execution_configured.val, () => {
        const _tmp$61 = _M0FP46vectie8moonproj7browser4host3opt(current_value, "status");
        const _p$36 = "produced";
        const _p$37 = _M0FP46vectie8moonproj7browser4host4same(_tmp$61, _p$36);
        return _p$37;
      }), () => {
        const _tmp$61 = _M0FP46vectie8moonproj7browser4host3opt(implementation, "status");
        const _p$36 = "awaiting_approved_handoff";
        const _p$37 = _M0FP46vectie8moonproj7browser4host4same(_tmp$61, _p$36);
        return _p$37;
      }))) {
        const _p$36 = "<button id=\"portfolio-handoff\">Prepare approved MoonFlow work</button>";
        _tmp$60 = _p$36;
      } else {
        const _p$36 = "";
        _tmp$60 = _p$36;
      }
      const _tmp$61 = _M0FP46vectie8moonproj7browser4host6string(_tmp$60);
      let _tmp$62;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(implementation, "runId"))) {
        const _p$36 = `<p>MoonFlow run: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(implementation, "runId")]))} · MoonClaw session: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(implementation, "sessionId"), () => {
          const _p$37 = "";
          return _p$37;
        })]))} · goal: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(implementation, "goalId"), () => {
          const _p$37 = "";
          return _p$37;
        })]))}</p><a target=\"_blank\" rel=\"noopener\" href=\"/api/portfolio/handoff/${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("encodeURIComponent"), [_M0FP46vectie8moonproj7browser4host4prop(current_value, "id")]))}\">Open exact handoff</a>`;
        _tmp$62 = _p$36;
      } else {
        const _p$36 = "";
        _tmp$62 = _p$36;
      }
      const _tmp$63 = _M0FP46vectie8moonproj7browser4host6string(_tmp$62);
      let _tmp$64;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(implementation, "resultId"))) {
        const _tmp$65 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(implementation, "resultId")]));
        const _tmp$66 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(implementation, "attemptId")]));
        const _tmp$67 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(implementation, "outputDigest")]));
        const _tmp$68 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(implementation, "artifacts"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
        const _p$36 = (ref_value) => {
          const _p$37 = `<li>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [ref_value]))}</li>`;
          return _p$37;
        };
        const _tmp$69 = _M0FP46vectie8moonproj7browser4host4call(_tmp$68, "map", [_p$36]);
        const _p$37 = "";
        const _p$38 = `<p>Result: ${_tmp$65} · attempt: ${_tmp$66} · digest: ${_tmp$67}</p><ul>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$69, "join", [_p$37]))}</ul>`;
        _tmp$64 = _p$38;
      } else {
        const _p$36 = "";
        _tmp$64 = _p$36;
      }
      const _tmp$65 = _M0FP46vectie8moonproj7browser4host6string(_tmp$64);
      let _tmp$66;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(implementation, "accepted"))) {
        const _p$36 = `<p>Accepted by ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(implementation, "reviewerId")]))} in review ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(implementation, "reviewId")]))}.</p>`;
        _tmp$66 = _p$36;
      } else {
        const _p$36 = "";
        _tmp$66 = _p$36;
      }
      const _tmp$67 = _M0FP46vectie8moonproj7browser4host6string(_tmp$66);
      let _tmp$68;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(recent, "length"))) {
        const _p$36 = (j) => {
          const _p$37 = `<p><b>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(j, "requirementId")]))}</b> · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(j, "status")]))} · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser15portfolio__home3esc.val, [_M0FP46vectie8moonproj7browser4host4prop(j, "message")]))}</p>`;
          return _p$37;
        };
        const _tmp$69 = _M0FP46vectie8moonproj7browser4host4call(recent, "map", [_p$36]);
        const _p$37 = "";
        _tmp$68 = _M0FP46vectie8moonproj7browser4host4call(_tmp$69, "join", [_p$37]);
      } else {
        const _p$36 = "<p>No local work has run for this product.</p>";
        _tmp$68 = _p$36;
      }
      const _p$36 = `<p class=\"portfolio-eyebrow\">${_tmp$23} · ${_tmp$24} · ${_tmp$25}</p><h2>${_tmp$26}</h2><p><b>For:</b> ${_tmp$29}</p><p><b>Job:</b> ${_tmp$30}</p><section class=\"portfolio-philosophy\"><h3>Its place in the OPC system</h3><p>${_tmp$31}</p><p>${_tmp$32}</p><small>${_tmp$33}</small></section><details><summary>Boundaries and known gaps</summary><ul>${_tmp$36}${_tmp$39}</ul></details>\n      <section class=\"portfolio-actions\"><h3>Produce a bounded result</h3><p>Choose an existing requirement. The local MoonProj adapter creates a dependency and acceptance plan artifact. It does not execute code, verify the PRD, approve spending, or create company facts.</p><label>Requirement <select id=\"portfolio-requirement\" ${_tmp$42}>${_tmp$44}</select></label>${_tmp$46}<div class=\"portfolio-buttons\"><button id=\"portfolio-plan\" ${_tmp$48}>${_tmp$51}</button>${_tmp$53}<button id=\"portfolio-prd\">Open detailed PRD</button></div>${_tmp$55}${_tmp$57}<div class=\"portfolio-output\"><h4>Implementation work</h4><p>${_tmp$59}</p>${_tmp$61}${_tmp$63}${_tmp$65}${_tmp$67}</div></section>\n      <section class=\"portfolio-activity\"><h3>Local work history</h3>${_M0FP46vectie8moonproj7browser4host6string(_tmp$68)}<p>MoonClaw agent work and signed company operations are disconnected in this local host. The adapter result remains a proposal until a named review.</p></section>`;
      _tmp$22 = _p$36;
    } else {
      const _p$24 = "<p>Product catalog unavailable.</p>";
      _tmp$22 = _p$24;
    }
    const _p$24 = `<div class=\"portfolio-home\">\n      <header class=\"portfolio-hero\"><div><p class=\"portfolio-eyebrow\">MoonProj · company portfolio</p><h2>Products → chosen work → a reviewable plan</h2><p>25 active products and MoonStat retirement. The accountable founder chooses what matters; MoonProj can prepare a real plan artifact locally. Producing a code or customer result needs a connected MoonClaw/MoonFlow execution path.</p></div><strong>25 active · 1 retired</strong></header>\n      ${_tmp$7}${_tmp$9}\n      ${_tmp$11}\n      <div class=\"portfolio-layout\"><aside class=\"portfolio-list\"><label>Find a product <input id=\"portfolio-query\" value=\"${_tmp$12}\" placeholder=\"name or purpose\"></label><label>Group <select id=\"portfolio-group\"><option value=\"\">All groups</option>${_tmp$18}</select></label><strong>${_tmp$19} products</strong>${_tmp$21}</aside>\n      <main class=\"portfolio-detail\">${_M0FP46vectie8moonproj7browser4host6string(_tmp$22)}</main></div></div>`;
    _M0FP46vectie8moonproj7browser4host3put(host, "innerHTML", _p$24);
    const _p$25 = ".portfolio-activity > p:last-child";
    const activity_note = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$25]);
    if (_M0FP46vectie8moonproj7browser4host6truthy(activity_note)) {
      const _p$26 = "MoonClaw work requires separately approved provider and sandbox routes. Only MoonFlow receipts bound to the exact plan appear as implementation results.";
      _M0FP46vectie8moonproj7browser4host3put(activity_note, "textContent", _p$26);
    }
    const _p$26 = ".portfolio-actions > .portfolio-output:last-child";
    const implementation_panel = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$26]);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(implementation_panel, () => execution_configured.val), () => {
      const _tmp$23 = _M0FP46vectie8moonproj7browser4host3opt(implementation, "status");
      const _p$27 = "ready_for_moonflow";
      const _p$28 = _M0FP46vectie8moonproj7browser4host4same(_tmp$23, _p$27);
      return _p$28;
    }))) {
      const _tmp$23 = _M0FP46vectie8moonproj7browser4host13global__value("document");
      const _p$27 = "button";
      const button = _M0FP46vectie8moonproj7browser4host4call(_tmp$23, "createElement", [_p$27]);
      const _p$28 = "Import approved work into MoonFlow";
      _M0FP46vectie8moonproj7browser4host3put(button, "textContent", _p$28);
      const _p$29 = "click";
      const _p$30 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
        const _bind$3 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
          const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _p$31 = "flow";
            return _M0FP46vectie8moonproj7browser4host6invoke(post, [_p$31, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _M0FP46vectie8moonproj7browser4host4prop(current_value, "id") }], 1))]);
          }, (_cont_param) => {
            let _err;
            _L: {
              const _bind$5 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS865(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2068State__1(_cont_param, notice, refresh, _cont$2, _err_cont$2));
              let _tmp$24;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _tmp$24 = _ok._0;
              } else {
                const _err$2 = _bind$5;
                _err = _err$2._0;
                break _L;
              }
              const _tmp$25 = _tmp$24;
              if (_tmp$25.$tag === 1) {
                const _Some = _tmp$25;
                const _payload = _Some._0;
                _cont$2(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _tmp$24;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$24 = _ok._0;
          } else {
            return _bind$4;
          }
          const _tmp$25 = _tmp$24;
          if (_tmp$25.$tag === 1) {
            const _Some = _tmp$25;
            const _payload = _Some._0;
            return _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS865(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2068State__1(_payload, notice, refresh, _cont$2, _err_cont$2));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }, (_cont_param) => {
          let _err;
          _L: {
            const _bind$4 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS864(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2028State__0(_cont_param, render, error_value));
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
          return _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS864(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2028State__0(_payload, render, error_value));
        }
      });
      _M0FP46vectie8moonproj7browser4host4call(button, "addEventListener", [_p$29, _p$30]);
      _M0FP46vectie8moonproj7browser4host4call(implementation_panel, "append", [button]);
    }
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(implementation_panel, () => _M0FP46vectie8moonproj7browser4host3opt(implementation, "requestId")), () => {
      const _p$27 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(implementation, "invocationPrepared"));
      return _p$27;
    }))) {
      const _tmp$23 = _M0FP46vectie8moonproj7browser4host13global__value("document");
      const _p$27 = "button";
      const button = _M0FP46vectie8moonproj7browser4host4call(_tmp$23, "createElement", [_p$27]);
      const _p$28 = "Prepare MoonClaw dispatch packet";
      _M0FP46vectie8moonproj7browser4host3put(button, "textContent", _p$28);
      const _p$29 = "click";
      const _p$30 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
        const _bind$3 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
          const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _p$31 = "invocation";
            return _M0FP46vectie8moonproj7browser4host6invoke(post, [_p$31, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _M0FP46vectie8moonproj7browser4host4prop(current_value, "id") }], 1))]);
          }, (_cont_param) => {
            let _err;
            _L: {
              const _bind$5 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS867(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2498State__1(_cont_param, notice, refresh, _cont$2, _err_cont$2));
              let _tmp$24;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _tmp$24 = _ok._0;
              } else {
                const _err$2 = _bind$5;
                _err = _err$2._0;
                break _L;
              }
              const _tmp$25 = _tmp$24;
              if (_tmp$25.$tag === 1) {
                const _Some = _tmp$25;
                const _payload = _Some._0;
                _cont$2(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _tmp$24;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$24 = _ok._0;
          } else {
            return _bind$4;
          }
          const _tmp$25 = _tmp$24;
          if (_tmp$25.$tag === 1) {
            const _Some = _tmp$25;
            const _payload = _Some._0;
            return _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS867(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2498State__1(_payload, notice, refresh, _cont$2, _err_cont$2));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }, (_cont_param) => {
          let _err;
          _L: {
            const _bind$4 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS866(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2458State__0(_cont_param, render, error_value));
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
          return _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS866(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2458State__0(_payload, render, error_value));
        }
      });
      _M0FP46vectie8moonproj7browser4host4call(button, "addEventListener", [_p$29, _p$30]);
      _M0FP46vectie8moonproj7browser4host4call(implementation_panel, "append", [button]);
    }
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(implementation_panel, () => _M0FP46vectie8moonproj7browser4host3opt(implementation, "invocationPrepared")))) {
      const _tmp$23 = _M0FP46vectie8moonproj7browser4host13global__value("document");
      const _p$27 = "p";
      const detail = _M0FP46vectie8moonproj7browser4host4call(_tmp$23, "createElement", [_p$27]);
      let _tmp$24;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(implementation, "providerCallsForbidden"))) {
        const _p$28 = "Dispatch packet prepared; provider calls are forbidden.";
        _tmp$24 = _p$28;
      } else {
        const _p$28 = "Dispatch packet prepared; provider use still requires operator submission.";
        _tmp$24 = _p$28;
      }
      _M0FP46vectie8moonproj7browser4host3put(detail, "textContent", _tmp$24);
      const _tmp$25 = _M0FP46vectie8moonproj7browser4host13global__value("document");
      const _p$28 = "a";
      const link = _M0FP46vectie8moonproj7browser4host4call(_tmp$25, "createElement", [_p$28]);
      const _p$29 = `/api/portfolio/invocation/${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("encodeURIComponent"), [_M0FP46vectie8moonproj7browser4host4prop(current_value, "id")]))}`;
      _M0FP46vectie8moonproj7browser4host3put(link, "href", _p$29);
      const _p$30 = "_blank";
      _M0FP46vectie8moonproj7browser4host3put(link, "target", _p$30);
      const _p$31 = "noopener";
      _M0FP46vectie8moonproj7browser4host3put(link, "rel", _p$31);
      const _p$32 = "Open exact dispatch packet";
      _M0FP46vectie8moonproj7browser4host3put(link, "textContent", _p$32);
      _M0FP46vectie8moonproj7browser4host4call(implementation_panel, "append", [detail, link]);
    }
    const _p$27 = "#portfolio-query";
    const _tmp$23 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$27]);
    const _p$28 = "change";
    const _p$29 = (e) => {
      query.val = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "value");
      query.val;
      _M0FP46vectie8moonproj7browser4host6invoke(render.val, []);
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$23, "addEventListener", [_p$28, _p$29]);
    const _p$30 = "#portfolio-group";
    const _tmp$24 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$30]);
    const _p$31 = "change";
    const _p$32 = (e) => {
      group_value.val = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "value");
      group_value.val;
      _M0FP46vectie8moonproj7browser4host6invoke(render.val, []);
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$24, "addEventListener", [_p$31, _p$32]);
    const _p$33 = "[data-product]";
    const _tmp$25 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelectorAll", [_p$33]);
    const _p$34 = (button) => {
      const _p$35 = "click";
      const _p$36 = () => {
        selected.val = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(button, "dataset"), "product");
        selected.val;
        const _p$37 = "";
        chosen_requirement.val = _p$37;
        chosen_requirement.val;
        output.val = _M0FP46vectie8moonproj7browser4host6absent;
        output.val;
        _M0FP46vectie8moonproj7browser4host6invoke(render.val, []);
        return _M0FP46vectie8moonproj7browser4host5undef();
      };
      return _M0FP46vectie8moonproj7browser4host4call(button, "addEventListener", [_p$35, _p$36]);
    };
    _M0FP46vectie8moonproj7browser4host4call(_tmp$25, "forEach", [_p$34]);
    const _p$35 = "#portfolio-requirement";
    const _tmp$26 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$35]);
    const _p$36 = "change";
    const _p$37 = (e) => {
      chosen_requirement.val = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "value");
      chosen_requirement.val;
      output.val = _M0FP46vectie8moonproj7browser4host6absent;
      output.val;
      _M0FP46vectie8moonproj7browser4host6invoke(render.val, []);
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$26, "addEventListener", [_p$36, _p$37]);
    const _p$38 = "#portfolio-prd";
    const _tmp$27 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$38]);
    const _p$39 = "click";
    const _p$40 = () => {
      const _tmp$28 = _M0FP46vectie8moonproj7browser4host13global__value("document");
      const _p$41 = "#portfolio-prd-detail";
      const detail = _M0FP46vectie8moonproj7browser4host4call(_tmp$28, "querySelector", [_p$41]);
      if (_M0FP46vectie8moonproj7browser4host6truthy(detail)) {
        _M0FP46vectie8moonproj7browser4host3put(detail, "open", true);
      }
      const _tmp$29 = _M0FP46vectie8moonproj7browser4host13global__value("document");
      const _p$42 = "prd-workspace";
      const _tmp$30 = _M0FP46vectie8moonproj7browser4host4call(_tmp$29, "getElementById", [_p$42]);
      const _tmp$31 = _M0FP46vectie8moonproj7browser4host13global__value("CustomEvent");
      const _p$43 = "moonproj:open-prd";
      _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$30, "dispatchEvent", [_M0FP46vectie8moonproj7browser4host4make(_tmp$31, [_p$43, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "detail", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "product", _1: _M0FP46vectie8moonproj7browser4host4prop(item, "name") }], 1)) }], 1))])]);
      const _p$44 = "smooth";
      _M0FP46vectie8moonproj7browser4host16optional__method(detail, "scrollIntoView", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "behavior", _1: _p$44 }], 1))]);
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$27, "addEventListener", [_p$39, _p$40]);
    const _p$41 = "#portfolio-plan";
    const _tmp$28 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$41]);
    const _p$42 = "click";
    const _p$43 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$44 = "";
          error_value.val = _p$44;
          return error_value.val;
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          output.val = _M0FP46vectie8moonproj7browser4host6absent;
          return output.val;
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$29 = _M0FP46vectie8moonproj7browser4host3opt(current_value, "status");
        const _p$44 = "produced";
        const _p$45 = _M0FP46vectie8moonproj7browser4host4same(_tmp$29, _p$44);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$45)) {
          const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _tmp$30 = _M0FP46vectie8moonproj7browser4host13global__value("fetch");
            const _p$46 = `/api/portfolio/artifact/${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("encodeURIComponent"), [_M0FP46vectie8moonproj7browser4host4prop(current_value, "id")]))}`;
            const _tmp$31 = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$30, [_p$46]);
            const _p$47 = (r) => {
              const _p$48 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(r, "ok"));
              if (_M0FP46vectie8moonproj7browser4host6truthy(_p$48)) {
                const _tmp$32 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
                const _p$49 = `Artifact unavailable: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(r, "status"))}`;
                return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$32, [_p$49]));
              }
              return _M0FP46vectie8moonproj7browser4host4call(r, "json", []);
            };
            return _M0FP46vectie8moonproj7browser4host4call(_tmp$31, "then", [_p$47]);
          }, (_cont_param) => {
            let _err;
            _L: {
              const _bind$7 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS869(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2928State__1(_cont_param, output));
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
          let _tmp$30;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$30 = _ok._0;
          } else {
            return _bind$6;
          }
          const _tmp$31 = _tmp$30;
          if (_tmp$31.$tag === 1) {
            const _Some = _tmp$31;
            const _payload = _Some._0;
            return _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS869(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2928State__1(_payload, output));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          const _bind$6 = _M0FP46vectie8moonproj7browser4host4wait(() => {
            const _p$46 = "plan";
            return _M0FP46vectie8moonproj7browser4host6invoke(post, [_p$46, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "productId", _1: selected.val }, { _0: "requirementId", _1: chosen_requirement.val }], 2))]);
          }, (_cont_param) => {
            let _err;
            _L: {
              const _bind$7 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS869(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2928State__3(_cont_param, notice, refresh, _cont$2, _err_cont$2));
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
          let _tmp$30;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$30 = _ok._0;
          } else {
            return _bind$6;
          }
          const _tmp$31 = _tmp$30;
          if (_tmp$31.$tag === 1) {
            const _Some = _tmp$31;
            const _payload = _Some._0;
            return _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS869(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2928State__3(_payload, notice, refresh, _cont$2, _err_cont$2));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS868(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2888State__0(_cont_param, render, error_value));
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
        return _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS868(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS2888State__0(_payload, render, error_value));
      }
    });
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$28, "addEventListener", [_p$42, _p$43]);
    const _p$44 = "#portfolio-cancel";
    const _tmp$29 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$44]);
    const _p$45 = "click";
    const _p$46 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$47 = "cancel";
          return _M0FP46vectie8moonproj7browser4host6invoke(post, [_p$47, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _M0FP46vectie8moonproj7browser4host4prop(current_value, "id") }], 1))]);
        }, (_cont_param) => {
          let _err;
          _L: {
            const _bind$5 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS871(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3478State__1(_cont_param, refresh, _cont$2, _err_cont$2));
            let _tmp$30;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$30 = _ok._0;
            } else {
              const _err$2 = _bind$5;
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
        let _tmp$30;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$30 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$31 = _tmp$30;
        if (_tmp$31.$tag === 1) {
          const _Some = _tmp$31;
          const _payload = _Some._0;
          return _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS871(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3478State__1(_payload, refresh, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS870(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3438State__0(_cont_param, render, error_value));
          let _tmp$30;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$30 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
        return _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS870(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3438State__0(_payload, render, error_value));
      }
    });
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$29, "addEventListener", [_p$45, _p$46]);
    const _p$47 = "#portfolio-handoff";
    const _tmp$30 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$47]);
    const _p$48 = "click";
    const _p$49 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
          const _p$50 = "handoff";
          return _M0FP46vectie8moonproj7browser4host6invoke(post, [_p$50, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _M0FP46vectie8moonproj7browser4host4prop(current_value, "id") }], 1))]);
        }, (_cont_param) => {
          let _err;
          _L: {
            const _bind$5 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS873(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3898State__1(_cont_param, notice, refresh, _cont$2, _err_cont$2));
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
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          return _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS873(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3898State__1(_payload, notice, refresh, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS872(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3858State__0(_cont_param, render, error_value));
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
        return _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolioN16_2aasync__driverS872(new _M0DTP46vectie8moonproj7browser15portfolio__home77_24vectie_2fmoonproj_2fbrowser_2fportfolio__home_2emount__portfolio_2erefreshL5StateS3858State__0(_payload, render, error_value));
      }
    });
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$30, "addEventListener", [_p$48, _p$49]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  render.val = _p$10;
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host6invoke(get_catalog, []);
  const _p$11 = (value) => {
    if (_M0FP46vectie8moonproj7browser4host6truthy(disposed.val)) {
      return _M0FP46vectie8moonproj7browser4host5undef();
    }
    products.val = _M0FP46vectie8moonproj7browser4host4prop(value, "products");
    products.val;
    _M0FP46vectie8moonproj7browser4host6invoke(render.val, []);
    refresh();
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "then", [_p$11]);
  const _p$12 = (e) => {
    error_value.val = _M0FP46vectie8moonproj7browser4host4prop(e, "message");
    error_value.val;
    _M0FP46vectie8moonproj7browser4host6invoke(render.val, []);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "catch", [_p$12]);
  const timer = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("setInterval");
  const _p$13 = () => {
    const _p$14 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(host, "isConnected"));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$14)) {
      _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("clearInterval"), [timer.val]);
      disposed.val = true;
      disposed.val;
      return _M0FP46vectie8moonproj7browser4host5undef();
    }
    const _tmp$5 = jobs.val;
    const _p$15 = (j) => {
      const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(j, "status");
      const _p$16 = "running";
      const _p$17 = _M0FP46vectie8moonproj7browser4host4same(_tmp$6, _p$16);
      return _p$17;
    };
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$5, "some", [_p$15]))) {
      refresh();
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  timer.val = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$13, 1800]);
  const _p$14 = () => {
    disposed.val = true;
    disposed.val;
    _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("clearInterval"), [timer.val]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  return _p$14;
}
function _M0FP46vectie8moonproj7browser15portfolio__home10initialize(bindings) {
  const _p$2 = _M0FP46vectie8moonproj7browser4host4prop(bindings, "throwValue");
  _M0FP46vectie8moonproj7browser4host7thrower.val = _p$2;
  const _p$3 = (value) => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("String"), [_M0FP46vectie8moonproj7browser4host8coalesce(value, () => {
      const _p$4 = "";
      return _p$4;
    })]);
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$4 = "[&<>\"']";
    const _p$5 = "g";
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$4, _p$5]);
    const _p$6 = (c) => {
      const _p$7 = "&amp;";
      const _tmp$5 = { _0: "&", _1: _p$7 };
      const _p$8 = "&lt;";
      const _tmp$6 = { _0: "<", _1: _p$8 };
      const _p$9 = "&gt;";
      const _tmp$7 = { _0: ">", _1: _p$9 };
      const _p$10 = "&quot;";
      const _tmp$8 = { _0: "\"", _1: _p$10 };
      const _p$11 = "&#39;";
      return _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, _tmp$8, { _0: "'", _1: _p$11 }], 5)), c);
    };
    return _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "replace", [_tmp$4, _p$6]);
  };
  _M0FP46vectie8moonproj7browser15portfolio__home3esc.val = _p$3;
  const _p$4 = () => {
    _M0FP46vectie8moonproj7browser15portfolio__home16catalog__promise.val = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser15portfolio__home16catalog__promise.val, () => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("fetch");
      const _p$5 = "./portfolio_catalog.json";
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [_p$5]);
      const _p$6 = (response) => {
        const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(response, "ok"));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$7)) {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$8 = "Bundled product catalog unavailable";
          return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_p$8]));
        }
        return _M0FP46vectie8moonproj7browser4host4call(response, "json", []);
      };
      return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "then", [_p$6]);
    });
    return _M0FP46vectie8moonproj7browser15portfolio__home16catalog__promise.val;
  };
  _M0FP46vectie8moonproj7browser15portfolio__home7catalog.val = _p$4;
  const _p$5 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host13global__value("document"));
  const _p$6 = "undefined";
  const _p$7 = !_M0FP46vectie8moonproj7browser4host4same(_p$5, _p$6);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$7)) {
    const mounted = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host6absent);
    const dispose = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host6absent);
    const _p$8 = () => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("document");
      const _p$9 = "portfolio-home";
      const host = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "getElementById", [_p$9]);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(host, () => {
        const _p$10 = !_M0FP46vectie8moonproj7browser4host4same(host, mounted.val);
        return _p$10;
      }))) {
        _M0FP46vectie8moonproj7browser4host16optional__invoke(dispose.val, []);
        mounted.val = host;
        mounted.val;
        dispose.val = _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolio(host, _M0FP46vectie8moonproj7browser4host5undef());
        dispose.val;
      }
      const _p$10 = !_M0FP46vectie8moonproj7browser4host6truthy(host);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$10, () => mounted.val))) {
        _M0FP46vectie8moonproj7browser4host16optional__invoke(dispose.val, []);
        mounted.val = _M0FP46vectie8moonproj7browser4host6absent;
        mounted.val;
        dispose.val = _M0FP46vectie8moonproj7browser4host6absent;
        dispose.val;
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    const observe = _p$8;
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("MutationObserver"), [observe]), "observe", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("document"), "documentElement"), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "childList", _1: true }, { _0: "subtree", _1: true }], 2))]);
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("document"), "readyState");
    const _p$9 = "loading";
    const _p$10 = _M0FP46vectie8moonproj7browser4host4same(_tmp$2, _p$9);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$10)) {
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("document");
      const _p$11 = "DOMContentLoaded";
      _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "addEventListener", [_p$11, observe]);
    } else {
      _M0FP46vectie8moonproj7browser4host6invoke(observe, []);
    }
  }
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "mountPortfolio", _1: _M0FP46vectie8moonproj7browser15portfolio__home16mount__portfolio }], 1));
}
export const {mountPortfolio}=_M0FP46vectie8moonproj7browser15portfolio__home10initialize({meta:import.meta,throwValue(error){throw error}});
