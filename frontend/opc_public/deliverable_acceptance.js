// Generated from browser/deliverable_acceptance by moon run scripts/build_platform.mbtx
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
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP46vectie8moonproj7browser23deliverable__acceptance83_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance_2eread__native__plan__fileL5StateS568State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser23deliverable__acceptance83_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance_2eread__native__plan__fileL5StateS568State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser23deliverable__acceptance83_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance_2eread__native__plan__fileL5StateS568State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser23deliverable__acceptance83_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance_2eread__native__plan__fileL5StateS568State__1.prototype.$tag = 1;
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
var _M0FP46vectie8moonproj7browser23deliverable__acceptance6unique = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser23deliverable__acceptance10identifier = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser23deliverable__acceptance8nonblank = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP46vectie8moonproj7browser4host6absent = _p;
var _M0FP46vectie8moonproj7browser4host11fallthrough = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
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
function _M0FP46vectie8moonproj7browser4host10type__name(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? "number" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? "boolean" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? "string" : _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? "undefined" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol(item) ? "symbol" : !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(item) && _M0FP46vectie8moonproj7browser4host6exists(_M0FP46vectie8moonproj7browser4host3opt(item, "call")) ? "function" : "object";
}
function _M0FP46vectie8moonproj7browser4host7checked(op) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, undefined);
}
function _M0FP46vectie8moonproj7browser4host6create(name, args) {
  return _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value(name), args);
}
function _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS787(_state) {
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
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS787(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS787(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
}
function _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS809(_state) {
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
      const _bind$5 = _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS809(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS809(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_payload));
  }
}
function _M0FP46vectie8moonproj7browser4host6scalar(target, key) {
  return _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(target, key));
}
function _M0FP46vectie8moonproj7browser4host12throw__value(err) {
  return _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host7thrower.val, [err]);
}
function _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS835(_state) {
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS835(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_cont_param));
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS835(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_cont_param));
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
      return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS835(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS835(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_err));
}
function _M0FP46vectie8moonproj7browser4host6reject(reason) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP46vectie8moonproj7browser4host12BrowserErrorE3Err(new _M0DTPC15error5Error64vectie_2fmoonproj_2fbrowser_2fhost_2eBrowserError_2eBrowserError(reason));
}
function _M0FP46vectie8moonproj7browser23deliverable__acceptance25inspect__acceptance__plan(plan_text) {
  const plan = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "parse", [plan_text]);
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(plan, "contract_id");
  const _p$2 = "moonproj.project-plan-artifact.v1";
  const _p$3 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$2, _p$2);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$3, () => {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(plan, "workflow"), "status");
    const _p$4 = "pending_review";
    const _p$5 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$4);
    return _p$5;
  }), () => {
    const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(plan, "workflow"), "accepted"), false);
    return _p$4;
  }), () => {
    const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23deliverable__acceptance8nonblank.val, [_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(plan, "project"), "project_id")]));
    return _p$4;
  }), () => {
    const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [_M0FP46vectie8moonproj7browser4host4prop(plan, "tasks")]));
    return _p$4;
  }), () => {
    const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(plan, "tasks"), "length"));
    return _p$4;
  }), () => {
    const _p$4 = _M0FP46vectie8moonproj7browser4host6scalar(_M0FP46vectie8moonproj7browser4host4prop(plan, "tasks"), "length") > 100;
    return _p$4;
  }), () => {
    const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [_M0FP46vectie8moonproj7browser4host4prop(plan, "owners")]));
    return _p$4;
  }), () => {
    const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [_M0FP46vectie8moonproj7browser4host4prop(plan, "acceptance_gates")]));
    return _p$4;
  }), () => {
    const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(plan, "authority_effects"));
    return _p$4;
  }), () => {
    const _p$4 = "spend_authorized";
    const _p$5 = "accounting_posted";
    const _p$6 = "payment_released";
    const _p$7 = "contract_signed";
    const _p$8 = "work_executed";
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host8sequence([_p$4, _p$5, _p$6, _p$7, _p$8]);
    const _p$9 = (key) => {
      const _p$10 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(plan, "authority_effects"), key), false);
      return _p$10;
    };
    return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "some", [_p$9]);
  }))) {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$4 = "A native review-pending plan and an explicit outcome are required";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$4]));
  }
  const _tmp$3 = _M0FP46vectie8moonproj7browser23deliverable__acceptance6unique.val;
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(plan, "tasks");
  const _p$4 = (t) => _M0FP46vectie8moonproj7browser4host4prop(t, "task_id");
  const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_M0FP46vectie8moonproj7browser4host4call(_tmp$4, "map", [_p$4])]));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$5, () => {
    const _tmp$5 = _M0FP46vectie8moonproj7browser23deliverable__acceptance6unique.val;
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(plan, "owners");
    const _p$6 = (o) => _M0FP46vectie8moonproj7browser4host4prop(o, "owner_id");
    const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_M0FP46vectie8moonproj7browser4host4call(_tmp$6, "map", [_p$6])]));
    return _p$7;
  }), () => {
    const _tmp$5 = _M0FP46vectie8moonproj7browser23deliverable__acceptance6unique.val;
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(plan, "acceptance_gates");
    const _p$6 = (g) => _M0FP46vectie8moonproj7browser4host4prop(g, "gate_id");
    const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_M0FP46vectie8moonproj7browser4host4call(_tmp$6, "map", [_p$6])]));
    return _p$7;
  }))) {
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$6 = "Duplicate plan task, owner or gate";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$5, [_p$6]));
  }
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(plan, "tasks");
  const _p$6 = (task) => {
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(plan, "owners");
    const _p$7 = (o) => {
      const _p$8 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(o, "owner_id"), _M0FP46vectie8moonproj7browser4host4prop(task, "owner_id"));
      return _p$8;
    };
    const owner = _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "find", [_p$7]);
    const _p$8 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23deliverable__acceptance10identifier.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "task_id")]));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$8, () => {
      const _p$9 = _M0FP46vectie8moonproj7browser4host6scalar(_M0FP46vectie8moonproj7browser4host4prop(task, "task_id"), "length") > 80;
      return _p$9;
    }), () => {
      const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23deliverable__acceptance8nonblank.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "name")]));
      return _p$9;
    }), () => {
      const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(owner);
      return _p$9;
    }), () => {
      const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23deliverable__acceptance8nonblank.val, [_M0FP46vectie8moonproj7browser4host4prop(owner, "display_name")]));
      return _p$9;
    }), () => {
      const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [_M0FP46vectie8moonproj7browser4host4prop(task, "dependencies")]));
      return _p$9;
    }), () => {
      const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser23deliverable__acceptance6unique.val, [_M0FP46vectie8moonproj7browser4host4prop(task, "dependencies")]));
      return _p$9;
    }), () => {
      const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(task, "dependencies");
      const _p$9 = (id) => {
        const _p$10 = _M0FP46vectie8moonproj7browser4host4same(id, _M0FP46vectie8moonproj7browser4host4prop(task, "task_id"));
        return _M0FP46vectie8moonproj7browser4host8fallback(_p$10, () => {
          const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(plan, "tasks");
          const _p$11 = (t) => {
            const _p$12 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(t, "task_id"), id);
            return _p$12;
          };
          const _p$12 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$8, "some", [_p$11]));
          return _p$12;
        });
      };
      return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "some", [_p$9]);
    }), () => {
      const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [_M0FP46vectie8moonproj7browser4host4prop(task, "acceptance_gate_ids")]));
      return _p$9;
    }), () => {
      const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(task, "acceptance_gate_ids"), "length"));
      return _p$9;
    }))) {
      const _tmp$7 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
      const _p$9 = `Invalid owner or dependencies for ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(task, "task_id"))}`;
      return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$7, [_p$9]));
    }
    const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(task, "acceptance_gate_ids");
    const _p$9 = (id) => {
      const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(plan, "acceptance_gates");
      const _p$10 = (g) => {
        const _p$11 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(g, "gate_id"), id);
        return _p$11;
      };
      return _M0FP46vectie8moonproj7browser4host4call(_tmp$8, "find", [_p$10]);
    };
    const gates = _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "map", [_p$9]);
    const _p$10 = (g) => {
      const _p$11 = !_M0FP46vectie8moonproj7browser4host6truthy(g);
      return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$11, () => {
        const _p$12 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [_M0FP46vectie8moonproj7browser4host4prop(g, "criteria")]));
        return _p$12;
      }), () => {
        const _p$12 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(g, "criteria"), "length"));
        return _p$12;
      }), () => {
        const _p$12 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(g, "criteria"), "every", [_M0FP46vectie8moonproj7browser23deliverable__acceptance8nonblank.val]));
        return _p$12;
      }), () => {
        const _p$12 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [_M0FP46vectie8moonproj7browser4host4prop(g, "required_evidence")]));
        return _p$12;
      }), () => {
        const _p$12 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(g, "required_evidence"), "length"));
        return _p$12;
      }), () => {
        const _p$12 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(g, "required_evidence"), "every", [_M0FP46vectie8moonproj7browser23deliverable__acceptance8nonblank.val]));
        return _p$12;
      }), () => {
        const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(g, "scope_type");
        const _p$12 = "task";
        const _p$13 = _M0FP46vectie8moonproj7browser4host4same(_tmp$8, _p$12);
        const _p$14 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host11then__value(_p$13, () => {
          const _p$15 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(g, "scope_id"), _M0FP46vectie8moonproj7browser4host4prop(task, "task_id"));
          return _p$15;
        }), () => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(g, "scope_type");
          const _p$15 = "milestone";
          const _p$16 = _M0FP46vectie8moonproj7browser4host4same(_tmp$9, _p$15);
          return _M0FP46vectie8moonproj7browser4host11then__value(_p$16, () => {
            const _p$17 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(g, "scope_id"), _M0FP46vectie8moonproj7browser4host4prop(task, "milestone_id"));
            return _p$17;
          });
        }), () => {
          const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(g, "scope_type");
          const _p$15 = "project";
          const _p$16 = _M0FP46vectie8moonproj7browser4host4same(_tmp$9, _p$15);
          return _M0FP46vectie8moonproj7browser4host11then__value(_p$16, () => {
            const _p$17 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(g, "scope_id"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(plan, "project"), "project_id"));
            return _p$17;
          });
        }));
        return _p$14;
      });
    };
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(gates, "some", [_p$10]))) {
      const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
      const _p$11 = `Unresolved acceptance for ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(task, "task_id"))}`;
      return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$8, [_p$11]));
    }
    return _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), task, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "owner_name", _1: _M0FP46vectie8moonproj7browser4host4prop(owner, "display_name") }, { _0: "gates", _1: gates }], 2))]);
  };
  const tasks = _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "map", [_p$6]);
  const visiting = _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Set"), []);
  const visited = _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Set"), []);
  const visit = (id) => {
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(visiting, "has", [id]))) {
      const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
      const _p$7 = "Plan dependency cycle";
      return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$6, [_p$7]));
    }
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(visited, "has", [id]))) {
      return _M0FP46vectie8moonproj7browser4host5undef();
    }
    _M0FP46vectie8moonproj7browser4host4call(visiting, "add", [id]);
    const _p$7 = (t) => {
      const _p$8 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(t, "task_id"), id);
      return _p$8;
    };
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(tasks, "find", [_p$7]), "dependencies"), "forEach", [visit]);
    _M0FP46vectie8moonproj7browser4host4call(visiting, "delete", [id]);
    _M0FP46vectie8moonproj7browser4host4call(visited, "add", [id]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  const _p$7 = (t) => visit(_M0FP46vectie8moonproj7browser4host4prop(t, "task_id"));
  _M0FP46vectie8moonproj7browser4host4call(tasks, "forEach", [_p$7]);
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "plan", _1: plan }, { _0: "tasks", _1: tasks }], 2));
}
function _M0FP46vectie8moonproj7browser23deliverable__acceptance16acceptance__rows(plan_text) {
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser23deliverable__acceptance25inspect__acceptance__plan(plan_text), "tasks");
  const _p$2 = (task) => {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(task, "gates");
    const _p$3 = (gate) => {
      const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(gate, "scope_type");
      const _p$4 = "task";
      const _p$5 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$4, _p$4);
      return _p$5;
    };
    const inherited = _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "some", [_p$3]);
    const _tmp$4 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$5 = { _0: "inherited", _1: inherited };
    let _tmp$6;
    if (_M0FP46vectie8moonproj7browser4host6truthy(inherited)) {
      const _p$4 = "";
      _tmp$6 = _p$4;
    } else {
      const _tmp$7 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
      const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
      const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(task, "gates");
      const _p$4 = (gate) => _M0FP46vectie8moonproj7browser4host4prop(gate, "criteria");
      const _p$5 = _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "from", [_M0FP46vectie8moonproj7browser4host4make(_tmp$8, [_M0FP46vectie8moonproj7browser4host4call(_tmp$9, "flatMap", [_p$4])])]);
      const _tmp$10 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$5]));
      const _p$6 = "\n";
      _tmp$6 = _M0FP46vectie8moonproj7browser4host4call(_tmp$10, "join", [_p$6]);
    }
    const _tmp$7 = { _0: "criteria", _1: _tmp$6 };
    let _tmp$8;
    if (_M0FP46vectie8moonproj7browser4host6truthy(inherited)) {
      const _p$4 = "";
      _tmp$8 = _p$4;
    } else {
      const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
      const _tmp$10 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
      const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(task, "gates");
      const _p$4 = (gate) => _M0FP46vectie8moonproj7browser4host4prop(gate, "required_evidence");
      const _p$5 = _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "from", [_M0FP46vectie8moonproj7browser4host4make(_tmp$10, [_M0FP46vectie8moonproj7browser4host4call(_tmp$11, "flatMap", [_p$4])])]);
      const _tmp$12 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$5]));
      const _p$6 = "\n";
      _tmp$8 = _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "join", [_p$6]);
    }
    return _M0FP46vectie8moonproj7browser4host5merge([_tmp$4, task, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$7, { _0: "evidence", _1: _tmp$8 }], 3))]);
  };
  return _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "map", [_p$2]);
}
function _M0FP46vectie8moonproj7browser23deliverable__acceptance15acceptance__map(rows) {
  const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [rows]));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$2, () => {
    const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(rows, "length"));
    return _p$3;
  }), () => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser23deliverable__acceptance6unique.val;
    const _p$3 = (row) => _M0FP46vectie8moonproj7browser4host4prop(row, "task_id");
    const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [_M0FP46vectie8moonproj7browser4host4call(rows, "map", [_p$3])]));
    return _p$4;
  }))) {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$3 = "Load a native plan before entering task acceptance";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [_p$3]));
  }
  const _p$3 = (value) => {
    const _p$4 = _M0FP46vectie8moonproj7browser4host10type__name(value);
    const _p$5 = "string";
    const _p$6 = _M0FP46vectie8moonproj7browser4host4same(_p$4, _p$5);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$6)) {
      const _p$7 = "\n";
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host4call(value, "split", [_p$7]);
      const _p$8 = (line) => _M0FP46vectie8moonproj7browser4host4call(line, "trim", []);
      return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(_tmp$2, "map", [_p$8]), "filter", [_M0FP46vectie8moonproj7browser4host13global__value("Boolean")]);
    } else {
      return _M0FP46vectie8moonproj7browser4host8sequence([]);
    }
  };
  const lines = _p$3;
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Object");
  const _p$4 = (row) => {
    let native;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(row, "inherited"))) {
      native = _M0FP46vectie8moonproj7browser4host6absent;
    } else {
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
      const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
      const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(row, "gates");
      const _p$5 = (gate) => _M0FP46vectie8moonproj7browser4host4prop(gate, "criteria");
      const _p$6 = _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "from", [_M0FP46vectie8moonproj7browser4host4make(_tmp$4, [_M0FP46vectie8moonproj7browser4host4call(_tmp$5, "flatMap", [_p$5])])]);
      const _tmp$6 = { _0: "criteria", _1: _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$6])) };
      const _tmp$7 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
      const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
      const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(row, "gates");
      const _p$7 = (gate) => _M0FP46vectie8moonproj7browser4host4prop(gate, "required_evidence");
      const _p$8 = _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "from", [_M0FP46vectie8moonproj7browser4host4make(_tmp$8, [_M0FP46vectie8moonproj7browser4host4call(_tmp$9, "flatMap", [_p$7])])]);
      native = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, { _0: "evidence", _1: _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$8])) }], 2));
    }
    const criteria = _M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(native, () => {
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(row, "criteria");
      const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(native, "criteria");
      const _p$5 = "\n";
      const _p$6 = _M0FP46vectie8moonproj7browser4host4same(_tmp$3, _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "join", [_p$5]));
      return _p$6;
    })) ? _M0FP46vectie8moonproj7browser4host4prop(native, "criteria") : _M0FP46vectie8moonproj7browser4host6invoke(lines, [_M0FP46vectie8moonproj7browser4host4prop(row, "criteria")]);
    const required_evidence = _M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(native, () => {
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(row, "evidence");
      const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(native, "evidence");
      const _p$5 = "\n";
      const _p$6 = _M0FP46vectie8moonproj7browser4host4same(_tmp$3, _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "join", [_p$5]));
      return _p$6;
    })) ? _M0FP46vectie8moonproj7browser4host4prop(native, "evidence") : _M0FP46vectie8moonproj7browser4host6invoke(lines, [_M0FP46vectie8moonproj7browser4host4prop(row, "evidence")]);
    const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(criteria, "length"));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$5, () => {
      const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(required_evidence, "length"));
      return _p$6;
    }), () => {
      const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(criteria, "every", [_M0FP46vectie8moonproj7browser23deliverable__acceptance8nonblank.val]));
      return _p$6;
    }), () => {
      const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(required_evidence, "every", [_M0FP46vectie8moonproj7browser23deliverable__acceptance8nonblank.val]));
      return _p$6;
    }))) {
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
      const _p$6 = `Task ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(row, "task_id"))} needs explicit acceptance criteria and required evidence, one per line (up to 4096 characters per line)`;
      return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$3, [_p$6]));
    }
    return _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host4prop(row, "task_id"), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "criteria", _1: criteria }, { _0: "required_evidence", _1: required_evidence }], 2))]);
  };
  return _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "fromEntries", [_M0FP46vectie8moonproj7browser4host4call(rows, "map", [_p$4])]);
}
function _M0FP46vectie8moonproj7browser23deliverable__acceptance24read__native__plan__fileN16_2aasync__driverS904(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const text = _State_0._2;
      const bytes = _State_0._1;
      const _cont_param = _State_0._0;
      if (_cont_param.$tag === 1) {
        const _Ok = _cont_param;
        const _value = _Ok._0;
        if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
        }
      } else {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$2 = "Native plan must contain valid UTF-8 JSON";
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
      const _p$2 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6lookup(bytes, 0), 239);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_p$2, () => {
        const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6lookup(bytes, 1), 187);
        return _p$3;
      }), () => {
        const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6lookup(bytes, 2), 191);
        return _p$3;
      }))) {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$3 = "Save the native plan as UTF-8 JSON without a byte-order mark";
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
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser23deliverable__acceptance16acceptance__rows(text.val));
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(text.val));
    } else {
      const _State_1 = _state$2;
      const _arg = _State_1._4;
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const file = _State_1._1;
      const _cont_param = _State_1._0;
      const bytes = _M0FP46vectie8moonproj7browser4host4make(_arg, [_cont_param]);
      const _p$2 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(bytes, "length"), _M0FP46vectie8moonproj7browser4host4prop(file, "size"));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$3 = "Selected plan changed while reading; choose it again";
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
      const text = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
      const _bind$3 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("TextDecoder");
          const _p$3 = "utf-8";
          text.val = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$3, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fatal", _1: true }], 1))]), "decode", [bytes]);
          return text.val;
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
      }, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser23deliverable__acceptance24read__native__plan__fileN16_2aasync__driverS904(new _M0DTP46vectie8moonproj7browser23deliverable__acceptance83_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance_2eread__native__plan__fileL5StateS568State__0(_cont_param$2, bytes, text));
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser23deliverable__acceptance83_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance_2eread__native__plan__fileL5StateS568State__0(_payload, bytes, text);
        continue;
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser23deliverable__acceptance24read__native__plan__file(file) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(file);
      return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$2, () => {
        const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
        const _p$3 = "\\.json$";
        const _p$4 = "i";
        const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$2, [_p$3, _p$4]), "test", [_M0FP46vectie8moonproj7browser4host4prop(file, "name")]));
        return _p$5;
      }), () => {
        const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(file, "size"));
        return _p$3;
      }), () => {
        const _p$3 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(file, "size")) > 1048576;
        return _p$3;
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
      const _p$2 = "Choose one nonempty native plan JSON file up to 1 MiB";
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
    const _arg = _M0FP46vectie8moonproj7browser4host13global__value("Uint8Array");
    const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(file, "arrayBuffer", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP46vectie8moonproj7browser23deliverable__acceptance24read__native__plan__fileN16_2aasync__driverS904(new _M0DTP46vectie8moonproj7browser23deliverable__acceptance83_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance_2eread__native__plan__fileL5StateS568State__1(_cont_param, file, _cont, _err_cont, _arg));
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
      return _M0FP46vectie8moonproj7browser23deliverable__acceptance24read__native__plan__fileN16_2aasync__driverS904(new _M0DTP46vectie8moonproj7browser23deliverable__acceptance83_24vectie_2fmoonproj_2fbrowser_2fdeliverable__acceptance_2eread__native__plan__fileL5StateS568State__1(_payload, file, _cont, _err_cont, _arg));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}
function _M0FP46vectie8moonproj7browser23deliverable__acceptance10initialize(bindings) {
  const _p$2 = _M0FP46vectie8moonproj7browser4host4prop(bindings, "throwValue");
  _M0FP46vectie8moonproj7browser4host7thrower.val = _p$2;
  const _p$3 = (value) => {
    const _p$4 = _M0FP46vectie8moonproj7browser4host10type__name(value);
    const _p$5 = "string";
    const _p$6 = _M0FP46vectie8moonproj7browser4host4same(_p$4, _p$5);
    return _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_p$6, () => _M0FP46vectie8moonproj7browser4host4call(value, "trim", [])), () => {
      const _p$7 = _M0FP46vectie8moonproj7browser4host6scalar(value, "length") <= 4096;
      return _p$7;
    });
  };
  _M0FP46vectie8moonproj7browser23deliverable__acceptance8nonblank.val = _p$3;
  const _p$4 = (value) => {
    const _p$5 = _M0FP46vectie8moonproj7browser4host10type__name(value);
    const _p$6 = "string";
    const _p$7 = _M0FP46vectie8moonproj7browser4host4same(_p$5, _p$6);
    return _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_p$7, () => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
      const _p$8 = "^[A-Za-z0-9._-]{1,80}$";
      const _p$9 = "";
      return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$2, [_p$8, _p$9]), "test", [value]);
    }), () => {
      const _p$8 = "..";
      const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(value, "includes", [_p$8]));
      return _p$9;
    }), () => {
      const _p$8 = ".";
      const _p$9 = !_M0FP46vectie8moonproj7browser4host4same(value, _p$8);
      return _p$9;
    });
  };
  _M0FP46vectie8moonproj7browser23deliverable__acceptance10identifier.val = _p$4;
  const _p$5 = (values) => {
    const _p$6 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Set"), [values]), "size"), _M0FP46vectie8moonproj7browser4host4prop(values, "length"));
    return _p$6;
  };
  _M0FP46vectie8moonproj7browser23deliverable__acceptance6unique.val = _p$5;
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "inspectAcceptancePlan", _1: _M0FP46vectie8moonproj7browser23deliverable__acceptance25inspect__acceptance__plan }, { _0: "acceptanceRows", _1: _M0FP46vectie8moonproj7browser23deliverable__acceptance16acceptance__rows }, { _0: "acceptanceMap", _1: _M0FP46vectie8moonproj7browser23deliverable__acceptance15acceptance__map }, { _0: "readNativePlanFile", _1: _M0FP46vectie8moonproj7browser23deliverable__acceptance24read__native__plan__file }], 4));
}
export const {inspectAcceptancePlan,acceptanceRows,acceptanceMap,readNativePlanFile}=_M0FP46vectie8moonproj7browser23deliverable__acceptance10initialize({meta:import.meta,throwValue(error){throw error}});
