// Generated from browser/prd_workspace by moon run scripts/build_platform.mbtx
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
function _M0DTP46vectie8moonproj7browser14prd__workspace56_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2esha256L5StateS3818State__0(param0) {
  this._0 = param0;
}
_M0DTP46vectie8moonproj7browser14prd__workspace56_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2esha256L5StateS3818State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser14prd__workspace64_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2ecreate__backupL5StateS3958State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser14prd__workspace64_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2ecreate__backupL5StateS3958State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser14prd__workspace63_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2eparse__backupL5StateS4118State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser14prd__workspace63_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2eparse__backupL5StateS4118State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser14prd__workspace63_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2eparse__backupL5StateS4118State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser14prd__workspace63_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2eparse__backupL5StateS4118State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS4478State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS4478State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS4478State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS4478State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5408State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5408State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5408State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5408State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS4438State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS4438State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5088State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5088State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5048State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5048State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5368State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5368State__0.prototype.$tag = 0;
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
var _M0FP46vectie8moonproj7browser14prd__workspace14k__assessments = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser14prd__workspace9k__scopes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser14prd__workspace10k__headers = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser14prd__workspace11k__products = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP46vectie8moonproj7browser4host6absent = _p;
var _M0FP46vectie8moonproj7browser14prd__workspace11k__task__id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser14prd__workspace17k__version__label = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser14prd__workspace15k__plan__fields = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser14prd__workspace13plain__object = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser14prd__workspace11exact__keys = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser14prd__workspace9k__digest = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser14prd__workspace10same__plan = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser14prd__workspace10same__rows = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser14prd__workspace12escape__html = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser14prd__workspace15k__storage__key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser14prd__workspace13view__session = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser4host11fallthrough = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS412 = 1;
var _M0FP46vectie8moonproj7browser14prd__workspace8selector = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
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
function _M0FP46vectie8moonproj7browser4host10type__name(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? "number" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? "boolean" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? "string" : _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? "undefined" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol(item) ? "symbol" : !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(item) && _M0FP46vectie8moonproj7browser4host6exists(_M0FP46vectie8moonproj7browser4host3opt(item, "call")) ? "function" : "object";
}
function _M0FP46vectie8moonproj7browser4host7checked(op) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, undefined);
}
function _M0FP46vectie8moonproj7browser4host6create(name, args) {
  return _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value(name), args);
}
function _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS801(_state) {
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
          const _bind$4 = _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS801(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host7promiseN16_2aasync__driverS801(new _M0DTP46vectie8moonproj7browser4host47_24vectie_2fmoonproj_2fbrowser_2fhost_2epromiseL5StateS15712_2atry_2f124(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
}
function _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS823(_state) {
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
      const _bind$5 = _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS823(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_cont_param));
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
    return _M0FP46vectie8moonproj7browser4host4waitN16_2aasync__driverS823(new _M0DTP46vectie8moonproj7browser4host44_24vectie_2fmoonproj_2fbrowser_2fhost_2ewaitL5StateS1728State__0(_payload));
  }
}
function _M0FP46vectie8moonproj7browser4host6scalar(target, key) {
  return _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(target, key));
}
function _M0FP46vectie8moonproj7browser4host16optional__lookup(target, key) {
  return _M0FP46vectie8moonproj7browser4host6exists(target) ? _M0FP46vectie8moonproj7browser4host6lookup(target, key) : _M0FP46vectie8moonproj7browser4host5undef();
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
function _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS856(_state) {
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS856(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_cont_param));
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS856(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_cont_param));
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
      return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS856(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS856(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_err));
}
function _M0FP46vectie8moonproj7browser4host6reject(reason) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP46vectie8moonproj7browser4host12BrowserErrorE3Err(new _M0DTPC15error5Error64vectie_2fmoonproj_2fbrowser_2fhost_2eBrowserError_2eBrowserError(reason));
}
function _M0FP46vectie8moonproj7browser14prd__workspace10parse__csv(text) {
  const text$2 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(text);
  const _p$2 = _M0FP46vectie8moonproj7browser4host10type__name(text$2.val);
  const _p$3 = "string";
  const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_p$2, _p$3);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$4, () => {
    const _p$5 = _M0FP46vectie8moonproj7browser4host6scalar(text$2.val, "length") > 3000000;
    return _p$5;
  }))) {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$5 = "CSV is empty or exceeds the 3 MB limit";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$2, [_p$5]));
  }
  const _tmp$2 = text$2.val;
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
  const _p$5 = "^\\uFEFF";
  const _p$6 = "";
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$5, _p$6]);
  const _p$7 = "";
  text$2.val = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "replace", [_tmp$4, _p$7]);
  text$2.val;
  const records = _M0FP46vectie8moonproj7browser4host8sequence([]);
  const row = _M0FP46vectie8moonproj7browser4host8sequence([]);
  const _p$8 = "";
  let value = _p$8;
  let quoted = false;
  const closed = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
  const i = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
  while (true) {
    if (_M0FP46vectie8moonproj7browser4host6number(i.val) < _M0FP46vectie8moonproj7browser4host6scalar(text$2.val, "length")) {
      const c = _M0FP46vectie8moonproj7browser4host6lookup(text$2.val, i.val);
      if (_M0FP46vectie8moonproj7browser4host6truthy(quoted)) {
        const _p$9 = "\"";
        const _p$10 = _M0FP46vectie8moonproj7browser4host4same(c, _p$9);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$10, () => {
          const _tmp$5 = _M0FP46vectie8moonproj7browser4host6lookup(text$2.val, _M0FP46vectie8moonproj7browser4host7combine(i.val, 1));
          const _p$11 = "\"";
          const _p$12 = _M0FP46vectie8moonproj7browser4host4same(_tmp$5, _p$11);
          return _p$12;
        }))) {
          const _tmp$5 = value;
          const _p$11 = "\"";
          value = _M0FP46vectie8moonproj7browser4host7combine(_tmp$5, _p$11);
          value;
          i.val = _M0FP46vectie8moonproj7browser4host7combine(i.val, 1);
          i.val;
        } else {
          const _p$11 = "\"";
          const _p$12 = _M0FP46vectie8moonproj7browser4host4same(c, _p$11);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$12)) {
            quoted = false;
            quoted;
            closed.val = true;
            closed.val;
          } else {
            value = _M0FP46vectie8moonproj7browser4host7combine(value, c);
            value;
          }
        }
      } else {
        const _p$9 = "\"";
        const _p$10 = _M0FP46vectie8moonproj7browser4host4same(c, _p$9);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$10)) {
          const _tmp$5 = value;
          const _p$11 = "";
          const _p$12 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$5, _p$11);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$12, () => closed.val))) {
            const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _p$13 = `Unexpected quote near character ${_M0FP46vectie8moonproj7browser4host6string(i.val)}`;
            return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_p$13]));
          }
          quoted = true;
          quoted;
        } else {
          const _p$11 = ",";
          const _p$12 = _M0FP46vectie8moonproj7browser4host4same(c, _p$11);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$12, () => {
            const _p$13 = "\n";
            const _p$14 = _M0FP46vectie8moonproj7browser4host4same(c, _p$13);
            return _p$14;
          }), () => {
            const _p$13 = "\r";
            const _p$14 = _M0FP46vectie8moonproj7browser4host4same(c, _p$13);
            return _p$14;
          }))) {
            _M0FP46vectie8moonproj7browser4host4call(row, "push", [value]);
            const _p$13 = "";
            value = _p$13;
            value;
            closed.val = false;
            closed.val;
            const _p$14 = ",";
            const _p$15 = !_M0FP46vectie8moonproj7browser4host4same(c, _p$14);
            if (_M0FP46vectie8moonproj7browser4host6truthy(_p$15)) {
              const _p$16 = (x) => {
                const _p$17 = "";
                const _p$18 = !_M0FP46vectie8moonproj7browser4host4same(x, _p$17);
                return _p$18;
              };
              if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(row, "some", [_p$16]))) {
                const _p$17 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "from", [row]);
                _M0FP46vectie8moonproj7browser4host4call(records, "push", [_M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$17]))]);
              }
              _M0FP46vectie8moonproj7browser4host3put(row, "length", 0);
              const _p$17 = "\r";
              const _p$18 = _M0FP46vectie8moonproj7browser4host4same(c, _p$17);
              if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$18, () => {
                const _tmp$5 = _M0FP46vectie8moonproj7browser4host6lookup(text$2.val, _M0FP46vectie8moonproj7browser4host7combine(i.val, 1));
                const _p$19 = "\n";
                const _p$20 = _M0FP46vectie8moonproj7browser4host4same(_tmp$5, _p$19);
                return _p$20;
              }))) {
                i.val = _M0FP46vectie8moonproj7browser4host7combine(i.val, 1);
                i.val;
              }
            }
          } else {
            if (_M0FP46vectie8moonproj7browser4host6truthy(closed.val)) {
              const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
              const _p$13 = `Unexpected text after quote near character ${_M0FP46vectie8moonproj7browser4host6string(i.val)}`;
              return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_p$13]));
            }
            value = _M0FP46vectie8moonproj7browser4host7combine(value, c);
            value;
          }
        }
      }
      const _p$9 = _M0FP46vectie8moonproj7browser4host6number(i.val) + 1;
      i.val = _p$9;
      continue;
    } else {
      break;
    }
  }
  if (_M0FP46vectie8moonproj7browser4host6truthy(quoted)) {
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$9 = "Unclosed CSV quote";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_p$9]));
  }
  const _tmp$5 = value;
  const _p$9 = "";
  const _p$10 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$5, _p$9);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$10, () => _M0FP46vectie8moonproj7browser4host4prop(row, "length")))) {
    _M0FP46vectie8moonproj7browser4host4call(row, "push", [value]);
    _M0FP46vectie8moonproj7browser4host4call(records, "push", [row]);
  }
  const _p$11 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(records, "length"));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$11)) {
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$12 = "CSV is empty";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_p$12]));
  }
  const headers = _M0FP46vectie8moonproj7browser4host4call(records, "shift", []);
  const _p$12 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(headers, "length"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser14prd__workspace10k__headers.val, "length"));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$12, () => {
    const _p$13 = (h, i$2) => {
      const _p$14 = !_M0FP46vectie8moonproj7browser4host4same(h, _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser14prd__workspace10k__headers.val, i$2));
      return _p$14;
    };
    return _M0FP46vectie8moonproj7browser4host4call(headers, "some", [_p$13]);
  }))) {
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$13 = "Unexpected PRD columns; expected the 11-column OPC_OS_Requirements.csv schema";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_p$13]));
  }
  const _p$13 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(records, "length"));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$13, () => {
    const _p$14 = _M0FP46vectie8moonproj7browser4host6scalar(records, "length") > 2000;
    return _p$14;
  }))) {
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$14 = "CSV must contain 1–2000 requirement rows";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_p$14]));
  }
  const ids = _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Set"), []);
  const _p$14 = (values, i$2) => {
    const _p$15 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(values, "length"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser14prd__workspace10k__headers.val, "length"));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$15)) {
      const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
      const _p$16 = `Row ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host7combine(i$2, 2))} has ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(values, "length"))} fields; expected ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser14prd__workspace10k__headers.val, "length"))}`;
      return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_p$16]));
    }
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("Object");
    const _tmp$7 = _M0FP46vectie8moonproj7browser14prd__workspace10k__headers.val;
    const _p$16 = (h, j) => _M0FP46vectie8moonproj7browser4host8sequence([h, _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host6lookup(values, j), "trim", [])]);
    const row$2 = _M0FP46vectie8moonproj7browser4host4call(_tmp$6, "fromEntries", [_M0FP46vectie8moonproj7browser4host4call(_tmp$7, "map", [_p$16])]);
    const product = _M0FP46vectie8moonproj7browser4host4prop(row$2, "Product");
    const _p$17 = "Requirement ID";
    const id = _M0FP46vectie8moonproj7browser4host6lookup(row$2, _p$17);
    const scope = _M0FP46vectie8moonproj7browser4host4prop(row$2, "Scope");
    const _p$18 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser14prd__workspace11k__products.val, "includes", [product]));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$18)) {
      const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
      const _p$19 = `Row ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host7combine(i$2, 2))}: unknown product ${_M0FP46vectie8moonproj7browser4host6string(product)}`;
      return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$8, [_p$19]));
    }
    const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$19 = `^${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(product, "toUpperCase", []))}-[BRN][0-9]{2,}$`;
    const _p$20 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$8, [_p$19]), "test", [id]));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$20)) {
      const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
      const _p$21 = `Row ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host7combine(i$2, 2))}: requirement ID does not match product`;
      return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$9, [_p$21]));
    }
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(ids, "has", [id]))) {
      const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
      const _p$21 = `Duplicate requirement ID: ${_M0FP46vectie8moonproj7browser4host6string(id)}`;
      return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$9, [_p$21]));
    }
    _M0FP46vectie8moonproj7browser4host4call(ids, "add", [id]);
    const _p$21 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser14prd__workspace9k__scopes.val, "has", [scope]));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$21, () => {
      const _p$22 = "MoonStat";
      const _p$23 = _M0FP46vectie8moonproj7browser4host4same(product, _p$22);
      const _p$24 = "retirement";
      const _p$25 = _M0FP46vectie8moonproj7browser4host4same(scope, _p$24);
      const _p$26 = !_M0FP46vectie8moonproj7browser4host4same(_p$23, _p$25);
      return _p$26;
    }), () => {
      const _p$22 = "retirement";
      const _p$23 = !_M0FP46vectie8moonproj7browser4host4same(scope, _p$22);
      return _M0FP46vectie8moonproj7browser4host11then__value(_p$23, () => {
        const _p$24 = "-";
        const _tmp$9 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4call(id, "split", [_p$24]), 1), 0);
        const _p$25 = "B";
        const _tmp$10 = { _0: "baseline", _1: _p$25 };
        const _p$26 = "R";
        const _tmp$11 = { _0: "roadmap", _1: _p$26 };
        const _p$27 = "N";
        const _p$28 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$9, _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, { _0: "quality", _1: _p$27 }], 3)), scope));
        return _p$28;
      });
    }))) {
      const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
      const _p$22 = `Row ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host7combine(i$2, 2))}: invalid scope for ${_M0FP46vectie8moonproj7browser4host6string(product)}`;
      return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$9, [_p$22]));
    }
    const _p$22 = "";
    const _p$23 = "P0";
    const _p$24 = "P1";
    const _p$25 = "P2";
    const _p$26 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8sequence([_p$22, _p$23, _p$24, _p$25]), "includes", [_M0FP46vectie8moonproj7browser4host4prop(row$2, "Priority")]));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$26)) {
      const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
      const _p$27 = `Row ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host7combine(i$2, 2))}: invalid priority`;
      return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$9, [_p$27]));
    }
    const _tmp$9 = _M0FP46vectie8moonproj7browser14prd__workspace14k__assessments.val;
    const _p$27 = "Evidence assessment";
    const _p$28 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$9, "has", [_M0FP46vectie8moonproj7browser4host6lookup(row$2, _p$27)]));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$28, () => {
      const _tmp$10 = _M0FP46vectie8moonproj7browser14prd__workspace14k__assessments.val;
      const _p$29 = "Current assessment";
      const _p$30 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$10, "has", [_M0FP46vectie8moonproj7browser4host6lookup(row$2, _p$29)]));
      return _p$30;
    }))) {
      const _tmp$10 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
      const _p$29 = `Row ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host7combine(i$2, 2))}: invalid imported assessment`;
      return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$10, [_p$29]));
    }
    const _p$29 = "Requirement title";
    const _p$30 = "Requirement statement";
    const _p$31 = "Acceptance criteria";
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$29, _p$30, _p$31]));
    const _bind$4 = _bind$3.length;
    let _tmp$10 = 0;
    while (true) {
      const _ = _tmp$10;
      if (_ < _bind$4) {
        const key = _bind$3[_];
        const _p$32 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6lookup(row$2, key));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$32)) {
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$33 = `Row ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host7combine(i$2, 2))}: missing ${_M0FP46vectie8moonproj7browser4host6string(key)}`;
          return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$11, [_p$33]));
        }
        _tmp$10 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return row$2;
  };
  return _M0FP46vectie8moonproj7browser4host4call(records, "map", [_p$14]);
}
function _M0FP46vectie8moonproj7browser14prd__workspace16empty__workspace() {
  const _p$2 = "moonproj.prd-workspace.v1";
  const _tmp$2 = { _0: "schema", _1: _p$2 };
  const _tmp$3 = { _0: "versions", _1: _M0FP46vectie8moonproj7browser4host8sequence([]) };
  const _p$3 = "";
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, { _0: "activeDigest", _1: _p$3 }, { _0: "plans", _1: _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)) }], 4));
}
function _M0FP46vectie8moonproj7browser14prd__workspace14validate__rows(rows, context) {
  const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [rows]));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$2, () => {
    const _p$3 = _M0FP46vectie8moonproj7browser4host6scalar(rows, "length") < 1;
    return _p$3;
  }), () => {
    const _p$3 = _M0FP46vectie8moonproj7browser4host6scalar(rows, "length") > 2000;
    return _p$3;
  }))) {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$3 = `${_M0FP46vectie8moonproj7browser4host6string(context)}: expected 1–2000 requirement rows`;
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$2, [_p$3]));
  }
  const seen = _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Set"), []);
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(rows);
  const _bind$4 = _bind$3.length;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const row = _bind$3[_];
      const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace13plain__object.val, [row]));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$3, () => {
        const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace11exact__keys.val, [row, _M0FP46vectie8moonproj7browser14prd__workspace10k__headers.val]));
        return _p$4;
      }), () => {
        const _tmp$3 = _M0FP46vectie8moonproj7browser14prd__workspace10k__headers.val;
        const _p$4 = (key) => {
          const _p$5 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host6lookup(row, key));
          const _p$6 = "string";
          const _p$7 = _M0FP46vectie8moonproj7browser4host4same(_p$5, _p$6);
          return _M0FP46vectie8moonproj7browser4host11then__value(_p$7, () => {
            const _p$8 = _M0FP46vectie8moonproj7browser4host6scalar(_M0FP46vectie8moonproj7browser4host6lookup(row, key), "length") <= 50000;
            return _p$8;
          });
        };
        const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "every", [_p$4]));
        return _p$5;
      }))) {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$4 = `${_M0FP46vectie8moonproj7browser4host6string(context)}: invalid requirement fields`;
        return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$4]));
      }
      const product = _M0FP46vectie8moonproj7browser4host4prop(row, "Product");
      const _p$4 = "Requirement ID";
      const id = _M0FP46vectie8moonproj7browser4host6lookup(row, _p$4);
      const scope = _M0FP46vectie8moonproj7browser4host4prop(row, "Scope");
      const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser14prd__workspace11k__products.val, "includes", [product]));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$5, () => {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
        const _p$6 = `^${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(product, "toUpperCase", []))}-[BRN][0-9]{2,}$`;
        const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$6]), "test", [id]));
        return _p$7;
      }), () => _M0FP46vectie8moonproj7browser4host4call(seen, "has", [id])))) {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$6 = `${_M0FP46vectie8moonproj7browser4host6string(context)}: invalid or duplicate requirement ID ${_M0FP46vectie8moonproj7browser4host6string(id)}`;
        return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$6]));
      }
      _M0FP46vectie8moonproj7browser4host4call(seen, "add", [id]);
      const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser14prd__workspace9k__scopes.val, "has", [scope]));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$6, () => {
        const _p$7 = "MoonStat";
        const _p$8 = _M0FP46vectie8moonproj7browser4host4same(product, _p$7);
        const _p$9 = "retirement";
        const _p$10 = _M0FP46vectie8moonproj7browser4host4same(scope, _p$9);
        const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_p$8, _p$10);
        return _p$11;
      }), () => {
        const _p$7 = "retirement";
        const _p$8 = !_M0FP46vectie8moonproj7browser4host4same(scope, _p$7);
        return _M0FP46vectie8moonproj7browser4host11then__value(_p$8, () => {
          const _p$9 = "-";
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4call(id, "split", [_p$9]), 1), 0);
          const _p$10 = "B";
          const _tmp$4 = { _0: "baseline", _1: _p$10 };
          const _p$11 = "R";
          const _tmp$5 = { _0: "roadmap", _1: _p$11 };
          const _p$12 = "N";
          const _p$13 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$3, _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "quality", _1: _p$12 }], 3)), scope));
          return _p$13;
        });
      }))) {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$7 = `${_M0FP46vectie8moonproj7browser4host6string(context)}: invalid requirement scope ${_M0FP46vectie8moonproj7browser4host6string(id)}`;
        return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$7]));
      }
      const _p$7 = "";
      const _p$8 = "P0";
      const _p$9 = "P1";
      const _p$10 = "P2";
      const _p$11 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8sequence([_p$7, _p$8, _p$9, _p$10]), "includes", [_M0FP46vectie8moonproj7browser4host4prop(row, "Priority")]));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$11, () => {
        const _tmp$3 = _M0FP46vectie8moonproj7browser14prd__workspace14k__assessments.val;
        const _p$12 = "Evidence assessment";
        const _p$13 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "has", [_M0FP46vectie8moonproj7browser4host6lookup(row, _p$12)]));
        return _p$13;
      }), () => {
        const _tmp$3 = _M0FP46vectie8moonproj7browser14prd__workspace14k__assessments.val;
        const _p$12 = "Current assessment";
        const _p$13 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "has", [_M0FP46vectie8moonproj7browser4host6lookup(row, _p$12)]));
        return _p$13;
      }))) {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$12 = `${_M0FP46vectie8moonproj7browser4host6string(context)}: invalid source assessment ${_M0FP46vectie8moonproj7browser4host6string(id)}`;
        return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$12]));
      }
      const _p$12 = "Requirement title";
      const _p$13 = "Requirement statement";
      const _p$14 = "Acceptance criteria";
      const _bind$5 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$12, _p$13, _p$14]));
      const _bind$6 = _bind$5.length;
      let _tmp$3 = 0;
      while (true) {
        const _$2 = _tmp$3;
        if (_$2 < _bind$6) {
          const key = _bind$5[_$2];
          const _p$15 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host6lookup(row, key), "trim", []));
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$15)) {
            const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _p$16 = `${_M0FP46vectie8moonproj7browser4host6string(context)}: missing ${_M0FP46vectie8moonproj7browser4host6string(key)} for ${_M0FP46vectie8moonproj7browser4host6string(id)}`;
            return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$4, [_p$16]));
          }
          _tmp$3 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser14prd__workspace16row__fingerprint(row) {
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
  const _tmp$3 = _M0FP46vectie8moonproj7browser14prd__workspace10k__headers.val;
  const _p$2 = (h) => _M0FP46vectie8moonproj7browser4host6lookup(row, h);
  return _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "stringify", [_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "map", [_p$2])]);
}
function _M0FP46vectie8moonproj7browser14prd__workspace19validate__workspace(store) {
  const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace13plain__object.val, [store]));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$2, () => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser14prd__workspace11exact__keys.val;
    const _p$3 = "schema";
    const _p$4 = "versions";
    const _p$5 = "activeDigest";
    const _p$6 = "plans";
    const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$2, [store, _M0FP46vectie8moonproj7browser4host8sequence([_p$3, _p$4, _p$5, _p$6])]));
    return _p$7;
  }), () => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(store, "schema");
    const _p$3 = "moonproj.prd-workspace.v1";
    const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$2, _p$3);
    return _p$4;
  }))) {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$3 = "Unknown PRD workspace schema or extra root fields";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$2, [_p$3]));
  }
  const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [_M0FP46vectie8moonproj7browser4host4prop(store, "versions")]));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$3, () => {
    const _p$4 = _M0FP46vectie8moonproj7browser4host6scalar(_M0FP46vectie8moonproj7browser4host4prop(store, "versions"), "length") > 100;
    return _p$4;
  }), () => {
    const _p$4 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host4prop(store, "activeDigest"));
    const _p$5 = "string";
    const _p$6 = !_M0FP46vectie8moonproj7browser4host4same(_p$4, _p$5);
    return _p$6;
  }), () => {
    const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace13plain__object.val, [_M0FP46vectie8moonproj7browser4host4prop(store, "plans")]));
    return _p$4;
  }))) {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$4 = "Malformed PRD version history or plans";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$2, [_p$4]));
  }
  const digests = _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Set"), []);
  const labels = _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Set"), []);
  let prior = _M0FP46vectie8moonproj7browser4host8sequence([]);
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(store, "versions"), "entries", []));
  const _bind$4 = _bind$3.length;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const element_6515 = _bind$3[_];
      const index = _M0FP46vectie8moonproj7browser4host3opt(element_6515, "0");
      const version = _M0FP46vectie8moonproj7browser4host3opt(element_6515, "1");
      const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace13plain__object.val, [version]));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$4, () => {
        const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8sequence([5, 6]), "includes", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "keys", [version]), "length")]));
        return _p$5;
      }), () => {
        const _p$5 = "digest";
        const _p$6 = "label";
        const _p$7 = "importedAt";
        const _p$8 = "touched";
        const _p$9 = "rows";
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host8sequence([_p$5, _p$6, _p$7, _p$8, _p$9]);
        const _p$10 = (key) => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "hasOwn", [version, key]);
        const _p$11 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "every", [_p$10]));
        return _p$11;
      }), () => {
        const _p$5 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "keys", [version]), "length"), 6);
        return _M0FP46vectie8moonproj7browser4host11then__value(_p$5, () => {
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Object");
          const _p$6 = "sourceName";
          const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "hasOwn", [version, _p$6]));
          return _p$7;
        });
      }))) {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$5 = `Version ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host7combine(index, 1))}: malformed provenance fields`;
        return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$5]));
      }
      const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser14prd__workspace9k__digest.val, "test", [_M0FP46vectie8moonproj7browser4host4prop(version, "digest")]));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$5, () => _M0FP46vectie8moonproj7browser4host4call(digests, "has", [_M0FP46vectie8moonproj7browser4host4prop(version, "digest")])), () => {
        const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser14prd__workspace17k__version__label.val, "test", [_M0FP46vectie8moonproj7browser4host4prop(version, "label")]));
        return _p$6;
      }), () => _M0FP46vectie8moonproj7browser4host4call(labels, "has", [_M0FP46vectie8moonproj7browser4host4prop(version, "label")])))) {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$6 = `Version ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host7combine(index, 1))}: duplicate or invalid digest/label`;
        return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$6]));
      }
      const _p$6 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host4prop(version, "importedAt"));
      const _p$7 = "string";
      const _p$8 = !_M0FP46vectie8moonproj7browser4host4same(_p$6, _p$7);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$8, () => {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
        const _p$9 = "^\\d{4}-\\d\\d-\\d\\dT\\d\\d:\\d\\d:\\d\\d(?:\\.\\d+)?Z$";
        const _p$10 = "";
        const _p$11 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$9, _p$10]), "test", [_M0FP46vectie8moonproj7browser4host4prop(version, "importedAt")]));
        return _p$11;
      }), () => {
        const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Number"), "isFinite", [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Date"), "parse", [_M0FP46vectie8moonproj7browser4host4prop(version, "importedAt")])]));
        return _p$9;
      }))) {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$9 = `Version ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host7combine(index, 1))}: invalid import time`;
        return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$9]));
      }
      const _p$9 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(version, "sourceName"), _M0FP46vectie8moonproj7browser4host5undef());
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$9, () => {
        const _p$10 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host4prop(version, "sourceName"));
        const _p$11 = "string";
        const _p$12 = !_M0FP46vectie8moonproj7browser4host4same(_p$10, _p$11);
        return _M0FP46vectie8moonproj7browser4host8fallback(_p$12, () => {
          const _p$13 = _M0FP46vectie8moonproj7browser4host6scalar(_M0FP46vectie8moonproj7browser4host4prop(version, "sourceName"), "length") > 200;
          return _p$13;
        });
      }))) {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$10 = `Version ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host7combine(index, 1))}: invalid source filename`;
        return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$10]));
      }
      const _p$10 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [_M0FP46vectie8moonproj7browser4host4prop(version, "touched")]));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$10, () => {
        const _p$11 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(version, "touched"), "length"));
        return _p$11;
      }), () => {
        const _p$11 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Set"), [_M0FP46vectie8moonproj7browser4host4prop(version, "touched")]), "size"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(version, "touched"), "length"));
        return _p$11;
      }), () => {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(version, "touched");
        const _p$11 = (product) => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser14prd__workspace11k__products.val, "includes", [product]);
        const _p$12 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "every", [_p$11]));
        return _p$12;
      }))) {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$11 = `Version ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host7combine(index, 1))}: invalid touched products`;
        return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$11]));
      }
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(version, "rows");
      const _p$11 = `Version ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host7combine(index, 1))}`;
      _M0FP46vectie8moonproj7browser14prd__workspace14validate__rows(_tmp$3, _p$11);
      const touched = _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Set"), [_M0FP46vectie8moonproj7browser4host4prop(version, "touched")]);
      const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Map");
      const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(version, "rows");
      const _p$12 = (row) => {
        const _p$13 = "Requirement ID";
        return _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host6lookup(row, _p$13), row]);
      };
      const current_value = _M0FP46vectie8moonproj7browser4host4make(_tmp$4, [_M0FP46vectie8moonproj7browser4host4call(_tmp$5, "map", [_p$12])]);
      const _bind$5 = _M0FP46vectie8moonproj7browser4host7entries(prior);
      const _bind$6 = _bind$5.length;
      let _tmp$6 = 0;
      while (true) {
        const _$2 = _tmp$6;
        if (_$2 < _bind$6) {
          const row = _bind$5[_$2];
          const _p$13 = "Requirement ID";
          const next = _M0FP46vectie8moonproj7browser4host4call(current_value, "get", [_M0FP46vectie8moonproj7browser4host6lookup(row, _p$13)]);
          const _p$14 = !_M0FP46vectie8moonproj7browser4host6truthy(next);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$14, () => {
            const _p$15 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(next, "Product"), _M0FP46vectie8moonproj7browser4host4prop(row, "Product"));
            return _p$15;
          }), () => {
            const _p$15 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(touched, "has", [_M0FP46vectie8moonproj7browser4host4prop(row, "Product")]));
            return _M0FP46vectie8moonproj7browser4host11then__value(_p$15, () => {
              const _p$16 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser14prd__workspace16row__fingerprint(next), _M0FP46vectie8moonproj7browser14prd__workspace16row__fingerprint(row));
              return _p$16;
            });
          }))) {
            const _tmp$7 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _tmp$8 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host7combine(index, 1));
            const _p$15 = "Requirement ID";
            const _p$16 = `Version ${_tmp$8}: removed or changed an untouched requirement ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6lookup(row, _p$15))}`;
            return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$7, [_p$16]));
          }
          _tmp$6 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$7 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4prop(version, "rows"));
      const _bind$8 = _bind$7.length;
      let _tmp$7 = 0;
      while (true) {
        const _$2 = _tmp$7;
        if (_$2 < _bind$8) {
          const row = _bind$7[_$2];
          const _tmp$8 = prior;
          const _p$13 = (old) => {
            const _p$14 = "Requirement ID";
            const _tmp$9 = _M0FP46vectie8moonproj7browser4host6lookup(old, _p$14);
            const _p$15 = "Requirement ID";
            const _p$16 = _M0FP46vectie8moonproj7browser4host4same(_tmp$9, _M0FP46vectie8moonproj7browser4host6lookup(row, _p$15));
            return _p$16;
          };
          const _p$14 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$8, "some", [_p$13]));
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$14, () => {
            const _p$15 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(touched, "has", [_M0FP46vectie8moonproj7browser4host4prop(row, "Product")]));
            return _p$15;
          }))) {
            const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _tmp$10 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host7combine(index, 1));
            const _p$15 = "Requirement ID";
            const _p$16 = `Version ${_tmp$10}: new row without touched product ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6lookup(row, _p$15))}`;
            return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$9, [_p$16]));
          }
          _tmp$7 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      prior = _M0FP46vectie8moonproj7browser4host4prop(version, "rows");
      prior;
      _M0FP46vectie8moonproj7browser4host4call(digests, "add", [_M0FP46vectie8moonproj7browser4host4prop(version, "digest")]);
      _M0FP46vectie8moonproj7browser4host4call(labels, "add", [_M0FP46vectie8moonproj7browser4host4prop(version, "label")]);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$4 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(store, "versions"), "length"), 0);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host11then__value(_p$4, () => {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(store, "activeDigest");
    const _p$5 = "";
    const _p$6 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$5);
    return _p$6;
  }), () => {
    const _p$5 = _M0FP46vectie8moonproj7browser4host6scalar(_M0FP46vectie8moonproj7browser4host4prop(store, "versions"), "length") > 0;
    return _M0FP46vectie8moonproj7browser4host11then__value(_p$5, () => {
      const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(digests, "has", [_M0FP46vectie8moonproj7browser4host4prop(store, "activeDigest")]));
      return _p$6;
    });
  }))) {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$5 = "Active PRD version is absent from history";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$5]));
  }
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
  const _tmp$4 = prior;
  const _p$5 = (row) => {
    const _p$6 = "Requirement ID";
    return _M0FP46vectie8moonproj7browser4host6lookup(row, _p$6);
  };
  const latest_ids = _M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_M0FP46vectie8moonproj7browser4host4call(_tmp$4, "map", [_p$5])]);
  const _bind$5 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "entries", [_M0FP46vectie8moonproj7browser4host4prop(store, "plans")]));
  const _bind$6 = _bind$5.length;
  let _tmp$5 = 0;
  while (true) {
    const _ = _tmp$5;
    if (_ < _bind$6) {
      const element_8900 = _bind$5[_];
      const id = _M0FP46vectie8moonproj7browser4host3opt(element_8900, "0");
      const plan = _M0FP46vectie8moonproj7browser4host3opt(element_8900, "1");
      const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(latest_ids, "has", [id]));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$6, () => {
        const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace13plain__object.val, [plan]));
        return _p$7;
      }), () => {
        const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace11exact__keys.val, [plan, _M0FP46vectie8moonproj7browser14prd__workspace15k__plan__fields.val]));
        return _p$7;
      }))) {
        const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$7 = `Invalid plan for ${_M0FP46vectie8moonproj7browser4host6string(id)}`;
        return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_p$7]));
      }
      const _bind$7 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser14prd__workspace15k__plan__fields.val);
      const _bind$8 = _bind$7.length;
      let _tmp$6 = 0;
      while (true) {
        const _$2 = _tmp$6;
        if (_$2 < _bind$8) {
          const key = _bind$7[_$2];
          const _p$7 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host6lookup(plan, key));
          const _p$8 = "string";
          const _p$9 = !_M0FP46vectie8moonproj7browser4host4same(_p$7, _p$8);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_p$9)) {
            const _tmp$7 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
            const _p$10 = `Invalid ${_M0FP46vectie8moonproj7browser4host6string(key)} for ${_M0FP46vectie8moonproj7browser4host6string(id)}`;
            return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$7, [_p$10]));
          }
          _tmp$6 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$7 = _M0FP46vectie8moonproj7browser4host6scalar(_M0FP46vectie8moonproj7browser4host4prop(plan, "owner"), "length") > 120;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$7, () => {
        const _p$8 = _M0FP46vectie8moonproj7browser4host6scalar(_M0FP46vectie8moonproj7browser4host4prop(plan, "plannedWork"), "length") > 2000;
        return _p$8;
      }), () => {
        const _p$8 = _M0FP46vectie8moonproj7browser4host6scalar(_M0FP46vectie8moonproj7browser4host4prop(plan, "proposedEvidence"), "length") > 2000;
        return _p$8;
      }), () => {
        const _p$8 = "";
        const _p$9 = "P0";
        const _p$10 = "P1";
        const _p$11 = "P2";
        const _p$12 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8sequence([_p$8, _p$9, _p$10, _p$11]), "includes", [_M0FP46vectie8moonproj7browser4host4prop(plan, "priority")]));
        return _p$12;
      }), () => _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(plan, "taskRef"), () => {
        const _p$8 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser14prd__workspace11k__task__id.val, "test", [_M0FP46vectie8moonproj7browser4host4prop(plan, "taskRef")]));
        return _p$8;
      })))) {
        const _tmp$7 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$8 = `Invalid plan content for ${_M0FP46vectie8moonproj7browser4host6string(id)}`;
        return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$7, [_p$8]));
      }
      const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(store, "versions");
      const _p$8 = (version) => {
        const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(version, "rows");
        const _p$9 = (row) => {
          const _p$10 = "Requirement ID";
          const _p$11 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6lookup(row, _p$10), id);
          return _M0FP46vectie8moonproj7browser4host11then__value(_p$11, () => {
            const _p$12 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser14prd__workspace16row__fingerprint(row), _M0FP46vectie8moonproj7browser4host4prop(plan, "sourceFingerprint"));
            return _p$12;
          });
        };
        return _M0FP46vectie8moonproj7browser4host4call(_tmp$8, "some", [_p$9]);
      };
      const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$7, "some", [_p$8]));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$9)) {
        const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$10 = `Plan ${_M0FP46vectie8moonproj7browser4host6string(id)} has no matching source requirement`;
        return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$8, [_p$10]));
      }
      _tmp$5 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return store;
}
function _M0FP46vectie8moonproj7browser14prd__workspace16valid__workspace(store) {
  const attempted = _M0FP46vectie8moonproj7browser4host15wrap__exception(() => {
    _M0FP46vectie8moonproj7browser14prd__workspace19validate__workspace(store);
    return true;
  });
  if (attempted.$tag === 1) {
    const _Ok = attempted;
    return _Ok._0;
  } else {
    return false;
  }
}
function _M0FP46vectie8moonproj7browser14prd__workspace15active__version(store) {
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(store, "versions");
  const _p$2 = (v_value) => {
    const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(v_value, "digest"), _M0FP46vectie8moonproj7browser4host4prop(store, "activeDigest"));
    return _p$3;
  };
  return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_tmp$2, "find", [_p$2]), () => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(store, "versions"), "at", [-1])), () => _M0FP46vectie8moonproj7browser4host6absent);
}
function _M0FP46vectie8moonproj7browser14prd__workspace15latest__version(store) {
  return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(store, "versions"), "at", [-1]), () => _M0FP46vectie8moonproj7browser4host6absent);
}
function _M0FP46vectie8moonproj7browser14prd__workspace15preview__import(store, rows, digest, label, arg_4) {
  const label$2 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(label);
  const source_name = _M0FP46vectie8moonproj7browser4host14default__value(arg_4, () => {
    const _p$2 = "";
    return _p$2;
  });
  const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser14prd__workspace16valid__workspace(store));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$3 = "Stored workspace schema is invalid; export/recover it before importing";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$2, [_p$3]));
  }
  label$2.val = _M0FP46vectie8moonproj7browser4host4call(label$2.val, "trim", []);
  label$2.val;
  const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser14prd__workspace17k__version__label.val, "test", [label$2.val]));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$4 = "Enter a version label (1–80 letters, digits, spaces, dots, hyphens or underscores)";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$2, [_p$4]));
  }
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(store, "versions");
  const _p$4 = (v_value) => {
    const _p$5 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(v_value, "digest"), digest);
    return _p$5;
  };
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$2, "some", [_p$4]))) {
    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "duplicate", _1: true }, { _0: "digest", _1: digest }, { _0: "label", _1: label$2.val }, { _0: "sourceName", _1: source_name }, { _0: "rows", _1: rows }, { _0: "added", _1: 0 }, { _0: "changed", _1: 0 }, { _0: "touched", _1: _M0FP46vectie8moonproj7browser4host8sequence([]) }], 8));
  }
  const old = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser14prd__workspace15latest__version(store), "rows"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Map");
  const _p$5 = (r) => {
    const _p$6 = "Requirement ID";
    return _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host6lookup(r, _p$6), r]);
  };
  const old_by_id = _M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_M0FP46vectie8moonproj7browser4host4call(old, "map", [_p$5])]);
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
  const _p$6 = (r) => _M0FP46vectie8moonproj7browser4host4prop(r, "Product");
  const _p$7 = _M0FP46vectie8moonproj7browser4host4call(_tmp$4, "from", [_M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_M0FP46vectie8moonproj7browser4host4call(rows, "map", [_p$6])])]);
  const touched = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$7])), "sort", []);
  const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("Map");
  const _p$8 = (r) => {
    const _p$9 = "Requirement ID";
    return _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host6lookup(r, _p$9), r]);
  };
  const new_by_id = _M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_M0FP46vectie8moonproj7browser4host4call(rows, "map", [_p$8])]);
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(old);
  const _bind$4 = _bind$3.length;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$4) {
      const prior = _bind$3[_];
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4call(touched, "includes", [_M0FP46vectie8moonproj7browser4host4prop(prior, "Product")]), () => {
        const _p$9 = "Requirement ID";
        const _p$10 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(new_by_id, "has", [_M0FP46vectie8moonproj7browser4host6lookup(prior, _p$9)]));
        return _p$10;
      }))) {
        const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$9 = "Requirement ID";
        const _p$10 = `Version conflict: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6lookup(prior, _p$9))} would disappear. Import an additive update or reconcile IDs explicitly.`;
        return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$8, [_p$10]));
      }
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$9 = (r) => {
    const _p$10 = "Requirement ID";
    const _p$11 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(old_by_id, "has", [_M0FP46vectie8moonproj7browser4host6lookup(r, _p$10)]));
    return _p$11;
  };
  const added = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(rows, "filter", [_p$9]), "length");
  const _p$10 = (r) => {
    const _p$11 = "Requirement ID";
    return _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4call(old_by_id, "has", [_M0FP46vectie8moonproj7browser4host6lookup(r, _p$11)]), () => {
      const _p$12 = "Requirement ID";
      const _p$13 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser14prd__workspace16row__fingerprint(_M0FP46vectie8moonproj7browser4host4call(old_by_id, "get", [_M0FP46vectie8moonproj7browser4host6lookup(r, _p$12)])), _M0FP46vectie8moonproj7browser14prd__workspace16row__fingerprint(r));
      return _p$13;
    });
  };
  const changed = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(rows, "filter", [_p$10]), "length");
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(old, "length"), () => {
    const _p$11 = _M0FP46vectie8moonproj7browser4host4same(added, 0);
    return _p$11;
  }), () => {
    const _p$11 = _M0FP46vectie8moonproj7browser4host4same(changed, 0);
    return _p$11;
  }))) {
    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "duplicate", _1: true }, { _0: "digest", _1: digest }, { _0: "label", _1: label$2.val }, { _0: "sourceName", _1: source_name }, { _0: "rows", _1: rows }, { _0: "added", _1: added }, { _0: "changed", _1: changed }, { _0: "touched", _1: touched }], 8));
  }
  const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(store, "versions");
  const _p$11 = (v_value) => {
    const _p$12 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(v_value, "label"), label$2.val);
    return _p$12;
  };
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$8, "some", [_p$11]))) {
    const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$12 = `Version label “${_M0FP46vectie8moonproj7browser4host6string(label$2.val)}” already exists with different content`;
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$9, [_p$12]));
  }
  const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
  const _p$12 = (r) => {
    const _p$13 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(touched, "includes", [_M0FP46vectie8moonproj7browser4host4prop(r, "Product")]));
    return _p$13;
  };
  const _p$13 = _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "from", [_M0FP46vectie8moonproj7browser4host4call(old, "filter", [_p$12])]);
  const _p$14 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "from", [rows]);
  const _tmp$10 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$13, _p$14]));
  const _p$15 = (a, b) => _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(a, "Product"), "localeCompare", [_M0FP46vectie8moonproj7browser4host4prop(b, "Product")]), () => {
    const _p$16 = "Requirement ID";
    const _tmp$11 = _M0FP46vectie8moonproj7browser4host6lookup(a, _p$16);
    const _p$17 = "Requirement ID";
    return _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "localeCompare", [_M0FP46vectie8moonproj7browser4host6lookup(b, _p$17)]);
  });
  const merged = _M0FP46vectie8moonproj7browser4host4call(_tmp$10, "sort", [_p$15]);
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "duplicate", _1: false }, { _0: "digest", _1: digest }, { _0: "label", _1: label$2.val }, { _0: "sourceName", _1: _M0FP46vectie8moonproj7browser4host4call(source_name, "slice", [0, 200]) }, { _0: "rows", _1: merged }, { _0: "added", _1: added }, { _0: "changed", _1: changed }, { _0: "touched", _1: touched }], 8));
}
function _M0FP46vectie8moonproj7browser14prd__workspace14commit__import(store, preview, imported_at) {
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(preview, "duplicate"))) {
    return store;
  }
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
  const _p$2 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "from", [_M0FP46vectie8moonproj7browser4host4prop(store, "versions")]);
  return _M0FP46vectie8moonproj7browser4host5merge([_tmp$2, store, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "versions", _1: _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$2, _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "digest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview, "digest") }, { _0: "label", _1: _M0FP46vectie8moonproj7browser4host4prop(preview, "label") }, { _0: "importedAt", _1: imported_at }, { _0: "sourceName", _1: _M0FP46vectie8moonproj7browser4host4prop(preview, "sourceName") }, { _0: "touched", _1: _M0FP46vectie8moonproj7browser4host4prop(preview, "touched") }, { _0: "rows", _1: _M0FP46vectie8moonproj7browser4host4prop(preview, "rows") }], 6))])])) }, { _0: "activeDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(preview, "digest") }], 2))]);
}
function _M0FP46vectie8moonproj7browser14prd__workspace10save__plan(store, id, plan) {
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser14prd__workspace15latest__version(store), "rows");
  const _p$2 = (r) => {
    const _p$3 = "Requirement ID";
    const _p$4 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6lookup(r, _p$3), id);
    return _p$4;
  };
  const row = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$2, "find", [_p$2]);
  const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(row);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$4 = "Requirement is absent from the latest PRD version";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$4]));
  }
  const next = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "owner", _1: _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("String"), [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(plan, "owner"), () => {
    const _p$4 = "";
    return _p$4;
  })]), "trim", []), "slice", [0, 120]) }, { _0: "priority", _1: _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("String"), [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(plan, "priority"), () => {
    const _p$4 = "";
    return _p$4;
  })]), "trim", []) }, { _0: "plannedWork", _1: _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("String"), [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(plan, "plannedWork"), () => {
    const _p$4 = "";
    return _p$4;
  })]), "trim", []), "slice", [0, 2000]) }, { _0: "taskRef", _1: _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("String"), [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(plan, "taskRef"), () => {
    const _p$4 = "";
    return _p$4;
  })]), "trim", []), "slice", [0, 160]) }, { _0: "proposedEvidence", _1: _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("String"), [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(plan, "proposedEvidence"), () => {
    const _p$4 = "";
    return _p$4;
  })]), "trim", []), "slice", [0, 2000]) }, { _0: "sourceFingerprint", _1: _M0FP46vectie8moonproj7browser14prd__workspace16row__fingerprint(row) }], 6));
  const _p$4 = "";
  const _p$5 = "P0";
  const _p$6 = "P1";
  const _p$7 = "P2";
  const _p$8 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8sequence([_p$4, _p$5, _p$6, _p$7]), "includes", [_M0FP46vectie8moonproj7browser4host4prop(next, "priority")]));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$8)) {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$9 = "Invalid priority override";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$9]));
  }
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(next, "taskRef"), () => {
    const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser14prd__workspace11k__task__id.val, "test", [_M0FP46vectie8moonproj7browser4host4prop(next, "taskRef")]));
    return _p$9;
  }))) {
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$9 = "Formal task reference must be an OPC-TASK identifier, never a URL or credential";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$9]));
  }
  return _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), store, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "plans", _1: _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host4prop(store, "plans"), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: _M0FP46vectie8moonproj7browser4host6string(id), _1: next }], 1))]) }], 1))]);
}
function _M0FP46vectie8moonproj7browser14prd__workspace6totals(rows) {
  const _tmp$2 = { _0: "rows", _1: _M0FP46vectie8moonproj7browser4host4prop(rows, "length") };
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
  const _p$2 = (r) => _M0FP46vectie8moonproj7browser4host4prop(r, "Product");
  const _tmp$4 = { _0: "products", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_M0FP46vectie8moonproj7browser4host4call(rows, "map", [_p$2])]), "size") };
  const _p$3 = (r) => {
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(r, "Scope");
    const _p$4 = "baseline";
    const _p$5 = _M0FP46vectie8moonproj7browser4host4same(_tmp$5, _p$4);
    return _p$5;
  };
  const _tmp$5 = { _0: "baseline", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(rows, "filter", [_p$3]), "length") };
  const _p$4 = (r) => {
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host4prop(r, "Scope");
    const _p$5 = "roadmap";
    const _p$6 = _M0FP46vectie8moonproj7browser4host4same(_tmp$6, _p$5);
    return _p$6;
  };
  const _tmp$6 = { _0: "roadmap", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(rows, "filter", [_p$4]), "length") };
  const _p$5 = (r) => {
    const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(r, "Scope");
    const _p$6 = "quality";
    const _p$7 = _M0FP46vectie8moonproj7browser4host4same(_tmp$7, _p$6);
    return _p$7;
  };
  const _tmp$7 = { _0: "quality", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(rows, "filter", [_p$5]), "length") };
  const _p$6 = (r) => {
    const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(r, "Scope");
    const _p$7 = "retirement";
    const _p$8 = _M0FP46vectie8moonproj7browser4host4same(_tmp$8, _p$7);
    return _p$8;
  };
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$4, _tmp$5, _tmp$6, _tmp$7, { _0: "retirement", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(rows, "filter", [_p$6]), "length") }], 6));
}
function _M0FP46vectie8moonproj7browser14prd__workspace6sha256N16_2aasync__driverS1029(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
    const _p$2 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "from", [_M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Uint8Array"), [_cont_param])]);
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$2]));
    const _p$3 = (x) => {
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host4call(x, "toString", [16]);
      const _p$4 = "0";
      return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "padStart", [2, _p$4]);
    };
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "map", [_p$3]);
    const _p$4 = "";
    return _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "join", [_p$4]);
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
function _M0FP46vectie8moonproj7browser14prd__workspace6sha256(text) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("TextEncoder"), []), "encode", [text]));
    let bytes;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      bytes = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("crypto"), "subtle");
      const _p$2 = "SHA-256";
      return _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "digest", [_p$2, bytes]);
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP46vectie8moonproj7browser14prd__workspace6sha256N16_2aasync__driverS1029(new _M0DTP46vectie8moonproj7browser14prd__workspace56_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2esha256L5StateS3818State__0(_cont_param));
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
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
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
      return _M0FP46vectie8moonproj7browser14prd__workspace6sha256N16_2aasync__driverS1029(new _M0DTP46vectie8moonproj7browser14prd__workspace56_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2esha256L5StateS3818State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}
function _M0FP46vectie8moonproj7browser14prd__workspace14create__backupN16_2aasync__driverS1045(_state) {
  const _State_0 = _state;
  const exported_at = _State_0._2;
  const store = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
    const _p$2 = "moonproj.prd-backup.v1";
    return _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "stringify", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "schema", _1: _p$2 }, { _0: "exportedAt", _1: exported_at }, { _0: "digest", _1: _cont_param }, { _0: "workspace", _1: store }], 4)), _M0FP46vectie8moonproj7browser4host6absent, 2]);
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
function _M0FP46vectie8moonproj7browser14prd__workspace14create__backup(store, arg_1) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const exported_at = _M0FP46vectie8moonproj7browser4host14default__value(arg_1, () => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Date"), []), "toISOString", []));
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser14prd__workspace19validate__workspace(store));
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser14prd__workspace6sha256(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [store])), (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP46vectie8moonproj7browser14prd__workspace14create__backupN16_2aasync__driverS1045(new _M0DTP46vectie8moonproj7browser14prd__workspace64_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2ecreate__backupL5StateS3958State__0(_cont_param, store, exported_at));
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
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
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
      return _M0FP46vectie8moonproj7browser14prd__workspace14create__backupN16_2aasync__driverS1045(new _M0DTP46vectie8moonproj7browser14prd__workspace64_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2ecreate__backupL5StateS3958State__0(_payload, store, exported_at));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}
function _M0FP46vectie8moonproj7browser14prd__workspace13parse__backupN16_2aasync__driverS1063(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const payload = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP46vectie8moonproj7browser4host4same(_cont_param, _M0FP46vectie8moonproj7browser4host4prop(payload.val, "digest"));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$3 = "Backup checksum mismatch; no local data changed";
        const _bind$3 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$3]));
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
      }
      const _tmp$3 = { _0: "workspace", _1: _M0FP46vectie8moonproj7browser14prd__workspace19validate__workspace(_M0FP46vectie8moonproj7browser4host4prop(payload.val, "workspace")) };
      const _p$3 = "checksum-matched";
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "integrity", _1: _p$3 }], 2))));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const payload = _State_1._1;
      const _cont_param = _State_1._0;
      if (_cont_param.$tag === 1) {
        const _Ok = _cont_param;
        const _value = _Ok._0;
        if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value));
        }
      } else {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$2 = "JSON backup cannot be parsed";
        const _bind$3 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$2]));
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
      }
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace13plain__object.val, [payload.val]), () => {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host4prop(payload.val, "schema");
        const _p$2 = "moonproj.prd-workspace.v1";
        const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_tmp$3, _p$2);
        return _p$3;
      }));
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP46vectie8moonproj7browser4host6truthy(_tmp$3)) {
        const _tmp$4 = { _0: "workspace", _1: _M0FP46vectie8moonproj7browser14prd__workspace19validate__workspace(payload.val) };
        const _p$2 = "legacy-unchecked";
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, { _0: "integrity", _1: _p$2 }], 2))));
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace13plain__object.val, [payload.val]));
        return _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$2, () => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser14prd__workspace11exact__keys.val;
          const _tmp$5 = payload.val;
          const _p$3 = "schema";
          const _p$4 = "exportedAt";
          const _p$5 = "digest";
          const _p$6 = "workspace";
          const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$4, [_tmp$5, _M0FP46vectie8moonproj7browser4host8sequence([_p$3, _p$4, _p$5, _p$6])]));
          return _p$7;
        }), () => {
          const _tmp$4 = _M0FP46vectie8moonproj7browser4host4prop(payload.val, "schema");
          const _p$3 = "moonproj.prd-backup.v1";
          const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$4, _p$3);
          return _p$4;
        }), () => {
          const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser14prd__workspace9k__digest.val, "test", [_M0FP46vectie8moonproj7browser4host4prop(payload.val, "digest")]));
          return _p$3;
        }), () => {
          const _p$3 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host4prop(payload.val, "exportedAt"));
          const _p$4 = "string";
          const _p$5 = !_M0FP46vectie8moonproj7browser4host4same(_p$3, _p$4);
          return _p$5;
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
        const _p$2 = "Unknown or malformed PRD backup envelope";
        const _bind$5 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_p$2]));
        let _tmp$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$6 = _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
      }
      const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser14prd__workspace6sha256(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [_M0FP46vectie8moonproj7browser4host4prop(payload.val, "workspace")])), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP46vectie8moonproj7browser14prd__workspace13parse__backupN16_2aasync__driverS1063(new _M0DTP46vectie8moonproj7browser14prd__workspace63_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2eparse__backupL5StateS4118State__0(_cont_param$2, payload));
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser14prd__workspace63_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2eparse__backupL5StateS4118State__0(_payload, payload);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser14prd__workspace13parse__backup(text) {
  return _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
    const _p$2 = _M0FP46vectie8moonproj7browser4host10type__name(text);
    const _p$3 = "string";
    const _p$4 = !_M0FP46vectie8moonproj7browser4host4same(_p$2, _p$3);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$4, () => {
      const _p$5 = _M0FP46vectie8moonproj7browser4host6scalar(text, "length") > 12000000;
      return _p$5;
    }))) {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
      const _p$5 = "JSON backup exceeds the 12 MB limit";
      const _bind$3 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host4make(_tmp$2, [_p$5]));
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
    }
    const payload = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
    const _bind$3 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        payload.val = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "parse", [text]);
        return payload.val;
      });
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP46vectie8moonproj7browser14prd__workspace13parse__backupN16_2aasync__driverS1063(new _M0DTP46vectie8moonproj7browser14prd__workspace63_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2eparse__backupL5StateS4118State__1(_cont_param, payload, _cont, _err_cont));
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
      return _M0FP46vectie8moonproj7browser14prd__workspace13parse__backupN16_2aasync__driverS1063(new _M0DTP46vectie8moonproj7browser14prd__workspace63_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2eparse__backupL5StateS4118State__1(_payload, payload, _cont, _err_cont));
    }
  });
}
function _M0FP46vectie8moonproj7browser14prd__workspace13same__version(a, b) {
  const _p$2 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(a, "digest"), _M0FP46vectie8moonproj7browser4host4prop(b, "digest"));
  return _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_p$2, () => {
    const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(a, "label"), _M0FP46vectie8moonproj7browser4host4prop(b, "label"));
    return _p$3;
  }), () => {
    const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(a, "importedAt"), _M0FP46vectie8moonproj7browser4host4prop(b, "importedAt"));
    return _p$3;
  }), () => {
    const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(a, "sourceName"), () => {
      const _p$4 = "";
      return _p$4;
    }), _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(b, "sourceName"), () => {
      const _p$4 = "";
      return _p$4;
    }));
    return _p$3;
  }), () => {
    const _p$3 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [_M0FP46vectie8moonproj7browser4host4prop(a, "touched")]), _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [_M0FP46vectie8moonproj7browser4host4prop(b, "touched")]));
    return _p$3;
  }), () => _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace10same__rows.val, [_M0FP46vectie8moonproj7browser4host4prop(a, "rows"), _M0FP46vectie8moonproj7browser4host4prop(b, "rows")]));
}
function _M0FP46vectie8moonproj7browser14prd__workspace16preview__restore(local_value, incoming) {
  _M0FP46vectie8moonproj7browser14prd__workspace19validate__workspace(local_value);
  _M0FP46vectie8moonproj7browser14prd__workspace19validate__workspace(incoming);
  const shared = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Math"), "min", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(local_value, "versions"), "length"), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(incoming, "versions"), "length")]);
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    const _p$2 = _M0FP46vectie8moonproj7browser4host6number(i) < _M0FP46vectie8moonproj7browser4host6number(shared);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
      const _p$3 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser14prd__workspace13same__version(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(local_value, "versions"), i), _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(incoming, "versions"), i)));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$3)) {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
        const _p$4 = `Version history diverges at ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host7combine(i, 1))}; neither history was overwritten`;
        return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_p$4]));
      }
      const _p$4 = _M0FP46vectie8moonproj7browser4host6number(i) + 1;
      _tmp$2 = _p$4;
      continue;
    } else {
      break;
    }
  }
  let versions;
  const _p$2 = _M0FP46vectie8moonproj7browser4host6scalar(_M0FP46vectie8moonproj7browser4host4prop(local_value, "versions"), "length") < _M0FP46vectie8moonproj7browser4host6scalar(_M0FP46vectie8moonproj7browser4host4prop(incoming, "versions"), "length");
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$2)) {
    versions = _M0FP46vectie8moonproj7browser4host4prop(incoming, "versions");
  } else {
    versions = _M0FP46vectie8moonproj7browser4host4prop(local_value, "versions");
  }
  const plans = _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host4prop(incoming, "plans"), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP46vectie8moonproj7browser4host4prop(local_value, "plans"), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "keys", [_M0FP46vectie8moonproj7browser4host4prop(incoming, "plans")]);
  const _p$3 = (id) => _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(local_value, "plans"), id), () => {
    const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace10same__plan.val, [_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(local_value, "plans"), id), _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(incoming, "plans"), id)]));
    return _p$4;
  });
  const conflicts = _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "filter", [_p$3]);
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "keys", [_M0FP46vectie8moonproj7browser4host4prop(incoming, "plans")]);
  const _p$4 = (id) => {
    const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(local_value, "plans"), id));
    return _p$5;
  };
  const added_plans = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_tmp$4, "filter", [_p$4]), "length");
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Math");
  const _p$5 = _M0FP46vectie8moonproj7browser4host6scalar(_M0FP46vectie8moonproj7browser4host4prop(incoming, "versions"), "length") - _M0FP46vectie8moonproj7browser4host6scalar(_M0FP46vectie8moonproj7browser4host4prop(local_value, "versions"), "length");
  const added_versions = _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "max", [0, _p$5]);
  const candidate = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "schema", _1: _M0FP46vectie8moonproj7browser4host4prop(local_value, "schema") }, { _0: "versions", _1: versions }, { _0: "activeDigest", _1: _M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(local_value, "versions"), "length")) ? (_M0FP46vectie8moonproj7browser4host6truthy(added_versions) ? _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(versions, "at", [-1]), "digest") : _M0FP46vectie8moonproj7browser4host4prop(local_value, "activeDigest")) : _M0FP46vectie8moonproj7browser4host4prop(incoming, "activeDigest") }, { _0: "plans", _1: plans }], 4));
  _M0FP46vectie8moonproj7browser14prd__workspace19validate__workspace(candidate);
  const _tmp$6 = { _0: "candidate", _1: candidate };
  const _tmp$7 = { _0: "addedVersions", _1: added_versions };
  const _tmp$8 = { _0: "addedPlans", _1: added_plans };
  const _tmp$9 = { _0: "conflicts", _1: conflicts };
  const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(added_versions);
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, _tmp$8, _tmp$9, { _0: "noop", _1: _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_p$6, () => {
    const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(added_plans);
    return _p$7;
  }), () => {
    const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(conflicts, "length"));
    return _p$7;
  }) }], 5));
}
function _M0FP46vectie8moonproj7browser14prd__workspace15commit__restore(preview, arg_1) {
  const keep_local_conflicts = _M0FP46vectie8moonproj7browser4host14default__value(arg_1, () => false);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(preview, "conflicts"), "length"), () => {
    const _p$2 = !_M0FP46vectie8moonproj7browser4host6truthy(keep_local_conflicts);
    return _p$2;
  }))) {
    const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
    const _p$2 = "Choose explicitly to keep current local plans for every conflict";
    return _M0FP46vectie8moonproj7browser4host12throw__value(_M0FP46vectie8moonproj7browser4host4make(_tmp$2, [_p$2]));
  }
  return _M0FP46vectie8moonproj7browser4host4prop(preview, "candidate");
}
function _M0FP46vectie8moonproj7browser14prd__workspace18persist__workspace(storage, next) {
  _M0FP46vectie8moonproj7browser14prd__workspace19validate__workspace(next);
  _M0FP46vectie8moonproj7browser4host4call(storage, "setItem", [_M0FP46vectie8moonproj7browser14prd__workspace15k__storage__key.val, _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "stringify", [next])]);
  return next;
}
function _M0FP46vectie8moonproj7browser14prd__workspace8download(text, filename) {
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("URL");
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Blob");
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host8sequence([text]);
  const _p$2 = "application/json;charset=utf-8";
  const url = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "createObjectURL", [_M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_tmp$4, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$2 }], 1))])]);
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("document");
  const _p$3 = "a";
  const link = _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "createElement", [_p$3]);
  _M0FP46vectie8moonproj7browser4host3put(link, "href", url);
  _M0FP46vectie8moonproj7browser4host3put(link, "download", filename);
  _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("document"), "body"), "append", [link]);
  _M0FP46vectie8moonproj7browser4host4call(link, "click", []);
  _M0FP46vectie8moonproj7browser4host4call(link, "remove", []);
  const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("setTimeout");
  const _p$4 = () => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("URL"), "revokeObjectURL", [url]);
  _M0FP46vectie8moonproj7browser4host6invoke(_tmp$6, [_p$4, 10000]);
  return _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN4saveS1121(_env, next) {
  const storage = _env._1;
  const store = _env._0;
  store.val = _M0FP46vectie8moonproj7browser14prd__workspace18persist__workspace(storage, next);
  store.val;
  return _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN14remember__viewS1122(_env) {
  const scope = _env._3;
  const selected = _env._2;
  const query = _env._1;
  const product = _env._0;
  _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "assign", [_M0FP46vectie8moonproj7browser14prd__workspace13view__session.val, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "product", _1: product.val }, { _0: "scope", _1: scope.val }, { _0: "query", _1: query.val }, { _0: "selected", _1: selected.val }], 4))]);
  return _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN11plan__inputS1123(host) {
  const _p$2 = "#prd-owner";
  const _tmp$2 = { _0: "owner", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$2]), "value") };
  const _p$3 = "#prd-priority";
  const _tmp$3 = { _0: "priority", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$3]), "value") };
  const _p$4 = "#prd-work";
  const _tmp$4 = { _0: "plannedWork", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$4]), "value") };
  const _p$5 = "#prd-task";
  const _tmp$5 = { _0: "taskRef", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$5]), "value") };
  const _p$6 = "#prd-evidence";
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, { _0: "proposedEvidence", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$6]), "value") }], 5));
}
function _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1124(_state) {
  const _State_0 = _state;
  const render = _State_0._4;
  const pending = _State_0._3;
  const notice = _State_0._2;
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
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      pending.val = _M0FP46vectie8moonproj7browser4host6absent;
      return pending.val;
    });
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      error_value.val = _M0FP46vectie8moonproj7browser4host4prop(_thrown, "message");
      return error_value.val;
    });
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _p$2 = "";
      notice.val = _p$2;
      return notice.val;
    });
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
  }
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => render());
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1125(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const _arg = _State_0._8;
      const parsed = _State_0._7;
      const label = _State_0._6;
      const file = _State_0._5;
      const restore_pending = _State_0._4;
      const pending = _State_0._3;
      const notice = _State_0._2;
      const error_value = _State_0._1;
      const _cont_param = _State_0._0;
      const candidate = _M0FP46vectie8moonproj7browser14prd__workspace15preview__import(_arg, parsed, _cont_param, label, _M0FP46vectie8moonproj7browser4host4prop(file, "name"));
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        restore_pending.val = _M0FP46vectie8moonproj7browser4host6absent;
        return restore_pending.val;
      });
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(candidate, "duplicate"))) {
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "相同内容已导入；未产生重复版本或计划。";
          notice.val = _p$2;
          return notice.val;
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          pending.val = _M0FP46vectie8moonproj7browser4host6absent;
          return pending.val;
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
      } else {
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          pending.val = candidate;
          return pending.val;
        });
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "检查变化后确认导入；该步骤不会覆盖旧版本。";
          notice.val = _p$2;
          return notice.val;
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$2 = "";
        error_value.val = _p$2;
        return error_value.val;
      });
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
    } else {
      const _State_1 = _state$2;
      const _arg = _State_1._10;
      const _err_cont = _State_1._9;
      const _cont = _State_1._8;
      const label = _State_1._7;
      const file = _State_1._6;
      const restore_pending = _State_1._5;
      const pending = _State_1._4;
      const notice = _State_1._3;
      const error_value = _State_1._2;
      const store = _State_1._1;
      const _cont_param = _State_1._0;
      const csv = _M0FP46vectie8moonproj7browser4host4call(_arg, "decode", [_cont_param]);
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser14prd__workspace10parse__csv(csv));
      let parsed;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        parsed = _ok._0;
      } else {
        return _bind$3;
      }
      const _arg$2 = store.val;
      const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser14prd__workspace6sha256(csv), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1125(new _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS4478State__0(_cont_param$2, error_value, notice, pending, restore_pending, file, label, parsed, _arg$2));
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS4478State__0(_payload, error_value, notice, pending, restore_pending, file, label, parsed, _arg$2);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1126(_state) {
  const _State_0 = _state;
  const render = _State_0._2;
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
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _p$2 = `导出失败：${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_thrown, "message"))}`;
      error_value.val = _p$2;
      return error_value.val;
    });
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => render());
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1127(_state) {
  const _State_0 = _state;
  const notice = _State_0._2;
  const error_value = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = "moonproj-prd-workspace-backup.json";
  _M0FP46vectie8moonproj7browser14prd__workspace8download(_cont_param, _p$2);
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
    const _p$3 = "已导出带校验和的完整 JSON 备份。";
    notice.val = _p$3;
    return notice.val;
  });
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
    const _p$3 = "";
    error_value.val = _p$3;
    return error_value.val;
  });
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host11fallthrough));
}
function _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1128(_state) {
  const _State_0 = _state;
  const render = _State_0._4;
  const restore_pending = _State_0._3;
  const notice = _State_0._2;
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
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      restore_pending.val = _M0FP46vectie8moonproj7browser4host6absent;
      return restore_pending.val;
    });
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _p$2 = `恢复预览失败：${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_thrown, "message"))}`;
      error_value.val = _p$2;
      return error_value.val;
    });
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
      const _p$2 = "";
      notice.val = _p$2;
      return notice.val;
    });
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
  }
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => render());
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
}
function _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1129(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const restore_pending = _State_0._5;
      const pending = _State_0._4;
      const notice = _State_0._3;
      const error_value = _State_0._2;
      const store = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP46vectie8moonproj7browser4host7checked(() => _M0FP46vectie8moonproj7browser14prd__workspace16preview__restore(_M0FP46vectie8moonproj7browser4host8fallback(store.val, () => _M0FP46vectie8moonproj7browser14prd__workspace16empty__workspace()), _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "workspace")));
      let preview;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        preview = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        pending.val = _M0FP46vectie8moonproj7browser4host6absent;
        return pending.val;
      });
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(preview, "noop"), () => store.val))) {
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "备份与当前记录相同；无需重复恢复。";
          notice.val = _p$2;
          return notice.val;
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          restore_pending.val = _M0FP46vectie8moonproj7browser4host6absent;
          return restore_pending.val;
        });
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
      } else {
        const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          restore_pending.val = _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), preview, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "integrity", _1: _M0FP46vectie8moonproj7browser4host4prop(_cont_param, "integrity") }], 1))]);
          return restore_pending.val;
        });
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$2 = "检查版本与冲突，再显式确认恢复。";
          notice.val = _p$2;
          return notice.val;
        });
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
      }
      const _bind$5 = _M0FP46vectie8moonproj7browser4host7checked(() => {
        const _p$2 = "";
        error_value.val = _p$2;
        return error_value.val;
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
      const _arg = _State_1._8;
      const _err_cont = _State_1._7;
      const _cont = _State_1._6;
      const restore_pending = _State_1._5;
      const pending = _State_1._4;
      const notice = _State_1._3;
      const error_value = _State_1._2;
      const store = _State_1._1;
      const _cont_param = _State_1._0;
      const text = _M0FP46vectie8moonproj7browser4host4call(_arg, "decode", [_cont_param]);
      const _bind$3 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser14prd__workspace13parse__backup(text), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1129(new _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5408State__0(_cont_param$2, store, error_value, notice, pending, restore_pending));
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5408State__0(_payload, store, error_value, notice, pending, restore_pending);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspace(host, arg_1) {
  const storage = _M0FP46vectie8moonproj7browser4host14default__value(arg_1, () => _M0FP46vectie8moonproj7browser4host13global__value("localStorage"));
  const store = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
  const _p$2 = "";
  const error_value = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$2);
  const _p$3 = "";
  const notice = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$3);
  const pending = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host6absent);
  const restore_pending = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host6absent);
  const recovery_acknowledged = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
  const group_17821 = _M0FP46vectie8moonproj7browser14prd__workspace13view__session.val;
  const product = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host4prop(group_17821, "product"));
  const scope = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host4prop(group_17821, "scope"));
  const query = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host4prop(group_17821, "query"));
  const selected = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host4prop(group_17821, "selected"));
  const attempted = _M0FP46vectie8moonproj7browser4host15wrap__exception(() => {
    const raw_value = _M0FP46vectie8moonproj7browser4host4call(storage, "getItem", [_M0FP46vectie8moonproj7browser14prd__workspace15k__storage__key.val]);
    store.val = _M0FP46vectie8moonproj7browser4host6truthy(raw_value) ? _M0FP46vectie8moonproj7browser14prd__workspace19validate__workspace(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("JSON"), "parse", [raw_value])) : _M0FP46vectie8moonproj7browser14prd__workspace16empty__workspace();
    store.val;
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
    store.val = _M0FP46vectie8moonproj7browser4host6absent;
    store.val;
    const _p$4 = `Cannot open stored workspace: ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_thrown, "message"))}`;
    error_value.val = _p$4;
    error_value.val;
  }
  const _env = { _0: store, _1: storage };
  const _env$2 = { _0: product, _1: query, _2: selected, _3: scope };
  const render = () => {
    const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(host, "isConnected"));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$4)) {
      return _M0FP46vectie8moonproj7browser4host5undef();
    }
    const version = _M0FP46vectie8moonproj7browser4host11then__value(store.val, () => _M0FP46vectie8moonproj7browser14prd__workspace15active__version(store.val));
    const latest = _M0FP46vectie8moonproj7browser4host11then__value(store.val, () => _M0FP46vectie8moonproj7browser14prd__workspace15latest__version(store.val));
    const rows = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(version, "rows"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
    const counts = _M0FP46vectie8moonproj7browser14prd__workspace6totals(rows);
    const _p$5 = (r) => {
      const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(product.val);
      return _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host8fallback(_p$6, () => {
        const _p$7 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(r, "Product"), product.val);
        return _p$7;
      }), () => {
        const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(scope.val);
        return _M0FP46vectie8moonproj7browser4host8fallback(_p$7, () => {
          const _p$8 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(r, "Scope"), scope.val);
          return _p$8;
        });
      }), () => {
        const _p$7 = !_M0FP46vectie8moonproj7browser4host6truthy(query.val);
        return _M0FP46vectie8moonproj7browser4host8fallback(_p$7, () => {
          const _p$8 = "Requirement ID";
          const _tmp$2 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6lookup(r, _p$8));
          const _p$9 = "Requirement title";
          const _tmp$3 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6lookup(r, _p$9));
          const _p$10 = "Requirement statement";
          const _p$11 = `${_tmp$2} ${_tmp$3} ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6lookup(r, _p$10))}`;
          return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4call(_p$11, "toLowerCase", []), "includes", [_M0FP46vectie8moonproj7browser4host4call(query.val, "toLowerCase", [])]);
        });
      });
    };
    const filtered = _M0FP46vectie8moonproj7browser4host4call(rows, "filter", [_p$5]);
    const _p$6 = (r) => {
      const _p$7 = "Requirement ID";
      const _p$8 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6lookup(r, _p$7), selected.val);
      return _p$8;
    };
    const row = _M0FP46vectie8moonproj7browser4host4call(rows, "find", [_p$6]);
    const draft = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser14prd__workspace13view__session.val, "drafts"), "get", [selected.val]);
    const stored_plan = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host16optional__lookup(_M0FP46vectie8moonproj7browser4host3opt(store.val, "plans"), selected.val), () => _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const plan = _M0FP46vectie8moonproj7browser4host8fallback(draft, () => stored_plan);
    const stale = _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(row, () => _M0FP46vectie8moonproj7browser4host4prop(stored_plan, "sourceFingerprint")), () => {
      const _p$7 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(stored_plan, "sourceFingerprint"), _M0FP46vectie8moonproj7browser14prd__workspace16row__fingerprint(row));
      return _p$7;
    });
    const _p$7 = (r) => {
      const _p$8 = !_M0FP46vectie8moonproj7browser4host6truthy(product.val);
      return _M0FP46vectie8moonproj7browser4host8fallback(_p$8, () => {
        const _p$9 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(r, "Product"), product.val);
        return _p$9;
      });
    };
    const focus_rows = _M0FP46vectie8moonproj7browser4host4call(rows, "filter", [_p$7]);
    const _p$8 = (r) => {
      const _tmp$2 = _M0FP46vectie8moonproj7browser4host4prop(r, "Priority");
      const _p$9 = "P0";
      const _p$10 = _M0FP46vectie8moonproj7browser4host4same(_tmp$2, _p$9);
      return _M0FP46vectie8moonproj7browser4host11then__value(_p$10, () => {
        const _tmp$3 = _M0FP46vectie8moonproj7browser4host3opt(store.val, "plans");
        const _p$11 = "Requirement ID";
        const _p$12 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host16optional__lookup(_tmp$3, _M0FP46vectie8moonproj7browser4host6lookup(r, _p$11)), "plannedWork"));
        return _p$12;
      });
    };
    const p0_no_plan = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(focus_rows, "filter", [_p$8]), "length");
    let _tmp$2;
    if (_M0FP46vectie8moonproj7browser4host6truthy(error_value.val)) {
      const _p$9 = `<p role=\"alert\" class=\"prd-error\">${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [error_value.val]))}</p>`;
      _tmp$2 = _p$9;
    } else {
      const _p$9 = "";
      _tmp$2 = _p$9;
    }
    const _tmp$3 = _M0FP46vectie8moonproj7browser4host6string(_tmp$2);
    let _tmp$4;
    if (_M0FP46vectie8moonproj7browser4host6truthy(notice.val)) {
      const _p$9 = `<p role=\"status\">${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [notice.val]))}</p>`;
      _tmp$4 = _p$9;
    } else {
      const _p$9 = "";
      _tmp$4 = _p$9;
    }
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host6string(_tmp$4);
    const _tmp$6 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(pending.val, "label"), () => {
      const _p$9 = "";
      return _p$9;
    })]));
    let _tmp$7;
    if (_M0FP46vectie8moonproj7browser4host6truthy(store.val)) {
      const _p$9 = "";
      _tmp$7 = _p$9;
    } else {
      const _p$9 = "disabled";
      _tmp$7 = _p$9;
    }
    const _tmp$8 = _M0FP46vectie8moonproj7browser4host6string(_tmp$7);
    let _tmp$9;
    if (_M0FP46vectie8moonproj7browser4host6truthy(store.val)) {
      const _p$9 = "";
      _tmp$9 = _p$9;
    } else {
      const _p$9 = "disabled";
      _tmp$9 = _p$9;
    }
    const _tmp$10 = _M0FP46vectie8moonproj7browser4host6string(_tmp$9);
    let _tmp$11;
    if (_M0FP46vectie8moonproj7browser4host6truthy(store.val)) {
      const _p$9 = "";
      _tmp$11 = _p$9;
    } else {
      const _p$9 = "<button id=\"prd-export-raw\">先导出原始损坏记录</button>";
      _tmp$11 = _p$9;
    }
    const _tmp$12 = _M0FP46vectie8moonproj7browser4host6string(_tmp$11);
    let _tmp$13;
    if (_M0FP46vectie8moonproj7browser4host6truthy(pending.val)) {
      const _p$9 = `<div class=\"prd-preview\"><strong>待确认版本 ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host4prop(pending.val, "label")]))}</strong> · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(pending.val, "touched"), "length"))} 产品 · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(pending.val, "added"))} 新增 · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(pending.val, "changed"))} 改动 · 导入后 ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(pending.val, "rows"), "length"))} 行。旧版本保留；计划不会被删除。<div><button id=\"prd-confirm\">确认导入</button><button id=\"prd-cancel\">取消</button></div></div>`;
      _tmp$13 = _p$9;
    } else {
      const _p$9 = "";
      _tmp$13 = _p$9;
    }
    const _tmp$14 = _M0FP46vectie8moonproj7browser4host6string(_tmp$13);
    let _tmp$15;
    if (_M0FP46vectie8moonproj7browser4host6truthy(restore_pending.val)) {
      const _tmp$16 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(restore_pending.val, "addedVersions"));
      const _tmp$17 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(restore_pending.val, "addedPlans"));
      const _tmp$18 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(restore_pending.val, "conflicts"), "length"));
      let _tmp$19;
      const _tmp$20 = _M0FP46vectie8moonproj7browser4host4prop(restore_pending.val, "integrity");
      const _p$9 = "legacy-unchecked";
      const _p$10 = _M0FP46vectie8moonproj7browser4host4same(_tmp$20, _p$9);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$10)) {
        const _p$11 = "旧格式无校验和；仅通过结构校验。";
        _tmp$19 = _p$11;
      } else {
        const _p$11 = "文件校验和匹配；这不是独立来源认证。";
        _tmp$19 = _p$11;
      }
      const _tmp$21 = _M0FP46vectie8moonproj7browser4host6string(_tmp$19);
      let _tmp$22;
      if (_M0FP46vectie8moonproj7browser4host6truthy(store.val)) {
        const _p$11 = "当前版本和计划不会被删除；冲突计划保留当前本地值。";
        _tmp$22 = _p$11;
      } else {
        const _p$11 = "本地记录不可读；只有在已导出原始记录后才可显式替换。";
        _tmp$22 = _p$11;
      }
      const _tmp$23 = _M0FP46vectie8moonproj7browser4host6string(_tmp$22);
      let _tmp$24;
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(restore_pending.val, "conflicts"), "length"))) {
        const _tmp$25 = _M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val;
        const _tmp$26 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(restore_pending.val, "conflicts"), "slice", [0, 25]);
        const _p$11 = ", ";
        const _tmp$27 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$25, [_M0FP46vectie8moonproj7browser4host4call(_tmp$26, "join", [_p$11])]));
        let _tmp$28;
        const _p$12 = _M0FP46vectie8moonproj7browser4host6scalar(_M0FP46vectie8moonproj7browser4host4prop(restore_pending.val, "conflicts"), "length") > 25;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$12)) {
          const _p$13 = " …";
          _tmp$28 = _p$13;
        } else {
          const _p$13 = "";
          _tmp$28 = _p$13;
        }
        const _p$13 = `<p>冲突 ID：${_tmp$27}${_M0FP46vectie8moonproj7browser4host6string(_tmp$28)}</p>`;
        _tmp$24 = _p$13;
      } else {
        const _p$11 = "";
        _tmp$24 = _p$11;
      }
      const _tmp$25 = _M0FP46vectie8moonproj7browser4host6string(_tmp$24);
      let _tmp$26;
      if (_M0FP46vectie8moonproj7browser4host6truthy(store.val)) {
        const _p$11 = `合并；保留本地 ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(restore_pending.val, "conflicts"), "length"))} 项冲突计划`;
        _tmp$26 = _p$11;
      } else {
        const _p$11 = "替换不可读记录并恢复";
        _tmp$26 = _p$11;
      }
      const _p$11 = `<div class=\"prd-preview\"><strong>待确认 JSON 恢复</strong> · ${_tmp$16} 个新版本 · ${_tmp$17} 项新增计划 · ${_tmp$18} 项计划冲突。${_tmp$21}${_tmp$23}${_tmp$25}<div><button id=\"prd-restore-confirm\">${_M0FP46vectie8moonproj7browser4host6string(_tmp$26)}</button><button id=\"prd-restore-cancel\">取消恢复</button></div></div>`;
      _tmp$15 = _p$11;
    } else {
      const _p$9 = "";
      _tmp$15 = _p$9;
    }
    const _tmp$16 = _M0FP46vectie8moonproj7browser4host6string(_tmp$15);
    const _tmp$17 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(counts, "products"));
    const _tmp$18 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(counts, "rows"));
    const _tmp$19 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(counts, "baseline"));
    const _tmp$20 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(counts, "roadmap"));
    const _tmp$21 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(counts, "quality"));
    const _tmp$22 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(counts, "retirement"));
    const _tmp$23 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "keys", [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(store.val, "plans"), () => _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)))]), "length"));
    const _tmp$24 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host3opt(store.val, "versions"), () => _M0FP46vectie8moonproj7browser4host8sequence([]));
    const _p$9 = (v_value) => {
      const _tmp$25 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host4prop(v_value, "digest")]));
      let _tmp$26;
      const _p$10 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(v_value, "digest"), _M0FP46vectie8moonproj7browser4host3opt(version, "digest"));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$10)) {
        const _p$11 = "selected";
        _tmp$26 = _p$11;
      } else {
        const _p$11 = "";
        _tmp$26 = _p$11;
      }
      const _p$11 = `<option value=\"${_tmp$25}\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$26)}>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host4prop(v_value, "label")]))} · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(v_value, "digest"), "slice", [0, 8])]))}</option>`;
      return _p$11;
    };
    const _tmp$25 = _M0FP46vectie8moonproj7browser4host4call(_tmp$24, "map", [_p$9]);
    const _p$10 = "";
    const _tmp$26 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$25, "join", [_p$10]));
    let _tmp$27;
    if (_M0FP46vectie8moonproj7browser4host6truthy(version)) {
      const _p$11 = `${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host4prop(version, "label")]))} · SHA-256 ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(version, "digest"), "slice", [0, 12])]))} · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host4prop(version, "importedAt")]))} · ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(version, "sourceName"), () => {
        const _p$12 = "CSV";
        return _p$12;
      })]))}`;
      _tmp$27 = _p$11;
    } else {
      const _p$11 = "尚未导入 PRD";
      _tmp$27 = _p$11;
    }
    const _tmp$28 = _M0FP46vectie8moonproj7browser4host6string(_tmp$27);
    const _tmp$29 = _M0FP46vectie8moonproj7browser4host6string(p0_no_plan);
    const _tmp$30 = _M0FP46vectie8moonproj7browser14prd__workspace8selector.val;
    const _p$11 = "";
    const _tmp$31 = _M0FP46vectie8moonproj7browser4host8sequence([_p$11]);
    const _p$12 = _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "from", [_M0FP46vectie8moonproj7browser14prd__workspace11k__products.val]);
    const _tmp$32 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$30, [_M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_tmp$31, _p$12])), product.val]));
    const _tmp$33 = _M0FP46vectie8moonproj7browser14prd__workspace8selector.val;
    const _p$13 = "";
    const _p$14 = "baseline";
    const _p$15 = "roadmap";
    const _p$16 = "quality";
    const _p$17 = "retirement";
    const _tmp$34 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$33, [_M0FP46vectie8moonproj7browser4host8sequence([_p$13, _p$14, _p$15, _p$16, _p$17]), scope.val]));
    const _tmp$35 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [query.val]));
    const _tmp$36 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(filtered, "length"));
    const _tmp$37 = _M0FP46vectie8moonproj7browser4host4call(filtered, "slice", [0, 100]);
    const _p$18 = (r) => {
      let _tmp$38;
      const _p$19 = "Requirement ID";
      const _p$20 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6lookup(r, _p$19), selected.val);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$20)) {
        const _p$21 = "active";
        _tmp$38 = _p$21;
      } else {
        const _p$21 = "";
        _tmp$38 = _p$21;
      }
      const _tmp$39 = _M0FP46vectie8moonproj7browser4host6string(_tmp$38);
      const _tmp$40 = _M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val;
      const _p$21 = "Requirement ID";
      const _tmp$41 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$40, [_M0FP46vectie8moonproj7browser4host6lookup(r, _p$21)]));
      const _tmp$42 = _M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val;
      const _p$22 = "Requirement ID";
      const _tmp$43 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$42, [_M0FP46vectie8moonproj7browser4host6lookup(r, _p$22)]));
      const _tmp$44 = _M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val;
      const _p$23 = "Requirement title";
      const _tmp$45 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$44, [_M0FP46vectie8moonproj7browser4host6lookup(r, _p$23)]));
      const _tmp$46 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host4prop(r, "Scope")]));
      const _tmp$47 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(r, "Priority"), () => {
        const _p$24 = "未定优先级";
        return _p$24;
      })]));
      let _tmp$48;
      const _tmp$49 = _M0FP46vectie8moonproj7browser4host4prop(store.val, "plans");
      const _p$24 = "Requirement ID";
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host6lookup(_tmp$49, _M0FP46vectie8moonproj7browser4host6lookup(r, _p$24)))) {
        const _p$25 = "· 已计划";
        _tmp$48 = _p$25;
      } else {
        const _p$25 = "";
        _tmp$48 = _p$25;
      }
      const _p$25 = `<button class=\"prd-row ${_tmp$39}\" data-prd-id=\"${_tmp$41}\"><b>${_tmp$43}</b> ${_tmp$45} <small>${_tmp$46} · ${_tmp$47} ${_M0FP46vectie8moonproj7browser4host6string(_tmp$48)}</small></button>`;
      return _p$25;
    };
    const _tmp$38 = _M0FP46vectie8moonproj7browser4host4call(_tmp$37, "map", [_p$18]);
    const _p$19 = "";
    const _tmp$39 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4call(_tmp$38, "join", [_p$19]));
    let _tmp$40;
    const _p$20 = _M0FP46vectie8moonproj7browser4host6scalar(filtered, "length") > 100;
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$20)) {
      const _p$21 = "<p>仅显示前 100 条；用产品、范围或搜索缩小结果。</p>";
      _tmp$40 = _p$21;
    } else {
      const _p$21 = "";
      _tmp$40 = _p$21;
    }
    const _tmp$41 = _M0FP46vectie8moonproj7browser4host6string(_tmp$40);
    let _tmp$42;
    if (_M0FP46vectie8moonproj7browser4host6truthy(row)) {
      const _tmp$43 = _M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val;
      const _p$21 = "Requirement ID";
      const _tmp$44 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$43, [_M0FP46vectie8moonproj7browser4host6lookup(row, _p$21)]));
      const _tmp$45 = _M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val;
      const _p$22 = "Requirement title";
      const _tmp$46 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$45, [_M0FP46vectie8moonproj7browser4host6lookup(row, _p$22)]));
      const _tmp$47 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host4prop(row, "Product")]));
      const _tmp$48 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host4prop(row, "Scope")]));
      const _tmp$49 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(row, "Priority"), () => {
        const _p$23 = "未定";
        return _p$23;
      })]));
      const _tmp$50 = _M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val;
      const _p$23 = "Evidence assessment";
      const _tmp$51 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$50, [_M0FP46vectie8moonproj7browser4host6lookup(row, _p$23)]));
      const _tmp$52 = _M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val;
      const _p$24 = "Current assessment";
      const _tmp$53 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$52, [_M0FP46vectie8moonproj7browser4host6lookup(row, _p$24)]));
      const _tmp$54 = _M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val;
      const _p$25 = "Requirement statement";
      const _tmp$55 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$54, [_M0FP46vectie8moonproj7browser4host6lookup(row, _p$25)]));
      const _tmp$56 = _M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val;
      const _p$26 = "Acceptance criteria";
      const _tmp$57 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$56, [_M0FP46vectie8moonproj7browser4host6lookup(row, _p$26)]));
      const _tmp$58 = _M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val;
      const _p$27 = "Evidence and sources";
      const _tmp$59 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$58, [_M0FP46vectie8moonproj7browser4host6lookup(row, _p$27)]));
      const _tmp$60 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host4prop(row, "Dependencies")]));
      let _tmp$61;
      if (_M0FP46vectie8moonproj7browser4host6truthy(stale)) {
        const _p$28 = "<p class=\"prd-error\">来源需求在更新版本中发生变化；请重新检查此计划与验证建议。</p>";
        _tmp$61 = _p$28;
      } else {
        const _p$28 = "";
        _tmp$61 = _p$28;
      }
      const _tmp$62 = _M0FP46vectie8moonproj7browser4host6string(_tmp$61);
      let _tmp$63;
      if (_M0FP46vectie8moonproj7browser4host6truthy(draft)) {
        const _p$28 = "<p class=\"prd-warning\">此需求有未保存的表单草稿；离开页面后仍保留在此标签页内存，重新加载会丢失。<button id=\"prd-discard\">放弃草稿</button></p>";
        _tmp$63 = _p$28;
      } else {
        const _p$28 = "";
        _tmp$63 = _p$28;
      }
      const _tmp$64 = _M0FP46vectie8moonproj7browser4host6string(_tmp$63);
      const _tmp$65 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(plan, "owner"), () => {
        const _p$28 = "";
        return _p$28;
      })]));
      const _tmp$66 = _M0FP46vectie8moonproj7browser14prd__workspace8selector.val;
      const _p$28 = "";
      const _p$29 = "P0";
      const _p$30 = "P1";
      const _p$31 = "P2";
      const _tmp$67 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_tmp$66, [_M0FP46vectie8moonproj7browser4host8sequence([_p$28, _p$29, _p$30, _p$31]), _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(plan, "priority"), () => {
        const _p$32 = "";
        return _p$32;
      })]));
      const _tmp$68 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(plan, "plannedWork"), () => {
        const _p$32 = "";
        return _p$32;
      })]));
      const _tmp$69 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(plan, "taskRef"), () => {
        const _p$32 = "";
        return _p$32;
      })]));
      let _tmp$70;
      const _tmp$71 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
      const _p$32 = "^OPC-TASK-[A-Za-z0-9-]{1,100}$";
      const _p$33 = "";
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$71, [_p$32, _p$33]), "test", [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(plan, "taskRef"), () => {
        const _p$34 = "";
        return _p$34;
      })]))) {
        const _p$34 = `<a href=\"./index.html?opc_task=${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host4prop(plan, "taskRef")]))}\">在任务编排中读取正式任务收据</a>`;
        _tmp$70 = _p$34;
      } else {
        const _p$34 = "";
        _tmp$70 = _p$34;
      }
      const _tmp$72 = _M0FP46vectie8moonproj7browser4host6string(_tmp$70);
      const _tmp$73 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(plan, "proposedEvidence"), () => {
        const _p$34 = "";
        return _p$34;
      })]));
      let _tmp$74;
      const _p$34 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host3opt(version, "digest"), _M0FP46vectie8moonproj7browser4host3opt(latest, "digest"));
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$34)) {
        const _p$35 = "";
        _tmp$74 = _p$35;
      } else {
        const _p$35 = "disabled";
        _tmp$74 = _p$35;
      }
      const _p$35 = `<h3>${_tmp$44} · ${_tmp$46}</h3><p><b>${_tmp$47}</b> · ${_tmp$48} · 来源优先级 ${_tmp$49}</p>\n      <p><b>来源评估（未重新验证）：</b> ${_tmp$51} / ${_tmp$53}</p><p><b>需求：</b> ${_tmp$55}</p><p><b>验收标准：</b> ${_tmp$57}</p><p><b>原始依据：</b> ${_tmp$59}</p><p><b>依赖：</b> ${_tmp$60}</p>\n      ${_tmp$62}\n      <div class=\"prd-plan\"><h3>本地管理计划</h3><p>所填证据是待复核建议，不能自行把需求变为已验证。任务引用只是链接，不会创建正式任务。</p>${_tmp$64}\n      <label>责任人 <input id=\"prd-owner\" value=\"${_tmp$65}\" maxlength=\"120\"></label>\n      <label>优先级调整 <select id=\"prd-priority\">${_tmp$67}</select></label>\n      <label>计划工作 <textarea id=\"prd-work\" maxlength=\"2000\">${_tmp$68}</textarea></label>\n      <label>正式任务 ID（可选） <input id=\"prd-task\" value=\"${_tmp$69}\" maxlength=\"160\" placeholder=\"例如 OPC-TASK-123\"></label>${_tmp$72}\n      <label>拟提交的验证依据 <textarea id=\"prd-evidence\" maxlength=\"2000\">${_tmp$73}</textarea></label>\n      <button id=\"prd-save\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$74)}>保存本地计划</button></div>`;
      _tmp$42 = _p$35;
    } else {
      const _p$21 = "选择需求查看详情。";
      _tmp$42 = _p$21;
    }
    const _p$21 = `<div class=\"prd-workspace\">\n      <div class=\"prd-heading\"><h2>PRD 工作台</h2><span class=\"prd-warning\">本浏览器本地工作记录 · 非正式公司收据</span></div>\n      <p>把产品 PRD 变成可追踪的需求、责任人与计划。导入时的“Verified”只是来源评估；任务完成或在此填写验证建议不会放行版本。</p>\n      ${_tmp$3}${_tmp$5}\n      <div class=\"prd-toolbar\"><label>版本标签 <input id=\"prd-version-label\" value=\"${_tmp$6}\" placeholder=\"例如 2026-10-01-portfolio\"></label>\n      <label>导入 OPC_OS_Requirements.csv <input id=\"prd-file\" type=\"file\" accept=\".csv,text/csv\" ${_tmp$8}></label>\n      <button id=\"prd-export\" ${_tmp$10}>导出完整 JSON 备份</button>\n      <label>恢复 JSON 备份 <input id=\"prd-restore-file\" type=\"file\" accept=\".json,application/json\"></label>\n      ${_tmp$12}</div>\n      ${_tmp$14}\n      ${_tmp$16}\n      <p class=\"prd-summary\">${_tmp$17} 产品 · ${_tmp$18} 需求 · baseline ${_tmp$19} · roadmap ${_tmp$20} · quality ${_tmp$21} · retirement ${_tmp$22} · ${_tmp$23} 项本地计划</p>\n      <div class=\"prd-toolbar\"><label>查看版本 <select id=\"prd-history\">${_tmp$26}</select></label><span>${_tmp$28}</span></div>\n      <p class=\"prd-warning\">发布就绪：未独立验证。当前筛选产品有 ${_tmp$29} 项 P0 尚无计划工作；正式发布仍需受权 Gate 与独立证据。</p>\n      <div class=\"prd-toolbar\"><label>产品 <select id=\"prd-product\">${_tmp$32}</select></label><label>范围 <select id=\"prd-scope\">${_tmp$34}</select></label><label>搜索 <input id=\"prd-search\" value=\"${_tmp$35}\" placeholder=\"ID / 标题 / 文字\"></label></div>\n      <div class=\"prd-layout\"><div class=\"prd-list\"><strong>${_tmp$36} 条匹配</strong>${_tmp$39}${_tmp$41}</div>\n      <div class=\"prd-detail\">${_M0FP46vectie8moonproj7browser4host6string(_tmp$42)}</div></div>\n      <p class=\"prd-warning\">仅保存在此浏览器 origin；换设备或清除站点数据会失去记录。定期导出 JSON 备份，并在恢复预览中检查版本和冲突。不要输入凭据、客户敏感内容或声称已收款的事实。</p></div>`;
    _M0FP46vectie8moonproj7browser4host3put(host, "innerHTML", _p$21);
    const _p$22 = "#prd-file";
    const _tmp$43 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$22]);
    const _p$23 = "change";
    const _p$24 = (event) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const file = _M0FP46vectie8moonproj7browser4host16optional__lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(event, "target"), "files"), 0);
        const _p$25 = !_M0FP46vectie8moonproj7browser4host6truthy(file);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$25)) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _p$26 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(file, "size")) > 3000000;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$26)) {
          const _tmp$44 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$27 = "CSV exceeds 3 MB";
          const _bind$4 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host4make(_tmp$44, [_p$27]));
          let _tmp$45;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$45 = _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$45));
        }
        const _bind$4 = _M0FP46vectie8moonproj7browser4host7checked(() => {
          const _p$27 = "#prd-version-label";
          return _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$27]), "value");
        });
        let label;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          label = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$44 = _M0FP46vectie8moonproj7browser4host13global__value("TextDecoder");
        const _p$27 = "utf-8";
        const _arg = _M0FP46vectie8moonproj7browser4host4make(_tmp$44, [_p$27, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fatal", _1: true }], 1))]);
        const _bind$5 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(file, "arrayBuffer", []), (_cont_param) => {
          let _err;
          _L: {
            const _bind$6 = _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1125(new _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS4478State__1(_cont_param, store, error_value, notice, pending, restore_pending, file, label, _cont$2, _err_cont$2, _arg));
            let _tmp$45;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$45 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$46 = _tmp$45;
            if (_tmp$46.$tag === 1) {
              const _Some = _tmp$46;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$45;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$45 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$46 = _tmp$45;
        if (_tmp$46.$tag === 1) {
          const _Some = _tmp$46;
          const _payload = _Some._0;
          return _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1125(new _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS4478State__1(_payload, store, error_value, notice, pending, restore_pending, file, label, _cont$2, _err_cont$2, _arg));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1124(new _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS4438State__0(_cont_param, error_value, notice, pending, render));
          let _tmp$44;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$44 = _ok._0;
          } else {
            const _err$2 = _bind$4;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$45 = _tmp$44;
          if (_tmp$45.$tag === 1) {
            const _Some = _tmp$45;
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
        return _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1124(new _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS4438State__0(_payload, error_value, notice, pending, render));
      }
    });
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$43, "addEventListener", [_p$23, _p$24]);
    const _p$25 = "#prd-confirm";
    const _tmp$44 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$25]);
    const _p$26 = "click";
    const _p$27 = () => {
      const attempted$2 = _M0FP46vectie8moonproj7browser4host15wrap__exception(() => {
        _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN4saveS1121(_env, _M0FP46vectie8moonproj7browser14prd__workspace14commit__import(store.val, pending.val, _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Date"), []), "toISOString", [])));
        const _tmp$45 = _M0FP46vectie8moonproj7browser4host4prop(pending.val, "rows");
        const _p$28 = (r) => {
          const _tmp$46 = _M0FP46vectie8moonproj7browser4host4prop(r, "Product");
          const _p$29 = "MoonProj";
          const _p$30 = _M0FP46vectie8moonproj7browser4host4same(_tmp$46, _p$29);
          return _p$30;
        };
        const _tmp$46 = _M0FP46vectie8moonproj7browser4host4call(_tmp$45, "find", [_p$28]);
        const _p$29 = "Requirement ID";
        selected.val = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host16optional__lookup(_tmp$46, _p$29), () => {
          const _tmp$47 = _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host4prop(pending.val, "rows"), 0);
          const _p$30 = "Requirement ID";
          return _M0FP46vectie8moonproj7browser4host6lookup(_tmp$47, _p$30);
        });
        selected.val;
        const _p$30 = "MoonProj";
        product.val = _p$30;
        product.val;
        _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN14remember__viewS1122(_env$2);
        const _p$31 = `导入 ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(pending.val, "label"))} 已保存；来源评估未提升为新验证。`;
        notice.val = _p$31;
        notice.val;
        pending.val = _M0FP46vectie8moonproj7browser4host6absent;
        pending.val;
        const _p$32 = "";
        error_value.val = _p$32;
        error_value.val;
        return _M0FP46vectie8moonproj7browser4host11fallthrough;
      });
      if (attempted$2.$tag === 1) {
        const _Ok = attempted$2;
        const _value = _Ok._0;
        if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
          return _value;
        }
      } else {
        const _Err = attempted$2;
        const _thrown = _Err._0;
        const _p$28 = `保存失败：${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_thrown, "message"))}。原数据未改动。`;
        error_value.val = _p$28;
        error_value.val;
      }
      render();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$44, "addEventListener", [_p$26, _p$27]);
    const _p$28 = "#prd-cancel";
    const _tmp$45 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$28]);
    const _p$29 = "click";
    const _p$30 = () => {
      pending.val = _M0FP46vectie8moonproj7browser4host6absent;
      pending.val;
      render();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$45, "addEventListener", [_p$29, _p$30]);
    const _p$31 = "#prd-export";
    const _tmp$46 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$31]);
    const _p$32 = "click";
    const _p$33 = () => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser14prd__workspace14create__backup(store.val, _M0FP46vectie8moonproj7browser4host5undef()), (_cont_param) => {
          let _err;
          _L: {
            const _bind$5 = _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1127(new _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5088State__0(_cont_param, error_value, notice));
            let _tmp$47;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$47 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$48 = _tmp$47;
            if (_tmp$48.$tag === 1) {
              const _Some = _tmp$48;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$47;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$47 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$48 = _tmp$47;
        if (_tmp$48.$tag === 1) {
          const _Some = _tmp$48;
          const _payload = _Some._0;
          return _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1127(new _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5088State__0(_payload, error_value, notice));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1126(new _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5048State__0(_cont_param, error_value, render));
          let _tmp$47;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$47 = _ok._0;
          } else {
            const _err$2 = _bind$4;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$48 = _tmp$47;
          if (_tmp$48.$tag === 1) {
            const _Some = _tmp$48;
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
        return _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1126(new _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5048State__0(_payload, error_value, render));
      }
    });
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$46, "addEventListener", [_p$32, _p$33]);
    const _p$34 = "#prd-export-raw";
    const _tmp$47 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$34]);
    const _p$35 = "click";
    const _p$36 = () => {
      const attempted$2 = _M0FP46vectie8moonproj7browser4host15wrap__exception(() => {
        const _tmp$48 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(storage, "getItem", [_M0FP46vectie8moonproj7browser14prd__workspace15k__storage__key.val]), () => {
          const _p$37 = "";
          return _p$37;
        });
        const _p$37 = "moonproj-prd-workspace-unreadable.json";
        _M0FP46vectie8moonproj7browser14prd__workspace8download(_tmp$48, _p$37);
        recovery_acknowledged.val = true;
        recovery_acknowledged.val;
        const _p$38 = "原始损坏记录已导出；现在可以预览 JSON 恢复。";
        notice.val = _p$38;
        notice.val;
        const _p$39 = "";
        error_value.val = _p$39;
        error_value.val;
        return _M0FP46vectie8moonproj7browser4host11fallthrough;
      });
      if (attempted$2.$tag === 1) {
        const _Ok = attempted$2;
        const _value = _Ok._0;
        if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
          return _value;
        }
      } else {
        const _Err = attempted$2;
        const _thrown = _Err._0;
        const _p$37 = `原始记录导出失败：${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_thrown, "message"))}`;
        error_value.val = _p$37;
        error_value.val;
      }
      render();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$47, "addEventListener", [_p$35, _p$36]);
    const _p$37 = "#prd-restore-file";
    const _tmp$48 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$37]);
    const _p$38 = "change";
    const _p$39 = (event) => _M0FP46vectie8moonproj7browser4host7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP46vectie8moonproj7browser4host11wrap__async((_cont$2, _err_cont$2) => {
        const file = _M0FP46vectie8moonproj7browser4host16optional__lookup(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(event, "target"), "files"), 0);
        const _p$40 = !_M0FP46vectie8moonproj7browser4host6truthy(file);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$40)) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP46vectie8moonproj7browser4host5undef()));
        }
        const _p$41 = !_M0FP46vectie8moonproj7browser4host6truthy(store.val);
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$41, () => {
          const _p$42 = !_M0FP46vectie8moonproj7browser4host6truthy(recovery_acknowledged.val);
          return _p$42;
        }))) {
          const _tmp$49 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$42 = "先导出原始损坏记录，再恢复备份";
          const _bind$4 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host4make(_tmp$49, [_p$42]));
          let _tmp$50;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$50 = _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$50));
        }
        const _p$42 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(file, "size")) > 12000000;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_p$42)) {
          const _tmp$49 = _M0FP46vectie8moonproj7browser4host13global__value("Error");
          const _p$43 = "JSON backup exceeds the 12 MB limit";
          const _bind$4 = _M0FP46vectie8moonproj7browser4host6reject(_M0FP46vectie8moonproj7browser4host4make(_tmp$49, [_p$43]));
          let _tmp$50;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$50 = _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$50));
        }
        const _tmp$49 = _M0FP46vectie8moonproj7browser4host13global__value("TextDecoder");
        const _p$43 = "utf-8";
        const _arg = _M0FP46vectie8moonproj7browser4host4make(_tmp$49, [_p$43, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fatal", _1: true }], 1))]);
        const _bind$4 = _M0FP46vectie8moonproj7browser4host4wait(() => _M0FP46vectie8moonproj7browser4host4call(file, "arrayBuffer", []), (_cont_param) => {
          let _err;
          _L: {
            const _bind$5 = _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1129(new _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5408State__1(_cont_param, store, error_value, notice, pending, restore_pending, _cont$2, _err_cont$2, _arg));
            let _tmp$50;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$50 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$51 = _tmp$50;
            if (_tmp$51.$tag === 1) {
              const _Some = _tmp$51;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$50;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$50 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$51 = _tmp$50;
        if (_tmp$51.$tag === 1) {
          const _Some = _tmp$51;
          const _payload = _Some._0;
          return _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1129(new _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5408State__1(_payload, store, error_value, notice, pending, restore_pending, _cont$2, _err_cont$2, _arg));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1128(new _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5368State__0(_cont_param, error_value, notice, restore_pending, render));
          let _tmp$49;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$49 = _ok._0;
          } else {
            const _err$2 = _bind$4;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$50 = _tmp$49;
          if (_tmp$50.$tag === 1) {
            const _Some = _tmp$50;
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
        return _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN16_2aasync__driverS1128(new _M0DTP46vectie8moonproj7browser14prd__workspace113_24vectie_2fmoonproj_2fbrowser_2fprd__workspace_2emount__workspace_2esave_2eremember__view_2eplan__input_2erenderL5StateS5368State__0(_payload, error_value, notice, restore_pending, render));
      }
    });
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$48, "addEventListener", [_p$38, _p$39]);
    const _p$40 = "#prd-restore-confirm";
    const _tmp$49 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$40]);
    const _p$41 = "click";
    const _p$42 = () => {
      const attempted$2 = _M0FP46vectie8moonproj7browser4host15wrap__exception(() => {
        const next = _M0FP46vectie8moonproj7browser14prd__workspace15commit__restore(restore_pending.val, true);
        _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN4saveS1121(_env, next);
        const _p$43 = "MOONPROJ-B01";
        selected.val = _p$43;
        selected.val;
        const _p$44 = "MoonProj";
        product.val = _p$44;
        product.val;
        _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN14remember__viewS1122(_env$2);
        const _p$45 = `已恢复并合并；保留 ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(restore_pending.val, "conflicts"), "length"))} 项当前本地冲突计划。来源评估仍非新验证。`;
        notice.val = _p$45;
        notice.val;
        restore_pending.val = _M0FP46vectie8moonproj7browser4host6absent;
        restore_pending.val;
        recovery_acknowledged.val = false;
        recovery_acknowledged.val;
        const _p$46 = "";
        error_value.val = _p$46;
        error_value.val;
        return _M0FP46vectie8moonproj7browser4host11fallthrough;
      });
      if (attempted$2.$tag === 1) {
        const _Ok = attempted$2;
        const _value = _Ok._0;
        if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
          return _value;
        }
      } else {
        const _Err = attempted$2;
        const _thrown = _Err._0;
        const _p$43 = `恢复保存失败：${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_thrown, "message"))}。原数据未改动。`;
        error_value.val = _p$43;
        error_value.val;
      }
      render();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$49, "addEventListener", [_p$41, _p$42]);
    const _p$43 = "#prd-restore-cancel";
    const _tmp$50 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$43]);
    const _p$44 = "click";
    const _p$45 = () => {
      restore_pending.val = _M0FP46vectie8moonproj7browser4host6absent;
      restore_pending.val;
      render();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$50, "addEventListener", [_p$44, _p$45]);
    const _p$46 = "#prd-history";
    const _tmp$51 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$46]);
    const _p$47 = "change";
    const _p$48 = (e) => {
      const attempted$2 = _M0FP46vectie8moonproj7browser4host15wrap__exception(() => {
        _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN4saveS1121(_env, _M0FP46vectie8moonproj7browser4host5merge([_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), store.val, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "activeDigest", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "value") }], 1))]));
        const _p$49 = "";
        selected.val = _p$49;
        selected.val;
        _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN14remember__viewS1122(_env$2);
        const _p$50 = "";
        error_value.val = _p$50;
        error_value.val;
        return _M0FP46vectie8moonproj7browser4host11fallthrough;
      });
      if (attempted$2.$tag === 1) {
        const _Ok = attempted$2;
        const _value = _Ok._0;
        if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
          return _value;
        }
      } else {
        const _Err = attempted$2;
        const _thrown = _Err._0;
        error_value.val = _M0FP46vectie8moonproj7browser4host4prop(_thrown, "message");
        error_value.val;
      }
      render();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$51, "addEventListener", [_p$47, _p$48]);
    const _p$49 = "#prd-product";
    const _tmp$52 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$49]);
    const _p$50 = "change";
    const _p$51 = (e) => {
      product.val = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "value");
      product.val;
      const _p$52 = "";
      selected.val = _p$52;
      selected.val;
      _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN14remember__viewS1122(_env$2);
      render();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$52, "addEventListener", [_p$50, _p$51]);
    const _p$52 = "#prd-scope";
    const _tmp$53 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$52]);
    const _p$53 = "change";
    const _p$54 = (e) => {
      scope.val = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "value");
      scope.val;
      const _p$55 = "";
      selected.val = _p$55;
      selected.val;
      _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN14remember__viewS1122(_env$2);
      render();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$53, "addEventListener", [_p$53, _p$54]);
    const _p$55 = "#prd-search";
    const _tmp$54 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$55]);
    const _p$56 = "change";
    const _p$57 = (e) => {
      query.val = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(e, "target"), "value");
      query.val;
      const _p$58 = "";
      selected.val = _p$58;
      selected.val;
      _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN14remember__viewS1122(_env$2);
      render();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$54, "addEventListener", [_p$56, _p$57]);
    const _p$58 = "[data-prd-id]";
    const _tmp$55 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelectorAll", [_p$58]);
    const _p$59 = (button) => {
      const _p$60 = "click";
      const _p$61 = () => {
        selected.val = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(button, "dataset"), "prdId");
        selected.val;
        _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN14remember__viewS1122(_env$2);
        render();
        return _M0FP46vectie8moonproj7browser4host5undef();
      };
      return _M0FP46vectie8moonproj7browser4host4call(button, "addEventListener", [_p$60, _p$61]);
    };
    _M0FP46vectie8moonproj7browser4host4call(_tmp$55, "forEach", [_p$59]);
    const _p$60 = "#prd-owner";
    const _p$61 = "#prd-priority";
    const _p$62 = "#prd-work";
    const _p$63 = "#prd-task";
    const _p$64 = "#prd-evidence";
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8sequence([_p$60, _p$61, _p$62, _p$63, _p$64]));
    const _bind$4 = _bind$3.length;
    let _tmp$56 = 0;
    while (true) {
      const _ = _tmp$56;
      if (_ < _bind$4) {
        const id = _bind$3[_];
        const _tmp$57 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [id]);
        const _p$65 = "input";
        const _p$66 = () => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser14prd__workspace13view__session.val, "drafts"), "set", [selected.val, _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN11plan__inputS1123(host)]);
        _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$57, "addEventListener", [_p$65, _p$66]);
        const _tmp$58 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [id]);
        const _p$67 = "change";
        const _p$68 = () => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser14prd__workspace13view__session.val, "drafts"), "set", [selected.val, _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN11plan__inputS1123(host)]);
        _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$58, "addEventListener", [_p$67, _p$68]);
        _tmp$56 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$65 = "#prd-discard";
    const _tmp$57 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$65]);
    const _p$66 = "click";
    const _p$67 = () => {
      _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser14prd__workspace13view__session.val, "drafts"), "delete", [selected.val]);
      render();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$57, "addEventListener", [_p$66, _p$67]);
    const _p$68 = "#prd-save";
    const _tmp$58 = _M0FP46vectie8moonproj7browser4host4call(host, "querySelector", [_p$68]);
    const _p$69 = "click";
    const _p$70 = () => {
      const attempted$2 = _M0FP46vectie8moonproj7browser4host15wrap__exception(() => {
        _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN4saveS1121(_env, _M0FP46vectie8moonproj7browser14prd__workspace10save__plan(store.val, selected.val, _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN11plan__inputS1123(host)));
        _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser14prd__workspace13view__session.val, "drafts"), "delete", [selected.val]);
        const _p$71 = `${_M0FP46vectie8moonproj7browser4host6string(selected.val)} 的计划已保存；验证仍待独立复核。`;
        notice.val = _p$71;
        notice.val;
        const _p$72 = "";
        error_value.val = _p$72;
        error_value.val;
        return _M0FP46vectie8moonproj7browser4host11fallthrough;
      });
      if (attempted$2.$tag === 1) {
        const _Ok = attempted$2;
        const _value = _Ok._0;
        if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
          return _value;
        }
      } else {
        const _Err = attempted$2;
        const _thrown = _Err._0;
        const _p$71 = `保存失败：${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(_thrown, "message"))}。原数据未改动。`;
        error_value.val = _p$71;
        error_value.val;
      }
      render();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$58, "addEventListener", [_p$69, _p$70]);
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  const _p$4 = "moonproj:open-prd";
  const _p$5 = (event) => {
    const requested = _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(event, "detail"), "product");
    const _p$6 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser14prd__workspace11k__products.val, "includes", [requested]));
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$6)) {
      return _M0FP46vectie8moonproj7browser4host5undef();
    }
    product.val = requested;
    product.val;
    const _p$7 = "";
    scope.val = _p$7;
    scope.val;
    const _p$8 = "";
    query.val = _p$8;
    query.val;
    let _tmp$2;
    if (_M0FP46vectie8moonproj7browser4host6truthy(store.val)) {
      const _tmp$3 = _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser14prd__workspace15active__version(store.val), "rows");
      const _p$9 = (row) => {
        const _p$10 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(row, "Product"), product.val);
        return _p$10;
      };
      const _tmp$4 = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$3, "find", [_p$9]);
      const _p$10 = "Requirement ID";
      _tmp$2 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host16optional__lookup(_tmp$4, _p$10), () => {
        const _p$11 = "";
        return _p$11;
      });
    } else {
      const _p$9 = "";
      _tmp$2 = _p$9;
    }
    selected.val = _tmp$2;
    selected.val;
    _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspaceN14remember__viewS1122(_env$2);
    render();
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host16optional__method(host, "addEventListener", [_p$4, _p$5]);
  render();
  return _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser14prd__workspace10initialize(bindings) {
  const _p$2 = _M0FP46vectie8moonproj7browser4host4prop(bindings, "throwValue");
  _M0FP46vectie8moonproj7browser4host7thrower.val = _p$2;
  const _p$3 = "moonproj.prd-workspace.v1";
  _M0FP46vectie8moonproj7browser14prd__workspace15k__storage__key.val = _p$3;
  const _p$4 = "Product";
  const _p$5 = "Requirement ID";
  const _p$6 = "Scope";
  const _p$7 = "Priority";
  const _p$8 = "Requirement title";
  const _p$9 = "Evidence assessment";
  const _p$10 = "Current assessment";
  const _p$11 = "Requirement statement";
  const _p$12 = "Acceptance criteria";
  const _p$13 = "Evidence and sources";
  const _p$14 = "Dependencies";
  _M0FP46vectie8moonproj7browser14prd__workspace10k__headers.val = _M0FP46vectie8moonproj7browser4host8sequence([_p$4, _p$5, _p$6, _p$7, _p$8, _p$9, _p$10, _p$11, _p$12, _p$13, _p$14]);
  const _p$15 = "LunaChip";
  const _p$16 = "LunaFlex";
  const _p$17 = "LunaFlux";
  const _p$18 = "LunaNexa";
  const _p$19 = "LunaRein";
  const _p$20 = "MoonBook";
  const _p$21 = "MoonCast";
  const _p$22 = "MoonChat";
  const _p$23 = "MoonClaw";
  const _p$24 = "MoonDesk";
  const _p$25 = "MoonEdit";
  const _p$26 = "MoonFind";
  const _p$27 = "MoonFish";
  const _p$28 = "MoonFlow";
  const _p$29 = "MoonFort";
  const _p$30 = "MoonGate";
  const _p$31 = "MoonLeaf";
  const _p$32 = "MoonLib";
  const _p$33 = "MoonMold";
  const _p$34 = "MoonMoon";
  const _p$35 = "MoonPoly";
  const _p$36 = "MoonProj";
  const _p$37 = "MoonRobo";
  const _p$38 = "MoonStat";
  const _p$39 = "MoonTown";
  const _p$40 = "MoonVis";
  _M0FP46vectie8moonproj7browser14prd__workspace11k__products.val = _M0FP46vectie8moonproj7browser4host8sequence([_p$15, _p$16, _p$17, _p$18, _p$19, _p$20, _p$21, _p$22, _p$23, _p$24, _p$25, _p$26, _p$27, _p$28, _p$29, _p$30, _p$31, _p$32, _p$33, _p$34, _p$35, _p$36, _p$37, _p$38, _p$39, _p$40]);
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
  const _p$41 = "baseline";
  const _p$42 = "roadmap";
  const _p$43 = "quality";
  const _p$44 = "retirement";
  _M0FP46vectie8moonproj7browser14prd__workspace9k__scopes.val = _M0FP46vectie8moonproj7browser4host4make(_tmp$2, [_M0FP46vectie8moonproj7browser4host8sequence([_p$41, _p$42, _p$43, _p$44])]);
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("Set");
  const _p$45 = "Proposed";
  const _p$46 = "Source documented";
  const _p$47 = "Partial";
  const _p$48 = "Verified contract";
  const _p$49 = "Blocked";
  const _p$50 = "Verified local";
  const _p$51 = "Unknown";
  _M0FP46vectie8moonproj7browser14prd__workspace14k__assessments.val = _M0FP46vectie8moonproj7browser4host4make(_tmp$3, [_M0FP46vectie8moonproj7browser4host8sequence([_p$45, _p$46, _p$47, _p$48, _p$49, _p$50, _p$51])]);
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
  const _p$52 = "^[0-9a-f]{64}$";
  const _p$53 = "";
  _M0FP46vectie8moonproj7browser14prd__workspace9k__digest.val = _M0FP46vectie8moonproj7browser4host4make(_tmp$4, [_p$52, _p$53]);
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
  const _p$54 = "^[A-Za-z0-9][A-Za-z0-9_. -]{0,79}$";
  const _p$55 = "";
  _M0FP46vectie8moonproj7browser14prd__workspace17k__version__label.val = _M0FP46vectie8moonproj7browser4host4make(_tmp$5, [_p$54, _p$55]);
  const _tmp$6 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
  const _p$56 = "^OPC-TASK-[A-Za-z0-9-]{1,100}$";
  const _p$57 = "";
  _M0FP46vectie8moonproj7browser14prd__workspace11k__task__id.val = _M0FP46vectie8moonproj7browser4host4make(_tmp$6, [_p$56, _p$57]);
  const _p$58 = "owner";
  const _p$59 = "priority";
  const _p$60 = "plannedWork";
  const _p$61 = "taskRef";
  const _p$62 = "proposedEvidence";
  const _p$63 = "sourceFingerprint";
  _M0FP46vectie8moonproj7browser14prd__workspace15k__plan__fields.val = _M0FP46vectie8moonproj7browser4host8sequence([_p$58, _p$59, _p$60, _p$61, _p$62, _p$63]);
  const _p$64 = (value) => {
    const _p$65 = !_M0FP46vectie8moonproj7browser4host4same(value, _M0FP46vectie8moonproj7browser4host6absent);
    return _M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_p$65, () => {
      const _p$66 = _M0FP46vectie8moonproj7browser4host10type__name(value);
      const _p$67 = "object";
      const _p$68 = _M0FP46vectie8moonproj7browser4host4same(_p$66, _p$67);
      return _p$68;
    }), () => {
      const _p$66 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Array"), "isArray", [value]));
      return _p$66;
    }), () => {
      const _p$66 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "getPrototypeOf", [value]), _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "prototype"));
      return _p$66;
    });
  };
  _M0FP46vectie8moonproj7browser14prd__workspace13plain__object.val = _p$64;
  const _p$65 = (value, keys) => {
    const _p$66 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "keys", [value]), "length"), _M0FP46vectie8moonproj7browser4host4prop(keys, "length"));
    return _M0FP46vectie8moonproj7browser4host11then__value(_p$66, () => {
      const _p$67 = (key) => _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Object"), "hasOwn", [value, key]);
      return _M0FP46vectie8moonproj7browser4host4call(keys, "every", [_p$67]);
    });
  };
  _M0FP46vectie8moonproj7browser14prd__workspace11exact__keys.val = _p$65;
  const _p$66 = (a, b) => {
    const _p$67 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(a, "length"), _M0FP46vectie8moonproj7browser4host4prop(b, "length"));
    return _M0FP46vectie8moonproj7browser4host11then__value(_p$67, () => {
      const _p$68 = (row, i) => {
        const _p$69 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser14prd__workspace16row__fingerprint(row), _M0FP46vectie8moonproj7browser14prd__workspace16row__fingerprint(_M0FP46vectie8moonproj7browser4host6lookup(b, i)));
        return _p$69;
      };
      return _M0FP46vectie8moonproj7browser4host4call(a, "every", [_p$68]);
    });
  };
  _M0FP46vectie8moonproj7browser14prd__workspace10same__rows.val = _p$66;
  const _p$67 = (a, b) => {
    const _tmp$7 = _M0FP46vectie8moonproj7browser14prd__workspace15k__plan__fields.val;
    const _p$68 = (key) => {
      const _p$69 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host6lookup(a, key), _M0FP46vectie8moonproj7browser4host6lookup(b, key));
      return _p$69;
    };
    return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "every", [_p$68]);
  };
  _M0FP46vectie8moonproj7browser14prd__workspace10same__plan.val = _p$67;
  const _p$68 = (x) => {
    const _tmp$7 = _M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser4host13global__value("String"), [_M0FP46vectie8moonproj7browser4host8coalesce(x, () => {
      const _p$69 = "";
      return _p$69;
    })]);
    const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
    const _p$69 = "[&<>\"']";
    const _p$70 = "g";
    const _tmp$9 = _M0FP46vectie8moonproj7browser4host4make(_tmp$8, [_p$69, _p$70]);
    const _p$71 = (c) => {
      const _p$72 = "&amp;";
      const _tmp$10 = { _0: "&", _1: _p$72 };
      const _p$73 = "&lt;";
      const _tmp$11 = { _0: "<", _1: _p$73 };
      const _p$74 = "&gt;";
      const _tmp$12 = { _0: ">", _1: _p$74 };
      const _p$75 = "&quot;";
      const _tmp$13 = { _0: "\"", _1: _p$75 };
      const _p$76 = "&#39;";
      return _M0FP46vectie8moonproj7browser4host6lookup(_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, _tmp$12, _tmp$13, { _0: "'", _1: _p$76 }], 5)), c);
    };
    return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "replace", [_tmp$9, _p$71]);
  };
  _M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val = _p$68;
  const _p$69 = (options, current_value) => {
    const _p$70 = (x) => {
      const _tmp$7 = _M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [x]));
      let _tmp$8;
      const _p$71 = _M0FP46vectie8moonproj7browser4host4same(x, current_value);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$71)) {
        const _p$72 = "selected";
        _tmp$8 = _p$72;
      } else {
        const _p$72 = "";
        _tmp$8 = _p$72;
      }
      const _p$72 = `<option value=\"${_tmp$7}\" ${_M0FP46vectie8moonproj7browser4host6string(_tmp$8)}>${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host6invoke(_M0FP46vectie8moonproj7browser14prd__workspace12escape__html.val, [_M0FP46vectie8moonproj7browser4host8fallback(x, () => {
        const _p$73 = "All";
        return _p$73;
      })]))}</option>`;
      return _p$72;
    };
    const _tmp$7 = _M0FP46vectie8moonproj7browser4host4call(options, "map", [_p$70]);
    const _p$71 = "";
    return _M0FP46vectie8moonproj7browser4host4call(_tmp$7, "join", [_p$71]);
  };
  _M0FP46vectie8moonproj7browser14prd__workspace8selector.val = _p$69;
  const _p$70 = "MoonProj";
  const _tmp$7 = { _0: "product", _1: _p$70 };
  const _p$71 = "";
  const _tmp$8 = { _0: "scope", _1: _p$71 };
  const _p$72 = "";
  const _tmp$9 = { _0: "query", _1: _p$72 };
  const _p$73 = "MOONPROJ-B01";
  _M0FP46vectie8moonproj7browser14prd__workspace13view__session.val = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, _tmp$9, { _0: "selected", _1: _p$73 }, { _0: "drafts", _1: _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Map"), []) }], 5));
  const _p$74 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host13global__value("document"));
  const _p$75 = "undefined";
  const _p$76 = !_M0FP46vectie8moonproj7browser4host4same(_p$74, _p$75);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$76)) {
    const mounted = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host6absent);
    const _p$77 = () => {
      const _tmp$10 = _M0FP46vectie8moonproj7browser4host13global__value("document");
      const _p$78 = "prd-workspace";
      const host = _M0FP46vectie8moonproj7browser4host4call(_tmp$10, "getElementById", [_p$78]);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(host, () => {
        const _p$79 = !_M0FP46vectie8moonproj7browser4host4same(host, mounted.val);
        return _p$79;
      }))) {
        mounted.val = host;
        mounted.val;
        _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspace(host, _M0FP46vectie8moonproj7browser4host5undef());
      }
      const _p$79 = !_M0FP46vectie8moonproj7browser4host6truthy(host);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$79)) {
        mounted.val = _M0FP46vectie8moonproj7browser4host6absent;
        mounted.val;
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    const observe = _p$77;
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("MutationObserver"), [observe]), "observe", [_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("document"), "documentElement"), _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "childList", _1: true }, { _0: "subtree", _1: true }], 2))]);
    const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("document"), "readyState");
    const _p$78 = "loading";
    const _p$79 = _M0FP46vectie8moonproj7browser4host4same(_tmp$10, _p$78);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$79)) {
      const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("document");
      const _p$80 = "DOMContentLoaded";
      _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "addEventListener", [_p$80, observe]);
    } else {
      _M0FP46vectie8moonproj7browser4host6invoke(observe, []);
    }
  }
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "HEADERS", _1: _M0FP46vectie8moonproj7browser14prd__workspace10k__headers.val }, { _0: "PRODUCTS", _1: _M0FP46vectie8moonproj7browser14prd__workspace11k__products.val }, { _0: "parseCsv", _1: _M0FP46vectie8moonproj7browser14prd__workspace10parse__csv }, { _0: "emptyWorkspace", _1: _M0FP46vectie8moonproj7browser14prd__workspace16empty__workspace }, { _0: "validateWorkspace", _1: _M0FP46vectie8moonproj7browser14prd__workspace19validate__workspace }, { _0: "validWorkspace", _1: _M0FP46vectie8moonproj7browser14prd__workspace16valid__workspace }, { _0: "activeVersion", _1: _M0FP46vectie8moonproj7browser14prd__workspace15active__version }, { _0: "latestVersion", _1: _M0FP46vectie8moonproj7browser14prd__workspace15latest__version }, { _0: "rowFingerprint", _1: _M0FP46vectie8moonproj7browser14prd__workspace16row__fingerprint }, { _0: "previewImport", _1: _M0FP46vectie8moonproj7browser14prd__workspace15preview__import }, { _0: "commitImport", _1: _M0FP46vectie8moonproj7browser14prd__workspace14commit__import }, { _0: "savePlan", _1: _M0FP46vectie8moonproj7browser14prd__workspace10save__plan }, { _0: "totals", _1: _M0FP46vectie8moonproj7browser14prd__workspace6totals }, { _0: "createBackup", _1: _M0FP46vectie8moonproj7browser14prd__workspace14create__backup }, { _0: "parseBackup", _1: _M0FP46vectie8moonproj7browser14prd__workspace13parse__backup }, { _0: "previewRestore", _1: _M0FP46vectie8moonproj7browser14prd__workspace16preview__restore }, { _0: "commitRestore", _1: _M0FP46vectie8moonproj7browser14prd__workspace15commit__restore }, { _0: "persistWorkspace", _1: _M0FP46vectie8moonproj7browser14prd__workspace18persist__workspace }, { _0: "mountWorkspace", _1: _M0FP46vectie8moonproj7browser14prd__workspace16mount__workspace }], 19));
}
export const {HEADERS,PRODUCTS,parseCsv,emptyWorkspace,validateWorkspace,validWorkspace,activeVersion,latestVersion,rowFingerprint,previewImport,commitImport,savePlan,totals,createBackup,parseBackup,previewRestore,commitRestore,persistWorkspace,mountWorkspace}=_M0FP46vectie8moonproj7browser14prd__workspace10initialize({meta:import.meta,throwValue(error){throw error}});
