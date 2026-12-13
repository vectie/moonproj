// Generated from browser/company_workspace by moon run scripts/build_platform.mbtx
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
function _M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS2438State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS2438State__0.prototype.$tag = 0;
function _M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS2438State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS2438State__1.prototype.$tag = 1;
function _M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS2398State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS2398State__0.prototype.$tag = 0;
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
var _M0FP46vectie8moonproj7browser18company__workspace12launch__rect = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser4host11fallthrough = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
var _M0FP46vectie8moonproj7browser18company__workspace6k__svg = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FP46vectie8moonproj7browser18company__workspace9scheduled = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP46vectie8moonproj7browser4host5undef());
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS412 = 1;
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
function _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS848(_state) {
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS848(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_cont_param));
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
        const _bind$4 = _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS848(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_cont_param));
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
      return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS848(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS1868State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGORPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP46vectie8moonproj7browser4host11wrap__asyncN16_2aasync__driverS848(new _M0DTP46vectie8moonproj7browser4host51_24vectie_2fmoonproj_2fbrowser_2fhost_2ewrap__asyncL5StateS18612_2atry_2f146(_err));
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
      const element_1500 = _bind$3[_];
      const key = _M0FP46vectie8moonproj7browser4host3opt(element_1500, "0");
      const value = _M0FP46vectie8moonproj7browser4host3opt(element_1500, "1");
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
function _M0FP46vectie8moonproj7browser18company__workspace11draw__wires(root, state) {
  const _p$2 = ".flow-board";
  const board = _M0FP46vectie8moonproj7browser4host4call(root, "querySelector", [_p$2]);
  const _p$3 = ".flow-wires";
  const host = _M0FP46vectie8moonproj7browser4host4call(root, "querySelector", [_p$3]);
  const _p$4 = !_M0FP46vectie8moonproj7browser4host6truthy(board);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_p$4, () => {
    const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(host);
    return _p$5;
  }), () => {
    const _p$5 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4call(board, "getClientRects", []), "length"));
    return _p$5;
  }))) {
    return _M0FP46vectie8moonproj7browser4host5undef();
  }
  const box = _M0FP46vectie8moonproj7browser4host4call(board, "getBoundingClientRect", []);
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
  const _p$5 = ".flow-job";
  const _p$6 = _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "from", [_M0FP46vectie8moonproj7browser4host4call(board, "querySelectorAll", [_p$5])]);
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$6]));
  const _p$7 = (node) => {
    const _tmp$4 = { _0: "node", _1: node };
    const _tmp$5 = { _0: "rect", _1: _M0FP46vectie8moonproj7browser4host4call(node, "getBoundingClientRect", []) };
    const _tmp$6 = { _0: "id", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(node, "dataset"), "jobId") };
    const _tmp$7 = { _0: "parent", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(node, "dataset"), "parent") };
    const _tmp$8 = { _0: "receipt", _1: _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(node, "dataset"), "receipt") };
    const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(node, "dataset"), "stageSpotlight");
    const _p$8 = "true";
    const _p$9 = _M0FP46vectie8moonproj7browser4host4same(_tmp$9, _p$8);
    return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, { _0: "spotlight", _1: _p$9 }], 6));
  };
  const jobs = _M0FP46vectie8moonproj7browser4host4call(_tmp$3, "map", [_p$7]);
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host13global__value("Map");
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
  const _p$8 = ".flow-goal";
  const _p$9 = _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "from", [_M0FP46vectie8moonproj7browser4host4call(board, "querySelectorAll", [_p$8])]);
  const _tmp$6 = _M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$9]));
  const _p$10 = (node) => _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(node, "dataset"), "goalId"), _M0FP46vectie8moonproj7browser4host4call(node, "getBoundingClientRect", [])]);
  const goals = _M0FP46vectie8moonproj7browser4host4make(_tmp$4, [_M0FP46vectie8moonproj7browser4host4call(_tmp$6, "map", [_p$10])]);
  const active_id = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(state, "hoveredJob"), () => {
    const _p$11 = (j) => _M0FP46vectie8moonproj7browser4host4prop(j, "spotlight");
    return _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4call(jobs, "find", [_p$11]), "id");
  }), () => {
    const _p$11 = "";
    return _p$11;
  });
  const _p$11 = (job) => {
    const goal = _M0FP46vectie8moonproj7browser4host4call(goals, "get", [_M0FP46vectie8moonproj7browser4host4prop(job, "parent")]);
    const _p$12 = !_M0FP46vectie8moonproj7browser4host6truthy(goal);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$12)) {
      return _M0FP46vectie8moonproj7browser4host8sequence([]);
    }
    const _p$13 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(box, "width")) < 650;
    const narrow = _p$13;
    const _p$14 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host6truthy(narrow) ? _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(job, "rect"), "left") : _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(job, "rect"), "right")) - _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(box, "left"));
    const x1 = _p$14;
    const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(job, "rect"), "top");
    const _p$15 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(job, "rect"), "height")) / 2;
    const _p$16 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host7combine(_tmp$7, _p$15)) - _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(box, "top"));
    const y1 = _p$16;
    const _p$17 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(goal, "left")) - _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(box, "left"));
    const x2 = _p$17;
    const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(goal, "top");
    const _p$18 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(goal, "height")) / 2;
    const _p$19 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host7combine(_tmp$8, _p$18)) - _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4prop(box, "top"));
    const y2 = _p$19;
    let middle;
    if (_M0FP46vectie8moonproj7browser4host6truthy(narrow)) {
      const _p$20 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host13global__value("Math"), "min", [x1, x2])) - 18;
      middle = _p$20;
    } else {
      const _p$20 = _M0FP46vectie8moonproj7browser4host6number(_M0FP46vectie8moonproj7browser4host7combine(x1, x2)) / 2;
      middle = _p$20;
    }
    const _p$20 = !_M0FP46vectie8moonproj7browser4host6truthy(active_id);
    const focused = _M0FP46vectie8moonproj7browser4host8fallback(_p$20, () => {
      const _p$21 = _M0FP46vectie8moonproj7browser4host4same(active_id, _M0FP46vectie8moonproj7browser4host4prop(job, "id"));
      return _p$21;
    });
    const _p$21 = _M0FP46vectie8moonproj7browser4host4same(active_id, _M0FP46vectie8moonproj7browser4host4prop(job, "id"));
    const emphasized = _p$21;
    const _tmp$9 = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$10 = { _0: "focused", _1: focused };
    const _tmp$11 = { _0: "emphasized", _1: emphasized };
    const _p$22 = `M ${_M0FP46vectie8moonproj7browser4host6string(x1)} ${_M0FP46vectie8moonproj7browser4host6string(y1)} C ${_M0FP46vectie8moonproj7browser4host6string(middle)} ${_M0FP46vectie8moonproj7browser4host6string(y1)}, ${_M0FP46vectie8moonproj7browser4host6string(middle)} ${_M0FP46vectie8moonproj7browser4host6string(y2)}, ${_M0FP46vectie8moonproj7browser4host6string(x2)} ${_M0FP46vectie8moonproj7browser4host6string(y2)}`;
    return _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host5merge([_tmp$9, job, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, { _0: "path", _1: _p$22 }], 3))])]);
  };
  const lines = _M0FP46vectie8moonproj7browser4host4call(jobs, "flatMap", [_p$11]);
  const changed = _M0FP46vectie8moonproj7browser18company__workspace23new__delivery__receipts(_M0FP46vectie8moonproj7browser4host4prop(state, "receipts"), jobs);
  const _tmp$7 = _M0FP46vectie8moonproj7browser4host13global__value("Map");
  const _p$12 = (job) => _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host4prop(job, "id"), _M0FP46vectie8moonproj7browser4host4prop(job, "receipt")]);
  _M0FP46vectie8moonproj7browser4host3put(state, "receipts", _M0FP46vectie8moonproj7browser4host4make(_tmp$7, [_M0FP46vectie8moonproj7browser4host4call(jobs, "map", [_p$12])]));
  const _p$13 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser18company__workspace7reduced(root));
  const live_motion = _p$13;
  const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("JSON");
  const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(box, "width");
  const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(box, "height");
  const _p$14 = (line) => _M0FP46vectie8moonproj7browser4host8sequence([_M0FP46vectie8moonproj7browser4host4prop(line, "path"), _M0FP46vectie8moonproj7browser4host4prop(line, "receipt")]);
  const signature = _M0FP46vectie8moonproj7browser4host4call(_tmp$8, "stringify", [_M0FP46vectie8moonproj7browser4host8sequence([_tmp$9, _tmp$10, active_id, live_motion, _M0FP46vectie8moonproj7browser4host4call(lines, "map", [_p$14])])]);
  const _p$15 = !_M0FP46vectie8moonproj7browser4host4same(signature, _M0FP46vectie8moonproj7browser4host4prop(state, "wires"));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$15, () => {
    const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(host, "shadowRoot");
    const _p$16 = "svg";
    const _p$17 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host16optional__method(_tmp$11, "querySelector", [_p$16]));
    return _p$17;
  }))) {
    _M0FP46vectie8moonproj7browser4host3put(state, "wires", signature);
    const shadow = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(host, "shadowRoot"), () => {
      const _p$16 = "open";
      return _M0FP46vectie8moonproj7browser4host4call(host, "attachShadow", [_M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "mode", _1: _p$16 }], 1))]);
    });
    const _p$16 = "svg";
    const _p$17 = "100%";
    const _tmp$11 = { _0: "width", _1: _p$17 };
    const _p$18 = "100%";
    const _tmp$12 = { _0: "height", _1: _p$18 };
    const _p$19 = `0 0 ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(box, "width"))} ${_M0FP46vectie8moonproj7browser4host6string(_M0FP46vectie8moonproj7browser4host4prop(box, "height"))}`;
    const _tmp$13 = { _0: "viewBox", _1: _p$19 };
    const _p$20 = "true";
    const canvas = _M0FP46vectie8moonproj7browser18company__workspace3svg(_p$16, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, _tmp$12, _tmp$13, { _0: "aria-hidden", _1: _p$20 }], 4)));
    const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(canvas, "style");
    const _p$21 = "position:absolute;inset:0;overflow:visible;pointer-events:none;color:var(--ink-muted)";
    _M0FP46vectie8moonproj7browser4host3put(_tmp$14, "cssText", _p$21);
    const _p$22 = "defs";
    const defs = _M0FP46vectie8moonproj7browser18company__workspace3svg(_p$22, _M0FP46vectie8moonproj7browser4host5undef());
    const _tmp$15 = _M0FP46vectie8moonproj7browser4host13global__value("document");
    const _tmp$16 = _M0FP46vectie8moonproj7browser18company__workspace6k__svg.val;
    const _p$23 = "style";
    const style_el = _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "createElementNS", [_tmp$16, _p$23]);
    const _p$24 = "@keyframes opc-wire-flow{to{stroke-dashoffset:-18}}.wire-path{transition:opacity 160ms ease,stroke-width 160ms ease}.wire-flowing{animation:opc-wire-flow 1.1s linear infinite}";
    _M0FP46vectie8moonproj7browser4host3put(style_el, "textContent", _p$24);
    _M0FP46vectie8moonproj7browser4host4call(defs, "append", [style_el]);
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
        let _tmp$33;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host4prop(line, "emphasized"), () => live_motion), () => {
          const _p$39 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(line, "receipt"));
          return _p$39;
        }))) {
          const _p$39 = "wire-path wire-flowing";
          _tmp$33 = _p$39;
        } else {
          const _p$39 = "wire-path";
          _tmp$33 = _p$39;
        }
        const _tmp$34 = { _0: "class", _1: _tmp$33 };
        const _p$39 = "none";
        const _tmp$35 = { _0: "fill", _1: _p$39 };
        let _tmp$36;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(line, "emphasized"))) {
          const _p$40 = "var(--accent)";
          _tmp$36 = _p$40;
        } else {
          const _p$40 = "currentColor";
          _tmp$36 = _p$40;
        }
        const _tmp$37 = { _0: "stroke", _1: _tmp$36 };
        const _tmp$38 = { _0: "stroke-width", _1: _M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(line, "emphasized")) ? 2.1 : 1.4 };
        const _tmp$39 = { _0: "opacity", _1: _M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(line, "focused")) ? 1 : 0.28 };
        let _tmp$40;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(line, "receipt"))) {
          const _p$40 = "";
          _tmp$40 = _p$40;
        } else {
          const _p$40 = "4 5";
          _tmp$40 = _p$40;
        }
        const _tmp$41 = { _0: "stroke-dasharray", _1: _tmp$40 };
        let _tmp$42;
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(line, "emphasized"))) {
          const _p$40 = "url(#job-contribution-arrow-active)";
          _tmp$42 = _p$40;
        } else {
          const _p$40 = "url(#job-contribution-arrow)";
          _tmp$42 = _p$40;
        }
        const attrs = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$32, _tmp$34, _tmp$35, _tmp$37, _tmp$38, _tmp$39, _tmp$41, { _0: "marker-end", _1: _tmp$42 }], 8));
        const _p$40 = "path";
        _M0FP46vectie8moonproj7browser4host4call(canvas, "append", [_M0FP46vectie8moonproj7browser18company__workspace3svg(_p$40, attrs)]);
        _tmp$31 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP46vectie8moonproj7browser4host4call(shadow, "replaceChildren", [canvas]);
  }
  if (_M0FP46vectie8moonproj7browser4host6truthy(live_motion)) {
    const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(host, "shadowRoot");
    const _p$16 = "svg";
    const canvas = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$11, "querySelector", [_p$16]);
    const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(changed, "slice", [0, 2]));
    const _bind$4 = _bind$3.length;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$4) {
        const job = _bind$3[_];
        _L: {
          const _p$17 = (line) => {
            const _p$18 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(line, "id"), _M0FP46vectie8moonproj7browser4host4prop(job, "id"));
            return _p$18;
          };
          const line = _M0FP46vectie8moonproj7browser4host4call(lines, "find", [_p$17]);
          const _p$18 = !_M0FP46vectie8moonproj7browser4host6truthy(canvas);
          if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$18, () => {
            const _p$19 = !_M0FP46vectie8moonproj7browser4host6truthy(line);
            return _p$19;
          }))) {
            break _L;
          }
          const _p$19 = "circle";
          const _tmp$13 = { _0: "r", _1: 4 };
          const _p$20 = "var(--accent)";
          const _tmp$14 = { _0: "fill", _1: _p$20 };
          const _p$21 = "true";
          const dot = _M0FP46vectie8moonproj7browser18company__workspace3svg(_p$19, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$14, { _0: "data-transfer", _1: _p$21 }], 3)));
          const _p$22 = "animateMotion";
          const _tmp$15 = { _0: "path", _1: _M0FP46vectie8moonproj7browser4host4prop(line, "path") };
          const _p$23 = "900ms";
          const _tmp$16 = { _0: "dur", _1: _p$23 };
          const _tmp$17 = { _0: "repeatCount", _1: 1 };
          const _p$24 = "freeze";
          const motion = _M0FP46vectie8moonproj7browser18company__workspace3svg(_p$22, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$16, _tmp$17, { _0: "fill", _1: _p$24 }], 4)));
          _M0FP46vectie8moonproj7browser4host4call(dot, "append", [motion]);
          _M0FP46vectie8moonproj7browser4host4call(canvas, "append", [dot]);
          _M0FP46vectie8moonproj7browser4host16optional__method(motion, "beginElement", []);
          const _tmp$18 = _M0FP46vectie8moonproj7browser4host13global__value("setTimeout");
          const _p$25 = () => _M0FP46vectie8moonproj7browser4host4call(dot, "remove", []);
          _M0FP46vectie8moonproj7browser4host6invoke(_tmp$18, [_p$25, 1000]);
          break _L;
        }
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser18company__workspace18ensure__moon__deskN16_2aasync__driverS956(_state) {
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
function _M0FP46vectie8moonproj7browser18company__workspace18ensure__moon__deskN16_2aasync__driverS957(_state) {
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
          const _bind$4 = _M0FP46vectie8moonproj7browser18company__workspace18ensure__moon__deskN16_2aasync__driverS957(new _M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS2438State__0(_cont_param$2, state, _cont_param));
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
        _tmp$2 = new _M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS2438State__0(_payload, state, _cont_param);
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
          const _bind$9 = _M0FP46vectie8moonproj7browser18company__workspace18ensure__moon__deskN16_2aasync__driverS957(new _M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS2438State__1(_cont_param, state, _cont$2, _err_cont$2));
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
        return _M0FP46vectie8moonproj7browser18company__workspace18ensure__moon__deskN16_2aasync__driverS957(new _M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS2438State__1(_payload, state, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$8 = _M0FP46vectie8moonproj7browser18company__workspace18ensure__moon__deskN16_2aasync__driverS956(new _M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS2398State__0(_cont_param, state));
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
      return _M0FP46vectie8moonproj7browser18company__workspace18ensure__moon__deskN16_2aasync__driverS956(new _M0DTP46vectie8moonproj7browser18company__workspace72_24vectie_2fmoonproj_2fbrowser_2fcompany__workspace_2eensure__moon__deskL5StateS2398State__0(_payload, state));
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
    const _tmp$5 = { _0: "receipts", _1: _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("Map"), []) };
    const _p$5 = "";
    const _tmp$6 = { _0: "wires", _1: _p$5 };
    const _p$6 = "";
    const _tmp$7 = { _0: "lastJob", _1: _p$6 };
    const _p$7 = "";
    state.val = _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, { _0: "hoveredJob", _1: _p$7 }], 6));
    state.val;
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser18company__workspace8sessions.val, "set", [root, state.val]);
    const attempted = _M0FP46vectie8moonproj7browser4host15wrap__exception(() => {
      const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(root, "dataset");
      let _tmp$9;
      const _tmp$10 = _M0FP46vectie8moonproj7browser4host13global__value("localStorage");
      const _p$8 = "moonproj.workspace.motion";
      const _tmp$11 = _M0FP46vectie8moonproj7browser4host4call(_tmp$10, "getItem", [_p$8]);
      const _p$9 = "paused";
      const _p$10 = _M0FP46vectie8moonproj7browser4host4same(_tmp$11, _p$9);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$10)) {
        const _p$11 = "paused";
        _tmp$9 = _p$11;
      } else {
        const _p$11 = "enabled";
        _tmp$9 = _p$11;
      }
      _M0FP46vectie8moonproj7browser4host3put(_tmp$8, "motion", _tmp$9);
      return _M0FP46vectie8moonproj7browser4host11fallthrough;
    });
    if (attempted.$tag === 1) {
      const _Ok = attempted;
      const _value = _Ok._0;
      if (!_M0FP46vectie8moonproj7browser4host4same(_value, _M0FP46vectie8moonproj7browser4host11fallthrough)) {
        return _value;
      }
    } else {
      const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(root, "dataset");
      const _p$8 = "enabled";
      _M0FP46vectie8moonproj7browser4host3put(_tmp$8, "motion", _p$8);
    }
    const observer = _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("ResizeObserver"), [_M0FP46vectie8moonproj7browser18company__workspace8schedule]);
    _M0FP46vectie8moonproj7browser4host4call(observer, "observe", [root]);
    _M0FP46vectie8moonproj7browser4host3put(state.val, "observer", observer);
    const _p$8 = (job_id) => {
      const _p$9 = _M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(state.val, "hoveredJob"), job_id);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$9)) {
        return _M0FP46vectie8moonproj7browser4host5undef();
      }
      _M0FP46vectie8moonproj7browser4host3put(state.val, "hoveredJob", job_id);
      _M0FP46vectie8moonproj7browser18company__workspace8schedule();
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    const update_hover = _p$8;
    const _p$9 = "pointerover";
    const _p$10 = (event) => {
      const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
      const _p$11 = ".flow-job";
      const card = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$8, "closest", [_p$11]);
      if (_M0FP46vectie8moonproj7browser4host6truthy(card)) {
        _M0FP46vectie8moonproj7browser4host6invoke(update_hover, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(card, "dataset"), "jobId"), () => {
          const _p$12 = "";
          return _p$12;
        })]);
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host4call(root, "addEventListener", [_p$9, _p$10]);
    const _p$11 = "pointerout";
    const _p$12 = (event) => {
      const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
      const _p$13 = ".flow-job";
      const card = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$8, "closest", [_p$13]);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(card, () => {
        const _p$14 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(card, "contains", [_M0FP46vectie8moonproj7browser4host4prop(event, "relatedTarget")]));
        return _p$14;
      }))) {
        const _p$14 = "";
        _M0FP46vectie8moonproj7browser4host6invoke(update_hover, [_p$14]);
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host4call(root, "addEventListener", [_p$11, _p$12]);
    const _p$13 = "focusin";
    const _p$14 = (event) => {
      const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
      const _p$15 = ".flow-job";
      const card = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$8, "closest", [_p$15]);
      if (_M0FP46vectie8moonproj7browser4host6truthy(card)) {
        _M0FP46vectie8moonproj7browser4host6invoke(update_hover, [_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(card, "dataset"), "jobId"), () => {
          const _p$16 = "";
          return _p$16;
        })]);
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host4call(root, "addEventListener", [_p$13, _p$14]);
    const _p$15 = "focusout";
    const _p$16 = (event) => {
      const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
      const _p$17 = ".flow-job";
      const card = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$8, "closest", [_p$17]);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(card, () => {
        const _p$18 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(card, "contains", [_M0FP46vectie8moonproj7browser4host4prop(event, "relatedTarget")]));
        return _p$18;
      }))) {
        const _p$18 = "";
        _M0FP46vectie8moonproj7browser4host6invoke(update_hover, [_p$18]);
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    };
    _M0FP46vectie8moonproj7browser4host4call(root, "addEventListener", [_p$15, _p$16]);
    const _p$17 = "click";
    const _p$18 = (event) => {
      const _tmp$8 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
      const _p$19 = "[data-workspace-source-link]";
      const ext_link = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$8, "closest", [_p$19]);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_M0FP46vectie8moonproj7browser4host11then__value(ext_link, () => _M0FP46vectie8moonproj7browser4host4prop(ext_link, "href")), () => {
        const _p$20 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("window"), "lepusa"), "invoke"));
        const _p$21 = "function";
        const _p$22 = _M0FP46vectie8moonproj7browser4host4same(_p$20, _p$21);
        return _p$22;
      }))) {
        _M0FP46vectie8moonproj7browser4host4call(event, "preventDefault", []);
        const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("window"), "lepusa");
        const _p$20 = "opener.openUrl";
        const _tmp$10 = _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "invoke", [_p$20, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "url", _1: _M0FP46vectie8moonproj7browser4host4prop(ext_link, "href") }], 1))]);
        const _p$21 = () => {
          const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("window");
          const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(ext_link, "href");
          const _p$22 = "_blank";
          const _p$23 = "noopener,noreferrer";
          _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "open", [_tmp$12, _p$22, _p$23]);
          return _M0FP46vectie8moonproj7browser4host5undef();
        };
        _M0FP46vectie8moonproj7browser4host4call(_tmp$10, "catch", [_p$21]);
        _M0FP46vectie8moonproj7browser4host5undef();
        return _M0FP46vectie8moonproj7browser4host5undef();
      }
      const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
      const _p$20 = ".workspace-tools button";
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$9, "closest", [_p$20]))) {
        const _p$21 = ".workspace-tools";
        const _tmp$10 = _M0FP46vectie8moonproj7browser4host4call(root, "querySelector", [_p$21]);
        const _p$22 = "open";
        _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$10, "removeAttribute", [_p$22]);
      }
      const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
      const _p$21 = "[data-workspace-motion-toggle]";
      if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(_tmp$10, "closest", [_p$21]))) {
        const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "motion");
        const _p$22 = "paused";
        const _p$23 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$11, _p$22);
        const paused = _p$23;
        const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(root, "dataset");
        let _tmp$13;
        if (_M0FP46vectie8moonproj7browser4host6truthy(paused)) {
          const _p$24 = "paused";
          _tmp$13 = _p$24;
        } else {
          const _p$24 = "enabled";
          _tmp$13 = _p$24;
        }
        _M0FP46vectie8moonproj7browser4host3put(_tmp$12, "motion", _tmp$13);
        const attempted$2 = _M0FP46vectie8moonproj7browser4host15wrap__exception(() => {
          const _tmp$14 = _M0FP46vectie8moonproj7browser4host13global__value("localStorage");
          const _p$24 = "moonproj.workspace.motion";
          _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "setItem", [_p$24, _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "motion")]);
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
          const _p$24 = ".flow-wires";
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4call(root, "querySelector", [_p$24]), "shadowRoot");
          const _p$25 = "[data-transfer]";
          const _bind$5 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host16optional__method(_tmp$15, "querySelectorAll", [_p$25]), () => _M0FP46vectie8moonproj7browser4host8sequence([])));
          const _bind$6 = _bind$5.length;
          let _tmp$16 = 0;
          while (true) {
            const _ = _tmp$16;
            if (_ < _bind$6) {
              const dot = _bind$5[_];
              _M0FP46vectie8moonproj7browser4host4call(dot, "remove", []);
              _tmp$16 = _ + 1 | 0;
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
    _M0FP46vectie8moonproj7browser4host4call(root, "addEventListener", [_p$17, _p$18]);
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
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state.val, "receipts"), "clear", []);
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
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4call(root, "querySelector", [_p$9]), "shadowRoot");
    const _p$10 = "[data-transfer]";
    const _bind$5 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host16optional__method(_tmp$5, "querySelectorAll", [_p$10]), () => _M0FP46vectie8moonproj7browser4host8sequence([])));
    const _bind$6 = _bind$5.length;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$6) {
        const dot = _bind$5[_];
        _M0FP46vectie8moonproj7browser4host4call(dot, "remove", []);
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  _M0FP46vectie8moonproj7browser18company__workspace10app__views(root, state.val);
  _M0FP46vectie8moonproj7browser18company__workspace20sync__tab__indicator(root);
  const _p$9 = "[data-live-motion]";
  const _bind$3 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(root, "querySelectorAll", [_p$9]));
  const _bind$4 = _bind$3.length;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$4) {
      const node = _bind$3[_];
      const _p$10 = "data-live-motion";
      _M0FP46vectie8moonproj7browser4host4call(node, "removeAttribute", [_p$10]);
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$10 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser18company__workspace7reduced(root));
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$10)) {
    const _tmp$5 = _M0FP46vectie8moonproj7browser4host13global__value("Array");
    const _p$11 = ".flow-job[data-stage=\"running\"]";
    const _p$12 = _M0FP46vectie8moonproj7browser4host4call(_tmp$5, "from", [_M0FP46vectie8moonproj7browser4host4call(root, "querySelectorAll", [_p$11])]);
    const _bind$5 = _M0FP46vectie8moonproj7browser4host7entries(_M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host8sequence(_M0FP46vectie8moonproj7browser4host6spread([_p$12])), "slice", [0, 2]));
    const _bind$6 = _bind$5.length;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$6) {
        const node = _bind$5[_];
        const _tmp$7 = _M0FP46vectie8moonproj7browser4host4prop(node, "dataset");
        const _p$13 = "true";
        _M0FP46vectie8moonproj7browser4host3put(_tmp$7, "liveMotion", _p$13);
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const _tmp$5 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host4prop(root, "dataset"), "active");
  const _p$11 = "true";
  const _p$12 = _M0FP46vectie8moonproj7browser4host4same(_tmp$5, _p$11);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$12)) {
    _M0FP46vectie8moonproj7browser18company__workspace11draw__wires(root, state.val);
  }
  const _p$13 = ".flow-board";
  const board = _M0FP46vectie8moonproj7browser4host4call(root, "querySelector", [_p$13]);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(board, () => {
    const _p$14 = !_M0FP46vectie8moonproj7browser4host4same(_M0FP46vectie8moonproj7browser4host4prop(state.val, "board"), board);
    return _p$14;
  }))) {
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4prop(state.val, "board"))) {
      _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state.val, "observer"), "unobserve", [_M0FP46vectie8moonproj7browser4host4prop(state.val, "board")]);
    }
    _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(state.val, "observer"), "observe", [board]);
    _M0FP46vectie8moonproj7browser4host3put(state.val, "board", board);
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
      const element_9757 = _bind$3[_];
      const key = _M0FP46vectie8moonproj7browser4host3opt(element_9757, "0");
      const frame = _M0FP46vectie8moonproj7browser4host3opt(element_9757, "1");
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
  if (_M0FP46vectie8moonproj7browser4host6truthy(visible)) {
    _M0FP46vectie8moonproj7browser4host3put(state, "lastJob", job);
  }
  const _p$9 = !_M0FP46vectie8moonproj7browser4host6truthy(job);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$9)) {
    const _p$10 = "";
    _M0FP46vectie8moonproj7browser4host3put(state, "lastJob", _p$10);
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
  _M0FP46vectie8moonproj7browser18company__workspace8schedule();
  const _tmp$2 = _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("MutationObserver"), [_M0FP46vectie8moonproj7browser18company__workspace8schedule]);
  const _tmp$3 = _M0FP46vectie8moonproj7browser4host13global__value("document");
  const _p$2 = "app";
  const _tmp$4 = _M0FP46vectie8moonproj7browser4host8fallback(_M0FP46vectie8moonproj7browser4host4call(_tmp$3, "getElementById", [_p$2]), () => _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("document"), "body"));
  const _tmp$5 = { _0: "childList", _1: true };
  const _tmp$6 = { _0: "subtree", _1: true };
  const _tmp$7 = { _0: "attributes", _1: true };
  const _p$3 = "data-job";
  const _p$4 = "data-source";
  const _p$5 = "data-visible";
  const _p$6 = "data-active";
  const _p$7 = "data-parent";
  const _p$8 = "data-stage";
  const _p$9 = "data-receipt";
  const _p$10 = "data-project";
  const _p$11 = "data-actor";
  const _p$12 = "data-read-state";
  const _p$13 = "data-stage-spotlight";
  const _p$14 = "aria-pressed";
  _M0FP46vectie8moonproj7browser4host4call(_tmp$2, "observe", [_tmp$4, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, { _0: "attributeFilter", _1: _M0FP46vectie8moonproj7browser4host8sequence([_p$3, _p$4, _p$5, _p$6, _p$7, _p$8, _p$9, _p$10, _p$11, _p$12, _p$13, _p$14]) }], 4))]);
  const _tmp$8 = _M0FP46vectie8moonproj7browser4host13global__value("document");
  const _p$15 = "click";
  const _p$16 = (event) => {
    const _tmp$9 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
    const _p$17 = "[data-dock-job],.flow-job";
    const target = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$9, "closest", [_p$17]);
    if (_M0FP46vectie8moonproj7browser4host6truthy(target)) {
      _M0FP46vectie8moonproj7browser18company__workspace12launch__rect.val = _M0FP46vectie8moonproj7browser4host4call(target, "getBoundingClientRect", []);
      _M0FP46vectie8moonproj7browser18company__workspace12launch__rect.val;
    }
    const _tmp$10 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
    const _p$18 = "[data-open-external]";
    const external_value = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$10, "closest", [_p$18]);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(external_value, () => _M0FP46vectie8moonproj7browser4host4prop(external_value, "href")))) {
      const _p$19 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("window"), "lepusa"), "invoke"));
      const _p$20 = "function";
      const _p$21 = _M0FP46vectie8moonproj7browser4host4same(_p$19, _p$20);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$21)) {
        _M0FP46vectie8moonproj7browser4host4call(event, "preventDefault", []);
        const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("window"), "lepusa");
        const _p$22 = "opener.openUrl";
        const _tmp$12 = _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "invoke", [_p$22, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "url", _1: _M0FP46vectie8moonproj7browser4host4prop(external_value, "href") }], 1))]);
        const _p$23 = () => {
          const _tmp$13 = _M0FP46vectie8moonproj7browser4host13global__value("window");
          const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(external_value, "href");
          const _p$24 = "_blank";
          const _p$25 = "noopener,noreferrer";
          _M0FP46vectie8moonproj7browser4host4call(_tmp$13, "open", [_tmp$14, _p$24, _p$25]);
          return _M0FP46vectie8moonproj7browser4host5undef();
        };
        _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "catch", [_p$23]);
      }
    }
    const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(event, "target");
    const _p$19 = ".topbar button, .topbar a, .desktop-sheet button";
    const clicked_action = _M0FP46vectie8moonproj7browser4host16optional__method(_tmp$11, "closest", [_p$19]);
    if (_M0FP46vectie8moonproj7browser4host6truthy(clicked_action)) {
      const _tmp$12 = _M0FP46vectie8moonproj7browser4host13global__value("document");
      const _p$20 = ".topbar details[open]";
      const _tmp$13 = _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "querySelectorAll", [_p$20]);
      const _p$21 = (menu) => {
        const _p$22 = !_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host4call(menu, "contains", [clicked_action]));
        if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$22, () => {
          const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(clicked_action, "tagName");
          const _p$23 = "SUMMARY";
          const _p$24 = !_M0FP46vectie8moonproj7browser4host4same(_tmp$14, _p$23);
          return _p$24;
        }))) {
          _M0FP46vectie8moonproj7browser4host3put(menu, "open", false);
        }
        return _M0FP46vectie8moonproj7browser4host5undef();
      };
      _M0FP46vectie8moonproj7browser4host4call(_tmp$13, "forEach", [_p$21]);
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host4call(_tmp$8, "addEventListener", [_p$15, _p$16, true]);
  const _tmp$9 = _M0FP46vectie8moonproj7browser4host13global__value("window");
  const _p$17 = "resize";
  _M0FP46vectie8moonproj7browser4host4call(_tmp$9, "addEventListener", [_p$17, _M0FP46vectie8moonproj7browser18company__workspace8schedule]);
  const _tmp$10 = _M0FP46vectie8moonproj7browser4host13global__value("document");
  const _p$18 = "keydown";
  const _p$19 = (event) => {
    const _tmp$11 = _M0FP46vectie8moonproj7browser4host4prop(event, "key");
    const _p$20 = "Escape";
    const _p$21 = _M0FP46vectie8moonproj7browser4host4same(_tmp$11, _p$20);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_p$21)) {
      const _tmp$12 = _M0FP46vectie8moonproj7browser4host13global__value("document");
      const _p$22 = ".desktop-sheet-close";
      _M0FP46vectie8moonproj7browser4host16optional__method(_M0FP46vectie8moonproj7browser4host4call(_tmp$12, "querySelector", [_p$22]), "click", []);
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host4call(_tmp$10, "addEventListener", [_p$18, _p$19]);
  const _tmp$11 = _M0FP46vectie8moonproj7browser4host13global__value("window");
  const _p$20 = "message";
  const _p$21 = (event) => {
    const data = _M0FP46vectie8moonproj7browser4host3opt(event, "data");
    const _p$22 = !_M0FP46vectie8moonproj7browser4host6truthy(data);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host8fallback(_p$22, () => {
      const _p$23 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host4prop(data, "url"));
      const _p$24 = "string";
      const _p$25 = !_M0FP46vectie8moonproj7browser4host4same(_p$23, _p$24);
      return _p$25;
    }))) {
      return _M0FP46vectie8moonproj7browser4host5undef();
    }
    const _tmp$12 = _M0FP46vectie8moonproj7browser4host4prop(data, "type");
    const _p$23 = "moonsuite:open-url";
    const _p$24 = _M0FP46vectie8moonproj7browser4host4same(_tmp$12, _p$23);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$24, () => {
      const _tmp$13 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
      const _p$25 = "^http:\\/\\/127\\.0\\.0\\.1:(4201|15721)\\b";
      const _p$26 = "";
      return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$13, [_p$25, _p$26]), "test", [_M0FP46vectie8moonproj7browser4host4prop(data, "url")]);
    }))) {
      const _p$25 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host3opt(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("window"), "lepusa"), "invoke"));
      const _p$26 = "function";
      const _p$27 = _M0FP46vectie8moonproj7browser4host4same(_p$25, _p$26);
      if (_M0FP46vectie8moonproj7browser4host6truthy(_p$27)) {
        const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("window"), "lepusa");
        const _p$28 = "opener.openUrl";
        const _tmp$14 = _M0FP46vectie8moonproj7browser4host4call(_tmp$13, "invoke", [_p$28, _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "url", _1: _M0FP46vectie8moonproj7browser4host4prop(data, "url") }], 1))]);
        const _p$29 = () => {
          const _tmp$15 = _M0FP46vectie8moonproj7browser4host13global__value("window");
          const _tmp$16 = _M0FP46vectie8moonproj7browser4host4prop(data, "url");
          const _p$30 = "_blank";
          const _p$31 = "noopener,noreferrer";
          _M0FP46vectie8moonproj7browser4host4call(_tmp$15, "open", [_tmp$16, _p$30, _p$31]);
          return _M0FP46vectie8moonproj7browser4host5undef();
        };
        _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "catch", [_p$29]);
      } else {
        const _tmp$13 = _M0FP46vectie8moonproj7browser4host13global__value("window");
        const _tmp$14 = _M0FP46vectie8moonproj7browser4host4prop(data, "url");
        const _p$28 = "_blank";
        const _p$29 = "noopener,noreferrer";
        _M0FP46vectie8moonproj7browser4host4call(_tmp$13, "open", [_tmp$14, _p$28, _p$29]);
      }
      return _M0FP46vectie8moonproj7browser4host5undef();
    }
    const _tmp$13 = _M0FP46vectie8moonproj7browser4host4prop(data, "type");
    const _p$25 = "moonsuite:navigate";
    const _p$26 = _M0FP46vectie8moonproj7browser4host4same(_tmp$13, _p$25);
    if (_M0FP46vectie8moonproj7browser4host6truthy(_M0FP46vectie8moonproj7browser4host11then__value(_p$26, () => {
      const _tmp$14 = _M0FP46vectie8moonproj7browser4host13global__value("RegExp");
      const _p$27 = "^http:\\/\\/127\\.0\\.0\\.1:4173\\b";
      const _p$28 = "";
      return _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4make(_tmp$14, [_p$27, _p$28]), "test", [_M0FP46vectie8moonproj7browser4host4prop(data, "url")]);
    }))) {
      _M0FP46vectie8moonproj7browser4host4call(_M0FP46vectie8moonproj7browser4host4prop(_M0FP46vectie8moonproj7browser4host13global__value("window"), "location"), "assign", [_M0FP46vectie8moonproj7browser4host4prop(data, "url")]);
    }
    return _M0FP46vectie8moonproj7browser4host5undef();
  };
  _M0FP46vectie8moonproj7browser4host4call(_tmp$11, "addEventListener", [_p$20, _p$21]);
  const _tmp$12 = _M0FP46vectie8moonproj7browser4host13global__value("document");
  const _p$22 = "visibilitychange";
  _M0FP46vectie8moonproj7browser4host4call(_tmp$12, "addEventListener", [_p$22, _M0FP46vectie8moonproj7browser18company__workspace8schedule]);
  const _tmp$13 = _M0FP46vectie8moonproj7browser4host13global__value("window");
  const _p$23 = "(prefers-reduced-motion: reduce)";
  const _tmp$14 = _M0FP46vectie8moonproj7browser4host4call(_tmp$13, "matchMedia", [_p$23]);
  const _p$24 = "change";
  _M0FP46vectie8moonproj7browser4host4call(_tmp$14, "addEventListener", [_p$24, _M0FP46vectie8moonproj7browser18company__workspace8schedule]);
  return _M0FP46vectie8moonproj7browser4host5undef();
}
function _M0FP46vectie8moonproj7browser18company__workspace10initialize(_bindings) {
  const _p$2 = "http://www.w3.org/2000/svg";
  _M0FP46vectie8moonproj7browser18company__workspace6k__svg.val = _p$2;
  _M0FP46vectie8moonproj7browser18company__workspace8sessions.val = _M0FP46vectie8moonproj7browser4host4make(_M0FP46vectie8moonproj7browser4host13global__value("WeakMap"), []);
  _M0FP46vectie8moonproj7browser18company__workspace9scheduled.val = false;
  _M0FP46vectie8moonproj7browser18company__workspace12launch__rect.val = _M0FP46vectie8moonproj7browser4host6absent;
  const _p$3 = _M0FP46vectie8moonproj7browser4host10type__name(_M0FP46vectie8moonproj7browser4host13global__value("document"));
  const _p$4 = "undefined";
  const _p$5 = !_M0FP46vectie8moonproj7browser4host4same(_p$3, _p$4);
  if (_M0FP46vectie8moonproj7browser4host6truthy(_p$5)) {
    _M0FP46vectie8moonproj7browser18company__workspace27install__company__workspace();
  }
  return _M0FP46vectie8moonproj7browser4host3obj(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "jobAppURL", _1: _M0FP46vectie8moonproj7browser18company__workspace17job__app__u__r__l }, { _0: "newDeliveryReceipts", _1: _M0FP46vectie8moonproj7browser18company__workspace23new__delivery__receipts }, { _0: "installCompanyWorkspace", _1: _M0FP46vectie8moonproj7browser18company__workspace27install__company__workspace }], 3));
}
export const {jobAppURL,newDeliveryReceipts,installCompanyWorkspace}=_M0FP46vectie8moonproj7browser18company__workspace10initialize({meta:import.meta});
