var KS = (e) => {
  throw TypeError(e);
};
var ZS = (e, i, o) => i.has(e) || KS("Cannot " + o);
var Xe = (e, i, o) => (ZS(e, i, "read from private field"), o ? o.call(e) : i.get(e)), QS = (e, i, o) => i.has(e) ? KS("Cannot add the same private member more than once") : i instanceof WeakSet ? i.add(e) : i.set(e, o), Mm = (e, i, o, a) => (ZS(e, i, "write to private field"), a ? a.call(e, o) : i.set(e, o), o);
function E2(e, i) {
  for (var o = 0; o < i.length; o++) {
    const a = i[o];
    if (typeof a != "string" && !Array.isArray(a)) {
      for (const l in a)
        if (l !== "default" && !(l in e)) {
          const c = Object.getOwnPropertyDescriptor(a, l);
          c && Object.defineProperty(e, l, c.get ? c : {
            enumerable: !0,
            get: () => a[l]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }));
}
function C2(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Rm = { exports: {} }, Zr = {};
var $S;
function w2() {
  if ($S) return Zr;
  $S = 1;
  var e = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.fragment");
  function o(a, l, c) {
    var f = null;
    if (c !== void 0 && (f = "" + c), l.key !== void 0 && (f = "" + l.key), "key" in l) {
      c = {};
      for (var h in l)
        h !== "key" && (c[h] = l[h]);
    } else c = l;
    return l = c.ref, {
      $$typeof: e,
      type: a,
      key: f,
      ref: l !== void 0 ? l : null,
      props: c
    };
  }
  return Zr.Fragment = i, Zr.jsx = o, Zr.jsxs = o, Zr;
}
var JS;
function A2() {
  return JS || (JS = 1, Rm.exports = w2()), Rm.exports;
}
var D = A2(), Dm = { exports: {} }, Mt = {};
var WS;
function M2() {
  if (WS) return Mt;
  WS = 1;
  var e = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), a = /* @__PURE__ */ Symbol.for("react.strict_mode"), l = /* @__PURE__ */ Symbol.for("react.profiler"), c = /* @__PURE__ */ Symbol.for("react.consumer"), f = /* @__PURE__ */ Symbol.for("react.context"), h = /* @__PURE__ */ Symbol.for("react.forward_ref"), m = /* @__PURE__ */ Symbol.for("react.suspense"), p = /* @__PURE__ */ Symbol.for("react.memo"), y = /* @__PURE__ */ Symbol.for("react.lazy"), g = /* @__PURE__ */ Symbol.for("react.activity"), b = /* @__PURE__ */ Symbol.for("react.view_transition"), x = Symbol.iterator;
  function w(B) {
    return B === null || typeof B != "object" ? null : (B = x && B[x] || B["@@iterator"], typeof B == "function" ? B : null);
  }
  var T = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, E = Object.assign, O = {};
  function N(B, Q, Z) {
    this.props = B, this.context = Q, this.refs = O, this.updater = Z || T;
  }
  N.prototype.isReactComponent = {}, N.prototype.setState = function(B, Q) {
    if (typeof B != "object" && typeof B != "function" && B != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, B, Q, "setState");
  }, N.prototype.forceUpdate = function(B) {
    this.updater.enqueueForceUpdate(this, B, "forceUpdate");
  };
  function _() {
  }
  _.prototype = N.prototype;
  function V(B, Q, Z) {
    this.props = B, this.context = Q, this.refs = O, this.updater = Z || T;
  }
  var A = V.prototype = new _();
  A.constructor = V, E(A, N.prototype), A.isPureReactComponent = !0;
  var L = Array.isArray;
  function M() {
  }
  var R = { H: null, A: null, T: null, S: null }, z = Object.prototype.hasOwnProperty;
  function k(B, Q, Z) {
    var nt = Z.ref;
    return {
      $$typeof: e,
      type: B,
      key: Q,
      ref: nt !== void 0 ? nt : null,
      props: Z
    };
  }
  function W(B, Q) {
    return k(B.type, Q, B.props);
  }
  function X(B) {
    return typeof B == "object" && B !== null && B.$$typeof === e;
  }
  function G(B) {
    var Q = { "=": "=0", ":": "=2" };
    return "$" + B.replace(/[=:]/g, function(Z) {
      return Q[Z];
    });
  }
  var $ = /\/+/g;
  function rt(B, Q) {
    return typeof B == "object" && B !== null && B.key != null ? G("" + B.key) : Q.toString(36);
  }
  function J(B) {
    switch (B.status) {
      case "fulfilled":
        return B.value;
      case "rejected":
        throw B.reason;
      default:
        switch (typeof B.status == "string" ? B.then(M, M) : (B.status = "pending", B.then(
          function(Q) {
            B.status === "pending" && (B.status = "fulfilled", B.value = Q);
          },
          function(Q) {
            B.status === "pending" && (B.status = "rejected", B.reason = Q);
          }
        )), B.status) {
          case "fulfilled":
            return B.value;
          case "rejected":
            throw B.reason;
        }
    }
    throw B;
  }
  function et(B, Q, Z, nt, lt) {
    var at = typeof B;
    (at === "undefined" || at === "boolean") && (B = null);
    var gt = !1;
    if (B === null) gt = !0;
    else
      switch (at) {
        case "bigint":
        case "string":
        case "number":
          gt = !0;
          break;
        case "object":
          switch (B.$$typeof) {
            case e:
            case i:
              gt = !0;
              break;
            case y:
              return gt = B._init, et(
                gt(B._payload),
                Q,
                Z,
                nt,
                lt
              );
          }
      }
    if (gt)
      return lt = lt(B), gt = nt === "" ? "." + rt(B, 0) : nt, L(lt) ? (Z = "", gt != null && (Z = gt.replace($, "$&/") + "/"), et(lt, Q, Z, "", function(Vt) {
        return Vt;
      })) : lt != null && (X(lt) && (lt = W(
        lt,
        Z + (lt.key == null || B && B.key === lt.key ? "" : ("" + lt.key).replace(
          $,
          "$&/"
        ) + "/") + gt
      )), Q.push(lt)), 1;
    gt = 0;
    var ot = nt === "" ? "." : nt + ":";
    if (L(B))
      for (var dt = 0; dt < B.length; dt++)
        nt = B[dt], at = ot + rt(nt, dt), gt += et(
          nt,
          Q,
          Z,
          at,
          lt
        );
    else if (dt = w(B), typeof dt == "function")
      for (B = dt.call(B), dt = 0; !(nt = B.next()).done; )
        nt = nt.value, at = ot + rt(nt, dt++), gt += et(
          nt,
          Q,
          Z,
          at,
          lt
        );
    else if (at === "object") {
      if (typeof B.then == "function")
        return et(
          J(B),
          Q,
          Z,
          nt,
          lt
        );
      throw Q = String(B), Error(
        "Objects are not valid as a React child (found: " + (Q === "[object Object]" ? "object with keys {" + Object.keys(B).join(", ") + "}" : Q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return gt;
  }
  function tt(B, Q, Z) {
    if (B == null) return B;
    var nt = [], lt = 0;
    return et(B, nt, "", "", function(at) {
      return Q.call(Z, at, lt++);
    }), nt;
  }
  function ct(B) {
    if (B._status === -1) {
      var Q = B._result, Z = Q();
      Z.then(
        function(nt) {
          (B._status === 0 || B._status === -1) && (B._status = 1, B._result = nt, Z.status === void 0 && (Z.status = "fulfilled", Z.value = nt));
        },
        function(nt) {
          (B._status === 0 || B._status === -1) && (B._status = 2, B._result = nt, Z.status === void 0 && (Z.status = "rejected", Z.reason = nt));
        }
      ), B._status === -1 && (B._status = 0, B._result = Z);
    }
    if (B._status === 1) return B._result.default;
    throw B._result;
  }
  var Y = typeof reportError == "function" ? reportError : function(B) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var Q = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof B == "object" && B !== null && typeof B.message == "string" ? String(B.message) : String(B),
        error: B
      });
      if (!window.dispatchEvent(Q)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", B);
      return;
    }
    console.error(B);
  };
  function ut(B) {
    var Q = R.T, Z = {};
    Z.types = Q !== null ? Q.types : null, R.T = Z;
    try {
      var nt = B(), lt = R.S;
      lt !== null && lt(Z, nt), typeof nt == "object" && nt !== null && typeof nt.then == "function" && nt.then(M, Y);
    } catch (at) {
      Y(at);
    } finally {
      Q !== null && Z.types !== null && (Q.types = Z.types), R.T = Q;
    }
  }
  function Et(B) {
    var Q = R.T;
    if (Q !== null) {
      var Z = Q.types;
      Z === null ? Q.types = [B] : Z.indexOf(B) === -1 && Z.push(B);
    } else ut(Et.bind(null, B));
  }
  var Rt = {
    map: tt,
    forEach: function(B, Q, Z) {
      tt(
        B,
        function() {
          Q.apply(this, arguments);
        },
        Z
      );
    },
    count: function(B) {
      var Q = 0;
      return tt(B, function() {
        Q++;
      }), Q;
    },
    toArray: function(B) {
      return tt(B, function(Q) {
        return Q;
      }) || [];
    },
    only: function(B) {
      if (!X(B))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return B;
    }
  };
  return Mt.Activity = g, Mt.Children = Rt, Mt.Component = N, Mt.Fragment = o, Mt.Profiler = l, Mt.PureComponent = V, Mt.StrictMode = a, Mt.Suspense = m, Mt.ViewTransition = b, Mt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = R, Mt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(B) {
      return R.H.useMemoCache(B);
    }
  }, Mt.addTransitionType = Et, Mt.cache = function(B) {
    return function() {
      return B.apply(null, arguments);
    };
  }, Mt.cacheSignal = function() {
    return null;
  }, Mt.cloneElement = function(B, Q, Z) {
    if (B == null)
      throw Error(
        "The argument must be a React element, but you passed " + B + "."
      );
    var nt = E({}, B.props), lt = B.key;
    if (Q != null)
      for (at in Q.key !== void 0 && (lt = "" + Q.key), Q)
        !z.call(Q, at) || at === "key" || at === "__self" || at === "__source" || at === "ref" && Q.ref === void 0 || (nt[at] = Q[at]);
    var at = arguments.length - 2;
    if (at === 1) nt.children = Z;
    else if (1 < at) {
      for (var gt = Array(at), ot = 0; ot < at; ot++)
        gt[ot] = arguments[ot + 2];
      nt.children = gt;
    }
    return k(B.type, lt, nt);
  }, Mt.createContext = function(B) {
    return B = {
      $$typeof: f,
      _currentValue: B,
      _currentValue2: B,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, B.Provider = B, B.Consumer = {
      $$typeof: c,
      _context: B
    }, B;
  }, Mt.createElement = function(B, Q, Z) {
    var nt, lt = {}, at = null;
    if (Q != null)
      for (nt in Q.key !== void 0 && (at = "" + Q.key), Q)
        z.call(Q, nt) && nt !== "key" && nt !== "__self" && nt !== "__source" && (lt[nt] = Q[nt]);
    var gt = arguments.length - 2;
    if (gt === 1) lt.children = Z;
    else if (1 < gt) {
      for (var ot = Array(gt), dt = 0; dt < gt; dt++)
        ot[dt] = arguments[dt + 2];
      lt.children = ot;
    }
    if (B && B.defaultProps)
      for (nt in gt = B.defaultProps, gt)
        lt[nt] === void 0 && (lt[nt] = gt[nt]);
    return k(B, at, lt);
  }, Mt.createRef = function() {
    return { current: null };
  }, Mt.forwardRef = function(B) {
    return { $$typeof: h, render: B };
  }, Mt.isValidElement = X, Mt.lazy = function(B) {
    return {
      $$typeof: y,
      _payload: { _status: -1, _result: B },
      _init: ct
    };
  }, Mt.memo = function(B, Q) {
    return {
      $$typeof: p,
      type: B,
      compare: Q === void 0 ? null : Q
    };
  }, Mt.startTransition = ut, Mt.unstable_useCacheRefresh = function() {
    return R.H.useCacheRefresh();
  }, Mt.use = function(B) {
    return R.H.use(B);
  }, Mt.useActionState = function(B, Q, Z) {
    return R.H.useActionState(B, Q, Z);
  }, Mt.useCallback = function(B, Q) {
    return R.H.useCallback(B, Q);
  }, Mt.useContext = function(B) {
    return R.H.useContext(B);
  }, Mt.useDebugValue = function() {
  }, Mt.useDeferredValue = function(B, Q) {
    return R.H.useDeferredValue(B, Q);
  }, Mt.useEffect = function(B, Q) {
    return R.H.useEffect(B, Q);
  }, Mt.useEffectEvent = function(B) {
    return R.H.useEffectEvent(B);
  }, Mt.useId = function() {
    return R.H.useId();
  }, Mt.useImperativeHandle = function(B, Q, Z) {
    return R.H.useImperativeHandle(B, Q, Z);
  }, Mt.useInsertionEffect = function(B, Q) {
    return R.H.useInsertionEffect(B, Q);
  }, Mt.useLayoutEffect = function(B, Q) {
    return R.H.useLayoutEffect(B, Q);
  }, Mt.useMemo = function(B, Q) {
    return R.H.useMemo(B, Q);
  }, Mt.useOptimistic = function(B, Q) {
    return R.H.useOptimistic(B, Q);
  }, Mt.useReducer = function(B, Q, Z) {
    return R.H.useReducer(B, Q, Z);
  }, Mt.useRef = function(B) {
    return R.H.useRef(B);
  }, Mt.useState = function(B) {
    return R.H.useState(B);
  }, Mt.useSyncExternalStore = function(B, Q, Z) {
    return R.H.useSyncExternalStore(
      B,
      Q,
      Z
    );
  }, Mt.useTransition = function() {
    return R.H.useTransition();
  }, Mt.version = "19.3.1", Mt;
}
var tx;
function $g() {
  return tx || (tx = 1, Dm.exports = M2()), Dm.exports;
}
var S = $g();
const R2 = /* @__PURE__ */ C2(S), Qi = /* @__PURE__ */ E2({
  __proto__: null,
  default: R2
}, [S]);
var Om = { exports: {} }, Qr = {}, Nm = { exports: {} }, _m = {};
var ex;
function D2() {
  return ex || (ex = 1, (function(e) {
    function i(J, et) {
      var tt = J.length;
      J.push(et);
      t: for (; 0 < tt; ) {
        var ct = tt - 1 >>> 1, Y = J[ct];
        if (0 < l(Y, et))
          J[ct] = et, J[tt] = Y, tt = ct;
        else break t;
      }
    }
    function o(J) {
      return J.length === 0 ? null : J[0];
    }
    function a(J) {
      if (J.length === 0) return null;
      var et = J[0], tt = J.pop();
      if (tt !== et) {
        J[0] = tt;
        t: for (var ct = 0, Y = J.length, ut = Y >>> 1; ct < ut; ) {
          var Et = 2 * (ct + 1) - 1, Rt = J[Et], B = Et + 1, Q = J[B];
          if (0 > l(Rt, tt))
            B < Y && 0 > l(Q, Rt) ? (J[ct] = Q, J[B] = tt, ct = B) : (J[ct] = Rt, J[Et] = tt, ct = Et);
          else if (B < Y && 0 > l(Q, tt))
            J[ct] = Q, J[B] = tt, ct = B;
          else break t;
        }
      }
      return et;
    }
    function l(J, et) {
      var tt = J.sortIndex - et.sortIndex;
      return tt !== 0 ? tt : J.id - et.id;
    }
    if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var c = performance;
      e.unstable_now = function() {
        return c.now();
      };
    } else {
      var f = Date, h = f.now();
      e.unstable_now = function() {
        return f.now() - h;
      };
    }
    var m = [], p = [], y = 1, g = null, b = 3, x = !1, w = !1, T = !1, E = !1, O = typeof setTimeout == "function" ? setTimeout : null, N = typeof clearTimeout == "function" ? clearTimeout : null, _ = typeof setImmediate < "u" ? setImmediate : null;
    function V(J) {
      for (var et = o(p); et !== null; ) {
        if (et.callback === null) a(p);
        else if (et.startTime <= J)
          a(p), et.sortIndex = et.expirationTime, i(m, et);
        else break;
        et = o(p);
      }
    }
    function A(J) {
      if (T = !1, V(J), !w)
        if (o(m) !== null)
          w = !0, L || (L = !0, X());
        else {
          var et = o(p);
          et !== null && rt(A, et.startTime - J);
        }
    }
    var L = !1, M = -1, R = 5, z = -1;
    function k() {
      return E ? !0 : !(e.unstable_now() - z < R);
    }
    function W() {
      if (E = !1, L) {
        var J = e.unstable_now();
        z = J;
        var et = !0;
        try {
          t: {
            w = !1, T && (T = !1, N(M), M = -1), x = !0;
            var tt = b;
            try {
              e: {
                for (V(J), g = o(m); g !== null && !(g.expirationTime > J && k()); ) {
                  var ct = g.callback;
                  if (typeof ct == "function") {
                    g.callback = null, b = g.priorityLevel;
                    var Y = ct(
                      g.expirationTime <= J
                    );
                    if (J = e.unstable_now(), typeof Y == "function") {
                      g.callback = Y, V(J), et = !0;
                      break e;
                    }
                    g === o(m) && a(m), V(J);
                  } else a(m);
                  g = o(m);
                }
                if (g !== null) et = !0;
                else {
                  var ut = o(p);
                  ut !== null && rt(
                    A,
                    ut.startTime - J
                  ), et = !1;
                }
              }
              break t;
            } finally {
              g = null, b = tt, x = !1;
            }
            et = void 0;
          }
        } finally {
          et ? X() : L = !1;
        }
      }
    }
    var X;
    if (typeof _ == "function")
      X = function() {
        _(W);
      };
    else if (typeof MessageChannel < "u") {
      var G = new MessageChannel(), $ = G.port2;
      G.port1.onmessage = W, X = function() {
        $.postMessage(null);
      };
    } else
      X = function() {
        O(W, 0);
      };
    function rt(J, et) {
      M = O(function() {
        J(e.unstable_now());
      }, et);
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(J) {
      J.callback = null;
    }, e.unstable_forceFrameRate = function(J) {
      0 > J || 125 < J ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : R = 0 < J ? Math.floor(1e3 / J) : 5;
    }, e.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, e.unstable_next = function(J) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var et = 3;
          break;
        default:
          et = b;
      }
      var tt = b;
      b = et;
      try {
        return J();
      } finally {
        b = tt;
      }
    }, e.unstable_requestPaint = function() {
      E = !0;
    }, e.unstable_runWithPriority = function(J, et) {
      switch (J) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          J = 3;
      }
      var tt = b;
      b = J;
      try {
        return et();
      } finally {
        b = tt;
      }
    }, e.unstable_scheduleCallback = function(J, et, tt) {
      var ct = e.unstable_now();
      switch (typeof tt == "object" && tt !== null ? (tt = tt.delay, tt = typeof tt == "number" && 0 < tt ? ct + tt : ct) : tt = ct, J) {
        case 1:
          var Y = -1;
          break;
        case 2:
          Y = 250;
          break;
        case 5:
          Y = 1073741823;
          break;
        case 4:
          Y = 1e4;
          break;
        default:
          Y = 5e3;
      }
      return Y = tt + Y, J = {
        id: y++,
        callback: et,
        priorityLevel: J,
        startTime: tt,
        expirationTime: Y,
        sortIndex: -1
      }, tt > ct ? (J.sortIndex = tt, i(p, J), o(m) === null && J === o(p) && (T ? (N(M), M = -1) : T = !0, rt(A, tt - ct))) : (J.sortIndex = Y, i(m, J), w || x || (w = !0, L || (L = !0, X()))), J;
    }, e.unstable_shouldYield = k, e.unstable_wrapCallback = function(J) {
      var et = b;
      return function() {
        var tt = b;
        b = et;
        try {
          return J.apply(this, arguments);
        } finally {
          b = tt;
        }
      };
    };
  })(_m)), _m;
}
var nx;
function O2() {
  return nx || (nx = 1, Nm.exports = D2()), Nm.exports;
}
var Lm = { exports: {} }, Ke = {};
var ix;
function N2() {
  if (ix) return Ke;
  ix = 1;
  var e = $g();
  function i(y) {
    var g = "https://react.dev/errors/" + y;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        g += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + y + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function o() {
  }
  var a = {
    d: {
      f: o,
      r: function() {
        throw Error(i(522));
      },
      D: o,
      C: o,
      L: o,
      m: o,
      X: o,
      S: o,
      M: o
    },
    p: 0,
    findDOMNode: null
  }, l = /* @__PURE__ */ Symbol.for("react.portal"), c = /* @__PURE__ */ Symbol.for("react.recoverable"), f = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function h(y, g, b) {
    var x = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: l,
      key: x == null ? null : x === f ? f : "" + x,
      children: y,
      containerInfo: g,
      implementation: b
    };
  }
  var m = e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function p(y, g) {
    if (y === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return Ke.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, Ke.browser = function(y) {
    return { $$typeof: c, _reason: y };
  }, Ke.createPortal = function(y, g) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(i(299));
    return h(y, g, null, b);
  }, Ke.flushSync = function(y) {
    var g = m.T, b = a.p;
    try {
      if (m.T = null, a.p = 2, y) return y();
    } finally {
      m.T = g, a.p = b, a.d.f();
    }
  }, Ke.preconnect = function(y, g) {
    typeof y == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, a.d.C(y, g));
  }, Ke.prefetchDNS = function(y) {
    typeof y == "string" && a.d.D(y);
  }, Ke.preinit = function(y, g) {
    if (typeof y == "string" && g && typeof g.as == "string") {
      var b = g.as, x = p(b, g.crossOrigin), w = typeof g.integrity == "string" ? g.integrity : void 0, T = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      b === "style" ? a.d.S(
        y,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: x,
          integrity: w,
          fetchPriority: T
        }
      ) : b === "script" && a.d.X(y, {
        crossOrigin: x,
        integrity: w,
        fetchPriority: T,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, Ke.preinitModule = function(y, g) {
    if (typeof y == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var b = p(
            g.as,
            g.crossOrigin
          );
          a.d.M(y, {
            crossOrigin: b,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
          });
        }
      } else g == null && a.d.M(y);
  }, Ke.preload = function(y, g) {
    if (typeof y == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var b = g.as, x = p(b, g.crossOrigin);
      a.d.L(y, b, {
        crossOrigin: x,
        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0,
        type: typeof g.type == "string" ? g.type : void 0,
        fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
        referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
        imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
        imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
        media: typeof g.media == "string" ? g.media : void 0
      });
    }
  }, Ke.preloadModule = function(y, g) {
    if (typeof y == "string")
      if (g) {
        var b = p(g.as, g.crossOrigin);
        a.d.m(y, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: b,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
        });
      } else a.d.m(y);
  }, Ke.requestFormReset = function(y) {
    a.d.r(y);
  }, Ke.unstable_batchedUpdates = function(y, g) {
    return y(g);
  }, Ke.useFormState = function(y, g, b) {
    return m.H.useFormState(y, g, b);
  }, Ke.useFormStatus = function() {
    return m.H.useHostTransitionStatus();
  }, Ke.version = "19.3.1", Ke;
}
var sx;
function RC() {
  if (sx) return Lm.exports;
  sx = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (i) {
        console.error(i);
      }
  }
  return e(), Lm.exports = N2(), Lm.exports;
}
var ox;
function _2() {
  if (ox) return Qr;
  ox = 1;
  var e = O2(), i = $g(), o = RC();
  function a(t) {
    var n = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      n += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var s = 2; s < arguments.length; s++)
        n += "&args[]=" + encodeURIComponent(arguments[s]);
    }
    return "Minified React error #" + t + "; visit " + n + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function l(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function c(t) {
    for (var n = t, s = n; s && !s.alternate; )
      n = s, (n.flags & 4098) !== 0 && (t = n.return), s = n.return;
    for (; n.return; ) n = n.return;
    return n.tag === 3 ? t : null;
  }
  function f(t) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n === null && (t = t.alternate, t !== null && (n = t.memoizedState)), n !== null) return n.dehydrated;
    }
    return null;
  }
  function h(t) {
    if (t.tag === 31) {
      var n = t.memoizedState;
      if (n === null && (t = t.alternate, t !== null && (n = t.memoizedState)), n !== null) return n.dehydrated;
    }
    return null;
  }
  function m(t) {
    if (c(t) !== t)
      throw Error(a(188));
  }
  function p(t) {
    var n = t.alternate;
    if (!n) {
      if (n = c(t), n === null) throw Error(a(188));
      return n !== t ? null : t;
    }
    for (var s = t, r = n; ; ) {
      var u = s.return;
      if (u === null) break;
      var d = u.alternate;
      if (d === null) {
        if (r = u.return, r !== null) {
          s = r;
          continue;
        }
        break;
      }
      if (u.child === d.child) {
        for (d = u.child; d; ) {
          if (d === s) return m(u), t;
          if (d === r) return m(u), n;
          d = d.sibling;
        }
        throw Error(a(188));
      }
      if (s.return !== r.return) s = u, r = d;
      else {
        for (var v = !1, C = u.child; C; ) {
          if (C === s) {
            v = !0, s = u, r = d;
            break;
          }
          if (C === r) {
            v = !0, r = u, s = d;
            break;
          }
          C = C.sibling;
        }
        if (!v) {
          for (C = d.child; C; ) {
            if (C === s) {
              v = !0, s = d, r = u;
              break;
            }
            if (C === r) {
              v = !0, r = d, s = u;
              break;
            }
            C = C.sibling;
          }
          if (!v) throw Error(a(189));
        }
      }
      if (s.alternate !== r) throw Error(a(190));
    }
    if (s.tag !== 3) throw Error(a(188));
    return s.stateNode.current === s ? t : n;
  }
  function y(t) {
    var n = t.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return t;
    for (t = t.child; t !== null; ) {
      if (n = y(t), n !== null) return n;
      t = t.sibling;
    }
    return null;
  }
  function g(t, n, s, r, u, d) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && s(t, r, u, d) || (t.tag !== 22 || t.memoizedState === null) && (n || t.tag !== 5 && t.tag !== 27) && g(
        t.child,
        n,
        s,
        r,
        u,
        d
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function b(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function x(t) {
    var n = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (n = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return n;
  }
  function w(t) {
    var n = [null, null], s = b(t);
    return s === null || T(
      n,
      t,
      s.child,
      { foundSelf: !1 }
    ), n;
  }
  function T(t, n, s, r) {
    for (; s !== null; ) {
      if (s === n) r.foundSelf = !0;
      else if (s.tag === 5 || s.tag === 27 || s.tag === 6) {
        if (r.foundSelf) return t[1] = s, !0;
        t[0] = s;
      } else if ((s.tag !== 22 || s.memoizedState === null) && T(
        t,
        n,
        s.child,
        r
      ))
        return !0;
      s = s.sibling;
    }
    return !1;
  }
  function E(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(a(559));
    }
  }
  var O = null, N = null;
  function _(t, n, s) {
    return t === s ? !0 : t === n ? (O = t, !0) : !1;
  }
  function V(t, n, s) {
    return t === s ? (N = t, !1) : t === n ? (N !== null && (O = t), !0) : !1;
  }
  function A(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function L(t, n, s) {
    for (var r = 0, u = t; u; u = s(u)) r++;
    u = 0;
    for (var d = n; d; d = s(d)) u++;
    for (; 0 < r - u; ) t = s(t), r--;
    for (; 0 < u - r; ) n = s(n), u--;
    for (; r--; ) {
      if (t === n || n !== null && t === n.alternate)
        return t;
      t = s(t), n = s(n);
    }
    return null;
  }
  var M = Object.assign, R = /* @__PURE__ */ Symbol.for("react.element"), z = /* @__PURE__ */ Symbol.for("react.transitional.element"), k = /* @__PURE__ */ Symbol.for("react.portal"), W = /* @__PURE__ */ Symbol.for("react.fragment"), X = /* @__PURE__ */ Symbol.for("react.strict_mode"), G = /* @__PURE__ */ Symbol.for("react.profiler"), $ = /* @__PURE__ */ Symbol.for("react.consumer"), rt = /* @__PURE__ */ Symbol.for("react.context"), J = /* @__PURE__ */ Symbol.for("react.forward_ref"), et = /* @__PURE__ */ Symbol.for("react.suspense"), tt = /* @__PURE__ */ Symbol.for("react.suspense_list"), ct = /* @__PURE__ */ Symbol.for("react.memo"), Y = /* @__PURE__ */ Symbol.for("react.lazy"), ut = /* @__PURE__ */ Symbol.for("react.activity"), Et = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Rt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), B = /* @__PURE__ */ Symbol.for("react.view_transition"), Q = /* @__PURE__ */ Symbol.for("react.recoverable"), Z = Symbol.iterator;
  function nt(t) {
    return t === null || typeof t != "object" ? null : (t = Z && t[Z] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var lt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function at(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === lt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case W:
        return "Fragment";
      case G:
        return "Profiler";
      case X:
        return "StrictMode";
      case et:
        return "Suspense";
      case tt:
        return "SuspenseList";
      case ut:
        return "Activity";
      case B:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case k:
          return "Portal";
        case rt:
          return t.displayName || "Context";
        case $:
          return (t._context.displayName || "Context") + ".Consumer";
        case J:
          var n = t.render;
          return t = t.displayName, t || (t = n.displayName || n.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case ct:
          return n = t.displayName || null, n !== null ? n : at(t.type) || "Memo";
        case Y:
          n = t._payload, t = t._init;
          try {
            return at(t(n));
          } catch {
          }
      }
    return null;
  }
  var gt = Array.isArray, ot = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, dt = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Vt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Dt = [], wt = -1;
  function Tt(t) {
    return { current: t };
  }
  function Ot(t) {
    0 > wt || (t.current = Dt[wt], Dt[wt] = null, wt--);
  }
  function bt(t, n) {
    wt++, Dt[wt] = t.current, t.current = n;
  }
  var ee = Tt(null), fe = Tt(null), Zt = Tt(null), Se = Tt(null);
  function ue(t, n) {
    switch (bt(Zt, n), bt(fe, t), bt(ee, null), n.nodeType) {
      case 9:
      case 11:
        t = (t = n.documentElement) && (t = t.namespaceURI) ? iS(t) : 0;
        break;
      default:
        if (t = n.tagName, n = n.namespaceURI)
          n = iS(n), t = sS(n, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    Ot(ee), bt(ee, t);
  }
  function Qt() {
    Ot(ee), Ot(fe), Ot(Zt);
  }
  function ce(t) {
    var n = t.memoizedState;
    n !== null && (Sa._currentValue = n.memoizedState, bt(Se, t)), n = ee.current;
    var s = sS(n, t.type);
    n !== s && (bt(fe, t), bt(ee, s));
  }
  function vn(t) {
    fe.current === t && (Ot(ee), Ot(fe)), Se.current === t && (Ot(Se), Sa._currentValue = Vt);
  }
  var Ai, bn;
  function Sn(t) {
    if (Ai === void 0)
      try {
        throw Error();
      } catch (s) {
        var n = s.stack.trim().match(/\n( *(at )?)/);
        Ai = n && n[1] || "", bn = -1 < s.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < s.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ai + t + bn;
  }
  var _o = !1;
  function At(t, n) {
    if (!t || _o) return "";
    _o = !0;
    var s = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var r = {
        DetermineComponentFrameRoot: function() {
          try {
            if (n) {
              var st = function() {
                throw Error();
              };
              if (Object.defineProperty(st.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(st, []);
                } catch (ft) {
                  var P = ft;
                }
                Reflect.construct(t, [], st);
              } else {
                try {
                  st.call();
                } catch (ft) {
                  P = ft;
                }
                st = !1;
                try {
                  var q = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), st = !0, new t();
                } finally {
                  st && (q !== void 0 ? Object.defineProperty(t.prototype, "props", q) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (ft) {
                P = ft;
              }
              (st = t()) && typeof st.catch == "function" && st.catch(function() {
              });
            }
          } catch (ft) {
            if (ft && P && typeof ft.stack == "string")
              return [ft.stack, P.stack];
          }
          return [null, null];
        }
      };
      r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        r.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        r.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var d = r.DetermineComponentFrameRoot(), v = d[0], C = d[1];
      if (v && C) {
        var j = v.split(`
`), I = C.split(`
`);
        for (u = r = 0; r < j.length && !j[r].includes("DetermineComponentFrameRoot"); )
          r++;
        for (; u < I.length && !I[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (r === j.length || u === I.length)
          for (r = j.length - 1, u = I.length - 1; 1 <= r && 0 <= u && j[r] !== I[u]; )
            u--;
        for (; 1 <= r && 0 <= u; r--, u--)
          if (j[r] !== I[u]) {
            if (r !== 1 || u !== 1)
              do
                if (r--, u--, 0 > u || j[r] !== I[u]) {
                  var K = `
` + j[r].replace(" at new ", " at ");
                  return t.displayName && K.includes("<anonymous>") && (K = K.replace("<anonymous>", t.displayName)), K;
                }
              while (1 <= r && 0 <= u);
            break;
          }
      }
    } finally {
      _o = !1, Error.prepareStackTrace = s;
    }
    return (s = t ? t.displayName || t.name : "") ? Sn(s) : "";
  }
  function xt(t, n) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Sn(t.type);
      case 16:
        return Sn("Lazy");
      case 13:
        return t.child !== n && n !== null ? Sn("Suspense Fallback") : Sn("Suspense");
      case 19:
        return Sn("SuspenseList");
      case 0:
      case 15:
        return At(t.type, !1);
      case 11:
        return At(t.type.render, !1);
      case 1:
        return At(t.type, !0);
      case 31:
        return Sn("Activity");
      case 30:
        return Sn("ViewTransition");
      default:
        return "";
    }
  }
  function Gt(t) {
    try {
      var n = "", s = null;
      do
        n += xt(t, s), s = t, t = t.return;
      while (t);
      return n;
    } catch (r) {
      return `
Error generating stack: ` + r.message + `
` + r.stack;
    }
  }
  var Yt = Object.prototype.hasOwnProperty, xe = e.unstable_scheduleCallback, ke = e.unstable_cancelCallback, ln = e.unstable_shouldYield, xn = e.unstable_requestPaint, me = e.unstable_now, es = e.unstable_getCurrentPriorityLevel, Lo = e.unstable_ImmediatePriority, Mv = e.unstable_UserBlockingPriority, Pl = e.unstable_NormalPriority, ND = e.unstable_LowPriority, Rv = e.unstable_IdlePriority, _D = e.log, LD = e.unstable_setDisableYieldValue, nr = null, Tn = null;
  function ns(t) {
    if (typeof _D == "function" && LD(t), Tn && typeof Tn.setStrictMode == "function")
      try {
        Tn.setStrictMode(nr, t);
      } catch {
      }
  }
  var En = Math.clz32 ? Math.clz32 : VD, jD = Math.log, zD = Math.LN2;
  function VD(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (jD(t) / zD | 0) | 0;
  }
  var kl = 256, Hl = 262144, Il = 4194304;
  function Is(t) {
    var n = t & 42;
    if (n !== 0) return n;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function Gl(t, n, s) {
    var r = t.pendingLanes;
    if (r === 0) return 0;
    var u = 0, d = t.suspendedLanes, v = t.pingedLanes;
    t = t.warmLanes;
    var C = r & 134217727;
    return C !== 0 ? (r = C & ~d, r !== 0 ? u = Is(r) : (v &= C, v !== 0 ? u = Is(v) : s || (s = C & ~t, s !== 0 && (u = Is(s))))) : (C = r & ~d, C !== 0 ? u = Is(C) : v !== 0 ? u = Is(v) : s || (s = r & ~t, s !== 0 && (u = Is(s)))), u === 0 ? 0 : n !== 0 && n !== u && (n & d) === 0 && (d = u & -u, s = n & -n, d >= s || d === 32 && (s & 4194048) !== 0) ? n : u;
  }
  function ir(t, n) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & n) === 0;
  }
  function Dv(t, n) {
    (n & 8) !== 0 && (n |= n & 32);
    var s = t.entangledLanes;
    if (s !== 0)
      for (t = t.entanglements, s &= n; 0 < s; ) {
        var r = 31 - En(s), u = 1 << r;
        n |= t[r], s &= ~u;
      }
    return n;
  }
  function BD(t, n) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return n + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return n + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Ov() {
    var t = Il;
    return Il <<= 1, (Il & 62914560) === 0 && (Il = 4194304), t;
  }
  function td(t) {
    for (var n = [], s = 0; 31 > s; s++) n.push(t);
    return n;
  }
  function sr(t, n) {
    t.pendingLanes |= n, n !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function UD(t, n, s, r, u, d) {
    var v = t.pendingLanes;
    t.pendingLanes = s, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= s, t.entangledLanes &= s, t.errorRecoveryDisabledLanes &= s, t.shellSuspendCounter = 0;
    var C = t.entanglements, j = t.expirationTimes, I = t.hiddenUpdates;
    for (s = v & ~s; 0 < s; ) {
      var K = 31 - En(s), st = 1 << K;
      C[K] = 0, j[K] = -1;
      var P = I[K];
      if (P !== null)
        for (I[K] = null, K = 0; K < P.length; K++) {
          var q = P[K];
          q !== null && (q.lane &= -536870913);
        }
      s &= ~st;
    }
    r !== 0 && Nv(t, r, 0), d !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= d & ~(v & ~n));
  }
  function Nv(t, n, s) {
    t.pendingLanes |= n, t.suspendedLanes &= ~n;
    var r = 31 - En(n);
    t.entangledLanes |= n, t.entanglements[r] = t.entanglements[r] | 1073741824 | s & 261930;
  }
  function _v(t, n) {
    var s = t.entangledLanes |= n;
    for (t = t.entanglements; s; ) {
      var r = 31 - En(s), u = 1 << r;
      u & n | t[r] & n && (t[r] |= n), s &= ~u;
    }
  }
  function Lv(t, n) {
    var s = n & -n;
    return s = (s & 42) !== 0 ? 1 : ed(s), (s & (t.suspendedLanes | n)) !== 0 ? 0 : s;
  }
  function ed(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function nd(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function jv() {
    var t = dt.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : HS(t.type));
  }
  function zv(t, n) {
    var s = dt.p;
    try {
      return dt.p = t, n();
    } finally {
      dt.p = s;
    }
  }
  var Mi = Math.random().toString(36).slice(2), He = "__reactFiber$" + Mi, un = "__reactProps$" + Mi, jo = "__reactContainer$" + Mi, Vv = "__reactEvents$" + Mi, PD = "__reactListeners$" + Mi, kD = "__reactHandles$" + Mi, Bv = "__reactResources$" + Mi, or = "__reactMarker$" + Mi, Fl = "__reactLoad$" + Mi;
  function ql(t) {
    delete t[He], delete t[un], delete t[PD], delete t[kD];
  }
  function Gs(t) {
    var n;
    if (n = t[He]) return n;
    for (var s = t.parentNode; s; ) {
      if (n = s[jo] || s[He]) {
        if (s = n.alternate, n.child !== null || s !== null && s.child !== null)
          for (t = xS(t); t !== null; ) {
            if (s = t[He]) return s;
            t = xS(t);
          }
        return n;
      }
      t = s, s = t.parentNode;
    }
    return null;
  }
  function zo(t) {
    if (t = t[He] || t[jo]) {
      var n = t.tag;
      if (n === 5 || n === 6 || n === 13 || n === 31 || n === 26 || n === 27 || n === 3)
        return t;
    }
    return null;
  }
  function ar(t) {
    var n = t.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return t.stateNode;
    throw Error(a(33));
  }
  function Vo(t) {
    var n = t[Bv];
    return n || (n = t[Bv] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), n;
  }
  function ze(t) {
    t[or] = !0;
  }
  function Uv(t) {
    t[Fl] = void 0;
  }
  var Pv = /* @__PURE__ */ new Set(), kv = {};
  function Fs(t, n) {
    Bo(t, n), Bo(t + "Capture", n);
  }
  function Bo(t, n) {
    for (kv[t] = n, t = 0; t < n.length; t++)
      Pv.add(n[t]);
  }
  var HD = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Hv = {}, Iv = {};
  function ID(t) {
    return Yt.call(Iv, t) ? !0 : Yt.call(Hv, t) ? !1 : HD.test(t) ? Iv[t] = !0 : (Hv[t] = !0, !1);
  }
  var Ft = !1;
  function Gv() {
    var t = Ft;
    return Ft = !1, t;
  }
  function Yl(t, n, s) {
    if (ID(n))
      if (s === null) t.removeAttribute(n);
      else {
        switch (typeof s) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(n);
            return;
          case "boolean":
            var r = n.toLowerCase().slice(0, 5);
            if (r !== "data-" && r !== "aria-") {
              t.removeAttribute(n);
              return;
            }
        }
        t.setAttribute(n, s);
      }
  }
  function Xl(t, n, s) {
    if (s === null) t.removeAttribute(n);
    else {
      switch (typeof s) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(n);
          return;
      }
      t.setAttribute(n, s);
    }
  }
  function Ri(t, n, s, r) {
    if (r === null) t.removeAttribute(s);
    else {
      switch (typeof r) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(s);
          return;
      }
      t.setAttributeNS(n, s, r);
    }
  }
  function Cn(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function Fv(t) {
    var n = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (n === "checkbox" || n === "radio");
  }
  function GD(t, n, s) {
    var r = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      n
    );
    if (!t.hasOwnProperty(n) && typeof r < "u" && typeof r.get == "function" && typeof r.set == "function") {
      var u = r.get, d = r.set;
      return Object.defineProperty(t, n, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(v) {
          s = "" + v, d.call(this, v);
        }
      }), Object.defineProperty(t, n, {
        enumerable: r.enumerable
      }), {
        getValue: function() {
          return s;
        },
        setValue: function(v) {
          s = "" + v;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[n];
        }
      };
    }
  }
  function id(t) {
    if (!t._valueTracker) {
      var n = Fv(t) ? "checked" : "value";
      t._valueTracker = GD(
        t,
        n,
        "" + t[n]
      );
    }
  }
  function qv(t) {
    if (!t) return !1;
    var n = t._valueTracker;
    if (!n) return !0;
    var s = n.getValue(), r = "";
    return t && (r = Fv(t) ? t.checked ? "true" : "false" : t.value), t = r, t !== s ? (n.setValue(t), !0) : !1;
  }
  var FD = /[\n"\\]/g;
  function jn(t) {
    return t.replace(
      FD,
      function(n) {
        return "\\" + n.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function sd(t, n, s, r, u, d, v, C) {
    t.name = "", v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" ? t.type = v : t.removeAttribute("type"), n != null ? v === "number" ? (n === 0 && t.value === "" || t.value != n) && (t.value = "" + Cn(n)) : t.value !== "" + Cn(n) && (t.value = "" + Cn(n)) : v !== "submit" && v !== "reset" || t.removeAttribute("value"), n != null ? v === "number" && t.value == n ? od(t, Cn(t.value)) : od(t, Cn(n)) : s != null ? od(t, Cn(s)) : r != null && t.removeAttribute("value"), u == null && d != null && (t.defaultChecked = !!d), u != null && (t.checked = u && typeof u != "function" && typeof u != "symbol"), C != null && typeof C != "function" && typeof C != "symbol" && typeof C != "boolean" ? t.name = "" + Cn(C) : t.removeAttribute("name");
  }
  function Yv(t, n, s, r, u, d, v, C) {
    if (d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" && (t.type = d), n != null || s != null) {
      if (!(d !== "submit" && d !== "reset" || n != null)) {
        id(t);
        return;
      }
      s = s != null ? "" + Cn(s) : "", n = n != null ? "" + Cn(n) : s, C || n === t.value || (t.value = n), t.defaultValue = n;
    }
    r = r ?? u, r = typeof r != "function" && typeof r != "symbol" && !!r, t.checked = C ? t.checked : !!r, t.defaultChecked = !!r, v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" && (t.name = v), id(t);
  }
  function od(t, n) {
    t.defaultValue !== "" + n && (t.defaultValue = "" + n);
  }
  function Uo(t, n, s, r) {
    if (t = t.options, n) {
      n = {};
      for (var u = 0; u < s.length; u++)
        n["$" + s[u]] = !0;
      for (s = 0; s < t.length; s++)
        u = n.hasOwnProperty("$" + t[s].value), t[s].selected !== u && (t[s].selected = u), u && r && (t[s].defaultSelected = !0);
    } else {
      for (s = "" + Cn(s), n = null, u = 0; u < t.length; u++) {
        if (t[u].value === s) {
          t[u].selected = !0, r && (t[u].defaultSelected = !0);
          return;
        }
        n !== null || t[u].disabled || (n = t[u]);
      }
      n !== null && (n.selected = !0);
    }
  }
  function Xv(t, n, s) {
    if (n != null && (n = "" + Cn(n), n !== t.value && (t.value = n), s == null)) {
      t.defaultValue !== n && (t.defaultValue = n);
      return;
    }
    t.defaultValue = s != null ? "" + Cn(s) : "";
  }
  function Kv(t, n, s, r) {
    if (n == null) {
      if (r != null) {
        if (s != null) throw Error(a(92));
        if (gt(r)) {
          if (1 < r.length) throw Error(a(93));
          r = r[0];
        }
        s = r;
      }
      s == null && (s = ""), n = s;
    }
    s = Cn(n), t.defaultValue = s, r = t.textContent, r === s && r !== "" && r !== null && (t.value = r), id(t);
  }
  function Po(t, n) {
    if (n) {
      var s = t.firstChild;
      if (s && s === t.lastChild && s.nodeType === 3) {
        s.nodeValue = n;
        return;
      }
    }
    t.textContent = n;
  }
  var qD = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Zv(t, n, s) {
    var r = n.indexOf("--") === 0;
    s == null || typeof s == "boolean" || s === "" ? r ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "" : r ? t.setProperty(n, s) : typeof s != "number" || s === 0 || qD.has(n) ? n === "float" ? t.cssFloat = s : t[n] = ("" + s).trim() : t[n] = s + "px";
  }
  function Qv(t, n, s) {
    if (n != null && typeof n != "object")
      throw Error(a(62));
    if (t = t.style, s != null) {
      for (var r in s)
        !s.hasOwnProperty(r) || n != null && n.hasOwnProperty(r) || (r.indexOf("--") === 0 ? t.setProperty(r, "") : r === "float" ? t.cssFloat = "" : t[r] = "", Ft = !0);
      for (var u in n)
        r = n[u], n.hasOwnProperty(u) && s[u] !== r && (Zv(t, u, r), Ft = !0);
    } else
      for (var d in n)
        n.hasOwnProperty(d) && Zv(t, d, n[d]);
  }
  function ad(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var YD = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), XD = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Kl(t) {
    return XD.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function oi() {
  }
  var rd = null;
  function ld(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var ko = null, Ho = null;
  function $v(t) {
    var n = zo(t);
    if (n && (t = n.stateNode)) {
      var s = t[un] || null;
      t: switch (t = n.stateNode, n.type) {
        case "input":
          if (sd(
            t,
            s.value,
            s.defaultValue,
            s.defaultValue,
            s.checked,
            s.defaultChecked,
            s.type,
            s.name
          ), n = s.name, s.type === "radio" && n != null) {
            for (s = t; s.parentNode; ) s = s.parentNode;
            for (s = s.querySelectorAll(
              'input[name="' + jn(
                "" + n
              ) + '"][type="radio"]'
            ), n = 0; n < s.length; n++) {
              var r = s[n];
              if (r !== t && r.form === t.form) {
                var u = r[un] || null;
                if (!u) throw Error(a(90));
                sd(
                  r,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (n = 0; n < s.length; n++)
              r = s[n], r.form === t.form && qv(r);
          }
          break t;
        case "textarea":
          Xv(t, s.value, s.defaultValue);
          break t;
        case "select":
          n = s.value, n != null && Uo(t, !!s.multiple, n, !1);
      }
    }
  }
  var ud = !1;
  function Jv(t, n, s) {
    if (ud) return t(n, s);
    ud = !0;
    try {
      var r = t(n);
      return r;
    } finally {
      if (ud = !1, (ko !== null || Ho !== null) && (Ku(), ko && (n = ko, t = Ho, Ho = ko = null, $v(n), t)))
        for (n = 0; n < t.length; n++) $v(t[n]);
    }
  }
  function rr(t, n) {
    var s = t.stateNode;
    if (s === null) return null;
    var r = s[un] || null;
    if (r === null) return null;
    s = r[n];
    t: switch (n) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) || (t = t.type, r = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !r;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (s && typeof s != "function")
      throw Error(
        a(231, n, typeof s)
      );
    return s;
  }
  var Di = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), cd = !1;
  if (Di)
    try {
      var lr = {};
      Object.defineProperty(lr, "passive", {
        get: function() {
          cd = !0;
        }
      }), window.addEventListener("test", lr, lr), window.removeEventListener("test", lr, lr);
    } catch {
      cd = !1;
    }
  var is = null, fd = null, Zl = null;
  function Wv() {
    if (Zl) return Zl;
    var t, n = fd, s = n.length, r, u = "value" in is ? is.value : is.textContent, d = u.length;
    for (t = 0; t < s && n[t] === u[t]; t++) ;
    var v = s - t;
    for (r = 1; r <= v && n[s - r] === u[d - r]; r++) ;
    return Zl = u.slice(t, 1 < r ? 1 - r : void 0);
  }
  function Ql(t) {
    var n = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && n === 13 && (t = 13)) : t = n, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function $l() {
    return !0;
  }
  function t0() {
    return !1;
  }
  function nn(t) {
    function n(s, r, u, d, v) {
      this._reactName = s, this._targetInst = u, this.type = r, this.nativeEvent = d, this.target = v, this.currentTarget = null;
      for (var C in t)
        t.hasOwnProperty(C) && (s = t[C], this[C] = s ? s(d) : d[C]);
      return this.isDefaultPrevented = (d.defaultPrevented != null ? d.defaultPrevented : d.returnValue === !1) ? $l : t0, this.isPropagationStopped = t0, this;
    }
    return M(n.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var s = this.nativeEvent;
        s && (s.preventDefault ? s.preventDefault() : typeof s.returnValue != "unknown" && (s.returnValue = !1), this.isDefaultPrevented = $l);
      },
      stopPropagation: function() {
        var s = this.nativeEvent;
        s && (s.stopPropagation ? s.stopPropagation() : typeof s.cancelBubble != "unknown" && (s.cancelBubble = !0), this.isPropagationStopped = $l);
      },
      persist: function() {
      },
      isPersistent: $l
    }), n;
  }
  var ss = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Jl = nn(ss), ur = M({}, ss, { view: 0, detail: 0 }), KD = nn(ur), dd, hd, cr, Wl = M({}, ur, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: pd,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== cr && (cr && t.type === "mousemove" ? (dd = t.screenX - cr.screenX, hd = t.screenY - cr.screenY) : hd = dd = 0, cr = t), dd);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : hd;
    }
  }), e0 = nn(Wl), ZD = M({}, Wl, { dataTransfer: 0 }), QD = nn(ZD), $D = M({}, ur, { relatedTarget: 0 }), md = nn($D), JD = M({}, ss, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), WD = nn(JD), tO = M({}, ss, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), eO = nn(tO), nO = M({}, ss, { data: 0 }), n0 = nn(nO), iO = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, sO = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, oO = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function aO(t) {
    var n = this.nativeEvent;
    return n.getModifierState ? n.getModifierState(t) : (t = oO[t]) ? !!n[t] : !1;
  }
  function pd() {
    return aO;
  }
  var rO = M({}, ur, {
    key: function(t) {
      if (t.key) {
        var n = iO[t.key] || t.key;
        if (n !== "Unidentified") return n;
      }
      return t.type === "keypress" ? (t = Ql(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? sO[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: pd,
    charCode: function(t) {
      return t.type === "keypress" ? Ql(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Ql(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), lO = nn(rO), uO = M({}, Wl, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), i0 = nn(uO), cO = M({}, ss, { submitter: 0 }), fO = nn(cO), dO = M({}, ur, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: pd
  }), hO = nn(dO), mO = M({}, ss, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), pO = nn(mO), gO = M({}, Wl, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), yO = nn(gO), vO = M({}, ss, {
    newState: 0,
    oldState: 0,
    source: 0
  }), bO = nn(vO), SO = [9, 13, 27, 32], gd = Di && "CompositionEvent" in window, fr = null;
  Di && "documentMode" in document && (fr = document.documentMode);
  var xO = Di && "TextEvent" in window && !fr, s0 = Di && (!gd || fr && 8 < fr && 11 >= fr), o0 = " ", a0 = !1;
  function r0(t, n) {
    switch (t) {
      case "keyup":
        return SO.indexOf(n.keyCode) !== -1;
      case "keydown":
        return n.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function l0(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Io = !1;
  function TO(t, n) {
    switch (t) {
      case "compositionend":
        return l0(n);
      case "keypress":
        return n.which !== 32 ? null : (a0 = !0, o0);
      case "textInput":
        return t = n.data, t === o0 && a0 ? null : t;
      default:
        return null;
    }
  }
  function EO(t, n) {
    if (Io)
      return t === "compositionend" || !gd && r0(t, n) ? (t = Wv(), Zl = fd = is = null, Io = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(n.ctrlKey || n.altKey || n.metaKey) || n.ctrlKey && n.altKey) {
          if (n.char && 1 < n.char.length)
            return n.char;
          if (n.which) return String.fromCharCode(n.which);
        }
        return null;
      case "compositionend":
        return s0 && n.locale !== "ko" ? null : n.data;
      default:
        return null;
    }
  }
  var CO = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function u0(t) {
    var n = t && t.nodeName && t.nodeName.toLowerCase();
    return n === "input" ? !!CO[t.type] : n === "textarea";
  }
  function c0(t, n, s, r) {
    ko ? Ho ? Ho.push(r) : Ho = [r] : ko = r, n = tc(n, "onChange"), 0 < n.length && (s = new Jl(
      "onChange",
      "change",
      null,
      s,
      r
    ), t.push({ event: s, listeners: n }));
  }
  var dr = null, hr = null;
  function wO(t) {
    $1(t, 0);
  }
  function tu(t) {
    var n = ar(t);
    if (qv(n)) return t;
  }
  function f0(t, n) {
    if (t === "change") return n;
  }
  var d0 = !1;
  if (Di) {
    var yd;
    if (Di) {
      var vd = "oninput" in document;
      if (!vd) {
        var h0 = document.createElement("div");
        h0.setAttribute("oninput", "return;"), vd = typeof h0.oninput == "function";
      }
      yd = vd;
    } else yd = !1;
    d0 = yd && (!document.documentMode || 9 < document.documentMode);
  }
  function m0() {
    dr && (dr.detachEvent("onpropertychange", p0), hr = dr = null);
  }
  function p0(t) {
    if (t.propertyName === "value" && tu(hr)) {
      var n = [];
      c0(
        n,
        hr,
        t,
        ld(t)
      ), Jv(wO, n);
    }
  }
  function AO(t, n, s) {
    t === "focusin" ? (m0(), dr = n, hr = s, dr.attachEvent("onpropertychange", p0)) : t === "focusout" && m0();
  }
  function MO(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return tu(hr);
  }
  function RO(t, n) {
    if (t === "click") return tu(n);
  }
  function DO(t, n) {
    if (t === "input" || t === "change")
      return tu(n);
  }
  function OO(t, n) {
    return t === n && (t !== 0 || 1 / t === 1 / n) || t !== t && n !== n;
  }
  var wn = typeof Object.is == "function" ? Object.is : OO;
  function mr(t, n) {
    if (wn(t, n)) return !0;
    if (typeof t != "object" || t === null || typeof n != "object" || n === null)
      return !1;
    var s = Object.keys(t), r = Object.keys(n);
    if (s.length !== r.length) return !1;
    for (r = 0; r < s.length; r++) {
      var u = s[r];
      if (!Yt.call(n, u) || !wn(t[u], n[u]))
        return !1;
    }
    return !0;
  }
  function bd(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function g0(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function y0(t, n) {
    var s = g0(t);
    t = 0;
    for (var r; s; ) {
      if (s.nodeType === 3) {
        if (r = t + s.textContent.length, t <= n && r >= n)
          return { node: s, offset: n - t };
        t = r;
      }
      t: {
        for (; s; ) {
          if (s.nextSibling) {
            s = s.nextSibling;
            break t;
          }
          s = s.parentNode;
        }
        s = void 0;
      }
      s = g0(s);
    }
  }
  function v0(t, n) {
    return t && n ? t === n ? !0 : t && t.nodeType === 3 ? !1 : n && n.nodeType === 3 ? v0(t, n.parentNode) : "contains" in t ? t.contains(n) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(n) & 16) : !1 : !1;
  }
  function b0(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var n = bd(t.document); n instanceof t.HTMLIFrameElement; ) {
      try {
        var s = typeof n.contentWindow.location.href == "string";
      } catch {
        s = !1;
      }
      if (s) t = n.contentWindow;
      else break;
      n = bd(t.document);
    }
    return n;
  }
  function Sd(t) {
    var n = t && t.nodeName && t.nodeName.toLowerCase();
    return n && (n === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || n === "textarea" || t.contentEditable === "true");
  }
  var NO = Di && "documentMode" in document && 11 >= document.documentMode, Go = null, xd = null, pr = null, Td = !1;
  function S0(t, n, s) {
    var r = s.window === s ? s.document : s.nodeType === 9 ? s : s.ownerDocument;
    Td || Go == null || Go !== bd(r) || (r = Go, "selectionStart" in r && Sd(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
      anchorNode: r.anchorNode,
      anchorOffset: r.anchorOffset,
      focusNode: r.focusNode,
      focusOffset: r.focusOffset
    }), pr && mr(pr, r) || (pr = r, r = tc(xd, "onSelect"), 0 < r.length && (n = new Jl(
      "onSelect",
      "select",
      null,
      n,
      s
    ), t.push({ event: n, listeners: r }), n.target = Go)));
  }
  function qs(t, n) {
    var s = {};
    return s[t.toLowerCase()] = n.toLowerCase(), s["Webkit" + t] = "webkit" + n, s["Moz" + t] = "moz" + n, s;
  }
  var Fo = {
    animationend: qs("Animation", "AnimationEnd"),
    animationiteration: qs("Animation", "AnimationIteration"),
    animationstart: qs("Animation", "AnimationStart"),
    transitionrun: qs("Transition", "TransitionRun"),
    transitionstart: qs("Transition", "TransitionStart"),
    transitioncancel: qs("Transition", "TransitionCancel"),
    transitionend: qs("Transition", "TransitionEnd")
  }, Ed = {}, x0 = {};
  Di && (x0 = document.createElement("div").style, "AnimationEvent" in window || (delete Fo.animationend.animation, delete Fo.animationiteration.animation, delete Fo.animationstart.animation), "TransitionEvent" in window || delete Fo.transitionend.transition);
  function Ys(t) {
    if (Ed[t]) return Ed[t];
    if (!Fo[t]) return t;
    var n = Fo[t], s;
    for (s in n)
      if (n.hasOwnProperty(s) && s in x0)
        return Ed[t] = n[s];
    return t;
  }
  var T0 = Ys("animationend"), E0 = Ys("animationiteration"), C0 = Ys("animationstart"), _O = Ys("transitionrun"), LO = Ys("transitionstart"), jO = Ys("transitioncancel"), w0 = Ys("transitionend"), A0 = /* @__PURE__ */ new Map(), Cd = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Cd.push("scrollEnd");
  function qn(t, n) {
    A0.set(t, n), Fs(n, [t]);
  }
  var zO = 0;
  function Oi(t, n) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (n.autoName !== null) return n.autoName;
    t = Zn.identifierPrefix;
    var s = zO++;
    return t = "_" + t + "t_" + s.toString(32) + "_", n.autoName = t;
  }
  function M0(t) {
    if (t == null || typeof t == "string")
      return t;
    var n = null, s = ca;
    if (s !== null)
      for (var r = 0; r < s.length; r++) {
        var u = t[s[r]];
        if (u != null) {
          if (u === "none") return "none";
          n = n == null ? u : n + (" " + u);
        }
      }
    return n ?? t.default;
  }
  function Ni(t, n) {
    return t = M0(t), n = M0(n), n == null ? t === "auto" ? null : t : n === "auto" ? null : n;
  }
  var eu = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var n = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(n)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, zn = [], qo = 0, wd = 0;
  function nu() {
    for (var t = qo, n = wd = qo = 0; n < t; ) {
      var s = zn[n];
      zn[n++] = null;
      var r = zn[n];
      zn[n++] = null;
      var u = zn[n];
      zn[n++] = null;
      var d = zn[n];
      if (zn[n++] = null, r !== null && u !== null) {
        var v = r.pending;
        v === null ? u.next = u : (u.next = v.next, v.next = u), r.pending = u;
      }
      d !== 0 && R0(s, u, d);
    }
  }
  function iu(t, n, s, r) {
    zn[qo++] = t, zn[qo++] = n, zn[qo++] = s, zn[qo++] = r, wd |= r, t.lanes |= r, t = t.alternate, t !== null && (t.lanes |= r);
  }
  function Ad(t, n, s, r) {
    return iu(t, n, s, r), su(t);
  }
  function Xs(t, n) {
    return iu(t, null, null, n), su(t);
  }
  function R0(t, n, s) {
    t.lanes |= s;
    var r = t.alternate;
    r !== null && (r.lanes |= s);
    for (var u = !1, d = t.return; d !== null; )
      d.childLanes |= s, r = d.alternate, r !== null && (r.childLanes |= s), d.tag === 22 && (t = d.stateNode, t === null || t._visibility & 1 || (u = !0)), t = d, d = d.return;
    return t.tag === 3 ? (d = t.stateNode, u && n !== null && (u = 31 - En(s), t = d.hiddenUpdates, r = t[u], r === null ? t[u] = [n] : r.push(n), n.lane = s | 536870912), d) : null;
  }
  function su(t) {
    if (50 < Br)
      throw Br = 0, Xu = null, Error(a(185));
    for (var n = t.return; n !== null; )
      t = n, n = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Yo = {};
  function VO(t, n, s, r) {
    this.tag = t, this.key = s, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = n, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function cn(t, n, s, r) {
    return new VO(t, n, s, r);
  }
  function Md(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function _i(t, n) {
    var s = t.alternate;
    return s === null ? (s = cn(
      t.tag,
      n,
      t.key,
      t.mode
    ), s.elementType = t.elementType, s.type = t.type, s.stateNode = t.stateNode, s.alternate = t, t.alternate = s) : (s.pendingProps = n, s.type = t.type, s.flags = 0, s.subtreeFlags = 0, s.deletions = null), s.flags = t.flags & 1206910976, s.childLanes = t.childLanes, s.lanes = t.lanes, s.child = t.child, s.memoizedProps = t.memoizedProps, s.memoizedState = t.memoizedState, s.updateQueue = t.updateQueue, n = t.dependencies, s.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }, s.sibling = t.sibling, s.index = t.index, s.ref = t.ref, s.refCleanup = t.refCleanup, s;
  }
  function D0(t, n) {
    t.flags &= 1206910978;
    var s = t.alternate;
    return s === null ? (t.childLanes = 0, t.lanes = n, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = s.childLanes, t.lanes = s.lanes, t.child = s.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = s.memoizedProps, t.memoizedState = s.memoizedState, t.updateQueue = s.updateQueue, t.type = s.type, n = s.dependencies, t.dependencies = n === null ? null : {
      lanes: n.lanes,
      firstContext: n.firstContext
    }), t;
  }
  function ou(t, n, s, r, u, d) {
    var v = 0;
    if (r = t, typeof r == "function") Md(r) && (v = 1);
    else if (typeof r == "string")
      v = c2(
        t,
        s,
        ee.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (r) {
        case ut:
          return t = cn(31, s, n, u), t.elementType = ut, t.lanes = d, t;
        case W:
          return Ks(s.children, u, d, n);
        case X:
          v = 8, u |= 24;
          break;
        case G:
          return t = cn(12, s, n, u | 2), t.elementType = G, t.lanes = d, t;
        case et:
          return t = cn(13, s, n, u), t.elementType = et, t.lanes = d, t;
        case tt:
          return t = cn(19, s, n, u), t.elementType = tt, t.lanes = d, t;
        case Et:
        case B:
          return t = u | 32, t = cn(30, s, n, t), t.elementType = B, t.lanes = d, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof r == "object" && r !== null)
            switch (r.$$typeof) {
              case rt:
                v = 10;
                break t;
              case $:
                v = 9;
                break t;
              case J:
                v = 11;
                break t;
              case ct:
                v = 14;
                break t;
              case Y:
                v = 16, r = null;
                break t;
            }
          v = 29, s = Error(
            a(130, t === null ? "null" : typeof t, "")
          ), r = null;
      }
    return n = cn(v, s, n, u), n.elementType = t, n.type = r, n.lanes = d, n;
  }
  function Ks(t, n, s, r) {
    return t = cn(7, t, r, n), t.lanes = s, t;
  }
  function Rd(t, n, s) {
    return t = cn(6, t, null, n), t.lanes = s, t;
  }
  function O0(t) {
    var n = cn(18, null, null, 0);
    return n.stateNode = t, n;
  }
  function Dd(t, n, s) {
    return n = cn(
      4,
      t.children !== null ? t.children : [],
      t.key,
      n
    ), n.lanes = s, n.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, n;
  }
  var N0 = /* @__PURE__ */ new WeakMap();
  function Vn(t, n) {
    if (typeof t == "object" && t !== null) {
      var s = N0.get(t);
      return s !== void 0 ? s : (n = {
        value: t,
        source: n,
        stack: Gt(n)
      }, N0.set(t, n), n);
    }
    return {
      value: t,
      source: n,
      stack: Gt(n)
    };
  }
  var Xo = [], Ko = 0, au = null, gr = 0, Bn = [], Un = 0, os = null, ai = 1, ri = "";
  function Li(t, n) {
    Xo[Ko++] = gr, Xo[Ko++] = au, au = t, gr = n;
  }
  function _0(t, n, s) {
    Bn[Un++] = ai, Bn[Un++] = ri, Bn[Un++] = os, os = t;
    var r = ai;
    t = ri;
    var u = 32 - En(r) - 1;
    r &= ~(1 << u), s += 1;
    var d = 32 - En(n) + u;
    if (30 < d) {
      var v = u - u % 5;
      d = (r & (1 << v) - 1).toString(32), r >>= v, u -= v, ai = 1 << 32 - En(n) + u | s << u | r, ri = d + t;
    } else
      ai = 1 << d | s << u | r, ri = t;
  }
  function ru(t) {
    t.return !== null && (Li(t, 1), _0(t, 1, 0));
  }
  function Od(t) {
    for (; t === au; )
      au = Xo[--Ko], Xo[Ko] = null, gr = Xo[--Ko], Xo[Ko] = null;
    for (; t === os; )
      os = Bn[--Un], Bn[Un] = null, ri = Bn[--Un], Bn[Un] = null, ai = Bn[--Un], Bn[Un] = null;
  }
  function L0(t, n) {
    Bn[Un++] = ai, Bn[Un++] = ri, Bn[Un++] = os, ai = n.id, ri = n.overflow, os = t;
  }
  var Ve = null, re = null, zt = !1, as = null, Pn = !1, Nd = Error(a(519));
  function rs(t) {
    var n = Error(
      a(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw yr(Vn(n, t)), Nd;
  }
  function j0(t) {
    var n = t.stateNode, s = t.type, r = t.memoizedProps;
    switch (n[He] = t, n[un] = r, s) {
      case "dialog":
        Ut("cancel", n), Ut("close", n);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ut("load", n);
        break;
      case "video":
      case "audio":
        for (s = 0; s < Pr.length; s++)
          Ut(Pr[s], n);
        break;
      case "source":
        Ut("error", n);
        break;
      case "img":
      case "image":
      case "link":
        Ut("error", n), Ut("load", n);
        break;
      case "details":
        Ut("toggle", n);
        break;
      case "input":
        Ut("invalid", n), Yv(
          n,
          r.value,
          r.defaultValue,
          r.checked,
          r.defaultChecked,
          r.type,
          r.name,
          !0
        );
        break;
      case "select":
        Ut("invalid", n);
        break;
      case "textarea":
        Ut("invalid", n), Kv(n, r.value, r.defaultValue, r.children);
    }
    s = r.children, typeof s != "string" && typeof s != "number" && typeof s != "bigint" || n.textContent === "" + s || r.suppressHydrationWarning === !0 || eS(n.textContent, s) ? (r.popover != null && (Ut("beforetoggle", n), Ut("toggle", n)), r.onScroll != null && Ut("scroll", n), r.onScrollEnd != null && Ut("scrollend", n), r.onClick != null && (n.onclick = oi), n = !0) : n = !1, n || rs(t, !0);
  }
  function lu(t) {
    for (Ve = t.return; Ve; )
      switch (Ve.tag) {
        case 5:
        case 31:
        case 13:
          Pn = !1;
          return;
        case 27:
        case 3:
          Pn = !0;
          return;
        default:
          Ve = Ve.return;
      }
  }
  function Zo(t) {
    if (t !== Ve) return !1;
    if (!zt) return lu(t), zt = !0, !1;
    var n = t.tag, s;
    if ((s = n !== 3 && n !== 27) && ((s = n === 5) && (s = t.type, s = !(s !== "form" && s !== "button") || rm(t.type, t.memoizedProps)), s = !s), s && re && rs(t), lu(t), n === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(a(317));
      re = SS(t);
    } else if (n === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(a(317));
      re = SS(t);
    } else
      n === 27 ? (n = re, Es(t.type) ? (t = gm, gm = null, re = t) : re = n) : re = Ve ? Hn(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Zs() {
    re = Ve = null, zt = !1;
  }
  function _d() {
    var t = as;
    return t !== null && (hn === null ? hn = t : hn.push.apply(
      hn,
      t
    ), as = null), t;
  }
  function yr(t) {
    as === null ? as = [t] : as.push(t);
  }
  var Ld = Tt(null), Qs = null, ji = null;
  function ls(t, n, s) {
    bt(Ld, n._currentValue), n._currentValue = s;
  }
  function zi(t) {
    t._currentValue = Ld.current, Ot(Ld);
  }
  function uu(t, n, s) {
    for (; t !== null; ) {
      var r = t.alternate;
      if ((t.childLanes & n) !== n ? (t.childLanes |= n, r !== null && (r.childLanes |= n)) : r !== null && (r.childLanes & n) !== n && (r.childLanes |= n), t === s) break;
      t = t.return;
    }
  }
  function jd(t, n, s, r) {
    var u = t.child;
    for (u !== null && (u.return = t); u !== null; ) {
      var d = u.dependencies;
      if (d !== null) {
        var v = u.child;
        d = d.firstContext;
        t: for (; d !== null; ) {
          var C = d;
          d = u;
          for (var j = 0; j < n.length; j++)
            if (C.context === n[j]) {
              d.lanes |= s, C = d.alternate, C !== null && (C.lanes |= s), uu(
                d.return,
                s,
                t
              ), r || (v = null);
              break t;
            }
          d = C.next;
        }
      } else if (u.tag === 18) {
        if (v = u.return, v === null) throw Error(a(341));
        v.lanes |= s, d = v.alternate, d !== null && (d.lanes |= s), uu(v, s, t), v = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= s, v = u.alternate, v !== null && (v.lanes |= s), uu(
          u.return,
          s,
          t
        ), v = u.child, v = v !== null ? v.sibling : null) : v = u.child;
      if (v !== null) v.return = u;
      else
        for (v = u; v !== null; ) {
          if (v === t) {
            v = null;
            break;
          }
          if (u = v.sibling, u !== null) {
            u.return = v.return, v = u;
            break;
          }
          v = v.return;
        }
      u = v;
    }
  }
  function $s(t, n, s, r) {
    t = null;
    for (var u = n, d = !1; u !== null; ) {
      if (!d) {
        if ((u.flags & 524288) !== 0) d = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var v = u.alternate;
        if (v === null) throw Error(a(387));
        if (v = v.memoizedProps, v !== null) {
          var C = u.type;
          wn(u.pendingProps.value, v.value) || (t !== null ? t.push(C) : t = [C]);
        }
      } else if (u === Se.current) {
        if (v = u.alternate, v === null) throw Error(a(387));
        v.memoizedState.memoizedState !== u.memoizedState.memoizedState && (t !== null ? t.push(Sa) : t = [Sa]);
      }
      u = u.return;
    }
    return t !== null && jd(
      n,
      t,
      s,
      r
    ), n.flags |= 262144, t !== null;
  }
  function cu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!wn(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function Js(t) {
    Qs = t, ji = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Ie(t) {
    return z0(Qs, t);
  }
  function fu(t, n) {
    return Qs === null && Js(t), z0(t, n);
  }
  function z0(t, n) {
    var s = n._currentValue;
    if (n = { context: n, memoizedValue: s, next: null }, ji === null) {
      if (t === null) throw Error(a(308));
      ji = n, t.dependencies = { lanes: 0, firstContext: n }, t.flags |= 524288;
    } else ji = ji.next = n;
    return s;
  }
  var BO = typeof AbortController < "u" ? AbortController : function() {
    var t = [], n = this.signal = {
      aborted: !1,
      addEventListener: function(s, r) {
        t.push(r);
      }
    };
    this.abort = function() {
      n.aborted = !0, t.forEach(function(s) {
        return s();
      });
    };
  }, UO = e.unstable_scheduleCallback, PO = e.unstable_NormalPriority, Ce = {
    $$typeof: rt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function zd() {
    return {
      controller: new BO(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function vr(t) {
    t.refCount--, t.refCount === 0 && UO(PO, function() {
      t.controller.abort();
    });
  }
  function V0(t, n) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var s = t.transitionTypes;
      for (s === null && (s = t.transitionTypes = []), t = 0; t < n.length; t++) {
        var r = n[t];
        s.indexOf(r) === -1 && s.push(r);
      }
    }
  }
  var br = null;
  function kO(t) {
    var n = t.transitionTypes;
    return t.transitionTypes = null, n;
  }
  var Sr = null, Vd = 0, Ws = 0, Qo = null;
  function HO(t, n) {
    if (Sr === null) {
      var s = Sr = [];
      Vd = 0, Ws = Jh(), Qo = {
        status: "pending",
        value: void 0,
        then: function(r) {
          s.push(r);
        }
      };
    }
    return Vd++, n.then(B0, B0), n;
  }
  function B0() {
    if (--Vd === 0 && (br = null, Sr !== null)) {
      Qo !== null && (Qo.status = "fulfilled");
      var t = Sr;
      Sr = null, Ws = 0, Qo = null;
      for (var n = 0; n < t.length; n++) (0, t[n])();
    }
  }
  function IO(t, n) {
    var s = [], r = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        s.push(u);
      }
    };
    return t.then(
      function() {
        r.status = "fulfilled", r.value = n;
        for (var u = 0; u < s.length; u++) (0, s[u])(n);
      },
      function(u) {
        for (r.status = "rejected", r.reason = u, u = 0; u < s.length; u++)
          (0, s[u])(void 0);
      }
    ), r;
  }
  var U0 = ot.S;
  ot.S = function(t, n) {
    if (O1 = me(), typeof n == "object" && n !== null && typeof n.then == "function" && HO(t, n), br !== null)
      for (var s = ma; s !== null; )
        V0(s, br), s = s.next;
    if (s = t.types, s !== null) {
      for (var r = ma; r !== null; )
        V0(r, s), r = r.next;
      if (Ws !== 0) {
        r = br, r === null && (r = br = []);
        for (var u = 0; u < s.length; u++) {
          var d = s[u];
          r.indexOf(d) === -1 && r.push(d);
        }
      }
    }
    U0 !== null && U0(t, n);
  };
  var to = Tt(null);
  function Bd() {
    var t = to.current;
    return t !== null ? t : se.pooledCache;
  }
  function du(t, n) {
    n === null ? bt(to, to.current) : bt(to, n.pool);
  }
  function P0() {
    var t = Bd();
    return t === null ? null : { parent: Ce._currentValue, pool: t };
  }
  var $o = Error(a(460)), Ud = Error(a(474)), hu = Error(a(542)), mu = { then: function() {
  } };
  function k0(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function H0(t, n, s) {
    switch (s = t[s], s === void 0 ? t.push(n) : s !== n && (n.then(oi, oi), n = s), n.status) {
      case "fulfilled":
        return n.value;
      case "rejected":
        throw t = n.reason, G0(t), t === void 0 && !("reason" in n) ? Error(a(600)) : t;
      default:
        if (typeof n.status == "string") n.then(oi, oi);
        else {
          if (t = se, t !== null && 100 < t.shellSuspendCounter)
            throw Error(a(482));
          t = n, t.status = "pending", t.then(
            function(r) {
              if (n.status === "pending") {
                var u = n;
                u.status = "fulfilled", u.value = r;
              }
            },
            function(r) {
              if (n.status === "pending") {
                var u = n;
                u.status = "rejected", u.reason = r;
              }
            }
          );
        }
        switch (n.status) {
          case "fulfilled":
            return n.value;
          case "rejected":
            throw t = n.reason, G0(t), t;
        }
        throw no = n, $o;
    }
  }
  function eo(t) {
    try {
      var n = t._init;
      return n(t._payload);
    } catch (s) {
      throw s !== null && typeof s == "object" && typeof s.then == "function" ? (no = s, $o) : s;
    }
  }
  var no = null;
  function I0() {
    if (no === null) throw Error(a(459));
    var t = no;
    return no = null, t;
  }
  function G0(t) {
    if (t === $o || t === hu)
      throw Error(a(483));
  }
  var Jo = null, xr = 0;
  function pu(t) {
    var n = xr;
    return xr += 1, Jo === null && (Jo = []), H0(Jo, t, n);
  }
  function us(t, n) {
    n = n.props.ref, t.ref = n !== void 0 ? n : null;
  }
  function gu(t, n) {
    throw n.$$typeof === R ? Error(a(525)) : (t = Object.prototype.toString.call(n), Error(
      a(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : t
      )
    ));
  }
  function F0(t) {
    function n(H, U) {
      if (t) {
        var F = H.deletions;
        F === null ? (H.deletions = [U], H.flags |= 16) : F.push(U);
      }
    }
    function s(H, U) {
      if (!t) return null;
      for (; U !== null; )
        n(H, U), U = U.sibling;
      return null;
    }
    function r(H) {
      for (var U = /* @__PURE__ */ new Map(); H !== null; )
        H.key === null ? U.set(H.index, H) : U.set(H.key, H), H = H.sibling;
      return U;
    }
    function u(H, U) {
      return H = _i(H, U), H.index = 0, H.sibling = null, H;
    }
    function d(H, U, F) {
      return H.index = F, t ? (F = H.alternate, F !== null ? (F = F.index, F < U ? (H.flags |= 2, U) : F) : (H.flags |= 134217730, U)) : (H.flags |= 1048576, U);
    }
    function v(H) {
      return t && H.alternate === null && (H.flags |= 134217730), H;
    }
    function C(H, U, F, it) {
      return U === null || U.tag !== 6 ? (U = Rd(F, H.mode, it), U.return = H, U) : (U = u(U, F), U.return = H, U);
    }
    function j(H, U, F, it) {
      var pt = F.type;
      return pt === W ? (H = K(
        H,
        U,
        F.props.children,
        it,
        F.key
      ), us(H, F), H) : U !== null && (U.elementType === pt || typeof pt == "object" && pt !== null && pt.$$typeof === Y && eo(pt) === U.type) ? (U = u(U, F.props), us(U, F), U.return = H, U) : (U = ou(
        F.type,
        F.key,
        F.props,
        null,
        H.mode,
        it
      ), us(U, F), U.return = H, U);
    }
    function I(H, U, F, it) {
      return U === null || U.tag !== 4 || U.stateNode.containerInfo !== F.containerInfo || U.stateNode.implementation !== F.implementation ? (U = Dd(F, H.mode, it), U.return = H, U) : (U = u(U, F.children || []), U.return = H, U);
    }
    function K(H, U, F, it, pt) {
      return U === null || U.tag !== 7 ? (U = Ks(
        F,
        H.mode,
        it,
        pt
      ), U.return = H, U) : (U = u(U, F), U.return = H, U);
    }
    function st(H, U, F) {
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return U = Rd(
          "" + U,
          H.mode,
          F
        ), U.return = H, U;
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case z:
            return F = ou(
              U.type,
              U.key,
              U.props,
              null,
              H.mode,
              F
            ), us(F, U), F.return = H, F;
          case k:
            return U = Dd(
              U,
              H.mode,
              F
            ), U.return = H, U;
          case Y:
            return U = eo(U), st(H, U, F);
        }
        if (gt(U) || nt(U))
          return U = Ks(
            U,
            H.mode,
            F,
            null
          ), U.return = H, U;
        if (typeof U.then == "function")
          return st(H, pu(U), F);
        if (U.$$typeof === rt)
          return st(
            H,
            fu(H, U),
            F
          );
        gu(H, U);
      }
      return null;
    }
    function P(H, U, F, it) {
      var pt = U !== null ? U.key : null;
      if (typeof F == "string" && F !== "" || typeof F == "number" || typeof F == "bigint")
        return pt !== null ? null : C(H, U, "" + F, it);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case z:
            return F.key === pt ? j(H, U, F, it) : null;
          case k:
            return F.key === pt ? I(H, U, F, it) : null;
          case Y:
            return F = eo(F), P(H, U, F, it);
        }
        if (gt(F) || nt(F))
          return pt !== null ? null : K(H, U, F, it, null);
        if (typeof F.then == "function")
          return P(
            H,
            U,
            pu(F),
            it
          );
        if (F.$$typeof === rt)
          return P(
            H,
            U,
            fu(H, F),
            it
          );
        gu(H, F);
      }
      return null;
    }
    function q(H, U, F, it, pt) {
      if (typeof it == "string" && it !== "" || typeof it == "number" || typeof it == "bigint")
        return H = H.get(F) || null, C(U, H, "" + it, pt);
      if (typeof it == "object" && it !== null) {
        switch (it.$$typeof) {
          case z:
            return H = H.get(
              it.key === null ? F : it.key
            ) || null, j(U, H, it, pt);
          case k:
            return H = H.get(
              it.key === null ? F : it.key
            ) || null, I(U, H, it, pt);
          case Y:
            return it = eo(it), q(
              H,
              U,
              F,
              it,
              pt
            );
        }
        if (gt(it) || nt(it))
          return H = H.get(F) || null, K(U, H, it, pt, null);
        if (typeof it.then == "function")
          return q(
            H,
            U,
            F,
            pu(it),
            pt
          );
        if (it.$$typeof === rt)
          return q(
            H,
            U,
            F,
            fu(U, it),
            pt
          );
        gu(U, it);
      }
      return null;
    }
    function ft(H, U, F, it) {
      for (var pt = null, kt = null, St = U, Ct = U = 0, Me = null; St !== null && Ct < F.length; Ct++) {
        St.index > Ct ? (Me = St, St = null) : Me = St.sibling;
        var Ht = P(
          H,
          St,
          F[Ct],
          it
        );
        if (Ht === null) {
          St === null && (St = Me);
          break;
        }
        t && St && Ht.alternate === null && n(H, St), U = d(Ht, U, Ct), kt === null ? pt = Ht : kt.sibling = Ht, kt = Ht, St = Me;
      }
      if (Ct === F.length)
        return s(H, St), zt && Li(H, Ct), pt;
      if (St === null) {
        for (; Ct < F.length; Ct++)
          St = st(H, F[Ct], it), St !== null && (U = d(
            St,
            U,
            Ct
          ), kt === null ? pt = St : kt.sibling = St, kt = St);
        return zt && Li(H, Ct), pt;
      }
      for (St = r(St); Ct < F.length; Ct++)
        Me = q(
          St,
          H,
          Ct,
          F[Ct],
          it
        ), Me !== null && (t && (Ht = Me.alternate, Ht !== null && St.delete(Ht.key === null ? Ct : Ht.key)), U = d(
          Me,
          U,
          Ct
        ), kt === null ? pt = Me : kt.sibling = Me, kt = Me);
      return t && St.forEach(function(Rs) {
        return n(H, Rs);
      }), zt && Li(H, Ct), pt;
    }
    function vt(H, U, F, it) {
      if (F == null) throw Error(a(151));
      for (var pt = null, kt = null, St = U, Ct = U = 0, Me = null, Ht = F.next(); St !== null && !Ht.done; Ct++, Ht = F.next()) {
        St.index > Ct ? (Me = St, St = null) : Me = St.sibling;
        var Rs = P(H, St, Ht.value, it);
        if (Rs === null) {
          St === null && (St = Me);
          break;
        }
        t && St && Rs.alternate === null && n(H, St), U = d(Rs, U, Ct), kt === null ? pt = Rs : kt.sibling = Rs, kt = Rs, St = Me;
      }
      if (Ht.done)
        return s(H, St), zt && Li(H, Ct), pt;
      if (St === null) {
        for (; !Ht.done; Ct++, Ht = F.next())
          Ht = st(H, Ht.value, it), Ht !== null && (U = d(Ht, U, Ct), kt === null ? pt = Ht : kt.sibling = Ht, kt = Ht);
        return zt && Li(H, Ct), pt;
      }
      for (St = r(St); !Ht.done; Ct++, Ht = F.next())
        Ht = q(St, H, Ct, Ht.value, it), Ht !== null && (t && (Me = Ht.alternate, Me !== null && St.delete(
          Me.key === null ? Ct : Me.key
        )), U = d(Ht, U, Ct), kt === null ? pt = Ht : kt.sibling = Ht, kt = Ht);
      return t && St.forEach(function(T2) {
        return n(H, T2);
      }), zt && Li(H, Ct), pt;
    }
    function _t(H, U, F, it) {
      if (typeof F == "object" && F !== null && F.type === W && F.key === null && F.props.ref === void 0 && (F = F.props.children), typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case z:
            t: {
              for (var pt = F.key; U !== null; ) {
                if (U.key === pt) {
                  if (pt = F.type, pt === W) {
                    if (U.tag === 7) {
                      s(
                        H,
                        U.sibling
                      ), it = u(
                        U,
                        F.props.children
                      ), us(it, F), it.return = H, H = it;
                      break t;
                    }
                  } else if (U.elementType === pt || typeof pt == "object" && pt !== null && pt.$$typeof === Y && eo(pt) === U.type) {
                    s(
                      H,
                      U.sibling
                    ), it = u(U, F.props), us(it, F), it.return = H, H = it;
                    break t;
                  }
                  s(H, U);
                  break;
                } else n(H, U);
                U = U.sibling;
              }
              F.type === W ? (it = Ks(
                F.props.children,
                H.mode,
                it,
                F.key
              ), us(it, F), it.return = H, H = it) : (it = ou(
                F.type,
                F.key,
                F.props,
                null,
                H.mode,
                it
              ), us(it, F), it.return = H, H = it);
            }
            return v(H);
          case k:
            t: {
              for (pt = F.key; U !== null; ) {
                if (U.key === pt)
                  if (U.tag === 4 && U.stateNode.containerInfo === F.containerInfo && U.stateNode.implementation === F.implementation) {
                    s(
                      H,
                      U.sibling
                    ), it = u(U, F.children || []), it.return = H, H = it;
                    break t;
                  } else {
                    s(H, U);
                    break;
                  }
                else n(H, U);
                U = U.sibling;
              }
              it = Dd(F, H.mode, it), it.return = H, H = it;
            }
            return v(H);
          case Y:
            return F = eo(F), _t(
              H,
              U,
              F,
              it
            );
        }
        if (gt(F))
          return ft(
            H,
            U,
            F,
            it
          );
        if (nt(F)) {
          if (pt = nt(F), typeof pt != "function") throw Error(a(150));
          return F = pt.call(F), vt(
            H,
            U,
            F,
            it
          );
        }
        if (typeof F.then == "function")
          return _t(
            H,
            U,
            pu(F),
            it
          );
        if (F.$$typeof === rt)
          return _t(
            H,
            U,
            fu(H, F),
            it
          );
        gu(H, F);
      }
      return typeof F == "string" && F !== "" || typeof F == "number" || typeof F == "bigint" ? (F = "" + F, U !== null && U.tag === 6 ? (s(H, U.sibling), it = u(U, F), it.return = H, H = it) : (s(H, U), it = Rd(F, H.mode, it), it.return = H, H = it), v(H)) : s(H, U);
    }
    return function(H, U, F, it) {
      try {
        xr = 0;
        var pt = _t(
          H,
          U,
          F,
          it
        );
        return Jo = null, pt;
      } catch (St) {
        if (St === $o || St === hu) throw St;
        var kt = cn(29, St, null, H.mode);
        return kt.lanes = it, kt.return = H, kt;
      }
    };
  }
  var io = F0(!0), q0 = F0(!1), cs = !1;
  function Pd(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function kd(t, n) {
    t = t.updateQueue, n.updateQueue === t && (n.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function fs(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ds(t, n, s) {
    var r = t.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (qt & 2) !== 0) {
      var u = r.pending;
      return u === null ? n.next = n : (n.next = u.next, u.next = n), r.pending = n, n = su(t), R0(t, null, s), n;
    }
    return iu(t, r, n, s), su(t);
  }
  function Tr(t, n, s) {
    if (n = n.updateQueue, n !== null && (n = n.shared, (s & 4194048) !== 0)) {
      var r = n.lanes;
      r &= t.pendingLanes, s |= r, n.lanes = s, _v(t, s);
    }
  }
  function Hd(t, n) {
    var s = t.updateQueue, r = t.alternate;
    if (r !== null && (r = r.updateQueue, s === r)) {
      var u = null, d = null;
      if (s = s.firstBaseUpdate, s !== null) {
        do {
          var v = {
            lane: s.lane,
            tag: s.tag,
            payload: s.payload,
            callback: null,
            next: null
          };
          d === null ? u = d = v : d = d.next = v, s = s.next;
        } while (s !== null);
        d === null ? u = d = n : d = d.next = n;
      } else u = d = n;
      s = {
        baseState: r.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: d,
        shared: r.shared,
        callbacks: r.callbacks
      }, t.updateQueue = s;
      return;
    }
    t = s.lastBaseUpdate, t === null ? s.firstBaseUpdate = n : t.next = n, s.lastBaseUpdate = n;
  }
  var Id = !1;
  function Er() {
    if (Id) {
      var t = Qo;
      if (t !== null) throw t;
    }
  }
  function Cr(t, n, s, r) {
    Id = !1;
    var u = t.updateQueue;
    cs = !1;
    var d = u.firstBaseUpdate, v = u.lastBaseUpdate, C = u.shared.pending;
    if (C !== null) {
      u.shared.pending = null;
      var j = C, I = j.next;
      j.next = null, v === null ? d = I : v.next = I, v = j;
      var K = t.alternate;
      K !== null && (K = K.updateQueue, C = K.lastBaseUpdate, C !== v && (C === null ? K.firstBaseUpdate = I : C.next = I, K.lastBaseUpdate = j));
    }
    if (d !== null) {
      var st = u.baseState;
      v = 0, K = I = j = null, C = d;
      do {
        var P = C.lane & -536870913, q = P !== C.lane;
        if (q ? (Pt & P) === P : (r & P) === P) {
          P !== 0 && P === Ws && (Id = !0), K !== null && (K = K.next = {
            lane: 0,
            tag: C.tag,
            payload: C.payload,
            callback: null,
            next: null
          });
          t: {
            var ft = t, vt = C;
            P = n;
            var _t = s;
            switch (vt.tag) {
              case 1:
                if (ft = vt.payload, typeof ft == "function") {
                  st = ft.call(_t, st, P);
                  break t;
                }
                st = ft;
                break t;
              case 3:
                ft.flags = ft.flags & -65537 | 128;
              case 0:
                if (ft = vt.payload, P = typeof ft == "function" ? ft.call(_t, st, P) : ft, P == null) break t;
                st = M({}, st, P);
                break t;
              case 2:
                cs = !0;
            }
          }
          P = C.callback, P !== null && (t.flags |= 64, q && (t.flags |= 8192), q = u.callbacks, q === null ? u.callbacks = [P] : q.push(P));
        } else
          q = {
            lane: P,
            tag: C.tag,
            payload: C.payload,
            callback: C.callback,
            next: null
          }, K === null ? (I = K = q, j = st) : K = K.next = q, v |= P;
        if (C = C.next, C === null) {
          if (C = u.shared.pending, C === null)
            break;
          q = C, C = q.next, q.next = null, u.lastBaseUpdate = q, u.shared.pending = null;
        }
      } while (!0);
      K === null && (j = st), u.baseState = j, u.firstBaseUpdate = I, u.lastBaseUpdate = K, d === null && (u.shared.lanes = 0), bs |= v, t.lanes = v, t.memoizedState = st;
    }
  }
  function Y0(t, n) {
    if (typeof t != "function")
      throw Error(a(191, t));
    t.call(n);
  }
  function X0(t, n) {
    var s = t.callbacks;
    if (s !== null)
      for (t.callbacks = null, t = 0; t < s.length; t++)
        Y0(s[t], n);
  }
  var hs = Tt(null), yu = Tt(0);
  function K0(t, n) {
    t = ki, bt(yu, t), bt(hs, n), ki = t | n.baseLanes;
  }
  function Gd() {
    bt(yu, ki), bt(hs, hs.current);
  }
  function Fd() {
    ki = yu.current, Ot(hs), Ot(yu);
  }
  var Ge = Tt(null), Qe = null;
  function ms(t) {
    var n = t.alternate;
    bt(Fe, Fe.current & 1), bt(Ge, t), Qe === null && (n === null || hs.current !== null || n.memoizedState !== null) && (Qe = t);
  }
  function qd(t) {
    bt(Fe, Fe.current), bt(Ge, t), Qe === null && (Qe = t);
  }
  function Z0(t) {
    t.tag === 22 ? (bt(Fe, Fe.current), bt(Ge, t), Qe === null && (Qe = t)) : ps();
  }
  function ps() {
    bt(Fe, Fe.current), bt(Ge, Ge.current);
  }
  function An(t) {
    Ot(Ge), Qe === t && (Qe = null), Ot(Fe);
  }
  var Fe = Tt(0);
  function wr(t, n) {
    bt(Ge, Ge.current), bt(Fe, n);
  }
  function Yd(t) {
    Ot(Fe), Ot(Ge), Qe === t && (Qe = null);
  }
  function vu(t) {
    for (var n = t; n !== null; ) {
      if (n.tag === 13) {
        var s = n.memoizedState;
        if (s !== null && (s = s.dehydrated, s === null || mm(s) || pm(s)))
          return n;
      } else if (n.tag === 19 && n.memoizedProps.revealOrder !== "independent") {
        if ((n.flags & 128) !== 0) return n;
      } else if (n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return null;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
    return null;
  }
  var Vi = 0, Nt = null, ne = null, we = null, bu = !1, Wo = !1, so = !1, Su = 0, Ar = 0, ta = null, GO = 0;
  function ge() {
    throw Error(a(321));
  }
  function Xd(t, n) {
    if (n === null) return !1;
    for (var s = 0; s < n.length && s < t.length; s++)
      if (!wn(t[s], n[s])) return !1;
    return !0;
  }
  function Kd(t, n, s, r, u, d) {
    return Vi = d, Nt = n, n.memoizedState = null, n.updateQueue = null, n.lanes = 0, ot.H = t === null || t.memoizedState === null ? _b : Lb, so = !1, d = s(r, u), so = !1, Wo && (d = $0(
      n,
      s,
      r,
      u
    )), Q0(t), d;
  }
  function Q0(t) {
    ot.H = Mu;
    var n = ne !== null && ne.next !== null;
    if (Vi = 0, we = ne = Nt = null, bu = !1, Ar = 0, ta = null, n) throw Error(a(300));
    t === null || Ae || (t = t.dependencies, t !== null && cu(t) && (Ae = !0));
  }
  function $0(t, n, s, r) {
    Nt = t;
    var u = 0;
    do {
      if (Wo && (ta = null), Ar = 0, Wo = !1, 25 <= u) throw Error(a(301));
      if (u += 1, we = ne = null, t.updateQueue != null) {
        var d = t.updateQueue;
        d.lastEffect = null, d.events = null, d.stores = null, d.memoCache != null && (d.memoCache.index = 0);
      }
      ot.H = $O, d = n(s, r);
    } while (Wo);
    return d;
  }
  function FO() {
    var t = ot.H, n = t.useState()[0];
    return n = typeof n.then == "function" ? Mr(n) : n, t = t.useState()[0], (ne !== null ? ne.memoizedState : null) !== t && (Nt.flags |= 1024), n;
  }
  function Zd() {
    var t = Su !== 0;
    return Su = 0, t;
  }
  function Qd(t, n, s) {
    n.updateQueue = t.updateQueue, n.flags &= -2053, t.lanes &= ~s;
  }
  function $d(t) {
    if (bu) {
      for (t = t.memoizedState; t !== null; ) {
        var n = t.queue;
        n !== null && (n.pending = null), t = t.next;
      }
      bu = !1;
    }
    Vi = 0, we = ne = Nt = null, Wo = !1, Ar = Su = 0, ta = null;
  }
  function sn() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return we === null ? Nt.memoizedState = we = t : we = we.next = t, we;
  }
  function Te() {
    if (ne === null) {
      var t = Nt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = ne.next;
    var n = we === null ? Nt.memoizedState : we.next;
    if (n !== null)
      we = n, ne = t;
    else {
      if (t === null)
        throw Nt.alternate === null ? Error(a(467)) : Error(a(310));
      ne = t, t = {
        memoizedState: ne.memoizedState,
        baseState: ne.baseState,
        baseQueue: ne.baseQueue,
        queue: ne.queue,
        next: null
      }, we === null ? Nt.memoizedState = we = t : we = we.next = t;
    }
    return we;
  }
  function xu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Mr(t) {
    var n = Ar;
    return Ar += 1, ta === null && (ta = []), t = H0(ta, t, n), n = Nt, (we === null ? n.memoizedState : we.next) === null && (n = n.alternate, ot.H = n === null || n.memoizedState === null ? _b : Lb), t;
  }
  function Tu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Mr(t);
      if (t.$$typeof === Q) return;
      if (t.$$typeof === rt) return Ie(t);
    }
    throw Error(a(438, String(t)));
  }
  function Jd(t) {
    var n = null, s = Nt.updateQueue;
    if (s !== null && (n = s.memoCache), n == null) {
      var r = Nt.alternate;
      r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (n = {
        data: r.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (n == null && (n = { data: [], index: 0 }), s === null && (s = xu(), Nt.updateQueue = s), s.memoCache = n, s = n.data[n.index], s === void 0)
      for (s = n.data[n.index] = Array(t), r = 0; r < t; r++)
        s[r] = Rt;
    return n.index++, s;
  }
  function Bi(t, n) {
    return typeof n == "function" ? n(t) : n;
  }
  function Eu(t) {
    var n = Te();
    return Wd(n, ne, t);
  }
  function Wd(t, n, s) {
    var r = t.queue;
    if (r === null) throw Error(a(311));
    r.lastRenderedReducer = s;
    var u = t.baseQueue, d = r.pending;
    if (d !== null) {
      if (u !== null) {
        var v = u.next;
        u.next = d.next, d.next = v;
      }
      n.baseQueue = u = d, r.pending = null;
    }
    if (d = t.baseState, u === null) t.memoizedState = d;
    else {
      n = u.next;
      var C = v = null, j = null, I = n, K = !1;
      do {
        var st = I.lane & -536870913;
        if (st !== I.lane ? (Pt & st) === st : (Vi & st) === st) {
          var P = I.revertLane;
          if (P === 0)
            j !== null && (j = j.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: I.action,
              hasEagerState: I.hasEagerState,
              eagerState: I.eagerState,
              next: null
            }), st === Ws && (K = !0);
          else if ((Vi & P) === P) {
            I = I.next, P === Ws && (K = !0);
            continue;
          } else
            st = {
              lane: 0,
              revertLane: I.revertLane,
              gesture: null,
              action: I.action,
              hasEagerState: I.hasEagerState,
              eagerState: I.eagerState,
              next: null
            }, j === null ? (C = j = st, v = d) : j = j.next = st, Nt.lanes |= P, bs |= P;
          st = I.action, so && s(d, st), d = I.hasEagerState ? I.eagerState : s(d, st);
        } else
          P = {
            lane: st,
            revertLane: I.revertLane,
            gesture: I.gesture,
            action: I.action,
            hasEagerState: I.hasEagerState,
            eagerState: I.eagerState,
            next: null
          }, j === null ? (C = j = P, v = d) : j = j.next = P, Nt.lanes |= st, bs |= st;
        I = I.next;
      } while (I !== null && I !== n);
      if (j === null ? v = d : j.next = C, !wn(d, t.memoizedState) && (Ae = !0, K && (s = Qo, s !== null)))
        throw s;
      t.memoizedState = d, t.baseState = v, t.baseQueue = j, r.lastRenderedState = d;
    }
    return u === null && (r.lanes = 0), [t.memoizedState, r.dispatch];
  }
  function th(t) {
    var n = Te(), s = n.queue;
    if (s === null) throw Error(a(311));
    s.lastRenderedReducer = t;
    var r = s.dispatch, u = s.pending, d = n.memoizedState;
    if (u !== null) {
      s.pending = null;
      var v = u = u.next;
      do
        d = t(d, v.action), v = v.next;
      while (v !== u);
      wn(d, n.memoizedState) || (Ae = !0), n.memoizedState = d, n.baseQueue === null && (n.baseState = d), s.lastRenderedState = d;
    }
    return [d, r];
  }
  function J0(t, n, s) {
    var r = Nt, u = Te(), d = zt;
    if (d) {
      if (s === void 0) throw Error(a(407));
      s = s();
    } else s = n();
    var v = !wn(
      (ne || u).memoizedState,
      s
    );
    if (v && (u.memoizedState = s, Ae = !0), u = u.queue, ih(eb.bind(null, r, u, t), [
      t
    ]), t = u.getSnapshot !== n || v || we !== null && (we.memoizedState.tag & 1) !== 0, ea(
      t ? 9 : 8,
      { destroy: void 0 },
      tb.bind(null, r, u, s, n),
      null
    ), t) {
      if (r.flags |= 2048, se === null) throw Error(a(349));
      d || (Vi & 127) !== 0 || W0(r, n, s);
    }
    return s;
  }
  function W0(t, n, s) {
    t.flags |= 16384, t = { getSnapshot: n, value: s }, n = Nt.updateQueue, n === null ? (n = xu(), Nt.updateQueue = n, n.stores = [t]) : (s = n.stores, s === null ? n.stores = [t] : s.push(t));
  }
  function tb(t, n, s, r) {
    n.value = s, n.getSnapshot = r, nb(n) && ib(t);
  }
  function eb(t, n, s) {
    return s(function() {
      nb(n) && ib(t);
    });
  }
  function nb(t) {
    var n = t.getSnapshot;
    t = t.value;
    try {
      var s = n();
      return !wn(t, s);
    } catch {
      return !0;
    }
  }
  function ib(t) {
    var n = Xs(t, 2);
    n !== null && mn(n, t, 2);
  }
  function eh(t) {
    var n = sn();
    if (typeof t == "function") {
      var s = t;
      if (t = s(), so) {
        ns(!0);
        try {
          s();
        } finally {
          ns(!1);
        }
      }
    }
    return n.memoizedState = n.baseState = t, n.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Bi,
      lastRenderedState: t
    }, n;
  }
  function sb(t, n, s, r) {
    return t.baseState = s, Wd(
      t,
      ne,
      typeof r == "function" ? r : Bi
    );
  }
  function qO(t, n, s, r, u) {
    if (Au(t)) throw Error(a(485));
    if (t = n.action, t !== null) {
      var d = {
        payload: u,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(v) {
          d.listeners.push(v);
        }
      };
      ot.T !== null ? s(!0) : d.isTransition = !1, r(d), s = n.pending, s === null ? (d.next = n.pending = d, ob(n, d)) : (d.next = s.next, n.pending = s.next = d);
    }
  }
  function ob(t, n) {
    var s = n.action, r = n.payload, u = t.state;
    if (n.isTransition) {
      var d = ot.T, v = {};
      v.types = d !== null ? d.types : null, ot.T = v;
      try {
        var C = s(u, r), j = ot.S;
        j !== null && j(v, C), ab(t, n, C);
      } catch (I) {
        nh(t, n, I);
      } finally {
        d !== null && v.types !== null && (d.types = v.types), ot.T = d;
      }
    } else
      try {
        d = s(u, r), ab(t, n, d);
      } catch (I) {
        nh(t, n, I);
      }
  }
  function ab(t, n, s) {
    s !== null && typeof s == "object" && typeof s.then == "function" ? s.then(
      function(r) {
        rb(t, n, r);
      },
      function(r) {
        return nh(t, n, r);
      }
    ) : rb(t, n, s);
  }
  function rb(t, n, s) {
    n.status = "fulfilled", n.value = s, lb(n), t.state = s, n = t.pending, n !== null && (s = n.next, s === n ? t.pending = null : (s = s.next, n.next = s, ob(t, s)));
  }
  function nh(t, n, s) {
    var r = t.pending;
    if (t.pending = null, r !== null) {
      r = r.next;
      do
        n.status = "rejected", n.reason = s, lb(n), n = n.next;
      while (n !== r);
    }
    t.action = null;
  }
  function lb(t) {
    t = t.listeners;
    for (var n = 0; n < t.length; n++) (0, t[n])();
  }
  function ub(t, n) {
    return n;
  }
  function cb(t, n) {
    if (zt) {
      var s = se.formState;
      if (s !== null) {
        t: {
          var r = Nt;
          if (zt) {
            if (re) {
              e: {
                for (var u = re, d = Pn; u.nodeType !== 8; ) {
                  if (!d) {
                    u = null;
                    break e;
                  }
                  if (u = Hn(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break e;
                  }
                }
                d = u.data, u = d === "F!" || d === "F" ? u : null;
              }
              if (u) {
                re = Hn(
                  u.nextSibling
                ), r = u.data === "F!";
                break t;
              }
            }
            rs(r);
          }
          r = !1;
        }
        r && (n = s[0]);
      }
    }
    return s = sn(), s.memoizedState = s.baseState = n, r = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ub,
      lastRenderedState: n
    }, s.queue = r, s = Db.bind(
      null,
      Nt,
      r
    ), r.dispatch = s, r = eh(!1), d = lh.bind(
      null,
      Nt,
      !1,
      r.queue
    ), r = sn(), u = {
      state: n,
      dispatch: null,
      action: t,
      pending: null
    }, r.queue = u, s = qO.bind(
      null,
      Nt,
      u,
      d,
      s
    ), u.dispatch = s, r.memoizedState = t, [n, s, !1];
  }
  function fb(t) {
    var n = Te();
    return db(n, ne, t);
  }
  function db(t, n, s) {
    if (n = Wd(
      t,
      n,
      ub
    )[0], t = Eu(Bi)[0], typeof n == "object" && n !== null && typeof n.then == "function")
      try {
        var r = Mr(n);
      } catch (v) {
        throw v === $o ? hu : v;
      }
    else r = n;
    n = Te();
    var u = n.queue, d = u.dispatch;
    return s !== n.memoizedState && (Nt.flags |= 2048, ea(
      9,
      { destroy: void 0 },
      YO.bind(null, u, s),
      null
    )), [r, d, t];
  }
  function YO(t, n) {
    t.action = n;
  }
  function hb(t) {
    var n = Te(), s = ne;
    if (s !== null)
      return db(n, s, t);
    Te(), n = n.memoizedState, s = Te();
    var r = s.queue.dispatch;
    return s.memoizedState = t, [n, r, !1];
  }
  function ea(t, n, s, r) {
    return t = { tag: t, create: s, deps: r, inst: n, next: null }, n = Nt.updateQueue, n === null && (n = xu(), Nt.updateQueue = n), s = n.lastEffect, s === null ? n.lastEffect = t.next = t : (r = s.next, s.next = t, t.next = r, n.lastEffect = t), t;
  }
  function mb() {
    return Te().memoizedState;
  }
  function Cu(t, n, s, r) {
    var u = sn();
    Nt.flags |= t, u.memoizedState = ea(
      1 | n,
      { destroy: void 0 },
      s,
      r === void 0 ? null : r
    );
  }
  function wu(t, n, s, r) {
    var u = Te();
    r = r === void 0 ? null : r;
    var d = u.memoizedState.inst;
    ne !== null && r !== null && Xd(r, ne.memoizedState.deps) ? u.memoizedState = ea(n, d, s, r) : (Nt.flags |= t, u.memoizedState = ea(
      1 | n,
      d,
      s,
      r
    ));
  }
  function pb(t, n) {
    Cu(8390656, 8, t, n);
  }
  function ih(t, n) {
    wu(2048, 8, t, n);
  }
  function XO(t) {
    Nt.flags |= 4;
    var n = Nt.updateQueue;
    if (n === null)
      n = xu(), Nt.updateQueue = n, n.events = [t];
    else {
      var s = n.events;
      s === null ? n.events = [t] : s.push(t);
    }
  }
  function gb(t) {
    var n = Te().memoizedState;
    return XO({ ref: n, nextImpl: t }), function() {
      if ((qt & 2) !== 0) throw Error(a(440));
      return n.impl.apply(void 0, arguments);
    };
  }
  function yb(t, n) {
    return wu(4, 2, t, n);
  }
  function vb(t, n) {
    return wu(4, 4, t, n);
  }
  function bb(t, n) {
    if (typeof n == "function") {
      t = t();
      var s = n(t);
      return function() {
        typeof s == "function" ? s() : n(null);
      };
    }
    if (n != null)
      return t = t(), n.current = t, function() {
        n.current = null;
      };
  }
  function Sb(t, n, s) {
    s = s != null ? s.concat([t]) : null, wu(4, 4, bb.bind(null, n, t), s);
  }
  function sh() {
  }
  function xb(t, n) {
    var s = Te();
    n = n === void 0 ? null : n;
    var r = s.memoizedState;
    return n !== null && Xd(n, r[1]) ? r[0] : (s.memoizedState = [t, n], t);
  }
  function Tb(t, n) {
    var s = Te();
    n = n === void 0 ? null : n;
    var r = s.memoizedState;
    if (n !== null && Xd(n, r[1]))
      return r[0];
    if (r = t(), so) {
      ns(!0);
      try {
        t();
      } finally {
        ns(!1);
      }
    }
    return s.memoizedState = [r, n], r;
  }
  function oh(t, n, s) {
    return s === void 0 || (Vi & 1073741824) !== 0 && (Pt & 261930) === 0 ? t.memoizedState = n : (t.memoizedState = s, t = _1(), Nt.lanes |= t, bs |= t, s);
  }
  function Eb(t, n, s, r) {
    return wn(s, n) ? s : hs.current !== null ? (t = oh(t, s, r), wn(t, n) || (Ae = !0), t) : (Vi & 106) === 0 || (Vi & 1073741824) !== 0 && (Pt & 261930) === 0 ? (Ae = !0, t.memoizedState = s) : (t = _1(), Nt.lanes |= t, bs |= t, n);
  }
  function Cb(t, n, s, r, u) {
    var d = dt.p;
    dt.p = d !== 0 && 8 > d ? d : 8;
    var v = ot.T, C = {};
    C.types = v !== null ? v.types : null, ot.T = C, lh(t, !1, n, s);
    try {
      var j = u(), I = ot.S;
      if (I !== null && I(C, j), j !== null && typeof j == "object" && typeof j.then == "function") {
        var K = IO(
          j,
          r
        );
        Rr(
          t,
          n,
          K,
          On(t)
        );
      } else
        Rr(
          t,
          n,
          r,
          On(t)
        );
    } catch (st) {
      Rr(
        t,
        n,
        { then: function() {
        }, status: "rejected", reason: st },
        On()
      );
    } finally {
      dt.p = d, v !== null && C.types !== null && (v.types = C.types), ot.T = v;
    }
  }
  function KO() {
  }
  function ah(t, n, s, r) {
    if (t.tag !== 5) throw Error(a(476));
    var u = wb(t).queue;
    Cb(
      t,
      u,
      n,
      Vt,
      s === null ? KO : function() {
        return Ab(t), s(r);
      }
    );
  }
  function wb(t) {
    var n = t.memoizedState;
    if (n !== null) return n;
    n = {
      memoizedState: Vt,
      baseState: Vt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Bi,
        lastRenderedState: Vt
      },
      next: null
    };
    var s = {};
    return n.next = {
      memoizedState: s,
      baseState: s,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Bi,
        lastRenderedState: s
      },
      next: null
    }, t.memoizedState = n, t = t.alternate, t !== null && (t.memoizedState = n), n;
  }
  function Ab(t) {
    var n = wb(t);
    n.next === null && (n = t.alternate.memoizedState), Rr(
      t,
      n.next.queue,
      {},
      On()
    );
  }
  function rh() {
    return Ie(Sa);
  }
  function Mb() {
    return Te().memoizedState;
  }
  function Rb() {
    return Te().memoizedState;
  }
  function ZO(t) {
    for (var n = t.return; n !== null; ) {
      switch (n.tag) {
        case 24:
        case 3:
          var s = On();
          t = fs(s);
          var r = ds(n, t, s);
          r !== null && (mn(r, n, s), Tr(r, n, s)), n = { cache: zd() }, t.payload = n;
          return;
      }
      n = n.return;
    }
  }
  function QO(t, n, s) {
    var r = On();
    s = {
      lane: r,
      revertLane: 0,
      gesture: null,
      action: s,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Au(t) ? Ob(n, s) : (s = Ad(t, n, s, r), s !== null && (mn(s, t, r), Nb(s, n, r)));
  }
  function Db(t, n, s) {
    var r = On();
    Rr(t, n, s, r);
  }
  function Rr(t, n, s, r) {
    var u = {
      lane: r,
      revertLane: 0,
      gesture: null,
      action: s,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Au(t)) Ob(n, u);
    else {
      var d = t.alternate;
      if (t.lanes === 0 && (d === null || d.lanes === 0) && (d = n.lastRenderedReducer, d !== null))
        try {
          var v = n.lastRenderedState, C = d(v, s);
          if (u.hasEagerState = !0, u.eagerState = C, wn(C, v))
            return iu(t, n, u, 0), se === null && nu(), !1;
        } catch {
        }
      if (s = Ad(t, n, u, r), s !== null)
        return mn(s, t, r), Nb(s, n, r), !0;
    }
    return !1;
  }
  function lh(t, n, s, r) {
    if (r = {
      lane: 2,
      revertLane: Jh(),
      gesture: null,
      action: r,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Au(t)) {
      if (n) throw Error(a(479));
    } else
      n = Ad(
        t,
        s,
        r,
        2
      ), n !== null && mn(n, t, 2);
  }
  function Au(t) {
    var n = t.alternate;
    return t === Nt || n !== null && n === Nt;
  }
  function Ob(t, n) {
    Wo = bu = !0;
    var s = t.pending;
    s === null ? n.next = n : (n.next = s.next, s.next = n), t.pending = n;
  }
  function Nb(t, n, s) {
    if ((s & 4194048) !== 0) {
      var r = n.lanes;
      r &= t.pendingLanes, s |= r, n.lanes = s, _v(t, s);
    }
  }
  var Mu = {
    readContext: Ie,
    use: Tu,
    useCallback: ge,
    useContext: ge,
    useEffect: ge,
    useImperativeHandle: ge,
    useLayoutEffect: ge,
    useInsertionEffect: ge,
    useMemo: ge,
    useReducer: ge,
    useRef: ge,
    useState: ge,
    useDebugValue: ge,
    useDeferredValue: ge,
    useTransition: ge,
    useSyncExternalStore: ge,
    useId: ge,
    useHostTransitionStatus: ge,
    useFormState: ge,
    useActionState: ge,
    useOptimistic: ge,
    useMemoCache: ge,
    useCacheRefresh: ge,
    useEffectEvent: ge
  }, _b = {
    readContext: Ie,
    use: Tu,
    useCallback: function(t, n) {
      return sn().memoizedState = [
        t,
        n === void 0 ? null : n
      ], t;
    },
    useContext: Ie,
    useEffect: pb,
    useImperativeHandle: function(t, n, s) {
      s = s != null ? s.concat([t]) : null, Cu(
        4194308,
        4,
        bb.bind(null, n, t),
        s
      );
    },
    useLayoutEffect: function(t, n) {
      return Cu(4194308, 4, t, n);
    },
    useInsertionEffect: function(t, n) {
      Cu(4, 2, t, n);
    },
    useMemo: function(t, n) {
      var s = sn();
      n = n === void 0 ? null : n;
      var r = t();
      if (so) {
        ns(!0);
        try {
          t();
        } finally {
          ns(!1);
        }
      }
      return s.memoizedState = [r, n], r;
    },
    useReducer: function(t, n, s) {
      var r = sn();
      if (s !== void 0) {
        var u = s(n);
        if (so) {
          ns(!0);
          try {
            s(n);
          } finally {
            ns(!1);
          }
        }
      } else u = n;
      return r.memoizedState = r.baseState = u, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: u
      }, r.queue = t, t = t.dispatch = QO.bind(
        null,
        Nt,
        t
      ), [r.memoizedState, t];
    },
    useRef: function(t) {
      var n = sn();
      return t = { current: t }, n.memoizedState = t;
    },
    useState: function(t) {
      t = eh(t);
      var n = t.queue, s = Db.bind(null, Nt, n);
      return n.dispatch = s, [t.memoizedState, s];
    },
    useDebugValue: sh,
    useDeferredValue: function(t, n) {
      var s = sn();
      return oh(s, t, n);
    },
    useTransition: function() {
      var t = eh(!1);
      return t = Cb.bind(
        null,
        Nt,
        t.queue,
        !0,
        !1
      ), sn().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, n, s) {
      var r = Nt, u = sn();
      if (zt) {
        if (s === void 0)
          throw Error(a(407));
        s = s();
      } else {
        if (s = n(), se === null)
          throw Error(a(349));
        (Pt & 127) !== 0 || W0(r, n, s);
      }
      u.memoizedState = s;
      var d = { value: s, getSnapshot: n };
      return u.queue = d, pb(eb.bind(null, r, d, t), [
        t
      ]), r.flags |= 2048, ea(
        9,
        { destroy: void 0 },
        tb.bind(
          null,
          r,
          d,
          s,
          n
        ),
        null
      ), s;
    },
    useId: function() {
      var t = sn(), n = se.identifierPrefix;
      if (zt) {
        var s = ri, r = ai;
        s = (r & ~(1 << 32 - En(r) - 1)).toString(32) + s, n = "_" + n + "R_" + s, s = Su++, 0 < s && (n += "H" + s.toString(32)), n += "_";
      } else
        s = GO++, n = "_" + n + "r_" + s.toString(32) + "_";
      return t.memoizedState = n;
    },
    useHostTransitionStatus: rh,
    useFormState: cb,
    useActionState: cb,
    useOptimistic: function(t) {
      var n = sn();
      n.memoizedState = n.baseState = t;
      var s = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return n.queue = s, n = lh.bind(
        null,
        Nt,
        !0,
        s
      ), s.dispatch = n, [t, n];
    },
    useMemoCache: Jd,
    useCacheRefresh: function() {
      return sn().memoizedState = ZO.bind(
        null,
        Nt
      );
    },
    useEffectEvent: function(t) {
      var n = sn(), s = { impl: t };
      return n.memoizedState = s, function() {
        if ((qt & 2) !== 0)
          throw Error(a(440));
        return s.impl.apply(void 0, arguments);
      };
    }
  }, Lb = {
    readContext: Ie,
    use: Tu,
    useCallback: xb,
    useContext: Ie,
    useEffect: ih,
    useImperativeHandle: Sb,
    useInsertionEffect: yb,
    useLayoutEffect: vb,
    useMemo: Tb,
    useReducer: Eu,
    useRef: mb,
    useState: function() {
      return Eu(Bi);
    },
    useDebugValue: sh,
    useDeferredValue: function(t, n) {
      var s = Te();
      return Eb(
        s,
        ne.memoizedState,
        t,
        n
      );
    },
    useTransition: function() {
      var t = Eu(Bi)[0], n = Te().memoizedState;
      return [
        typeof t == "boolean" ? t : Mr(t),
        n
      ];
    },
    useSyncExternalStore: J0,
    useId: Mb,
    useHostTransitionStatus: rh,
    useFormState: fb,
    useActionState: fb,
    useOptimistic: function(t, n) {
      var s = Te();
      return sb(s, ne, t, n);
    },
    useMemoCache: Jd,
    useCacheRefresh: Rb,
    useEffectEvent: gb
  }, $O = {
    readContext: Ie,
    use: Tu,
    useCallback: xb,
    useContext: Ie,
    useEffect: ih,
    useImperativeHandle: Sb,
    useInsertionEffect: yb,
    useLayoutEffect: vb,
    useMemo: Tb,
    useReducer: th,
    useRef: mb,
    useState: function() {
      return th(Bi);
    },
    useDebugValue: sh,
    useDeferredValue: function(t, n) {
      var s = Te();
      return ne === null ? oh(s, t, n) : Eb(
        s,
        ne.memoizedState,
        t,
        n
      );
    },
    useTransition: function() {
      var t = th(Bi)[0], n = Te().memoizedState;
      return [
        typeof t == "boolean" ? t : Mr(t),
        n
      ];
    },
    useSyncExternalStore: J0,
    useId: Mb,
    useHostTransitionStatus: rh,
    useFormState: hb,
    useActionState: hb,
    useOptimistic: function(t, n) {
      var s = Te();
      return ne !== null ? sb(s, ne, t, n) : (s.baseState = t, [t, s.queue.dispatch]);
    },
    useMemoCache: Jd,
    useCacheRefresh: Rb,
    useEffectEvent: gb
  };
  function uh(t, n, s, r) {
    n = t.memoizedState, s = s(r, n), s = s == null ? n : M({}, n, s), t.memoizedState = s, t.lanes === 0 && (t.updateQueue.baseState = s);
  }
  var ch = {
    enqueueSetState: function(t, n, s) {
      t = t._reactInternals;
      var r = On(), u = fs(r);
      u.payload = n, s != null && (u.callback = s), n = ds(t, u, r), n !== null && (mn(n, t, r), Tr(n, t, r));
    },
    enqueueReplaceState: function(t, n, s) {
      t = t._reactInternals;
      var r = On(), u = fs(r);
      u.tag = 1, u.payload = n, s != null && (u.callback = s), n = ds(t, u, r), n !== null && (mn(n, t, r), Tr(n, t, r));
    },
    enqueueForceUpdate: function(t, n) {
      t = t._reactInternals;
      var s = On(), r = fs(s);
      r.tag = 2, n != null && (r.callback = n), n = ds(t, r, s), n !== null && (mn(n, t, s), Tr(n, t, s));
    }
  };
  function jb(t, n, s, r, u, d, v) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(r, d, v) : n.prototype && n.prototype.isPureReactComponent ? !mr(s, r) || !mr(u, d) : !0;
  }
  function zb(t, n, s, r) {
    t = n.state, typeof n.componentWillReceiveProps == "function" && n.componentWillReceiveProps(s, r), typeof n.UNSAFE_componentWillReceiveProps == "function" && n.UNSAFE_componentWillReceiveProps(s, r), n.state !== t && ch.enqueueReplaceState(n, n.state, null);
  }
  function oo(t, n) {
    var s = n;
    if ("ref" in n) {
      s = {};
      for (var r in n)
        r !== "ref" && (s[r] = n[r]);
    }
    if (t = t.defaultProps) {
      s === n && (s = M({}, s));
      for (var u in t)
        s[u] === void 0 && (s[u] = t[u]);
    }
    return s;
  }
  function Vb(t) {
    eu(t);
  }
  function Bb(t) {
    console.error(t);
  }
  function Ub(t) {
    eu(t);
  }
  function Ru(t, n) {
    try {
      var s = t.onUncaughtError;
      s(n.value, { componentStack: n.stack });
    } catch (r) {
      setTimeout(function() {
        throw r;
      });
    }
  }
  function Pb(t, n, s) {
    try {
      var r = t.onCaughtError;
      r(s.value, {
        componentStack: s.stack,
        errorBoundary: n.tag === 1 ? n.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function fh(t, n, s) {
    return s = fs(s), s.tag = 3, s.payload = { element: null }, s.callback = function() {
      Ru(t, n);
    }, s;
  }
  function kb(t) {
    return t = fs(t), t.tag = 3, t;
  }
  function Hb(t, n, s, r) {
    var u = s.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var d = r.value;
      t.payload = function() {
        return u(d);
      }, t.callback = function() {
        Pb(n, s, r);
      };
    }
    var v = s.stateNode;
    v !== null && typeof v.componentDidCatch == "function" && (t.callback = function() {
      Pb(n, s, r), typeof u != "function" && (Ss === null ? Ss = /* @__PURE__ */ new Set([this]) : Ss.add(this));
      var C = r.stack;
      this.componentDidCatch(r.value, {
        componentStack: C !== null ? C : ""
      });
    });
  }
  function JO(t, n, s, r, u) {
    if (s.flags |= 32768, r !== null && typeof r == "object" && typeof r.then == "function") {
      if (n = s.alternate, n !== null && $s(
        n,
        s,
        u,
        !0
      ), s = Ge.current, s !== null) {
        switch (s.tag) {
          case 31:
          case 13:
          case 19:
            return Qe === null ? Zu() : s.alternate === null && ye === 0 && (ye = 3), s.flags &= -257, s.flags |= 65536, s.lanes = u, r === mu ? s.flags |= 16384 : (n = s.updateQueue, n === null ? s.updateQueue = /* @__PURE__ */ new Set([r]) : n.add(r), Zh(t, r, u)), !1;
          case 22:
            return s.flags |= 65536, r === mu ? s.flags |= 16384 : (n = s.updateQueue, n === null ? (n = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([r])
            }, s.updateQueue = n) : (s = n.retryQueue, s === null ? n.retryQueue = /* @__PURE__ */ new Set([r]) : s.add(r)), Zh(t, r, u)), !1;
        }
        throw Error(a(435, s.tag));
      }
      return Zh(t, r, u), Zu(), !1;
    }
    if (zt)
      return n = Ge.current, n !== null ? ((n.flags & 65536) === 0 && (n.flags |= 256), n.flags |= 65536, n.lanes = u, r !== Nd && (t = Error(a(422), { cause: r }), yr(Vn(t, s)))) : (r !== Nd && (n = Error(a(423), {
        cause: r
      }), yr(
        Vn(n, s)
      )), t = t.current.alternate, t.flags |= 65536, u &= -u, t.lanes |= u, r = Vn(r, s), u = fh(
        t.stateNode,
        r,
        u
      ), Hd(t, u), ye !== 4 && (ye = 2)), !1;
    var d = Error(a(520), { cause: r });
    if (d = Vn(d, s), Vr === null ? Vr = [d] : Vr.push(d), ye !== 4 && (ye = 2), n === null) return !0;
    r = Vn(r, s), s = n;
    do {
      switch (s.tag) {
        case 3:
          return s.flags |= 65536, t = u & -u, s.lanes |= t, t = fh(s.stateNode, r, t), Hd(s, t), !1;
        case 1:
          if (n = s.type, d = s.stateNode, (s.flags & 128) === 0 && (typeof n.getDerivedStateFromError == "function" || d !== null && typeof d.componentDidCatch == "function" && (Ss === null || !Ss.has(d))))
            return s.flags |= 65536, u &= -u, s.lanes |= u, u = kb(u), Hb(
              u,
              t,
              s,
              r
            ), Hd(s, u), !1;
          break;
        case 22:
          if (s.memoizedState !== null)
            return s.flags |= 65536, !1;
      }
      s = s.return;
    } while (s !== null);
    return !1;
  }
  var dh = Error(a(461)), Ae = !1;
  function Oe(t, n, s, r) {
    n.child = t === null ? q0(n, null, s, r) : io(
      n,
      t.child,
      s,
      r
    );
  }
  function Ib(t, n, s, r, u) {
    s = s.render;
    var d = n.ref;
    if ("ref" in r) {
      var v = {};
      for (var C in r)
        C !== "ref" && (v[C] = r[C]);
    } else v = r;
    return Js(n), r = Kd(
      t,
      n,
      s,
      v,
      d,
      u
    ), C = Zd(), t !== null && !Ae ? (Qd(t, n, u), Ui(t, n, u)) : (zt && C && ru(n), n.flags |= 1, Oe(t, n, r, u), n.child);
  }
  function Gb(t, n, s, r, u) {
    if (t === null) {
      var d = s.type;
      return typeof d == "function" && !Md(d) && d.defaultProps === void 0 && s.compare === null ? (n.tag = 15, n.type = d, Fb(
        t,
        n,
        d,
        r,
        u
      )) : (t = ou(
        s.type,
        null,
        r,
        n,
        n.mode,
        u
      ), t.ref = n.ref, t.return = n, n.child = t);
    }
    if (d = t.child, !Sh(t, u)) {
      var v = d.memoizedProps;
      if (s = s.compare, s = s !== null ? s : mr, s(v, r) && t.ref === n.ref)
        return Ui(t, n, u);
    }
    return n.flags |= 1, t = _i(d, r), t.ref = n.ref, t.return = n, n.child = t;
  }
  function Fb(t, n, s, r, u) {
    if (t !== null) {
      var d = t.memoizedProps;
      if (mr(d, r) && t.ref === n.ref)
        if (Ae = !1, n.pendingProps = r = d, Sh(t, u))
          (t.flags & 131072) !== 0 && (Ae = !0);
        else
          return n.lanes = t.lanes, Ui(t, n, u);
    }
    return hh(
      t,
      n,
      s,
      r,
      u
    );
  }
  function qb(t, n, s, r) {
    var u = r.children, d = t !== null ? t.memoizedState : null;
    if (t === null && n.stateNode === null && (n.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), r.mode === "hidden") {
      if ((n.flags & 128) !== 0) {
        if (d = d !== null ? d.baseLanes | s : s, t !== null) {
          for (r = n.child = t.child, u = 0; r !== null; )
            u = u | r.lanes | r.childLanes, r = r.sibling;
          r = u & ~d;
        } else r = 0, n.child = null;
        return Yb(
          t,
          n,
          d,
          s,
          r
        );
      }
      if ((s & 536870912) !== 0)
        n.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && du(
          n,
          d !== null ? d.cachePool : null
        ), d !== null ? K0(n, d) : Gd(), Z0(n);
      else
        return r = n.lanes = 536870912, Yb(
          t,
          n,
          d !== null ? d.baseLanes | s : s,
          s,
          r
        );
    } else
      d !== null ? (du(n, d.cachePool), K0(n, d), ps(), n.memoizedState = null) : (t !== null && du(n, null), Gd(), ps());
    return Oe(t, n, u, s), n.child;
  }
  function Dr(t, n) {
    return t !== null && t.tag === 22 || n.stateNode !== null || (n.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.sibling;
  }
  function Yb(t, n, s, r, u) {
    var d = Bd();
    return d = d === null ? null : { parent: Ce._currentValue, pool: d }, n.memoizedState = {
      baseLanes: s,
      cachePool: d
    }, t !== null && du(n, null), Gd(), Z0(n), t !== null && $s(t, n, r, !0), n.childLanes = u, null;
  }
  function Du(t, n) {
    return n = Ou(
      { mode: n.mode, children: n.children },
      t.mode
    ), n.ref = t.ref, t.child = n, n.return = t, n;
  }
  function Xb(t, n, s) {
    return io(n, t.child, null, s), t = Du(n, n.pendingProps), t.flags |= 2, An(n), n.memoizedState = null, t;
  }
  function WO(t, n, s) {
    var r = n.pendingProps, u = (n.flags & 128) !== 0;
    if (n.flags &= -129, t === null) {
      if (zt) {
        if (r.mode === "hidden")
          return t = Du(n, r), n.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Dr(null, t);
        if (qd(n), (t = re) ? (t = bS(
          t,
          Pn
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (n.memoizedState = {
          dehydrated: t,
          treeContext: os !== null ? { id: ai, overflow: ri } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, s = O0(t), s.return = n, n.child = s, Ve = n, re = null)) : t = null, t === null) throw rs(n);
        return n.lanes = 536870912, null;
      }
      return Du(n, r);
    }
    var d = t.memoizedState;
    if (d !== null) {
      var v = d.dehydrated;
      if (qd(n), u)
        if (n.flags & 256)
          n.flags &= -257, n = Xb(
            t,
            n,
            s
          );
        else if (n.memoizedState !== null)
          n.child = t.child, n.flags |= 128, n = null;
        else throw Error(a(558));
      else if (Ae || $s(t, n, s, !1), u = (s & t.childLanes) !== 0, Ae || u) {
        if (hs.current === null) {
          if (r = se, r !== null && (v = Lv(r, s), v !== 0 && v !== d.retryLane))
            throw d.retryLane = v, Xs(t, v), mn(r, t, v), dh;
          Zu();
        }
        n = Xb(
          t,
          n,
          s
        );
      } else
        t = d.treeContext, re = Hn(v.nextSibling), Ve = n, zt = !0, as = null, Pn = !1, t !== null && L0(n, t), n = Du(n, r), n.flags |= 134221824;
      return n;
    }
    return t = _i(t.child, {
      mode: r.mode,
      children: r.children
    }), t.ref = n.ref, n.child = t, t.return = n, t;
  }
  function na(t, n) {
    var s = n.ref;
    if (s === null)
      t !== null && t.ref !== null && (n.flags |= 4194816);
    else {
      if (typeof s != "function" && typeof s != "object")
        throw Error(a(284));
      (t === null || t.ref !== s) && (n.flags |= 4194816);
    }
  }
  function hh(t, n, s, r, u) {
    return Js(n), s = Kd(
      t,
      n,
      s,
      r,
      void 0,
      u
    ), r = Zd(), t !== null && !Ae ? (Qd(t, n, u), Ui(t, n, u)) : (zt && r && ru(n), n.flags |= 1, Oe(t, n, s, u), n.child);
  }
  function Kb(t, n, s, r, u, d) {
    return Js(n), n.updateQueue = null, s = $0(
      n,
      r,
      s,
      u
    ), Q0(t), r = Zd(), t !== null && !Ae ? (Qd(t, n, d), Ui(t, n, d)) : (zt && r && ru(n), n.flags |= 1, Oe(t, n, s, d), n.child);
  }
  function Zb(t, n, s, r, u) {
    if (Js(n), n.stateNode === null) {
      var d = Yo, v = s.contextType;
      typeof v == "object" && v !== null && (d = Ie(v)), d = new s(r, d), n.memoizedState = d.state !== null && d.state !== void 0 ? d.state : null, d.updater = ch, n.stateNode = d, d._reactInternals = n, d = n.stateNode, d.props = r, d.state = n.memoizedState, d.refs = {}, Pd(n), v = s.contextType, d.context = typeof v == "object" && v !== null ? Ie(v) : Yo, d.state = n.memoizedState, v = s.getDerivedStateFromProps, typeof v == "function" && (uh(
        n,
        s,
        v,
        r
      ), d.state = n.memoizedState), typeof s.getDerivedStateFromProps == "function" || typeof d.getSnapshotBeforeUpdate == "function" || typeof d.UNSAFE_componentWillMount != "function" && typeof d.componentWillMount != "function" || (v = d.state, typeof d.componentWillMount == "function" && d.componentWillMount(), typeof d.UNSAFE_componentWillMount == "function" && d.UNSAFE_componentWillMount(), v !== d.state && ch.enqueueReplaceState(d, d.state, null), Cr(n, r, d, u), Er(), d.state = n.memoizedState), typeof d.componentDidMount == "function" && (n.flags |= 4194308), r = !0;
    } else if (t === null) {
      d = n.stateNode;
      var C = n.memoizedProps, j = oo(s, C);
      d.props = j;
      var I = d.context, K = s.contextType;
      v = Yo, typeof K == "object" && K !== null && (v = Ie(K));
      var st = s.getDerivedStateFromProps;
      K = typeof st == "function" || typeof d.getSnapshotBeforeUpdate == "function", C = n.pendingProps !== C, K || typeof d.UNSAFE_componentWillReceiveProps != "function" && typeof d.componentWillReceiveProps != "function" || (C || I !== v) && zb(
        n,
        d,
        r,
        v
      ), cs = !1;
      var P = n.memoizedState;
      d.state = P, Cr(n, r, d, u), Er(), I = n.memoizedState, C || P !== I || cs ? (typeof st == "function" && (uh(
        n,
        s,
        st,
        r
      ), I = n.memoizedState), (j = cs || jb(
        n,
        s,
        j,
        r,
        P,
        I,
        v
      )) ? (K || typeof d.UNSAFE_componentWillMount != "function" && typeof d.componentWillMount != "function" || (typeof d.componentWillMount == "function" && d.componentWillMount(), typeof d.UNSAFE_componentWillMount == "function" && d.UNSAFE_componentWillMount()), typeof d.componentDidMount == "function" && (n.flags |= 4194308)) : (typeof d.componentDidMount == "function" && (n.flags |= 4194308), n.memoizedProps = r, n.memoizedState = I), d.props = r, d.state = I, d.context = v, r = j) : (typeof d.componentDidMount == "function" && (n.flags |= 4194308), r = !1);
    } else {
      d = n.stateNode, kd(t, n), v = n.memoizedProps, K = oo(s, v), d.props = K, st = n.pendingProps, P = d.context, I = s.contextType, j = Yo, typeof I == "object" && I !== null && (j = Ie(I)), C = s.getDerivedStateFromProps, (I = typeof C == "function" || typeof d.getSnapshotBeforeUpdate == "function") || typeof d.UNSAFE_componentWillReceiveProps != "function" && typeof d.componentWillReceiveProps != "function" || (v !== st || P !== j) && zb(
        n,
        d,
        r,
        j
      ), cs = !1, P = n.memoizedState, d.state = P, Cr(n, r, d, u), Er();
      var q = n.memoizedState;
      v !== st || P !== q || cs || t !== null && t.dependencies !== null && cu(t.dependencies) ? (typeof C == "function" && (uh(
        n,
        s,
        C,
        r
      ), q = n.memoizedState), (K = cs || jb(
        n,
        s,
        K,
        r,
        P,
        q,
        j
      ) || t !== null && t.dependencies !== null && cu(t.dependencies)) ? (I || typeof d.UNSAFE_componentWillUpdate != "function" && typeof d.componentWillUpdate != "function" || (typeof d.componentWillUpdate == "function" && d.componentWillUpdate(r, q, j), typeof d.UNSAFE_componentWillUpdate == "function" && d.UNSAFE_componentWillUpdate(
        r,
        q,
        j
      )), typeof d.componentDidUpdate == "function" && (n.flags |= 4), typeof d.getSnapshotBeforeUpdate == "function" && (n.flags |= 1024)) : (typeof d.componentDidUpdate != "function" || v === t.memoizedProps && P === t.memoizedState || (n.flags |= 4), typeof d.getSnapshotBeforeUpdate != "function" || v === t.memoizedProps && P === t.memoizedState || (n.flags |= 1024), n.memoizedProps = r, n.memoizedState = q), d.props = r, d.state = q, d.context = j, r = K) : (typeof d.componentDidUpdate != "function" || v === t.memoizedProps && P === t.memoizedState || (n.flags |= 4), typeof d.getSnapshotBeforeUpdate != "function" || v === t.memoizedProps && P === t.memoizedState || (n.flags |= 1024), r = !1);
    }
    return d = r, na(t, n), r = (n.flags & 128) !== 0, d || r ? (d = n.stateNode, s = r && typeof s.getDerivedStateFromError != "function" ? null : d.render(), n.flags |= 1, t !== null && r ? (n.child = io(
      n,
      t.child,
      null,
      u
    ), n.child = io(
      n,
      null,
      s,
      u
    )) : Oe(t, n, s, u), n.memoizedState = d.state, t = n.child) : t = Ui(
      t,
      n,
      u
    ), t;
  }
  function Qb(t, n, s, r) {
    return Zs(), n.flags |= 256, Oe(t, n, s, r), n.child;
  }
  var mh = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function ph(t) {
    return { baseLanes: t, cachePool: P0() };
  }
  function gh(t, n, s) {
    return t = t !== null ? t.childLanes & ~s : 0, n && (t |= Dn), t;
  }
  function $b(t, n, s) {
    var r = n.pendingProps, u = !1, d = (n.flags & 128) !== 0, v;
    if ((v = d) || (v = t !== null && t.memoizedState === null ? !1 : (Fe.current & 2) !== 0), v && (u = !0, n.flags &= -129), v = (n.flags & 32) !== 0, n.flags &= -33, t === null) {
      if (zt) {
        if (u ? ms(n) : ps(), (t = re) ? (t = bS(
          t,
          Pn
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (n.memoizedState = {
          dehydrated: t,
          treeContext: os !== null ? { id: ai, overflow: ri } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, s = O0(t), s.return = n, n.child = s, Ve = n, re = null)) : t = null, t === null) throw rs(n);
        return pm(t) ? n.lanes = 32 : n.lanes = 536870912, null;
      }
      return d = r.children, r = r.fallback, u ? (ps(), u = n.mode, d = Ou(
        { mode: "hidden", children: d },
        u
      ), r = Ks(
        r,
        u,
        s,
        null
      ), d.return = n, r.return = n, d.sibling = r, n.child = d, r = n.child, r.memoizedState = ph(s), r.childLanes = gh(
        t,
        v,
        s
      ), n.memoizedState = mh, Dr(null, r)) : (ms(n), yh(n, d));
    }
    var C = t.memoizedState;
    if (C !== null) {
      var j = C.dehydrated;
      if (j !== null)
        return tN(
          t,
          n,
          d,
          v,
          r,
          j,
          C,
          s
        );
    }
    return u ? (ps(), u = r.fallback, d = n.mode, C = t.child, j = C.sibling, r = _i(C, {
      mode: "hidden",
      children: r.children
    }), r.subtreeFlags = C.subtreeFlags & 1206910976, j !== null ? u = _i(j, u) : (u = Ks(
      u,
      d,
      s,
      null
    ), u.flags |= 2), u.return = n, r.return = n, r.sibling = u, n.child = r, Dr(null, r), r = n.child, u = t.child.memoizedState, u === null ? u = ph(s) : (d = u.cachePool, d !== null ? (C = Ce._currentValue, d = d.parent !== C ? { parent: C, pool: C } : d) : d = P0(), u = {
      baseLanes: u.baseLanes | s,
      cachePool: d
    }), r.memoizedState = u, r.childLanes = gh(
      t,
      v,
      s
    ), n.memoizedState = mh, Dr(t.child, r)) : (ms(n), s = t.child, t = s.sibling, s = _i(s, {
      mode: "visible",
      children: r.children
    }), s.return = n, s.sibling = null, t !== null && (v = n.deletions, v === null ? (n.deletions = [t], n.flags |= 16) : v.push(t)), n.child = s, n.memoizedState = null, s);
  }
  function yh(t, n) {
    return n = Ou(
      { mode: "visible", children: n },
      t.mode
    ), n.return = t, t.child = n;
  }
  function Ou(t, n) {
    return t = cn(22, t, null, n), t.lanes = 0, t;
  }
  function Nu(t, n, s) {
    return io(n, t.child, null, s), t = yh(
      n,
      n.pendingProps.children
    ), t.flags |= 2, n.memoizedState = null, t;
  }
  function tN(t, n, s, r, u, d, v, C) {
    if (s)
      return n.flags & 256 ? (ms(n), n.flags &= -257, Nu(
        t,
        n,
        C
      )) : n.memoizedState !== null ? (ps(), n.child = t.child, n.flags |= 128, null) : (ps(), d = u.fallback, v = n.mode, u = Ou(
        { mode: "visible", children: u.children },
        v
      ), d = Ks(
        d,
        v,
        C,
        null
      ), d.flags |= 2, u.return = n, d.return = n, u.sibling = d, n.child = u, io(n, t.child, null, C), u = n.child, u.memoizedState = ph(C), u.childLanes = gh(
        t,
        r,
        C
      ), n.memoizedState = mh, Dr(null, u));
    if (ms(n), pm(d)) {
      if (r = d.nextSibling && d.nextSibling.dataset, r) var j = r.dgst;
      return r = j, r !== "" && (u = Error(a(419)), u.stack = "", u.digest = r, yr({ value: u, source: null, stack: null })), Nu(
        t,
        n,
        C
      );
    }
    if (Ae || $s(t, n, C, !1), r = (C & t.childLanes) !== 0, Ae || r) {
      if (hs.current !== null)
        return Nu(
          t,
          n,
          C
        );
      if (r = se, r !== null && (u = Lv(
        r,
        C
      ), u !== 0 && u !== v.retryLane))
        throw v.retryLane = u, Xs(t, u), mn(r, t, u), dh;
      return mm(d) || Zu(), Nu(
        t,
        n,
        C
      );
    }
    return mm(d) ? (n.flags |= 192, n.child = t.child, null) : (t = v.treeContext, re = Hn(d.nextSibling), Ve = n, zt = !0, as = null, Pn = !1, t !== null && L0(n, t), n = yh(
      n,
      u.children
    ), n.flags |= 134221824, n);
  }
  function Jb(t, n, s) {
    t.lanes |= n;
    var r = t.alternate;
    r !== null && (r.lanes |= n), uu(t.return, n, s);
  }
  function Wb(t) {
    for (var n = null; t !== null; ) {
      var s = t.alternate;
      s !== null && vu(s) === null && (n = t), t = t.sibling;
    }
    return n;
  }
  function _u(t, n, s, r, u, d) {
    var v = t.memoizedState;
    v === null ? t.memoizedState = {
      isBackwards: n,
      rendering: null,
      renderingStartTime: 0,
      last: r,
      tail: s,
      tailMode: u,
      treeForkCount: d
    } : (v.isBackwards = n, v.rendering = null, v.renderingStartTime = 0, v.last = r, v.tail = s, v.tailMode = u, v.treeForkCount = d);
  }
  function vh(t) {
    var n = t.child;
    for (t.child = null; n !== null; ) {
      var s = n.sibling;
      n.sibling = t.child, t.child = n, n = s;
    }
  }
  function bh(t, n, s) {
    var r = n.pendingProps, u = r.revealOrder, d = r.tail;
    r = r.children;
    var v = Fe.current;
    if (n.flags & 128)
      return wr(n, v), null;
    var C = (v & 2) !== 0;
    if (C ? (v = v & 1 | 2, n.flags |= 128) : v &= 1, wr(n, v), u === "backwards" && t !== null ? (vh(t), Oe(t, n, r, s), vh(t)) : Oe(t, n, r, s), r = zt ? gr : 0, !C && t !== null && (t.flags & 128) !== 0)
      t: for (t = n.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Jb(t, s, n);
        else if (t.tag === 19)
          Jb(t, s, n);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === n) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === n)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (u) {
      case "backwards":
        s = Wb(n.child), s === null ? (u = n.child, n.child = null) : (u = s.sibling, s.sibling = null, vh(n)), _u(
          n,
          !0,
          u,
          null,
          d,
          r
        );
        break;
      case "unstable_legacy-backwards":
        for (s = null, u = n.child, n.child = null; u !== null; ) {
          if (t = u.alternate, t !== null && vu(t) === null) {
            n.child = u;
            break;
          }
          t = u.sibling, u.sibling = s, s = u, u = t;
        }
        _u(
          n,
          !0,
          s,
          null,
          d,
          r
        );
        break;
      case "together":
        _u(
          n,
          !1,
          null,
          null,
          void 0,
          r
        );
        break;
      case "independent":
        n.memoizedState = null;
        break;
      default:
        s = Wb(n.child), s === null ? (u = n.child, n.child = null) : (u = s.sibling, s.sibling = null), _u(
          n,
          !1,
          u,
          s,
          d,
          r
        );
    }
    return n.child;
  }
  function t1(t, n, s) {
    var r = n.pendingProps;
    return ls(n, n.type, r.value), Oe(t, n, r.children, s), n.child;
  }
  function Ui(t, n, s) {
    if (t !== null && (n.dependencies = t.dependencies), bs |= n.lanes, (s & n.childLanes) === 0)
      if (t !== null) {
        if ($s(
          t,
          n,
          s,
          !1
        ), (s & n.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && n.child !== t.child)
      throw Error(a(153));
    if (n.child !== null) {
      for (t = n.child, s = _i(t, t.pendingProps), n.child = s, s.return = n; t.sibling !== null; )
        t = t.sibling, s = s.sibling = _i(t, t.pendingProps), s.return = n;
      s.sibling = null;
    }
    return n.child;
  }
  function Sh(t, n) {
    return (t.lanes & n) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && cu(t)));
  }
  function eN(t, n, s) {
    switch (n.tag) {
      case 3:
        ue(n, n.stateNode.containerInfo), ls(n, Ce, t.memoizedState.cache), Zs();
        break;
      case 27:
      case 5:
        ce(n);
        break;
      case 4:
        ue(n, n.stateNode.containerInfo);
        break;
      case 10:
        ls(
          n,
          n.type,
          n.memoizedProps.value
        );
        break;
      case 31:
        if (n.memoizedState !== null)
          return n.flags |= 128, qd(n), null;
        break;
      case 13:
        var r = n.memoizedState;
        if (r !== null) {
          if (r.dehydrated !== null)
            return ms(n), n.flags |= 128, null;
          r = $s(
            t,
            n,
            s,
            !1
          );
          var u = n.child.childLanes;
          return r || (s & u) !== 0 ? $b(t, n, s) : (ms(n), t = Ui(
            t,
            n,
            s
          ), t !== null ? t.sibling : null);
        }
        ms(n);
        break;
      case 19:
        if (n.flags & 128)
          return bh(
            t,
            n,
            s
          );
        if (u = (t.flags & 128) !== 0, r = (s & n.childLanes) !== 0, r || ($s(
          t,
          n,
          s,
          !1
        ), r = (s & n.childLanes) !== 0), u) {
          if (r)
            return bh(
              t,
              n,
              s
            );
          n.flags |= 128;
        }
        if (u = n.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), wr(n, Fe.current), r) break;
        return null;
      case 22:
        return n.lanes = 0, qb(
          t,
          n,
          s,
          n.pendingProps
        );
      case 24:
        ls(n, Ce, t.memoizedState.cache);
    }
    return Ui(t, n, s);
  }
  function e1(t, n, s) {
    if (t !== null)
      if (t.memoizedProps !== n.pendingProps)
        Ae = !0;
      else {
        if (!Sh(t, s) && (n.flags & 128) === 0)
          return Ae = !1, eN(
            t,
            n,
            s
          );
        Ae = (t.flags & 131072) !== 0;
      }
    else
      Ae = !1, zt && (n.flags & 1048576) !== 0 && _0(n, gr, n.index);
    switch (n.lanes = 0, n.tag) {
      case 16:
        t: {
          var r = n.pendingProps;
          if (t = eo(n.elementType), n.type = t, typeof t == "function")
            Md(t) ? (r = oo(t, r), n.tag = 1, n = Zb(
              null,
              n,
              t,
              r,
              s
            )) : (n.tag = 0, n = hh(
              null,
              n,
              t,
              r,
              s
            ));
          else {
            if (t != null) {
              var u = t.$$typeof;
              if (u === J) {
                n.tag = 11, n = Ib(
                  null,
                  n,
                  t,
                  r,
                  s
                );
                break t;
              } else if (u === ct) {
                n.tag = 14, n = Gb(
                  null,
                  n,
                  t,
                  r,
                  s
                );
                break t;
              } else if (u === rt) {
                n.tag = 10, n.type = t, n = t1(
                  null,
                  n,
                  s
                );
                break t;
              }
            }
            throw n = at(t) || t, Error(a(306, n, ""));
          }
        }
        return n;
      case 0:
        return hh(
          t,
          n,
          n.type,
          n.pendingProps,
          s
        );
      case 1:
        return r = n.type, u = oo(
          r,
          n.pendingProps
        ), Zb(
          t,
          n,
          r,
          u,
          s
        );
      case 3:
        t: {
          if (ue(
            n,
            n.stateNode.containerInfo
          ), t === null) throw Error(a(387));
          r = n.pendingProps;
          var d = n.memoizedState;
          u = d.element, kd(t, n), Cr(n, r, null, s);
          var v = n.memoizedState;
          if (r = v.cache, ls(n, Ce, r), r !== d.cache && jd(
            n,
            [Ce],
            s,
            !0
          ), Er(), r = v.element, d.isDehydrated)
            if (d = {
              element: r,
              isDehydrated: !1,
              cache: v.cache
            }, n.updateQueue.baseState = d, n.memoizedState = d, n.flags & 256) {
              n = Qb(
                t,
                n,
                r,
                s
              );
              break t;
            } else if (r !== u) {
              u = Vn(
                Error(a(424)),
                n
              ), yr(u), n = Qb(
                t,
                n,
                r,
                s
              );
              break t;
            } else
              for (t = n.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, re = Hn(t.firstChild), Ve = n, zt = !0, as = null, Pn = !0, s = q0(
                n,
                null,
                r,
                s
              ), n.child = s; s; )
                s.flags = s.flags & -3 | 134221824, s = s.sibling;
          else {
            if (Zs(), r === u) {
              n = Ui(
                t,
                n,
                s
              );
              break t;
            }
            Oe(t, n, r, s);
          }
          n = n.child;
        }
        return n;
      case 26:
        return na(t, n), t === null ? (s = AS(
          n.type,
          null,
          n.pendingProps,
          null
        )) ? n.memoizedState = s : zt || (n.stateNode = oS(
          n.type,
          n.pendingProps,
          Zt.current,
          n
        )) : n.memoizedState = AS(
          n.type,
          t.memoizedProps,
          n.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return ce(n), t === null && zt && (r = n.stateNode = TS(
          n.type,
          n.pendingProps,
          Zt.current
        ), Ve = n, Pn = !0, u = re, Es(n.type) ? (gm = u, re = Hn(r.firstChild)) : re = u), Oe(
          t,
          n,
          n.pendingProps.children,
          s
        ), na(t, n), t === null && (n.flags |= 4194304), n.child;
      case 5:
        return t === null && zt && ((u = r = re) && (r = ZN(
          r,
          n.type,
          n.pendingProps,
          Pn
        ), r !== null ? (n.stateNode = r, Ve = n, re = Hn(r.firstChild), Pn = !1, u = !0) : u = !1), u || rs(n)), ce(n), u = n.type, d = n.pendingProps, v = t !== null ? t.memoizedProps : null, r = d.children, rm(u, d) ? r = null : v !== null && rm(u, v) && (n.flags |= 32), n.memoizedState !== null && (u = Kd(
          t,
          n,
          FO,
          null,
          null,
          s
        ), Sa._currentValue = u), na(t, n), Oe(t, n, r, s), n.child;
      case 6:
        return t === null && zt && ((t = s = re) && (s = QN(
          s,
          n.pendingProps,
          Pn
        ), s !== null ? (n.stateNode = s, Ve = n, re = null, t = !0) : t = !1), t || rs(n)), null;
      case 13:
        return $b(t, n, s);
      case 4:
        return ue(
          n,
          n.stateNode.containerInfo
        ), r = n.pendingProps, t === null ? n.child = io(
          n,
          null,
          r,
          s
        ) : Oe(t, n, r, s), n.child;
      case 11:
        return Ib(
          t,
          n,
          n.type,
          n.pendingProps,
          s
        );
      case 7:
        return r = n.pendingProps, na(t, n), Oe(t, n, r, s), n.child;
      case 8:
        return Oe(
          t,
          n,
          n.pendingProps.children,
          s
        ), n.child;
      case 12:
        return Oe(
          t,
          n,
          n.pendingProps.children,
          s
        ), n.child;
      case 10:
        return t1(t, n, s);
      case 9:
        return u = n.type._context, r = n.pendingProps.children, Js(n), u = Ie(u), r = r(u), n.flags |= 1, Oe(t, n, r, s), n.child;
      case 14:
        return Gb(
          t,
          n,
          n.type,
          n.pendingProps,
          s
        );
      case 15:
        return Fb(
          t,
          n,
          n.type,
          n.pendingProps,
          s
        );
      case 19:
        return bh(t, n, s);
      case 31:
        return WO(t, n, s);
      case 22:
        return qb(
          t,
          n,
          s,
          n.pendingProps
        );
      case 24:
        return Js(n), r = Ie(Ce), t === null ? (u = Bd(), u === null && (u = se, d = zd(), u.pooledCache = d, d.refCount++, d !== null && (u.pooledCacheLanes |= s), u = d), n.memoizedState = { parent: r, cache: u }, Pd(n), ls(n, Ce, u)) : ((t.lanes & s) !== 0 && (kd(t, n), Cr(n, null, null, s), Er()), u = t.memoizedState, d = n.memoizedState, u.parent !== r ? (u = { parent: r, cache: r }, n.memoizedState = u, n.lanes === 0 && (n.memoizedState = n.updateQueue.baseState = u), ls(n, Ce, r)) : (r = d.cache, ls(n, Ce, r), r !== u.cache && jd(
          n,
          [Ce],
          s,
          !0
        ))), Oe(
          t,
          n,
          n.pendingProps.children,
          s
        ), n.child;
      case 30:
        return n.stateNode === null && (n.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), r = n.pendingProps, r.name != null && r.name !== "auto" ? n.flags |= t === null ? 18882560 : 18874368 : zt && ru(n), t !== null && t.memoizedProps.name !== r.name ? n.flags |= 4194816 : na(t, n), Oe(t, n, r.children, s), n.child;
      case 29:
        throw n.pendingProps;
    }
    throw Error(a(156, n.tag));
  }
  function Pi(t) {
    t.flags |= 4;
  }
  function xh(t, n, s, r, u) {
    var d;
    if ((d = (t.mode & 32) !== 0) && (d = s === null ? OS(n, r) : OS(n, r) && (r.src !== s.src || r.srcSet !== s.srcSet)), d) {
      if (t.flags |= 16777216, (u & 335544128) === u)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (V1()) t.flags |= 8192;
        else
          throw no = mu, Ud;
    } else t.flags &= -16777217;
  }
  function n1(t, n) {
    if (n.type !== "stylesheet" || (n.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !NS(n))
      if (V1()) t.flags |= 8192;
      else
        throw no = mu, Ud;
  }
  function Lu(t, n) {
    n !== null && (t.flags |= 4), t.flags & 16384 && (n = t.tag !== 22 ? Ov() : 536870912, t.lanes |= n, ra |= n);
  }
  function Or(t, n) {
    if (!zt)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var s = t.tail, r = null; s !== null; )
            s.alternate !== null && (r = s), s = s.sibling;
          r === null ? n || t.tail === null ? t.tail = null : t.tail.sibling = null : r.sibling = null;
          break;
        default:
          for (n = t.tail, s = null; n !== null; )
            n.alternate !== null && (s = n), n = n.sibling;
          s === null ? t.tail = null : s.sibling = null;
      }
  }
  function le(t) {
    var n = t.alternate !== null && t.alternate.child === t.child, s = 0, r = 0;
    if (n)
      for (var u = t.child; u !== null; )
        s |= u.lanes | u.childLanes, r |= u.subtreeFlags & 1206910976, r |= u.flags & 1206910976, u.return = t, u = u.sibling;
    else
      for (u = t.child; u !== null; )
        s |= u.lanes | u.childLanes, r |= u.subtreeFlags, r |= u.flags, u.return = t, u = u.sibling;
    return t.subtreeFlags |= r, t.childLanes = s, n;
  }
  function nN(t, n, s) {
    var r = n.pendingProps;
    switch (Od(n), n.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return le(n), null;
      case 1:
        return le(n), null;
      case 3:
        return s = n.stateNode, r = null, t !== null && (r = t.memoizedState.cache), n.memoizedState.cache !== r && (n.flags |= 2048), zi(Ce), Qt(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (t === null || t.child === null) && (Zo(n) ? Pi(n) : t === null || t.memoizedState.isDehydrated && (n.flags & 256) === 0 || (n.flags |= 1024, _d())), le(n), null;
      case 26:
        var u = n.type, d = n.memoizedState;
        return t === null ? (Pi(n), d !== null ? (le(n), n1(n, d)) : (le(n), xh(
          n,
          u,
          null,
          r,
          s
        ))) : d ? d !== t.memoizedState ? (Pi(n), le(n), n1(n, d)) : (le(n), n.flags &= -16777217) : (t = t.memoizedProps, t !== r && Pi(n), le(n), xh(
          n,
          u,
          t,
          r,
          s
        )), null;
      case 27:
        if (vn(n), s = Zt.current, u = n.type, t !== null && n.stateNode != null)
          t.memoizedProps !== r && Pi(n);
        else {
          if (!r) {
            if (n.stateNode === null)
              throw Error(a(166));
            return le(n), n.subtreeFlags &= -33554433, null;
          }
          t = ee.current, Zo(n) ? j0(n) : (t = TS(u, r, s), n.stateNode = t, Pi(n));
        }
        return le(n), n.subtreeFlags &= -33554433, null;
      case 5:
        if (vn(n), u = n.type, t !== null && n.stateNode != null)
          t.memoizedProps !== r && Pi(n);
        else {
          if (!r) {
            if (n.stateNode === null)
              throw Error(a(166));
            return le(n), n.subtreeFlags &= -33554433, null;
          }
          if (d = ee.current, Zo(n))
            j0(n);
          else {
            var v = Hr(
              Zt.current
            );
            switch (d) {
              case 1:
                d = v.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                d = v.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    d = v.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    d = v.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    d = v.createElement("div"), d.innerHTML = "<script><\/script>", d = d.removeChild(
                      d.firstChild
                    );
                    break;
                  case "select":
                    d = typeof r.is == "string" ? v.createElement("select", {
                      is: r.is
                    }) : v.createElement("select"), r.multiple ? d.multiple = !0 : r.size && (d.size = r.size);
                    break;
                  default:
                    d = typeof r.is == "string" ? v.createElement(u, { is: r.is }) : v.createElement(u);
                }
            }
            d[He] = n, d[un] = r;
            t: for (v = n.child; v !== null; ) {
              if (v.tag === 5 || v.tag === 6)
                d.appendChild(v.stateNode);
              else if (v.tag !== 4 && v.tag !== 27 && v.child !== null) {
                v.child.return = v, v = v.child;
                continue;
              }
              if (v === n) break t;
              for (; v.sibling === null; ) {
                if (v.return === null || v.return === n)
                  break t;
                v = v.return;
              }
              v.sibling.return = v.return, v = v.sibling;
            }
            n.stateNode = d;
            t: switch (Ye(d, u, r), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break t;
              case "img":
                r = !0;
                break t;
              default:
                r = !1;
            }
            r && Pi(n);
          }
        }
        return le(n), n.subtreeFlags &= -33554433, xh(
          n,
          n.type,
          t === null ? null : t.memoizedProps,
          n.pendingProps,
          s
        ), null;
      case 6:
        if (t && n.stateNode != null)
          t.memoizedProps !== r && Pi(n);
        else {
          if (typeof r != "string" && n.stateNode === null)
            throw Error(a(166));
          if (t = Zt.current, Zo(n)) {
            if (t = n.stateNode, s = n.memoizedProps, r = null, u = Ve, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  r = u.memoizedProps;
              }
            t[He] = n, t = !!(t.nodeValue === s || r !== null && r.suppressHydrationWarning === !0 || eS(t.nodeValue, s)), t || rs(n, !0);
          } else
            t = Hr(t).createTextNode(
              r
            ), t[He] = n, n.stateNode = t;
        }
        return le(n), null;
      case 31:
        if (s = n.memoizedState, t === null || t.memoizedState !== null) {
          if (r = Zo(n), s !== null) {
            if (t === null) {
              if (!r) throw Error(a(318));
              if (t = n.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(a(557));
              t[He] = n;
            } else
              Zs(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            le(n), t = !1;
          } else
            s = _d(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = s), t = !0;
          if (!t)
            return n.flags & 256 ? (An(n), n) : (An(n), null);
          if ((n.flags & 128) !== 0)
            throw Error(a(558));
        }
        return le(n), null;
      case 13:
        if (r = n.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (u = Zo(n), r !== null && r.dehydrated !== null) {
            if (t === null) {
              if (!u) throw Error(a(318));
              if (u = n.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(a(317));
              u[He] = n;
            } else
              Zs(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            le(n), u = !1;
          } else
            u = _d(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return n.flags & 256 ? (An(n), n) : (An(n), null);
        }
        return An(n), (n.flags & 128) !== 0 ? (n.lanes = s, n) : (s = r !== null, t = t !== null && t.memoizedState !== null, s && (r = n.child, u = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (u = r.alternate.memoizedState.cachePool.pool), d = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (d = r.memoizedState.cachePool.pool), d !== u && (r.flags |= 2048)), s !== t && s && (n.child.flags |= 8192), Lu(n, n.updateQueue), le(n), null);
      case 4:
        return Qt(), t === null && nm(n.stateNode.containerInfo), n.flags |= 67108864, le(n), null;
      case 10:
        return zi(n.type), le(n), null;
      case 19:
        if (Yd(n), r = n.memoizedState, r === null) return le(n), null;
        if (u = (n.flags & 128) !== 0, d = r.rendering, d === null)
          if (u) Or(r, !1);
          else {
            if (ye !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = n.child; t !== null; ) {
                if (d = vu(t), d !== null) {
                  for (n.flags |= 128, Or(r, !1), t = d.updateQueue, n.updateQueue = t, Lu(n, t), n.subtreeFlags = 0, t = s, s = n.child; s !== null; )
                    D0(s, t), s = s.sibling;
                  return wr(
                    n,
                    Fe.current & 1 | 2
                  ), zt && Li(n, r.treeForkCount), n.child;
                }
                t = t.sibling;
              }
            r.tail !== null && me() > qu && (n.flags |= 128, u = !0, Or(r, !1), n.lanes = 4194304);
          }
        else {
          if (!u)
            if (t = vu(d), t !== null) {
              if (n.flags |= 128, u = !0, t = t.updateQueue, n.updateQueue = t, Lu(n, t), Or(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !d.alternate && !zt)
                return le(n), null;
            } else
              2 * me() - r.renderingStartTime > qu && s !== 536870912 && (n.flags |= 128, u = !0, Or(r, !1), n.lanes = 4194304);
          r.isBackwards ? (d.sibling = n.child, n.child = d) : (t = r.last, t !== null ? t.sibling = d : n.child = d, r.last = d);
        }
        if (r.tail !== null) {
          t = r.tail;
          t: {
            for (s = t; s !== null; ) {
              if (s.alternate !== null) {
                s = !1;
                break t;
              }
              s = s.sibling;
            }
            s = !0;
          }
          return r.rendering = t, r.tail = t.sibling, r.renderingStartTime = me(), t.sibling = null, d = Fe.current, d = u ? d & 1 | 2 : d & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !s || zt ? wr(n, d) : (s = d, bt(Ge, n), bt(Fe, s), Qe === null && (Qe = n)), zt && Li(n, r.treeForkCount), t;
        }
        return le(n), null;
      case 22:
      case 23:
        return An(n), Fd(), r = n.memoizedState !== null, t !== null ? t.memoizedState !== null !== r && (n.flags |= 8192) : r && (n.flags |= 8192), r ? (s & 536870912) !== 0 && (n.flags & 128) === 0 && (le(n), n.subtreeFlags & 6 && (n.flags |= 8192)) : le(n), s = n.updateQueue, s !== null && Lu(n, s.retryQueue), s = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (s = t.memoizedState.cachePool.pool), r = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (r = n.memoizedState.cachePool.pool), r !== s && (n.flags |= 2048), t !== null && Ot(to), null;
      case 24:
        return s = null, t !== null && (s = t.memoizedState.cache), n.memoizedState.cache !== s && (n.flags |= 2048), zi(Ce), le(n), null;
      case 25:
        return null;
      case 30:
        return n.flags |= 33554432, le(n), null;
    }
    throw Error(a(156, n.tag));
  }
  function iN(t, n) {
    switch (Od(n), n.tag) {
      case 1:
        return t = n.flags, t & 65536 ? (n.flags = t & -65537 | 128, n) : null;
      case 3:
        return zi(Ce), Qt(), t = n.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (n.flags = t & -65537 | 128, n) : null;
      case 26:
      case 27:
      case 5:
        return vn(n), null;
      case 31:
        if (n.memoizedState !== null) {
          if (An(n), n.alternate === null)
            throw Error(a(340));
          Zs();
        }
        return t = n.flags, t & 65536 ? (n.flags = t & -65537 | 128, n) : null;
      case 13:
        if (An(n), t = n.memoizedState, t !== null && t.dehydrated !== null) {
          if (n.alternate === null)
            throw Error(a(340));
          Zs();
        }
        return t = n.flags, t & 65536 ? (n.flags = t & -65537 | 128, n) : null;
      case 19:
        return Yd(n), t = n.flags, t & 65536 ? (n.flags = t & -65537 | 128, t = n.memoizedState, t !== null && (t.rendering = null, t.tail = null), n.flags |= 4, n) : null;
      case 4:
        return Qt(), null;
      case 10:
        return zi(n.type), null;
      case 22:
      case 23:
        return An(n), Fd(), t !== null && Ot(to), t = n.flags, t & 65536 ? (n.flags = t & -65537 | 128, n) : null;
      case 24:
        return zi(Ce), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function i1(t, n) {
    switch (Od(n), n.tag) {
      case 3:
        zi(Ce), Qt();
        break;
      case 26:
      case 27:
      case 5:
        vn(n);
        break;
      case 4:
        Qt();
        break;
      case 31:
        n.memoizedState !== null && An(n);
        break;
      case 13:
        An(n);
        break;
      case 19:
        Yd(n);
        break;
      case 10:
        zi(n.type);
        break;
      case 22:
      case 23:
        An(n), Fd(), t !== null && Ot(to);
        break;
      case 24:
        zi(Ce);
    }
  }
  function Nr(t, n) {
    try {
      var s = n.updateQueue, r = s !== null ? s.lastEffect : null;
      if (r !== null) {
        var u = r.next;
        s = u;
        do {
          if ((s.tag & t) === t) {
            r = void 0;
            var d = s.create, v = s.inst;
            r = d(), v.destroy = r;
          }
          s = s.next;
        } while (s !== u);
      }
    } catch (C) {
      Jt(n, n.return, C);
    }
  }
  function gs(t, n, s) {
    try {
      var r = n.updateQueue, u = r !== null ? r.lastEffect : null;
      if (u !== null) {
        var d = u.next;
        r = d;
        do {
          if ((r.tag & t) === t) {
            var v = r.inst, C = v.destroy;
            if (C !== void 0) {
              v.destroy = void 0, u = n;
              var j = s, I = C;
              try {
                I();
              } catch (K) {
                Jt(
                  u,
                  j,
                  K
                );
              }
            }
          }
          r = r.next;
        } while (r !== d);
      }
    } catch (K) {
      Jt(n, n.return, K);
    }
  }
  function s1(t) {
    var n = t.updateQueue;
    if (n !== null) {
      var s = t.stateNode;
      try {
        X0(n, s);
      } catch (r) {
        Jt(t, t.return, r);
      }
    }
  }
  function o1(t, n, s) {
    s.props = oo(
      t.type,
      t.memoizedProps
    ), s.state = t.memoizedState;
    try {
      s.componentWillUnmount();
    } catch (r) {
      Jt(t, n, r);
    }
  }
  function li(t, n) {
    try {
      var s = t.ref;
      if (s !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var r = t.stateNode;
            break;
          case 30:
            var u = t.stateNode, d = Oi(t.memoizedProps, u);
            (u.ref === null || u.ref.name !== d) && (u.ref = dS(d)), r = u.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var v = new Nn(t);
              g(
                t.child,
                !1,
                XN,
                v,
                void 0,
                void 0
              ), t.stateNode = v;
            }
            r = t.stateNode;
            break;
          default:
            r = t.stateNode;
        }
        typeof s == "function" ? t.refCleanup = s(r) : s.current = r;
      }
    } catch (C) {
      Jt(t, n, C);
    }
  }
  function qe(t, n) {
    var s = t.ref, r = t.refCleanup;
    if (s !== null)
      if (typeof r == "function")
        try {
          r();
        } catch (u) {
          Jt(t, n, u);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof s == "function")
        try {
          s(null);
        } catch (u) {
          Jt(t, n, u);
        }
      else s.current = null;
  }
  function ju(t, n) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && n !== null)
      for (var s = 0; s < n.length; s++)
        vS(
          t.stateNode,
          n[s]
        );
  }
  function a1(t) {
    for (var n = t.return; n !== null && (Eh(n) && vS(t.stateNode, n.stateNode), !Th(n)); )
      n = n.return;
  }
  function _r(t) {
    for (var n = t.return; n !== null && (Eh(n) && KN(t.stateNode, n.stateNode), !Th(n)); )
      n = n.return;
  }
  function Th(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Eh(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Ch(t) {
    var n = t.type, s = t.memoizedProps, r = t.stateNode;
    try {
      t: switch (n) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          s.autoFocus && r.focus();
          break t;
        case "img":
          s.src ? r.src = s.src : s.srcSet && (r.srcset = s.srcSet);
      }
    } catch (u) {
      Jt(t, t.return, u);
    }
  }
  function wh(t, n, s) {
    try {
      var r = t.stateNode;
      DN(r, t.type, s, n), r[un] = n;
    } catch (u) {
      Jt(t, t.return, u);
    }
  }
  function r1(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Es(t.type) || t.tag === 4;
  }
  function Ah(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || r1(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Es(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Mh(t, n, s, r) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, n ? (s.nodeType === 9 ? s.body : s.nodeName === "HTML" ? s.ownerDocument.body : s).insertBefore(u, n) : (n = s.nodeType === 9 ? s.body : s.nodeName === "HTML" ? s.ownerDocument.body : s, n.appendChild(u), s = s._reactRootContainer, s != null || n.onclick !== null || (n.onclick = oi)), ju(t, r), Ft = !0;
    else if (u !== 4 && (u === 27 && (ju(t, r), r = null, Es(t.type) && (s = t.stateNode, n = null)), t = t.child, t !== null))
      for (Mh(
        t,
        n,
        s,
        r
      ), t = t.sibling; t !== null; )
        Mh(
          t,
          n,
          s,
          r
        ), t = t.sibling;
  }
  function zu(t, n, s, r) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, n ? s.insertBefore(u, n) : s.appendChild(u), ju(t, r), Ft = !0;
    else if (u !== 4 && (u === 27 && (ju(t, r), r = null, Es(t.type) && (s = t.stateNode)), t = t.child, t !== null))
      for (zu(
        t,
        n,
        s,
        r
      ), t = t.sibling; t !== null; )
        zu(
          t,
          n,
          s,
          r
        ), t = t.sibling;
  }
  function l1(t) {
    var n = t.stateNode, s = t.memoizedProps;
    try {
      for (var r = t.type, u = n.attributes; u.length; )
        n.removeAttributeNode(u[0]);
      Ye(n, r, s), n[He] = t, n[un] = s;
    } catch (d) {
      Jt(t, t.return, d);
    }
  }
  var Vu = !1, Mn = null;
  function u1(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Vu = !0);
  }
  var ui = null;
  function c1() {
    var t = ui;
    return ui = null, t;
  }
  var fn = 0;
  function ia(t, n, s, r, u) {
    return fn = 0, f1(
      t.child,
      n,
      s,
      r,
      u
    );
  }
  function f1(t, n, s, r, u) {
    for (var d = !1; t !== null; ) {
      if (t.tag === 5) {
        var v = t.stateNode;
        if (r !== null) {
          var C = cm(v);
          r.push(C), C.view && (d = !0);
        } else
          d || cm(v).view && (d = !0);
        Vu = !0, cS(
          v,
          fn === 0 ? n : n + "_" + fn,
          s
        ), fn++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && u || f1(
        t.child,
        n,
        s,
        r,
        u
      ) && (d = !0));
      t = t.sibling;
    }
    return d;
  }
  function ci(t, n) {
    for (; t !== null; )
      t.tag === 5 ? fS(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || ci(
        t.child,
        n
      )), t = t.sibling;
  }
  function Bu(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (Bu(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var n = t.memoizedProps;
          if (n.name == null || n.name === "auto")
            throw Error(a(544));
          var s = n.name;
          n = Ni(n.default, n.share), n !== "none" && (ia(
            t,
            s,
            n,
            null,
            !1
          ) || ci(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Rh(t, n) {
    if (t.tag === 30) {
      var s = t.stateNode, r = t.memoizedProps, u = Oi(r, s), d = Ni(
        r.default,
        s.paired ? r.share : r.enter
      );
      d !== "none" ? ia(t, u, d, null, !1) ? (Bu(t), s.paired || n || fa(t, r.onEnter)) : ci(t.child, !1) : Bu(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Rh(t, n), t = t.sibling;
    else Bu(t);
  }
  function Dh(t) {
    if (Mn !== null && Mn.size !== 0) {
      var n = Mn;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var s = t.memoizedProps, r = s.name;
              if (r != null && r !== "auto") {
                var u = n.get(r);
                if (u !== void 0) {
                  var d = Ni(
                    s.default,
                    s.share
                  );
                  if (d !== "none" && (ia(
                    t,
                    r,
                    d,
                    null,
                    !1
                  ) ? (d = t.stateNode, u.paired = d, d.paired = u, fa(t, s.onShare)) : ci(t.child, !1)), n.delete(r), n.size === 0) break;
                }
              }
            }
            Dh(t);
          }
          t = t.sibling;
        }
    }
  }
  function Oh(t) {
    if (t.tag === 30) {
      var n = t.memoizedProps, s = Oi(n, t.stateNode), r = Mn !== null ? Mn.get(s) : void 0, u = Ni(
        n.default,
        r !== void 0 ? n.share : n.exit
      );
      u !== "none" && (ia(t, s, u, null, !1) ? r !== void 0 ? (u = t.stateNode, r.paired = u, u.paired = r, Mn.delete(s), fa(t, n.onShare)) : fa(t, n.onExit) : ci(t.child, !1)), Mn !== null && Dh(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Oh(t), t = t.sibling;
    else
      Mn !== null && Dh(t);
  }
  function d1(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var n = t.memoizedProps, s = Oi(n, t.stateNode);
        n = Ni(n.default, n.update), t.flags &= -5, n !== "none" && ia(
          t,
          s,
          n,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && d1(t);
      t = t.sibling;
    }
  }
  function Nh(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var n = t.stateNode;
            n.paired !== null && (n.paired = null, ci(t.child, !1));
          }
          Nh(t);
        }
        t = t.sibling;
      }
  }
  function Uu(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, ci(t.child, !1), Nh(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Uu(t), t = t.sibling;
    else Nh(t);
  }
  function h1(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? ci(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && h1(t), t = t.sibling;
  }
  function _h(t, n, s, r, u, d, v) {
    for (var C = !1; n !== null; ) {
      if (n.tag === 5) {
        var j = n.stateNode;
        if (d !== null && fn < d.length) {
          var I = d[fn], K = cm(j);
          (I.view || K.view) && (C = !0);
          var st;
          if (st = (t.flags & 4) === 0)
            if (K.clip) st = !0;
            else {
              st = I.rect;
              var P = K.rect;
              st = st.y !== P.y || st.x !== P.x || st.height !== P.height || st.width !== P.width;
            }
          st && (t.flags |= 4), K.abs ? K = !I.abs : (I = I.rect, K = K.rect, K = I.height !== K.height || I.width !== K.width), K && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && cS(
          j,
          fn === 0 ? s : s + "_" + fn,
          u
        ), C && (t.flags & 4) !== 0 || (ui === null && (ui = []), ui.push(
          j,
          fn === 0 ? r : r + "_" + fn,
          n.memoizedProps
        )), fn++;
      } else (n.tag !== 22 || n.memoizedState === null) && (n.tag === 30 && v ? t.flags |= n.flags & 32 : _h(
        t,
        n.child,
        s,
        r,
        u,
        d,
        v
      ) && (C = !0));
      n = n.sibling;
    }
    return C;
  }
  function m1(t, n) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var s = t.memoizedProps, r = t.stateNode, u = Oi(s, r), d = Ni(s.default, s.update), v;
        v = t.memoizedState, t.memoizedState = null, r = t;
        var C = t.child;
        fn = 0, u = _h(
          r,
          C,
          u,
          u,
          d,
          v,
          !1
        ), (t.flags & 4) !== 0 && u && fa(t, s.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && m1(t);
      t = t.sibling;
    }
  }
  var Be = !1, Xt = !1, fi = !1, Lh = !1, p1 = typeof WeakSet == "function" ? WeakSet : Set, Ue = null, di = !1, Lr = !1, Pu = !1, jh = !1;
  function sN(t, n, s) {
    if (t = t.containerInfo, om = xa, t = b0(t), Sd(t)) {
      if ("selectionStart" in t)
        var r = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          r = (r = t.ownerDocument) && r.defaultView || window;
          var u = r.getSelection && r.getSelection();
          if (u && u.rangeCount !== 0) {
            r = u.anchorNode;
            var d = u.anchorOffset, v = u.focusNode;
            u = u.focusOffset;
            try {
              r.nodeType, v.nodeType;
            } catch {
              r = null;
              break t;
            }
            var C = 0, j = -1, I = -1, K = 0, st = 0, P = t, q = null;
            e: for (; ; ) {
              for (var ft; P !== r || d !== 0 && P.nodeType !== 3 || (j = C + d), P !== v || u !== 0 && P.nodeType !== 3 || (I = C + u), P.nodeType === 3 && (C += P.nodeValue.length), (ft = P.firstChild) !== null; )
                q = P, P = ft;
              for (; ; ) {
                if (P === t) break e;
                if (q === r && ++K === d && (j = C), q === v && ++st === u && (I = C), (ft = P.nextSibling) !== null) break;
                P = q, q = P.parentNode;
              }
              P = ft;
            }
            r = j === -1 || I === -1 ? null : { start: j, end: I };
          } else r = null;
        }
      r = r || { start: 0, end: 0 };
    } else r = null;
    for (am = { focusedElem: t, selectionRange: r }, xa = !1, s = (s & 335544064) === s, Ue = n, n = s ? 9270 : 1024; Ue !== null; ) {
      if (t = Ue, s && (r = t.deletions, r !== null))
        for (d = 0; d < r.length; d++)
          s && Oh(r[d]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        s && u1(t), ku(s);
      else {
        if (t.tag === 22) {
          if (r = t.alternate, t.memoizedState !== null) {
            r !== null && r.memoizedState === null && s && Oh(r), ku(s);
            continue;
          } else if (r !== null && r.memoizedState !== null) {
            s && u1(t), ku(s);
            continue;
          }
        }
        r = t.child, (t.subtreeFlags & n) !== 0 && r !== null ? (r.return = t, Ue = r) : (s && d1(t), ku(s));
      }
    }
    Mn = null;
  }
  function ku(t) {
    for (; Ue !== null; ) {
      var n = Ue, s = t, r = n.alternate, u = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && r !== null) {
            s = void 0, u = r.memoizedProps, r = r.memoizedState;
            var d = n.stateNode;
            try {
              var v = oo(
                n.type,
                u
              );
              s = d.getSnapshotBeforeUpdate(
                v,
                r
              ), d.__reactInternalSnapshotBeforeUpdate = s;
            } catch (C) {
              Jt(n, n.return, C);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (r = n.stateNode.containerInfo, s = r.nodeType, s === 9)
              hm(r);
            else if (s === 1)
              switch (r.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  hm(r);
                  break;
                default:
                  r.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          s && r !== null && (s = Oi(
            r.memoizedProps,
            r.stateNode
          ), u = n.memoizedProps, u = Ni(u.default, u.update), u !== "none" && ia(
            r,
            s,
            u,
            r.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(a(163));
      }
      if (r = n.sibling, r !== null) {
        r.return = n.return, Ue = r;
        break;
      }
      Ue = n.return;
    }
  }
  function g1(t, n, s) {
    var r = s.flags;
    switch (s.tag) {
      case 0:
      case 11:
      case 15:
        hi(t, s), r & 4 && Nr(5, s);
        break;
      case 1:
        if (hi(t, s), r & 4)
          if (t = s.stateNode, n === null)
            try {
              t.componentDidMount();
            } catch (v) {
              Jt(s, s.return, v);
            }
          else {
            var u = oo(
              s.type,
              n.memoizedProps
            );
            n = n.memoizedState;
            try {
              t.componentDidUpdate(
                u,
                n,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (v) {
              Jt(
                s,
                s.return,
                v
              );
            }
          }
        r & 64 && s1(s), r & 512 && li(s, s.return);
        break;
      case 3:
        if (hi(t, s), r & 64 && (t = s.updateQueue, t !== null)) {
          if (n = null, s.child !== null)
            switch (s.child.tag) {
              case 27:
              case 5:
                n = s.child.stateNode;
                break;
              case 1:
                n = s.child.stateNode;
            }
          try {
            X0(t, n);
          } catch (v) {
            Jt(s, s.return, v);
          }
        }
        break;
      case 27:
        n === null && r & 4 && l1(s);
      case 26:
      case 5:
        hi(t, s), n === null && r & 4 && Ch(s), r & 512 && li(s, s.return);
        break;
      case 12:
        hi(t, s);
        break;
      case 31:
        hi(t, s), r & 4 && S1(t, s);
        break;
      case 13:
        hi(t, s), r & 4 && x1(t, s), r & 64 && (t = s.memoizedState, t !== null && (t = t.dehydrated, t !== null && (s = gN.bind(
          null,
          s
        ), $N(t, s))));
        break;
      case 22:
        if (r = s.memoizedState !== null || Be, !r) {
          var d = n !== null && n.memoizedState !== null || Xt;
          n = Be, u = Xt, Be = r, (Xt = d) && !u ? (r = 2, (s.subtreeFlags & 8772) !== 0 && (r |= 1), Kn(
            t,
            s,
            r
          )) : hi(t, s), Be = n, Xt = u;
        }
        break;
      case 30:
        hi(t, s), r & 512 && li(s, s.return);
        break;
      case 7:
        r & 512 && li(s, s.return);
      default:
        hi(t, s);
    }
  }
  function zh(t, n) {
    for (t = t.child; t !== null; )
      y1(t, n), t = t.sibling;
  }
  function y1(t, n) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var s = t.stateNode;
          if (n) {
            var r = s.style;
            typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
          } else {
            var u = t.stateNode, d = t.memoizedProps.style, v = d != null && d.hasOwnProperty("display") ? d.display : null;
            u.style.display = v == null || typeof v == "boolean" ? "" : ("" + v).trim();
          }
        } catch (j) {
          Jt(t, t.return, j);
        }
        Vh(t, n);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = n ? "" : t.memoizedProps, Ft = !0;
        } catch (j) {
          Jt(t, t.return, j);
        }
        break;
      case 18:
        try {
          var C = t.stateNode;
          n ? uS(C, !0) : uS(t.stateNode, !1);
        } catch (j) {
          Jt(t, t.return, j);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && zh(t, n);
        break;
      default:
        zh(t, n);
    }
  }
  function Vh(t, n) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var s = t, r = n;
          switch (s.tag) {
            case 4:
              y1(s, r);
              break t;
            case 22:
              s.memoizedState === null && Vh(s, r);
              break t;
            default:
              Vh(s, r);
          }
        }
        t = t.sibling;
      }
  }
  function v1(t) {
    var n = t.alternate;
    n !== null && (t.alternate = null, v1(n)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (n = t.stateNode, n !== null && ql(n)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var de = null, dn = !1;
  function Yn(t, n, s) {
    for (s = s.child; s !== null; )
      b1(t, n, s), s = s.sibling;
  }
  function b1(t, n, s) {
    if (Tn && typeof Tn.onCommitFiberUnmount == "function")
      try {
        Tn.onCommitFiberUnmount(nr, s);
      } catch {
      }
    switch (s.tag) {
      case 26:
        Xt || qe(s, n), Yn(
          t,
          n,
          s
        ), s.memoizedState ? s.memoizedState.count-- : s.stateNode && !Xt && (s = s.stateNode, s.parentNode.removeChild(s));
        break;
      case 27:
        Xt || qe(s, n), _r(s);
        var r = de, u = dn;
        Es(s.type) && (de = s.stateNode, dn = !1), Yn(
          t,
          n,
          s
        ), ES(
          s.stateNode,
          s.type,
          s.memoizedProps
        ), de = r, dn = u;
        break;
      case 5:
        Xt || qe(s, n), _r(s);
      case 6:
        if (s.tag === 6 && _r(s), r = de, u = dn, de = null, Yn(
          t,
          n,
          s
        ), de = r, dn = u, de !== null)
          if (dn)
            try {
              (de.nodeType === 9 ? de.body : de.nodeName === "HTML" ? de.ownerDocument.body : de).removeChild(s.stateNode), Ft = !0;
            } catch (d) {
              Jt(
                s,
                n,
                d
              );
            }
          else
            try {
              de.removeChild(s.stateNode), Ft = !0;
            } catch (d) {
              Jt(
                s,
                n,
                d
              );
            }
        break;
      case 18:
        de !== null && (dn ? (t = de, lS(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          s.stateNode
        ), Ta(t)) : lS(de, s.stateNode));
        break;
      case 4:
        r = de, u = dn, de = s.stateNode.containerInfo, dn = !0, Yn(
          t,
          n,
          s
        ), de = r, dn = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        gs(2, s, n), Xt || gs(4, s, n), Yn(
          t,
          n,
          s
        );
        break;
      case 1:
        Xt || (qe(s, n), r = s.stateNode, typeof r.componentWillUnmount == "function" && o1(
          s,
          n,
          r
        )), Yn(
          t,
          n,
          s
        );
        break;
      case 21:
        Yn(
          t,
          n,
          s
        );
        break;
      case 22:
        Xt = (r = Xt) || s.memoizedState !== null, Yn(
          t,
          n,
          s
        ), Xt = r;
        break;
      case 30:
        qe(s, n), Yn(
          t,
          n,
          s
        );
        break;
      case 7:
        Xt || qe(s, n), Yn(
          t,
          n,
          s
        );
        break;
      default:
        Yn(
          t,
          n,
          s
        );
    }
  }
  function S1(t, n) {
    if (n.memoizedState === null && (t = n.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Ta(t);
      } catch (s) {
        Jt(n, n.return, s);
      }
    }
  }
  function x1(t, n) {
    if (n.memoizedState === null && (t = n.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Ta(t);
      } catch (s) {
        Jt(n, n.return, s);
      }
  }
  function oN(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var n = t.stateNode;
        return n === null && (n = t.stateNode = new p1()), n;
      case 22:
        return t = t.stateNode, n = t._retryCache, n === null && (n = t._retryCache = new p1()), n;
      default:
        throw Error(a(435, t.tag));
    }
  }
  function Hu(t, n) {
    var s = oN(t);
    n.forEach(function(r) {
      if (!s.has(r)) {
        s.add(r);
        var u = yN.bind(null, t, r);
        r.then(u, u);
      }
    });
  }
  function on(t, n, s) {
    var r = n.deletions;
    if (r !== null)
      for (var u = 0; u < r.length; u++) {
        var d = r[u], v = t, C = n, j = C;
        t: for (; j !== null; ) {
          switch (j.tag) {
            case 27:
              if (Es(j.type)) {
                de = j.stateNode, dn = !1;
                break t;
              }
              break;
            case 5:
              de = j.stateNode, dn = !1;
              break t;
            case 3:
            case 4:
              de = j.stateNode.containerInfo, dn = !0;
              break t;
          }
          j = j.return;
        }
        if (de === null) throw Error(a(160));
        b1(v, C, d), de = null, dn = !1, v = d.alternate, v !== null && (v.return = null), d.return = null;
      }
    if (n.subtreeFlags & 13886)
      for (n = n.child; n !== null; )
        T1(n, t, s), n = n.sibling;
  }
  var Xn = null;
  function T1(t, n, s) {
    var r = t.alternate, u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (r = t.updateQueue, r = r !== null ? r.events : null, r !== null))
          for (var d = 0; d < r.length; d++) {
            var v = r[d];
            v.ref.impl = v.nextImpl;
          }
        on(n, t, s), an(t), u & 4 && (gs(3, t, t.return), Nr(3, t), gs(5, t, t.return));
        break;
      case 1:
        on(n, t, s), an(t), u & 512 && (Xt || r === null || qe(r, r.return)), u & 64 && Be && (t = t.updateQueue, t !== null && (n = t.callbacks, n !== null && (s = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = s === null ? n : s.concat(n))));
        break;
      case 26:
        if (d = Xn, on(n, t, s), an(t), u & 512 && (Xt || r === null || qe(r, r.return)), u & 4)
          if (u = r !== null ? r.memoizedState : null, s = t.memoizedState, r === null)
            if (s === null)
              if (t.stateNode === null)
                if (Be)
                  t.stateNode = oS(
                    t.type,
                    t.memoizedProps,
                    n.containerInfo,
                    t
                  );
                else {
                  t: {
                    n = t.type, s = t.memoizedProps, u = d.ownerDocument || d;
                    e: switch (n) {
                      case "title":
                        r = u.getElementsByTagName("title")[0], (!r || r[or] || r[He] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = u.createElement(n), u.head.insertBefore(
                          r,
                          u.querySelector("head > title")
                        )), Ye(r, n, s), r[He] = t, ze(r), n = r;
                        break t;
                      case "link":
                        if (d = DS(
                          "link",
                          "href",
                          u
                        ).get(n + (s.href || ""))) {
                          for (v = 0; v < d.length; v++)
                            if (r = d[v], r.getAttribute("href") === (s.href == null || s.href === "" ? null : s.href) && r.getAttribute("rel") === (s.rel == null ? null : s.rel) && r.getAttribute("title") === (s.title == null ? null : s.title) && r.getAttribute("crossorigin") === (s.crossOrigin == null ? null : s.crossOrigin)) {
                              d.splice(v, 1);
                              break e;
                            }
                        }
                        r = u.createElement(n), Ye(r, n, s), u.head.appendChild(r);
                        break;
                      case "meta":
                        if (d = DS(
                          "meta",
                          "content",
                          u
                        ).get(n + (s.content || ""))) {
                          for (v = 0; v < d.length; v++)
                            if (r = d[v], r.getAttribute("content") === (s.content == null ? null : "" + s.content) && r.getAttribute("name") === (s.name == null ? null : s.name) && r.getAttribute("property") === (s.property == null ? null : s.property) && r.getAttribute("http-equiv") === (s.httpEquiv == null ? null : s.httpEquiv) && r.getAttribute("charset") === (s.charSet == null ? null : s.charSet)) {
                              d.splice(v, 1);
                              break e;
                            }
                        }
                        r = u.createElement(n), Ye(r, n, s), u.head.appendChild(r);
                        break;
                      default:
                        throw Error(a(468, n));
                    }
                    r[He] = t, ze(r), n = r;
                  }
                  t.stateNode = n;
                }
              else
                Be || Sm(d, t.type, t.stateNode);
            else
              t.stateNode = RS(
                d,
                s,
                t.memoizedProps
              );
          else
            u !== s ? (u === null ? (n = r.stateNode, n === null || Xt || n.parentNode.removeChild(n)) : u.count--, s === null ? Be || Sm(d, t.type, t.stateNode) : RS(d, s, t.memoizedProps)) : s === null && t.stateNode !== null && wh(
              t,
              t.memoizedProps,
              r.memoizedProps
            );
        break;
      case 27:
        on(n, t, s), an(t), u & 512 && (Xt || r === null || qe(r, r.return)), r !== null && u & 4 && wh(
          t,
          t.memoizedProps,
          r.memoizedProps
        );
        break;
      case 5:
        if (d = fi, fi = !1, on(n, t, s), fi = d, an(t), u & 512 && (Xt || r === null || qe(r, r.return)), t.flags & 32) {
          n = t.stateNode;
          try {
            Po(n, ""), Ft = !0;
          } catch (K) {
            Jt(t, t.return, K);
          }
        }
        u & 4 && t.stateNode != null && (n = t.memoizedProps, wh(
          t,
          n,
          r !== null ? r.memoizedProps : n
        )), u & 1024 && (Lh = !0);
        break;
      case 6:
        if (on(n, t, s), an(t), u & 4) {
          if (t.stateNode === null)
            throw Error(a(162));
          n = t.memoizedProps, s = t.stateNode;
          try {
            s.nodeValue = n, Ft = !0;
          } catch (K) {
            Jt(t, t.return, K);
          }
        }
        break;
      case 3:
        if (Ft = !1, nc = null, d = Xn, Xn = Ir(n.containerInfo), on(n, t, s), Xn = d, an(t), u & 4 && r !== null && r.memoizedState.isDehydrated)
          try {
            Ta(n.containerInfo);
          } catch (K) {
            Jt(t, t.return, K);
          }
        Lh && (Lh = !1, E1(t)), Ft = !1;
        break;
      case 4:
        u = fi, fi = Be, r = Gv(), d = Xn, Xn = Ir(
          t.stateNode.containerInfo
        ), on(n, t, s), an(t), Xn = d, Ft && Lr && (Pu = !0), Ft = r, fi = u;
        break;
      case 12:
        on(n, t, s), an(t);
        break;
      case 31:
        on(n, t, s), an(t), u & 4 && (n = t.updateQueue, n !== null && (t.updateQueue = null, Hu(t, n)));
        break;
      case 13:
        on(n, t, s), an(t), t.child.flags & 8192 && t.memoizedState !== null != (r !== null && r.memoizedState !== null) && (Fu = me()), u & 4 && (n = t.updateQueue, n !== null && (t.updateQueue = null, Hu(t, n)));
        break;
      case 22:
        d = t.memoizedState !== null, v = r !== null && r.memoizedState !== null;
        var C = Be, j = Xt, I = fi;
        Be = C || d, fi = I || d, Xt = j || v, on(n, t, s), Xt = j, fi = I, Be = C, an(t), u & 8192 && (n = t.stateNode, n._visibility = d ? n._visibility & -2 : n._visibility | 1, !d || r === null || v || Be || Xt || (n = v || Xt, s = Be, r = Xt, Be = d || Be, Xt = n, ys(t, 2), Be = s, Xt = r), !d && fi || zh(t, d)), u & 4 && (n = t.updateQueue, n !== null && (s = n.retryQueue, s !== null && (n.retryQueue = null, Hu(t, s))));
        break;
      case 19:
        on(n, t, s), an(t), u & 4 && (n = t.updateQueue, n !== null && (t.updateQueue = null, Hu(t, n)));
        break;
      case 30:
        u & 512 && (Xt || r === null || qe(r, r.return)), u = Gv(), d = Lr, v = (s & 335544064) === s, C = t.memoizedProps, Lr = v && Ni(
          C.default,
          C.update
        ) !== "none", on(n, t, s), an(t), v && r !== null && Ft && (t.flags |= 4), Lr = d, Ft = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Xt || r === null || qe(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = t);
      default:
        on(n, t, s), an(t);
    }
  }
  function an(t) {
    var n = t.flags;
    if (n & 2) {
      try {
        for (var s, r = t.return; r !== null; ) {
          if (r1(r)) {
            s = r;
            break;
          }
          r = r.return;
        }
        r = null;
        for (var u = t.return; u !== null; ) {
          if (Eh(u)) {
            var d = u.stateNode;
            r === null ? r = [d] : r.push(d);
          }
          if (Th(u)) break;
          u = u.return;
        }
        var v = r;
        if (s == null) throw Error(a(160));
        switch (s.tag) {
          case 27:
            var C = s.stateNode, j = Ah(t);
            zu(
              t,
              j,
              C,
              v
            );
            break;
          case 5:
            var I = s.stateNode;
            s.flags & 32 && (Po(I, ""), s.flags &= -33);
            var K = Ah(t);
            zu(
              t,
              K,
              I,
              v
            );
            break;
          case 3:
          case 4:
            var st = s.stateNode.containerInfo, P = Ah(t);
            Mh(
              t,
              P,
              st,
              v
            );
            break;
          default:
            throw Error(a(161));
        }
      } catch (q) {
        Jt(t, t.return, q);
      }
      t.flags &= -3;
    }
    n & 4096 && (t.flags &= -4097);
  }
  function E1(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var n = t;
        E1(n), n.tag === 5 && n.flags & 1024 && (n = n.stateNode, xa = !0, n.reset(), xa = !1), t = t.sibling;
      }
  }
  function sa(t, n) {
    if (n.subtreeFlags & 9270)
      for (n = n.child; n !== null; )
        C1(n, t), n = n.sibling;
    else m1(n);
  }
  function C1(t, n) {
    var s = t.alternate;
    if (s === null) Rh(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (jh = di = !1, c1(), sa(n, t), !di && !Pu) {
            if (t = ui, t !== null)
              for (var r = 0; r < t.length; r += 3) {
                s = t[r];
                var u = t[r + 1];
                fS(s, t[r + 2]), s = s.ownerDocument.documentElement, s !== null && s.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            t = n.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), jh = !0;
          }
          ui = null;
          break;
        case 5:
          sa(n, t);
          break;
        case 4:
          r = di, di = !1, sa(n, t), di && (Pu = !0), di = r;
          break;
        case 22:
          t.memoizedState === null && (s.memoizedState !== null ? Rh(t, !1) : sa(n, t));
          break;
        case 30:
          r = di, u = c1(), di = !1, sa(n, t), di && (t.flags |= 4);
          var d = t.memoizedProps, v = t.stateNode;
          n = Oi(d, v), v = Oi(s.memoizedProps, v);
          var C = Ni(d.default, d.update);
          C === "none" ? n = !1 : (d = s.memoizedState, s.memoizedState = null, s = t.child, fn = 0, n = _h(
            t,
            s,
            n,
            v,
            C,
            d,
            !0
          ), fn !== (d === null ? 0 : d.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && n ? (fa(
            t,
            t.memoizedProps.onUpdate
          ), ui = u) : u !== null && (u.push.apply(u, ui), ui = u), di = (t.flags & 32) !== 0 ? !0 : r;
          break;
        default:
          sa(n, t);
      }
  }
  function hi(t, n) {
    if (n.subtreeFlags & 8772)
      for (n = n.child; n !== null; )
        g1(t, n.alternate, n), n = n.sibling;
  }
  function ys(t, n) {
    for (t = t.child; t !== null; ) {
      var s = t, r = n;
      switch (s.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          gs(4, s, s.return), ys(
            s,
            r
          );
          break;
        case 1:
          qe(s, s.return);
          var u = s.stateNode;
          typeof u.componentWillUnmount == "function" && o1(
            s,
            s.return,
            u
          ), ys(
            s,
            r
          );
          break;
        case 27:
          (r & 2) !== 0 && ES(
            s.stateNode,
            s.type,
            s.memoizedProps
          );
        case 5:
          qe(s, s.return), s.tag !== 5 && s.tag !== 27 || _r(s), ys(
            s,
            r
          );
          break;
        case 6:
          _r(s);
          break;
        case 26:
          qe(s, s.return), u = s.stateNode, s.memoizedState !== null || u === null || Xt || u.parentNode.removeChild(u), ys(
            s,
            r
          );
          break;
        case 22:
          s.memoizedState === null && ys(
            s,
            r
          );
          break;
        case 30:
          qe(s, s.return), ys(
            s,
            r
          );
          break;
        case 7:
          qe(s, s.return);
        default:
          ys(
            s,
            r
          );
      }
      t = t.sibling;
    }
  }
  function Kn(t, n, s) {
    for (s = (n.subtreeFlags & 8772) !== 0 ? s : s & -2, n = n.child; n !== null; ) {
      var r = n.alternate, u = t, d = n, v = d.flags, C = (s & 1) !== 0;
      switch (d.tag) {
        case 0:
        case 11:
        case 15:
          Kn(
            u,
            d,
            s
          ), Nr(4, d);
          break;
        case 1:
          if (Kn(
            u,
            d,
            s
          ), r = d, u = r.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (K) {
              Jt(r, r.return, K);
            }
          if (r = d, u = r.updateQueue, u !== null) {
            var j = r.stateNode;
            try {
              var I = u.shared.hiddenCallbacks;
              if (I !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < I.length; u++)
                  Y0(I[u], j);
            } catch (K) {
              Jt(r, r.return, K);
            }
          }
          C && v & 64 && s1(d), li(d, d.return);
          break;
        case 27:
          (s & 2) !== 0 && l1(d);
        case 5:
          d.tag !== 5 && d.tag !== 27 || a1(d), Kn(
            u,
            d,
            s
          ), C && r === null && v & 4 && Ch(d), li(d, d.return);
          break;
        case 6:
          a1(d);
          break;
        case 26:
          j = d.stateNode, d.memoizedState !== null || j === null || Be || Sm(
            Ir(j.ownerDocument),
            d.type,
            j
          ), Kn(
            u,
            d,
            s
          ), C && r === null && v & 4 && Ch(d), li(d, d.return);
          break;
        case 12:
          Kn(
            u,
            d,
            s
          );
          break;
        case 31:
          Kn(
            u,
            d,
            s
          ), C && v & 4 && S1(u, d);
          break;
        case 13:
          Kn(
            u,
            d,
            s
          ), C && v & 4 && x1(u, d);
          break;
        case 22:
          d.memoizedState === null && Kn(
            u,
            d,
            s
          ), li(d, d.return);
          break;
        case 30:
          Kn(
            u,
            d,
            s
          ), li(d, d.return);
          break;
        case 7:
          li(d, d.return);
        default:
          Kn(
            u,
            d,
            s
          );
      }
      n = n.sibling;
    }
  }
  function Bh(t, n) {
    var s = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (s = t.memoizedState.cachePool.pool), t = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (t = n.memoizedState.cachePool.pool), t !== s && (t != null && t.refCount++, s != null && vr(s));
  }
  function Uh(t, n) {
    t = null, n.alternate !== null && (t = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== t && (n.refCount++, t != null && vr(t));
  }
  function kn(t, n, s, r) {
    var u = (s & 335544064) === s;
    if (n.subtreeFlags & (u ? 10262 : 10256))
      for (n = n.child; n !== null; )
        w1(
          t,
          n,
          s,
          r
        ), n = n.sibling;
    else u && h1(n);
  }
  function w1(t, n, s, r) {
    var u = (s & 335544064) === s;
    u && n.alternate === null && n.return !== null && n.return.alternate !== null && Uu(n);
    var d = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        kn(
          t,
          n,
          s,
          r
        ), d & 2048 && Nr(9, n);
        break;
      case 1:
        kn(
          t,
          n,
          s,
          r
        );
        break;
      case 3:
        kn(
          t,
          n,
          s,
          r
        ), u && jh && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), d & 2048 && (d = null, n.alternate !== null && (d = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== d && (n.refCount++, d != null && vr(d)));
        break;
      case 12:
        if (d & 2048) {
          kn(
            t,
            n,
            s,
            r
          ), d = n.stateNode;
          try {
            var v = n.memoizedProps, C = v.id, j = v.onPostCommit;
            typeof j == "function" && j(
              C,
              n.alternate === null ? "mount" : "update",
              d.passiveEffectDuration,
              -0
            );
          } catch (I) {
            Jt(n, n.return, I);
          }
        } else
          kn(
            t,
            n,
            s,
            r
          );
        break;
      case 31:
        kn(
          t,
          n,
          s,
          r
        );
        break;
      case 13:
        kn(
          t,
          n,
          s,
          r
        );
        break;
      case 23:
        break;
      case 22:
        v = n.stateNode, C = n.alternate, n.memoizedState !== null ? (u && C !== null && C.memoizedState === null && Uu(C), v._visibility & 2 ? kn(
          t,
          n,
          s,
          r
        ) : jr(
          t,
          n
        )) : (u && C !== null && C.memoizedState !== null && Uu(n), v._visibility & 2 ? kn(
          t,
          n,
          s,
          r
        ) : (v._visibility |= 2, oa(
          t,
          n,
          s,
          r,
          (n.subtreeFlags & 10256) !== 0 || !1
        ))), d & 2048 && Bh(C, n);
        break;
      case 24:
        kn(
          t,
          n,
          s,
          r
        ), d & 2048 && Uh(n.alternate, n);
        break;
      case 30:
        u && (d = n.alternate, d !== null && (ci(d.child, !0), ci(n.child, !0))), kn(
          t,
          n,
          s,
          r
        );
        break;
      default:
        kn(
          t,
          n,
          s,
          r
        );
    }
  }
  function oa(t, n, s, r, u) {
    for (u = u && ((n.subtreeFlags & 10256) !== 0 || !1), n = n.child; n !== null; ) {
      var d = t, v = n, C = s, j = r, I = v.flags;
      switch (v.tag) {
        case 0:
        case 11:
        case 15:
          oa(
            d,
            v,
            C,
            j,
            u
          ), Nr(8, v);
          break;
        case 23:
          break;
        case 22:
          var K = v.stateNode;
          v.memoizedState !== null ? K._visibility & 2 ? oa(
            d,
            v,
            C,
            j,
            u
          ) : jr(
            d,
            v
          ) : (K._visibility |= 2, oa(
            d,
            v,
            C,
            j,
            u
          )), u && I & 2048 && Bh(
            v.alternate,
            v
          );
          break;
        case 24:
          oa(
            d,
            v,
            C,
            j,
            u
          ), u && I & 2048 && Uh(v.alternate, v);
          break;
        default:
          oa(
            d,
            v,
            C,
            j,
            u
          );
      }
      n = n.sibling;
    }
  }
  function jr(t, n) {
    if (n.subtreeFlags & 10256)
      for (n = n.child; n !== null; ) {
        var s = t, r = n, u = r.flags;
        switch (r.tag) {
          case 22:
            jr(s, r), u & 2048 && Bh(
              r.alternate,
              r
            );
            break;
          case 24:
            jr(s, r), u & 2048 && Uh(r.alternate, r);
            break;
          default:
            jr(s, r);
        }
        n = n.sibling;
      }
  }
  var ao = 8192;
  function ro(t, n, s) {
    if (t.subtreeFlags & ao)
      for (t = t.child; t !== null; )
        A1(
          t,
          n,
          s
        ), t = t.sibling;
  }
  function A1(t, n, s) {
    switch (t.tag) {
      case 26:
        ro(
          t,
          n,
          s
        ), t.flags & ao && (t.memoizedState !== null ? f2(
          s,
          Xn,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (n & 335544128) === n && LS(s, t)));
        break;
      case 5:
        ro(
          t,
          n,
          s
        ), t.flags & ao && (t = t.stateNode, (n & 335544128) === n && LS(s, t));
        break;
      case 3:
      case 4:
        var r = Xn;
        Xn = Ir(t.stateNode.containerInfo), ro(
          t,
          n,
          s
        ), Xn = r;
        break;
      case 22:
        t.memoizedState === null && (r = t.alternate, r !== null && r.memoizedState !== null ? (r = ao, ao = 16777216, ro(
          t,
          n,
          s
        ), ao = r) : ro(
          t,
          n,
          s
        ));
        break;
      case 30:
        if ((t.flags & ao) !== 0 && (r = t.memoizedProps.name, r != null && r !== "auto")) {
          var u = t.stateNode;
          u.paired = null, Mn === null && (Mn = /* @__PURE__ */ new Map()), Mn.set(r, u);
        }
        ro(
          t,
          n,
          s
        );
        break;
      default:
        ro(
          t,
          n,
          s
        );
    }
  }
  function M1(t) {
    var n = t.alternate;
    if (n !== null && (t = n.child, t !== null)) {
      n.child = null;
      do
        n = t.sibling, t.sibling = null, t = n;
      while (t !== null);
    }
  }
  function zr(t) {
    var n = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (n !== null)
        for (var s = 0; s < n.length; s++) {
          var r = n[s];
          Ue = r, D1(
            r,
            t
          );
        }
      M1(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        R1(t), t = t.sibling;
  }
  function R1(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        zr(t), t.flags & 2048 && gs(9, t, t.return);
        break;
      case 3:
        zr(t);
        break;
      case 12:
        zr(t);
        break;
      case 22:
        var n = t.stateNode;
        t.memoizedState !== null && n._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (n._visibility &= -3, Iu(t)) : zr(t);
        break;
      default:
        zr(t);
    }
  }
  function Iu(t) {
    var n = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (n !== null)
        for (var s = 0; s < n.length; s++) {
          var r = n[s];
          Ue = r, D1(
            r,
            t
          );
        }
      M1(t);
    }
    for (t = t.child; t !== null; ) {
      switch (n = t, n.tag) {
        case 0:
        case 11:
        case 15:
          gs(8, n, n.return), Iu(n);
          break;
        case 22:
          s = n.stateNode, s._visibility & 2 && (s._visibility &= -3, Iu(n));
          break;
        default:
          Iu(n);
      }
      t = t.sibling;
    }
  }
  function D1(t, n) {
    for (; Ue !== null; ) {
      var s = Ue;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          gs(8, s, n);
          break;
        case 23:
        case 22:
          if (s.memoizedState !== null && s.memoizedState.cachePool !== null) {
            var r = s.memoizedState.cachePool.pool;
            r != null && r.refCount++;
          }
          break;
        case 24:
          vr(s.memoizedState.cache);
      }
      if (r = s.child, r !== null) r.return = s, Ue = r;
      else
        t: for (s = t; Ue !== null; ) {
          r = Ue;
          var u = r.sibling, d = r.return;
          if (v1(r), r === s) {
            Ue = null;
            break t;
          }
          if (u !== null) {
            u.return = d, Ue = u;
            break t;
          }
          Ue = d;
        }
    }
  }
  var aN = {
    getCacheForType: function(t) {
      var n = Ie(Ce), s = n.data.get(t);
      return s === void 0 && (s = t(), n.data.set(t, s)), s;
    },
    cacheSignal: function() {
      return Ie(Ce).controller.signal;
    }
  }, rN = typeof WeakMap == "function" ? WeakMap : Map, qt = 0, se = null, Bt = null, Pt = 0, $t = 0, Rn = null, vs = !1, aa = !1, Ph = !1, ki = 0, ye = 0, bs = 0, lo = 0, Gu = 0, Dn = 0, ra = 0, Vr = null, hn = null, kh = !1, Fu = 0, O1 = 0, qu = 1 / 0, Yu = null, Ss = null, pe = 0, Zn = null, uo = null, mi = 0, Hh = 0, Ih = null, N1 = null, la = null, ua = null, ca = null, Br = 0, Xu = null;
  function On() {
    return (qt & 2) !== 0 && Pt !== 0 ? Pt & -Pt : ot.T !== null ? Jh() : jv();
  }
  function _1() {
    if (Dn === 0)
      if ((Pt & 536870912) === 0 || zt) {
        var t = Hl;
        Hl <<= 1, (Hl & 3932160) === 0 && (Hl = 262144), Dn = t;
      } else Dn = 536870912;
    return t = Ge.current, t !== null && (t.flags |= 32), Dn;
  }
  function fa(t, n) {
    if (n != null) {
      var s = t.stateNode, r = s.ref;
      r === null && (r = s.ref = dS(
        Oi(t.memoizedProps, s)
      )), ua === null && (ua = []), ua.push(n.bind(null, r));
    }
  }
  function mn(t, n, s) {
    (t === se && ($t === 2 || $t === 9) || t.cancelPendingCommit !== null) && (da(t, 0), xs(
      t,
      Pt,
      Dn,
      !1
    )), sr(t, s), ((qt & 2) === 0 || t !== se) && (t === se && ((qt & 2) === 0 && (lo |= s), ye === 4 && xs(
      t,
      Pt,
      Dn,
      !1
    )), pi(t));
  }
  function L1(t, n, s) {
    if ((qt & 6) !== 0) throw Error(a(327));
    var r = !s && (n & 127) === 0 && (n & t.expiredLanes) === 0 || ir(t, n), u = r ? cN(t, n) : Fh(t, n, !0), d = r;
    do {
      if (u === 0) {
        aa && !r && xs(t, n, 0, !1);
        break;
      } else {
        if (s = t.current.alternate, d && !lN(s)) {
          u = Fh(t, n, !1), d = !1;
          continue;
        }
        if (u === 2) {
          if (d = n, t.errorRecoveryDisabledLanes & d)
            var v = 0;
          else
            v = t.pendingLanes & -536870913, v = v !== 0 ? v : v & 536870912 ? 536870912 : 0;
          if (v !== 0) {
            n = v;
            t: {
              var C = t;
              u = Vr;
              var j = C.current.memoizedState.isDehydrated;
              if (j && (da(C, v).flags |= 256), v = Fh(
                C,
                v,
                !1
              ), v !== 2 && v !== 6) {
                if (Ph && !j) {
                  C.errorRecoveryDisabledLanes |= d, lo |= d, u = 4;
                  break t;
                }
                d = hn, hn = u, d !== null && (hn === null ? hn = d : hn.push.apply(
                  hn,
                  d
                ));
              }
              u = v;
            }
            if (d = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          da(t, 0), xs(t, n, 0, !0);
          break;
        }
        t: {
          switch (r = t, d = u, d) {
            case 0:
            case 1:
              throw Error(a(345));
            case 4:
              if ((n & 4194048) !== n && (n & 62914560) !== n)
                break;
            case 6:
              xs(
                r,
                n,
                Dn,
                !vs
              );
              break t;
            case 2:
              hn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(a(329));
          }
          if ((n & 62914560) === n && (u = Fu + 300 - me(), 10 < u)) {
            if (xs(
              r,
              n,
              Dn,
              !vs
            ), Gl(r, 0, !0) !== 0) break t;
            mi = n, r.timeoutHandle = um(
              j1.bind(
                null,
                r,
                s,
                hn,
                Yu,
                kh,
                n,
                Dn,
                lo,
                ra,
                vs,
                d,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break t;
          }
          j1(
            r,
            s,
            hn,
            Yu,
            kh,
            n,
            Dn,
            lo,
            ra,
            vs,
            d,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    pi(t);
  }
  function j1(t, n, s, r, u, d, v, C, j, I, K, st, P, q) {
    t.timeoutHandle = -1;
    var ft = n.subtreeFlags, vt = (d & 335544064) === d;
    if (st = null, (vt || ft & 8192 || (ft & 16785408) === 16785408) && (st = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: oi
    }, Mn = null, A1(
      n,
      d,
      st
    ), vt && (ft = st, vt = t.containerInfo, vt = (vt.nodeType === 9 ? vt : vt.ownerDocument).__reactViewTransition, vt != null && (ft.count++, ft.waitingForViewTransition = !0, ft = qr.bind(ft), vt.finished.then(ft, ft))), ft = (d & 62914560) === d ? Fu - me() : (d & 4194048) === d ? O1 - me() : 0, ft = d2(
      st,
      ft
    ), ft !== null)) {
      mi = d, t.cancelPendingCommit = ft(
        I1.bind(
          null,
          t,
          n,
          d,
          s,
          r,
          u,
          v,
          C,
          j,
          I,
          K,
          st,
          null,
          P,
          q
        )
      ), xs(t, d, v, !I);
      return;
    }
    I1(
      t,
      n,
      d,
      s,
      r,
      u,
      v,
      C,
      j,
      I,
      K,
      st
    );
  }
  function lN(t) {
    for (var n = t; ; ) {
      var s = n.tag;
      if ((s === 0 || s === 11 || s === 15) && n.flags & 16384 && (s = n.updateQueue, s !== null && (s = s.stores, s !== null)))
        for (var r = 0; r < s.length; r++) {
          var u = s[r], d = u.getSnapshot;
          u = u.value;
          try {
            if (!wn(d(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (s = n.child, n.subtreeFlags & 16384 && s !== null)
        s.return = n, n = s;
      else {
        if (n === t) break;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === t) return !0;
          n = n.return;
        }
        n.sibling.return = n.return, n = n.sibling;
      }
    }
    return !0;
  }
  function xs(t, n, s, r) {
    n = Dv(t, n), n &= ~Gu, n &= ~lo, t.suspendedLanes |= n, t.pingedLanes &= ~n, r && (t.warmLanes |= n), r = t.expirationTimes;
    for (var u = n; 0 < u; ) {
      var d = 31 - En(u), v = 1 << d;
      r[d] = -1, u &= ~v;
    }
    s !== 0 && Nv(t, s, n);
  }
  function Ku() {
    return (qt & 6) === 0 ? (Ur(0), !1) : !0;
  }
  function Gh() {
    if (Bt !== null) {
      if ($t === 0)
        var t = Bt.return;
      else
        t = Bt, ji = Qs = null, $d(t), Jo = null, xr = 0, t = Bt;
      for (; t !== null; )
        i1(t.alternate, t), t = t.return;
      Bt = null;
    }
  }
  function da(t, n) {
    var s = t.timeoutHandle;
    return s !== -1 && (t.timeoutHandle = -1, _N(s)), s = t.cancelPendingCommit, s !== null && (t.cancelPendingCommit = null, s()), mi = 0, Gh(), se = t, Bt = s = _i(t.current, null), Pt = n, $t = 0, Rn = null, vs = !1, aa = ir(t, n), Ph = !1, ra = Dn = Gu = lo = bs = ye = 0, hn = Vr = null, kh = !1, ki = Dv(t, n), nu(), s;
  }
  function z1(t, n) {
    Nt = null, ot.H = Mu, n === $o || n === hu ? (n = I0(), $t = 3) : n === Ud ? (n = I0(), $t = 4) : $t = n === dh ? 8 : n !== null && typeof n == "object" && typeof n.then == "function" ? 6 : 1, Rn = n, Bt === null && (ye = 1, Ru(
      t,
      Vn(n, t.current)
    ));
  }
  function V1() {
    var t = Ge.current;
    return t === null ? !0 : (Pt & 4194048) === Pt ? Qe === null : (Pt & 62914560) === Pt || (Pt & 536870912) !== 0 ? t === Qe : !1;
  }
  function B1() {
    var t = ot.H;
    return ot.H = Mu, t === null ? Mu : t;
  }
  function U1() {
    var t = ot.A;
    return ot.A = aN, t;
  }
  function Zu() {
    ye = 4, vs || (Pt & 4194048) !== Pt && Ge.current !== null || (aa = !0), (bs & 134217727) === 0 && (lo & 134217727) === 0 || se === null || xs(
      se,
      Pt,
      Dn,
      !1
    );
  }
  function Fh(t, n, s) {
    var r = qt;
    qt |= 2;
    var u = B1(), d = U1();
    (se !== t || Pt !== n) && (Yu = null, da(t, n)), n = !1;
    var v = ye;
    t: do
      try {
        if ($t !== 0 && Bt !== null) {
          var C = Bt, j = Rn;
          switch ($t) {
            case 8:
              Gh(), v = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Ge.current === null && (n = !0);
              var I = $t;
              if ($t = 0, Rn = null, ha(t, C, j, I), s && aa) {
                v = 0;
                break t;
              }
              break;
            default:
              I = $t, $t = 0, Rn = null, ha(t, C, j, I);
          }
        }
        uN(), v = ye;
        break;
      } catch (K) {
        z1(t, K);
      }
    while (!0);
    return n && t.shellSuspendCounter++, ji = Qs = null, qt = r, ot.H = u, ot.A = d, Bt === null && (se = null, Pt = 0, nu()), v;
  }
  function uN() {
    for (; Bt !== null; ) P1(Bt);
  }
  function cN(t, n) {
    var s = qt;
    qt |= 2;
    var r = B1(), u = U1();
    se !== t || Pt !== n ? (Yu = null, qu = me() + 500, da(t, n)) : aa = ir(
      t,
      n
    );
    t: do
      try {
        if ($t !== 0 && Bt !== null) {
          n = Bt;
          var d = Rn;
          e: switch ($t) {
            case 1:
              $t = 0, Rn = null, ha(t, n, d, 1);
              break;
            case 2:
            case 9:
              if (k0(d)) {
                $t = 0, Rn = null, k1(n);
                break;
              }
              n = function() {
                $t !== 2 && $t !== 9 || se !== t || ($t = 7), pi(t);
              }, d.then(n, n);
              break t;
            case 3:
              $t = 7;
              break t;
            case 4:
              $t = 5;
              break t;
            case 7:
              k0(d) ? ($t = 0, Rn = null, k1(n)) : ($t = 0, Rn = null, ha(t, n, d, 7));
              break;
            case 5:
              var v = null;
              switch (Bt.tag) {
                case 26:
                  v = Bt.memoizedState;
                case 5:
                case 27:
                  var C = Bt;
                  if (v ? NS(v) : C.stateNode.complete) {
                    $t = 0, Rn = null;
                    var j = C.sibling;
                    if (j !== null) Bt = j;
                    else {
                      var I = C.return;
                      I !== null ? (Bt = I, Qu(I)) : Bt = null;
                    }
                    break e;
                  }
              }
              $t = 0, Rn = null, ha(t, n, d, 5);
              break;
            case 6:
              $t = 0, Rn = null, ha(t, n, d, 6);
              break;
            case 8:
              Gh(), ye = 6;
              break t;
            default:
              throw Error(a(462));
          }
        }
        fN();
        break;
      } catch (K) {
        z1(t, K);
      }
    while (!0);
    return ji = Qs = null, ot.H = r, ot.A = u, qt = s, Bt !== null ? 0 : (se = null, Pt = 0, nu(), ye);
  }
  function fN() {
    for (; Bt !== null && !ln(); )
      P1(Bt);
  }
  function P1(t) {
    var n = e1(t.alternate, t, ki);
    t.memoizedProps = t.pendingProps, n === null ? Qu(t) : Bt = n;
  }
  function k1(t) {
    var n = t, s = n.alternate;
    switch (n.tag) {
      case 15:
      case 0:
        n = Kb(
          s,
          n,
          n.pendingProps,
          n.type,
          void 0,
          Pt
        );
        break;
      case 11:
        n = Kb(
          s,
          n,
          n.pendingProps,
          n.type.render,
          n.ref,
          Pt
        );
        break;
      case 5:
        $d(n);
        var r = n;
        r === Ve && (zt ? (lu(r), r.tag === 5 && r.stateNode != null && (re = r.stateNode)) : (lu(r), zt = !0));
      default:
        i1(s, n), n = Bt = D0(n, ki), n = e1(s, n, ki);
    }
    t.memoizedProps = t.pendingProps, n === null ? Qu(t) : Bt = n;
  }
  function ha(t, n, s, r) {
    ji = Qs = null, $d(n), Jo = null, xr = 0;
    var u = n.return;
    try {
      if (JO(
        t,
        u,
        n,
        s,
        Pt
      )) {
        ye = 1, Ru(
          t,
          Vn(s, t.current)
        ), Bt = null;
        return;
      }
    } catch (d) {
      if (u !== null) throw Bt = u, d;
      ye = 1, Ru(
        t,
        Vn(s, t.current)
      ), Bt = null;
      return;
    }
    n.flags & 32768 ? (zt || r === 1 ? t = !0 : aa || (Pt & 536870912) !== 0 ? t = !1 : (vs = t = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Ge.current, r !== null && r.tag === 13 && (r.flags |= 16384))), H1(n, t)) : Qu(n);
  }
  function Qu(t) {
    var n = t;
    do {
      if ((n.flags & 32768) !== 0) {
        H1(
          n,
          vs
        );
        return;
      }
      t = n.return;
      var s = nN(
        n.alternate,
        n,
        ki
      );
      if (s !== null) {
        Bt = s;
        return;
      }
      if (n = n.sibling, n !== null) {
        Bt = n;
        return;
      }
      Bt = n = t;
    } while (n !== null);
    ye === 0 && (ye = 5);
  }
  function H1(t, n) {
    do {
      var s = iN(t.alternate, t);
      if (s !== null) {
        s.flags &= 32767, Bt = s;
        return;
      }
      if (s = t.return, s !== null && (s.flags |= 32768, s.subtreeFlags = 0, s.deletions = null), !n && (t = t.sibling, t !== null)) {
        Bt = t;
        return;
      }
      Bt = t = s;
    } while (t !== null);
    ye = 6, Bt = null;
  }
  function I1(t, n, s, r, u, d, v, C, j, I, K, st) {
    t.cancelPendingCommit = null;
    do
      $u();
    while (pe !== 0);
    if ((qt & 6) !== 0) throw Error(a(327));
    if (n !== null) {
      if (n === t.current) throw Error(a(177));
      t === se && (Bt = se = null, Pt = 0), uo = n, Zn = t, mi = s, Ih = u, N1 = r, dN(
        t,
        n,
        s,
        v,
        C,
        j,
        st
      );
    }
  }
  function dN(t, n, s, r, u, d, v) {
    var C = n.lanes | n.childLanes;
    if (Hh = C, C |= wd, UD(
      t,
      s,
      C,
      r,
      u,
      d
    ), ua = null, (s & 335544064) === s ? (ca = kO(t), r = 10262) : (ca = null, r = 10256), (n.subtreeFlags & r) !== 0 || (n.flags & r) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, vN(Pl, function() {
      return Kh(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Vu = !1, r = (n.flags & 13878) !== 0, (n.subtreeFlags & 13878) !== 0 || r) {
      r = ot.T, ot.T = null, u = dt.p, dt.p = 2, d = qt, qt |= 4;
      try {
        sN(t, n, s);
      } finally {
        qt = d, dt.p = u, ot.T = r;
      }
    }
    pe = 1, Vu ? la = UN(
      v,
      t.containerInfo,
      ca,
      qh,
      Yh,
      mN,
      Xh,
      Kh,
      hN
    ) : (qh(), Yh(), Xh());
  }
  function hN(t) {
    if (pe !== 0) {
      var n = Zn.onRecoverableError;
      n(t, { componentStack: null });
    }
  }
  function mN() {
    pe === 3 && (pe = 0, C1(uo, Zn), pe = 4);
  }
  function qh() {
    if (pe === 1) {
      pe = 0;
      var t = Zn, n = uo, s = mi, r = (n.flags & 13878) !== 0;
      if ((n.subtreeFlags & 13878) !== 0 || r) {
        r = ot.T, ot.T = null;
        var u = dt.p;
        dt.p = 2;
        var d = qt;
        qt |= 4;
        try {
          Lr = Pu = !1, T1(n, t, s), s = am;
          var v = b0(t.containerInfo), C = s.focusedElem, j = s.selectionRange;
          if (v !== C && C && C.ownerDocument && v0(
            C.ownerDocument.documentElement,
            C
          )) {
            if (j !== null && Sd(C)) {
              var I = j.start, K = j.end;
              if (K === void 0 && (K = I), "selectionStart" in C)
                C.selectionStart = I, C.selectionEnd = Math.min(
                  K,
                  C.value.length
                );
              else {
                var st = C.ownerDocument || document, P = st && st.defaultView || window;
                if (P.getSelection) {
                  var q = P.getSelection(), ft = C.textContent.length, vt = Math.min(j.start, ft), _t = j.end === void 0 ? vt : Math.min(j.end, ft);
                  !q.extend && vt > _t && (v = _t, _t = vt, vt = v);
                  var H = y0(
                    C,
                    vt
                  ), U = y0(
                    C,
                    _t
                  );
                  if (H && U && (q.rangeCount !== 1 || q.anchorNode !== H.node || q.anchorOffset !== H.offset || q.focusNode !== U.node || q.focusOffset !== U.offset)) {
                    var F = st.createRange();
                    F.setStart(H.node, H.offset), q.removeAllRanges(), vt > _t ? (q.addRange(F), q.extend(U.node, U.offset)) : (F.setEnd(U.node, U.offset), q.addRange(F));
                  }
                }
              }
            }
            for (st = [], q = C; q = q.parentNode; )
              q.nodeType === 1 && st.push({
                element: q,
                left: q.scrollLeft,
                top: q.scrollTop
              });
            for (typeof C.focus == "function" && C.focus(), C = 0; C < st.length; C++) {
              var it = st[C];
              it.element.scrollLeft = it.left, it.element.scrollTop = it.top;
            }
          }
          xa = !!om, am = om = null;
        } finally {
          qt = d, dt.p = u, ot.T = r;
        }
      }
      t.current = n, pe = 2;
    }
  }
  function Yh() {
    if (pe === 2) {
      pe = 0;
      var t = Zn, n = uo, s = (n.flags & 8772) !== 0;
      if ((n.subtreeFlags & 8772) !== 0 || s) {
        s = ot.T, ot.T = null;
        var r = dt.p;
        dt.p = 2;
        var u = qt;
        qt |= 4;
        try {
          g1(t, n.alternate, n);
        } finally {
          qt = u, dt.p = r, ot.T = s;
        }
      }
      pe = 3;
    }
  }
  function Xh() {
    if (pe === 4 || pe === 3) {
      pe = 0;
      var t = la;
      la = null, xn();
      var n = Zn, s = uo, r = mi, u = N1, d = (r & 335544064) === r ? 10262 : 10256;
      if ((s.subtreeFlags & d) !== 0 || (s.flags & d) !== 0 ? pe = 5 : (pe = 0, uo = Zn = null, G1(n, n.pendingLanes)), d = n.pendingLanes, d === 0 && (Ss = null), nd(r), s = s.stateNode, Tn && typeof Tn.onCommitFiberRoot == "function")
        try {
          Tn.onCommitFiberRoot(
            nr,
            s,
            void 0,
            (s.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        s = ot.T, d = dt.p, dt.p = 2, ot.T = null;
        try {
          for (var v = n.onRecoverableError, C = 0; C < u.length; C++) {
            var j = u[C];
            v(j.value, {
              componentStack: j.stack
            });
          }
        } finally {
          ot.T = s, dt.p = d;
        }
      }
      if (u = ua, v = ca, ca = null, u !== null && (ua = null, v === null && (v = []), t !== null))
        for (j = 0; j < u.length; j++)
          s = (0, u[j])(
            v
          ), s !== void 0 && t.finished.finally(s);
      (mi & 3) !== 0 && $u(), pi(n), d = n.pendingLanes, (r & 261930) !== 0 && (d & 42) !== 0 ? n === Xu ? Br++ : (Br = 0, Xu = n) : (Br = 0, Xu = null), Ur(0);
    }
  }
  function G1(t, n) {
    (t.pooledCacheLanes &= n) === 0 && (n = t.pooledCache, n != null && (t.pooledCache = null, vr(n)));
  }
  function $u() {
    return la !== null && (la.skipTransition(), la = null), qh(), Yh(), Xh(), Kh();
  }
  function Kh() {
    if (pe !== 5) return !1;
    var t = Zn, n = Hh;
    Hh = 0;
    var s = nd(mi), r = ot.T, u = dt.p;
    try {
      dt.p = 32 > s ? 32 : s, ot.T = null, s = Ih, Ih = null;
      var d = Zn, v = mi;
      if (pe = 0, uo = Zn = null, mi = 0, (qt & 6) !== 0) throw Error(a(331));
      var C = qt;
      if (qt |= 4, R1(d.current), w1(
        d,
        d.current,
        v,
        s
      ), qt = C, Ur(0, !1), Tn && typeof Tn.onPostCommitFiberRoot == "function")
        try {
          Tn.onPostCommitFiberRoot(nr, d);
        } catch {
        }
      return !0;
    } finally {
      dt.p = u, ot.T = r, G1(t, n);
    }
  }
  function F1(t, n, s) {
    n = Vn(s, n), n = fh(t.stateNode, n, 2), t = ds(t, n, 2), t !== null && (sr(t, 2), pi(t));
  }
  function Jt(t, n, s) {
    if (t.tag === 3)
      F1(t, t, s);
    else
      for (; n !== null; ) {
        if (n.tag === 3) {
          F1(
            n,
            t,
            s
          );
          break;
        } else if (n.tag === 1) {
          var r = n.stateNode;
          if (typeof n.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Ss === null || !Ss.has(r))) {
            t = Vn(s, t), s = kb(2), r = ds(n, s, 2), r !== null && (Hb(
              s,
              r,
              n,
              t
            ), sr(r, 2), pi(r));
            break;
          }
        }
        n = n.return;
      }
  }
  function Zh(t, n, s) {
    var r = t.pingCache;
    if (r === null) {
      r = t.pingCache = new rN();
      var u = /* @__PURE__ */ new Set();
      r.set(n, u);
    } else
      u = r.get(n), u === void 0 && (u = /* @__PURE__ */ new Set(), r.set(n, u));
    u.has(s) || (Ph = !0, u.add(s), t = pN.bind(null, t, n, s), n.then(t, t));
  }
  function pN(t, n, s) {
    var r = t.pingCache;
    r !== null && r.delete(n), t.pingedLanes |= t.suspendedLanes & s, t.warmLanes &= ~s, se === t && (Pt & s) === s && ((ye === 4 || ye === 3 && (Pt & 62914560) === Pt && 300 > me() - Fu) && (qt & 2) === 0 ? da(t, 0) : Gu |= s, ra === Pt && (ra = 0)), pi(t);
  }
  function q1(t, n) {
    n === 0 && (n = Ov()), t = Xs(t, n), t !== null && (sr(t, n), pi(t));
  }
  function gN(t) {
    var n = t.memoizedState, s = 0;
    n !== null && (s = n.retryLane), q1(t, s);
  }
  function yN(t, n) {
    var s = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var r = t.stateNode, u = t.memoizedState;
        u !== null && (s = u.retryLane);
        break;
      case 19:
        r = t.stateNode;
        break;
      case 22:
        r = t.stateNode._retryCache;
        break;
      default:
        throw Error(a(314));
    }
    r !== null && r.delete(n), q1(t, s);
  }
  function vN(t, n) {
    return xe(t, n);
  }
  var ma = null, pa = null, Qh = !1, Ju = !1, $h = !1, Ts = 0;
  function pi(t) {
    t !== pa && t.next === null && (pa === null ? ma = pa = t : pa = pa.next = t), Ju = !0, Qh || (Qh = !0, SN());
  }
  function Ur(t, n) {
    if (!$h && Ju) {
      $h = !0;
      do
        for (var s = !1, r = ma; r !== null; ) {
          if (t !== 0) {
            var u = r.pendingLanes;
            if (u === 0) var d = 0;
            else {
              var v = r.suspendedLanes, C = r.pingedLanes;
              d = (1 << 31 - En(42 | t) + 1) - 1, d &= u & ~(v & ~C), d = d & 201326741 ? d & 201326741 | 1 : d ? d | 2 : 0;
            }
            d !== 0 && (s = !0, Z1(r, d));
          } else
            d = Pt, d = Gl(
              r,
              r === se ? d : 0,
              r.cancelPendingCommit !== null || r.timeoutHandle !== -1
            ), (d & 3) === 0 || ir(r, d) || (s = !0, Z1(r, d));
          r = r.next;
        }
      while (s);
      $h = !1;
    }
  }
  function bN() {
    Y1();
  }
  function Y1() {
    Ju = Qh = !1;
    var t = 0;
    Ts !== 0 && NN() && (t = Ts);
    for (var n = me(), s = null, r = ma; r !== null; ) {
      var u = r.next, d = X1(r, n);
      d === 0 ? (r.next = null, s === null ? ma = u : s.next = u, u === null && (pa = s)) : (s = r, (t !== 0 || (d & 3) !== 0) && (Ju = !0)), r = u;
    }
    pe !== 0 && pe !== 5 || Ur(t), Ts !== 0 && (Ts = 0);
  }
  function X1(t, n) {
    for (var s = t.suspendedLanes, r = t.pingedLanes, u = t.expirationTimes, d = t.pendingLanes & -62914561; 0 < d; ) {
      var v = 31 - En(d), C = 1 << v, j = u[v];
      j === -1 ? ((C & s) === 0 || (C & r) !== 0) && (u[v] = BD(C, n)) : j <= n && (t.expiredLanes |= C), d &= ~C;
    }
    if (n = se, s = Pt, s = Gl(
      t,
      t === n ? s : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), r = t.callbackNode, s === 0 || t === n && ($t === 2 || $t === 9) || t.cancelPendingCommit !== null)
      return r !== null && r !== null && ke(r), t.callbackNode = null, t.callbackPriority = 0;
    if ((s & 3) === 0 || ir(t, s)) {
      if (n = s & -s, n === t.callbackPriority) return n;
      switch (r !== null && ke(r), nd(s)) {
        case 2:
        case 8:
          s = Mv;
          break;
        case 32:
          s = Pl;
          break;
        case 268435456:
          s = Rv;
          break;
        default:
          s = Pl;
      }
      return r = K1.bind(null, t), s = xe(s, r), t.callbackPriority = n, t.callbackNode = s, n;
    }
    return r !== null && r !== null && ke(r), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function K1(t, n) {
    if (pe !== 0 && pe !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var s = t.callbackNode;
    if ($u() && t.callbackNode !== s)
      return null;
    var r = Pt;
    return r = Gl(
      t,
      t === se ? r : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), r === 0 ? null : (L1(t, r, n), X1(t, me()), t.callbackNode != null && t.callbackNode === s ? K1.bind(null, t) : null);
  }
  function Z1(t, n) {
    if ($u()) return null;
    L1(t, n, !0);
  }
  function SN() {
    LN(function() {
      (qt & 6) !== 0 ? xe(
        Lo,
        bN
      ) : Y1();
    });
  }
  function Jh() {
    if (Ts === 0) {
      var t = Ws;
      t === 0 && (t = kl, kl <<= 1, (kl & 261888) === 0 && (kl = 256)), Ts = t;
    }
    return Ts;
  }
  function Q1(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Kl(t);
  }
  function xN(t, n, s, r, u) {
    if (n === "submit" && s && s.stateNode === u) {
      var d = Q1(
        (u[un] || null).action
      ), v = r.submitter;
      v && (n = (n = v[un] || null) ? Q1(n.formAction) : v.getAttribute("formAction"), n !== null && (d = n, v = null));
      var C = new Jl(
        "action",
        "action",
        null,
        r,
        u
      );
      t.push({
        event: C,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (r.defaultPrevented) {
                if (Ts !== 0) {
                  var j = new FormData(u, v);
                  ah(
                    s,
                    {
                      pending: !0,
                      data: j,
                      method: u.method,
                      action: d
                    },
                    null,
                    j
                  );
                }
              } else
                typeof d == "function" && (C.preventDefault(), j = new FormData(u, v), ah(
                  s,
                  {
                    pending: !0,
                    data: j,
                    method: u.method,
                    action: d
                  },
                  d,
                  j
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Wh = 0; Wh < Cd.length; Wh++) {
    var tm = Cd[Wh], TN = tm.toLowerCase(), EN = tm[0].toUpperCase() + tm.slice(1);
    qn(
      TN,
      "on" + EN
    );
  }
  qn(T0, "onAnimationEnd"), qn(E0, "onAnimationIteration"), qn(C0, "onAnimationStart"), qn("dblclick", "onDoubleClick"), qn("focusin", "onFocus"), qn("focusout", "onBlur"), qn(_O, "onTransitionRun"), qn(LO, "onTransitionStart"), qn(jO, "onTransitionCancel"), qn(w0, "onTransitionEnd"), Bo("onMouseEnter", ["mouseout", "mouseover"]), Bo("onMouseLeave", ["mouseout", "mouseover"]), Bo("onPointerEnter", ["pointerout", "pointerover"]), Bo("onPointerLeave", ["pointerout", "pointerover"]), Fs(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Fs(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Fs("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Fs(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Fs(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Fs(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Pr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), CN = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Pr)
  );
  function $1(t, n) {
    n = (n & 4) !== 0;
    for (var s = 0; s < t.length; s++) {
      var r = t[s], u = r.event;
      r = r.listeners;
      t: {
        var d = void 0;
        if (n)
          for (var v = r.length - 1; 0 <= v; v--) {
            var C = r[v], j = C.instance, I = C.currentTarget;
            if (C = C.listener, j !== d && u.isPropagationStopped())
              break t;
            d = C, u.currentTarget = I;
            try {
              d(u);
            } catch (K) {
              eu(K);
            }
            u.currentTarget = null, d = j;
          }
        else
          for (v = 0; v < r.length; v++) {
            if (C = r[v], j = C.instance, I = C.currentTarget, C = C.listener, j !== d && u.isPropagationStopped())
              break t;
            d = C, u.currentTarget = I;
            try {
              d(u);
            } catch (K) {
              eu(K);
            }
            u.currentTarget = null, d = j;
          }
      }
    }
  }
  function Ut(t, n) {
    var s = n[Vv];
    s === void 0 && (s = n[Vv] = /* @__PURE__ */ new Set());
    var r = t + "__bubble";
    s.has(r) || (J1(n, t, 2, !1), s.add(r));
  }
  function em(t, n, s) {
    var r = 0;
    n && (r |= 4), J1(
      s,
      t,
      r,
      n
    );
  }
  var Wu = "_reactListening" + Math.random().toString(36).slice(2);
  function nm(t) {
    if (!t[Wu]) {
      t[Wu] = !0, Pv.forEach(function(s) {
        s !== "selectionchange" && (CN.has(s) || em(s, !1, t), em(s, !0, t));
      });
      var n = t.nodeType === 9 ? t : t.ownerDocument;
      n === null || n[Wu] || (n[Wu] = !0, em("selectionchange", !1, n));
    }
  }
  function J1(t, n, s, r) {
    switch (HS(n)) {
      case 2:
        var u = g2;
        break;
      case 8:
        u = y2;
        break;
      default:
        u = Tm;
    }
    s = u.bind(
      null,
      n,
      s,
      t
    ), u = void 0, !cd || n !== "touchstart" && n !== "touchmove" && n !== "wheel" || (u = !0), r ? u !== void 0 ? t.addEventListener(n, s, {
      capture: !0,
      passive: u
    }) : t.addEventListener(n, s, !0) : u !== void 0 ? t.addEventListener(n, s, {
      passive: u
    }) : t.addEventListener(n, s, !1);
  }
  function im(t, n, s, r, u) {
    var d = r;
    if ((n & 1) === 0 && (n & 2) === 0 && r !== null)
      t: for (; ; ) {
        if (r === null) return;
        var v = r.tag;
        if (v === 3 || v === 4) {
          var C = r.stateNode.containerInfo;
          if (C === u) break;
          if (v === 4)
            for (v = r.return; v !== null; ) {
              var j = v.tag;
              if ((j === 3 || j === 4) && v.stateNode.containerInfo === u)
                return;
              v = v.return;
            }
          for (; C !== null; ) {
            if (v = Gs(C), v === null) return;
            if (j = v.tag, j === 5 || j === 6 || j === 26 || j === 27) {
              r = d = v;
              continue t;
            }
            C = C.parentNode;
          }
        }
        r = r.return;
      }
    Jv(function() {
      var I = d, K = ld(s), st = [];
      t: {
        var P = A0.get(t);
        if (P !== void 0) {
          var q = Jl, ft = t;
          switch (t) {
            case "keypress":
              if (Ql(s) === 0) break t;
            case "keydown":
            case "keyup":
              q = lO;
              break;
            case "focusin":
              ft = "focus", q = md;
              break;
            case "focusout":
              ft = "blur", q = md;
              break;
            case "beforeblur":
            case "afterblur":
              q = md;
              break;
            case "click":
              if (s.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              q = e0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              q = QD;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              q = hO;
              break;
            case T0:
            case E0:
            case C0:
              q = WD;
              break;
            case w0:
              q = pO;
              break;
            case "scroll":
            case "scrollend":
              q = KD;
              break;
            case "wheel":
              q = yO;
              break;
            case "copy":
            case "cut":
            case "paste":
              q = eO;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              q = i0;
              break;
            case "submit":
              q = fO;
              break;
            case "toggle":
            case "beforetoggle":
              q = bO;
          }
          var vt = (n & 4) !== 0, _t = !vt && (t === "scroll" || t === "scrollend"), H = vt ? P !== null ? P + "Capture" : null : P;
          vt = [];
          for (var U = I, F; U !== null; ) {
            var it = U;
            if (F = it.stateNode, it = it.tag, it !== 5 && it !== 26 && it !== 27 || F === null || H === null || (it = rr(U, H), it != null && vt.push(
              kr(U, it, F)
            )), _t) break;
            U = U.return;
          }
          0 < vt.length && (P = new q(
            P,
            ft,
            null,
            s,
            K
          ), st.push({ event: P, listeners: vt }));
        }
      }
      if ((n & 7) === 0) {
        t: {
          if (q = t === "mouseover" || t === "pointerover", P = t === "mouseout" || t === "pointerout", q && s !== rd && (ft = s.relatedTarget || s.fromElement) && (Gs(ft) || ft[jo]))
            break t;
          (P || q) && (ft = K.window === K ? K : (q = K.ownerDocument) ? q.defaultView || q.parentWindow : window, P ? (q = s.relatedTarget || s.toElement, P = I, q = q ? Gs(q) : null, q !== null && (_t = c(q), vt = q.tag, q !== _t || vt !== 5 && vt !== 27 && vt !== 6) && (q = null)) : (P = null, q = I), P !== q && (vt = e0, it = "onMouseLeave", H = "onMouseEnter", U = "mouse", (t === "pointerout" || t === "pointerover") && (vt = i0, it = "onPointerLeave", H = "onPointerEnter", U = "pointer"), _t = P == null ? ft : ar(P), F = q == null ? ft : ar(q), ft = new vt(
            it,
            U + "leave",
            P,
            s,
            K
          ), ft.target = _t, ft.relatedTarget = F, it = null, Gs(K) === I && (vt = new vt(
            H,
            U + "enter",
            q,
            s,
            K
          ), vt.target = F, vt.relatedTarget = _t, it = vt), _t = it, vt = P && q ? L(
            P,
            q,
            wN
          ) : null, P !== null && W1(
            st,
            ft,
            P,
            vt,
            !1
          ), q !== null && _t !== null && W1(
            st,
            _t,
            q,
            vt,
            !0
          )));
        }
        t: {
          if (P = I ? ar(I) : window, q = P.nodeName && P.nodeName.toLowerCase(), q === "select" || q === "input" && P.type === "file")
            var pt = f0;
          else if (u0(P))
            if (d0)
              pt = DO;
            else {
              pt = MO;
              var kt = AO;
            }
          else
            q = P.nodeName, !q || q.toLowerCase() !== "input" || P.type !== "checkbox" && P.type !== "radio" ? I && ad(I.elementType) && (pt = f0) : pt = RO;
          if (pt && (pt = pt(t, I))) {
            c0(
              st,
              pt,
              s,
              K
            );
            break t;
          }
          kt && kt(t, P, I);
        }
        switch (kt = I ? ar(I) : window, t) {
          case "focusin":
            (u0(kt) || kt.contentEditable === "true") && (Go = kt, xd = I, pr = null);
            break;
          case "focusout":
            pr = xd = Go = null;
            break;
          case "mousedown":
            Td = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Td = !1, S0(st, s, K);
            break;
          case "selectionchange":
            if (NO) break;
          case "keydown":
          case "keyup":
            S0(st, s, K);
        }
        var St;
        if (gd)
          t: {
            switch (t) {
              case "compositionstart":
                var Ct = "onCompositionStart";
                break t;
              case "compositionend":
                Ct = "onCompositionEnd";
                break t;
              case "compositionupdate":
                Ct = "onCompositionUpdate";
                break t;
            }
            Ct = void 0;
          }
        else
          Io ? r0(t, s) && (Ct = "onCompositionEnd") : t === "keydown" && s.keyCode === 229 && (Ct = "onCompositionStart");
        Ct && (s0 && s.locale !== "ko" && (Io || Ct !== "onCompositionStart" ? Ct === "onCompositionEnd" && Io && (St = Wv()) : (is = K, fd = "value" in is ? is.value : is.textContent, Io = !0)), kt = tc(I, Ct), 0 < kt.length && (Ct = new n0(
          Ct,
          t,
          null,
          s,
          K
        ), st.push({ event: Ct, listeners: kt }), St ? Ct.data = St : (St = l0(s), St !== null && (Ct.data = St)))), (St = xO ? TO(t, s) : EO(t, s)) && (Ct = tc(I, "onBeforeInput"), 0 < Ct.length && (kt = new n0(
          "onBeforeInput",
          "beforeinput",
          null,
          s,
          K
        ), st.push({
          event: kt,
          listeners: Ct
        }), kt.data = St)), xN(
          st,
          t,
          I,
          s,
          K
        );
      }
      $1(st, n);
    });
  }
  function kr(t, n, s) {
    return {
      instance: t,
      listener: n,
      currentTarget: s
    };
  }
  function tc(t, n) {
    for (var s = n + "Capture", r = []; t !== null; ) {
      var u = t, d = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || d === null || (u = rr(t, s), u != null && r.unshift(
        kr(t, u, d)
      ), u = rr(t, n), u != null && r.push(
        kr(t, u, d)
      )), t.tag === 3) return r;
      t = t.return;
    }
    return [];
  }
  function wN(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function W1(t, n, s, r, u) {
    for (var d = n._reactName, v = []; s !== null && s !== r; ) {
      var C = s, j = C.alternate, I = C.stateNode;
      if (C = C.tag, j !== null && j === r) break;
      C !== 5 && C !== 26 && C !== 27 || I === null || (j = I, u ? (I = rr(s, d), I != null && v.unshift(
        kr(s, I, j)
      )) : u || (I = rr(s, d), I != null && v.push(
        kr(s, I, j)
      ))), s = s.return;
    }
    v.length !== 0 && t.push({ event: n, listeners: v });
  }
  var AN = /\r\n?/g, MN = /\u0000|\uFFFD/g;
  function tS(t) {
    return (typeof t == "string" ? t : "" + t).replace(AN, `
`).replace(MN, "");
  }
  function eS(t, n) {
    return n = tS(n), tS(t) === n;
  }
  function Wt(t, n, s, r, u, d) {
    switch (s) {
      case "children":
        if (typeof r == "string")
          n === "body" || n === "textarea" && r === "" || Po(t, r);
        else if (typeof r == "number" || typeof r == "bigint")
          n !== "body" && Po(t, "" + r);
        else return;
        break;
      case "className":
        Xl(t, "class", r);
        break;
      case "tabIndex":
        Xl(t, "tabindex", r);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Xl(t, s, r);
        break;
      case "style":
        Qv(t, r, d);
        return;
      case "data":
        if (n !== "object") {
          Xl(t, "data", r);
          break;
        }
      case "src":
      case "href":
        if (r === "" && (n !== "a" || s !== "href")) {
          t.removeAttribute(s);
          break;
        }
        if (r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
          t.removeAttribute(s);
          break;
        }
        r = Kl(r), t.setAttribute(s, r);
        break;
      case "action":
      case "formAction":
        if (typeof r == "function") {
          t.setAttribute(
            s,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof d == "function" && (s === "formAction" ? (n !== "input" && Wt(t, n, "name", u.name, u, null), Wt(
            t,
            n,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Wt(
            t,
            n,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Wt(
            t,
            n,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Wt(t, n, "encType", u.encType, u, null), Wt(t, n, "method", u.method, u, null), Wt(t, n, "target", u.target, u, null)));
        if (r == null || typeof r == "symbol" || typeof r == "boolean") {
          t.removeAttribute(s);
          break;
        }
        r = Kl(r), t.setAttribute(s, r);
        break;
      case "onClick":
        r != null && (t.onclick = oi);
        return;
      case "onScroll":
        r != null && Ut("scroll", t);
        return;
      case "onScrollEnd":
        r != null && Ut("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (r != null) {
          if (typeof r != "object" || !("__html" in r))
            throw Error(a(61));
          if (s = r.__html, s != null) {
            if (u.children != null) throw Error(a(60));
            d?.__html !== s && (t.innerHTML = s);
          }
        }
        break;
      case "multiple":
        t.multiple = r && typeof r != "function" && typeof r != "symbol";
        break;
      case "muted":
        t.muted = r && typeof r != "function" && typeof r != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        s = Kl(r), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          s
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        r != null && typeof r != "function" && typeof r != "symbol" ? t.setAttribute(s, r) : t.removeAttribute(s);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        r && typeof r != "function" && typeof r != "symbol" ? t.setAttribute(s, "") : t.removeAttribute(s);
        break;
      case "capture":
      case "download":
        r === !0 ? t.setAttribute(s, "") : r !== !1 && r != null && typeof r != "function" && typeof r != "symbol" ? t.setAttribute(s, r) : t.removeAttribute(s);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? t.setAttribute(s, r) : t.removeAttribute(s);
        break;
      case "rowSpan":
      case "start":
        r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? t.removeAttribute(s) : t.setAttribute(s, r);
        break;
      case "popover":
        Ut("beforetoggle", t), Ut("toggle", t), Yl(t, "popover", r);
        break;
      case "xlinkActuate":
        Ri(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          r
        );
        break;
      case "xlinkArcrole":
        Ri(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          r
        );
        break;
      case "xlinkRole":
        Ri(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          r
        );
        break;
      case "xlinkShow":
        Ri(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          r
        );
        break;
      case "xlinkTitle":
        Ri(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          r
        );
        break;
      case "xlinkType":
        Ri(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          r
        );
        break;
      case "xmlBase":
        Ri(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          r
        );
        break;
      case "xmlLang":
        Ri(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          r
        );
        break;
      case "xmlSpace":
        Ri(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          r
        );
        break;
      case "is":
        Yl(t, "is", r);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < s.length) || s[0] !== "o" && s[0] !== "O" || s[1] !== "n" && s[1] !== "N")
          s = YD.get(s) || s, Yl(t, s, r);
        else return;
    }
    Ft = !0;
  }
  function sm(t, n, s, r, u, d) {
    switch (s) {
      case "style":
        Qv(t, r, d);
        return;
      case "dangerouslySetInnerHTML":
        if (r != null) {
          if (typeof r != "object" || !("__html" in r))
            throw Error(a(61));
          if (s = r.__html, s != null) {
            if (u.children != null) throw Error(a(60));
            d?.__html !== s && (t.innerHTML = s);
          }
        }
        break;
      case "children":
        if (typeof r == "string") Po(t, r);
        else if (typeof r == "number" || typeof r == "bigint")
          Po(t, "" + r);
        else return;
        break;
      case "onScroll":
        r != null && Ut("scroll", t);
        return;
      case "onScrollEnd":
        r != null && Ut("scrollend", t);
        return;
      case "onClick":
        r != null && (t.onclick = oi);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!kv.hasOwnProperty(s))
          t: {
            if (s[0] === "o" && s[1] === "n" && (u = s.endsWith("Capture"), d = s.slice(2, u ? s.length - 7 : void 0), n = t[un] || null, n = n != null ? n[s] : null, typeof n == "function" && t.removeEventListener(d, n, u), typeof r == "function")) {
              typeof n != "function" && n !== null && (s in t ? t[s] = null : t.hasAttribute(s) && t.removeAttribute(s)), t.addEventListener(d, r, u);
              break t;
            }
            Ft = !0, s in t ? t[s] = r : r === !0 ? t.setAttribute(s, "") : Yl(t, s, r);
          }
        return;
    }
    Ft = !0;
  }
  function Ye(t, n, s) {
    switch (n) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Ut("error", t), Ut("load", t);
        var r = !1, u = !1, d;
        for (d in s)
          if (s.hasOwnProperty(d)) {
            var v = s[d];
            if (v != null)
              switch (d) {
                case "src":
                  r = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(a(137, n));
                default:
                  Wt(t, n, d, v, s, null);
              }
          }
        u && Wt(t, n, "srcSet", s.srcSet, s, null), r && Wt(t, n, "src", s.src, s, null);
        return;
      case "input":
        Ut("invalid", t);
        var C = d = v = u = null, j = null, I = null;
        for (r in s)
          if (s.hasOwnProperty(r)) {
            var K = s[r];
            if (K != null)
              switch (r) {
                case "name":
                  u = K;
                  break;
                case "type":
                  v = K;
                  break;
                case "checked":
                  j = K;
                  break;
                case "defaultChecked":
                  I = K;
                  break;
                case "value":
                  d = K;
                  break;
                case "defaultValue":
                  C = K;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (K != null)
                    throw Error(a(137, n));
                  break;
                default:
                  Wt(t, n, r, K, s, null);
              }
          }
        Yv(
          t,
          d,
          C,
          j,
          I,
          v,
          u,
          !1
        );
        return;
      case "select":
        Ut("invalid", t), r = v = d = null;
        for (u in s)
          if (s.hasOwnProperty(u) && (C = s[u], C != null))
            switch (u) {
              case "value":
                d = C;
                break;
              case "defaultValue":
                v = C;
                break;
              case "multiple":
                r = C;
              default:
                Wt(t, n, u, C, s, null);
            }
        n = d, s = v, t.multiple = !!r, n != null ? Uo(t, !!r, n, !1) : s != null && Uo(t, !!r, s, !0);
        return;
      case "textarea":
        Ut("invalid", t), d = u = r = null;
        for (v in s)
          if (s.hasOwnProperty(v) && (C = s[v], C != null))
            switch (v) {
              case "value":
                r = C;
                break;
              case "defaultValue":
                u = C;
                break;
              case "children":
                d = C;
                break;
              case "dangerouslySetInnerHTML":
                if (C != null) throw Error(a(91));
                break;
              default:
                Wt(t, n, v, C, s, null);
            }
        Kv(t, r, u, d);
        return;
      case "option":
        for (j in s)
          s.hasOwnProperty(j) && (r = s[j], r != null) && (j === "selected" ? t.selected = r && typeof r != "function" && typeof r != "symbol" : Wt(t, n, j, r, s, null));
        return;
      case "dialog":
        Ut("beforetoggle", t), Ut("toggle", t), Ut("cancel", t), Ut("close", t);
        break;
      case "iframe":
      case "object":
        Ut("load", t);
        break;
      case "video":
      case "audio":
        for (r = 0; r < Pr.length; r++)
          Ut(Pr[r], t);
        break;
      case "image":
        Ut("error", t), Ut("load", t);
        break;
      case "details":
        Ut("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Ut("error", t), Ut("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (I in s)
          if (s.hasOwnProperty(I) && (r = s[I], r != null))
            switch (I) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(a(137, n));
              default:
                Wt(t, n, I, r, s, null);
            }
        return;
      default:
        if (ad(n)) {
          for (K in s)
            s.hasOwnProperty(K) && (r = s[K], r !== void 0 && sm(
              t,
              n,
              K,
              r,
              s,
              void 0
            ));
          return;
        }
    }
    for (C in s)
      s.hasOwnProperty(C) && (r = s[C], r != null && Wt(t, n, C, r, s, null));
  }
  var RN = {};
  function DN(t, n, s, r) {
    switch (n) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null, d = null, v = null, C = null, j = null, I = null, K = null;
        for (q in s) {
          var st = s[q];
          if (s.hasOwnProperty(q) && st != null)
            switch (q) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                j = st;
              default:
                r.hasOwnProperty(q) || Wt(t, n, q, null, r, st);
            }
        }
        for (var P in r) {
          var q = r[P];
          if (st = s[P], r.hasOwnProperty(P) && (q != null || st != null))
            switch (P) {
              case "type":
                q !== st && (Ft = !0), d = q;
                break;
              case "name":
                q !== st && (Ft = !0), u = q;
                break;
              case "checked":
                q !== st && (Ft = !0), I = q;
                break;
              case "defaultChecked":
                q !== st && (Ft = !0), K = q;
                break;
              case "value":
                q !== st && (Ft = !0), v = q;
                break;
              case "defaultValue":
                q !== st && (Ft = !0), C = q;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (q != null)
                  throw Error(a(137, n));
                break;
              default:
                q !== st && Wt(
                  t,
                  n,
                  P,
                  q,
                  r,
                  st
                );
            }
        }
        sd(
          t,
          v,
          C,
          j,
          I,
          K,
          d,
          u
        );
        return;
      case "select":
        q = v = C = P = null;
        for (d in s)
          if (j = s[d], s.hasOwnProperty(d) && j != null)
            switch (d) {
              case "value":
                break;
              case "multiple":
                q = j;
              default:
                r.hasOwnProperty(d) || Wt(
                  t,
                  n,
                  d,
                  null,
                  r,
                  j
                );
            }
        for (u in r)
          if (d = r[u], j = s[u], r.hasOwnProperty(u) && (d != null || j != null))
            switch (u) {
              case "value":
                d !== j && (Ft = !0), P = d;
                break;
              case "defaultValue":
                d !== j && (Ft = !0), C = d;
                break;
              case "multiple":
                d !== j && (Ft = !0), v = d;
              default:
                d !== j && Wt(
                  t,
                  n,
                  u,
                  d,
                  r,
                  j
                );
            }
        n = C, s = v, r = q, P != null ? Uo(t, !!s, P, !1) : !!r != !!s && (n != null ? Uo(t, !!s, n, !0) : Uo(t, !!s, s ? [] : "", !1));
        return;
      case "textarea":
        q = P = null;
        for (C in s)
          if (u = s[C], s.hasOwnProperty(C) && u != null && !r.hasOwnProperty(C))
            switch (C) {
              case "value":
                break;
              case "children":
                break;
              default:
                Wt(t, n, C, null, r, u);
            }
        for (v in r)
          if (u = r[v], d = s[v], r.hasOwnProperty(v) && (u != null || d != null))
            switch (v) {
              case "value":
                u !== d && (Ft = !0), P = u;
                break;
              case "defaultValue":
                u !== d && (Ft = !0), q = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(a(91));
                break;
              default:
                u !== d && Wt(t, n, v, u, r, d);
            }
        Xv(t, P, q);
        return;
      case "option":
        for (var ft in s)
          P = s[ft], s.hasOwnProperty(ft) && P != null && !r.hasOwnProperty(ft) && (ft === "selected" ? t.selected = !1 : Wt(
            t,
            n,
            ft,
            null,
            r,
            P
          ));
        for (j in r)
          P = r[j], q = s[j], r.hasOwnProperty(j) && P !== q && (P != null || q != null) && (j === "selected" ? (P !== q && (Ft = !0), t.selected = P && typeof P != "function" && typeof P != "symbol") : Wt(
            t,
            n,
            j,
            P,
            r,
            q
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var vt in s)
          P = s[vt], s.hasOwnProperty(vt) && P != null && !r.hasOwnProperty(vt) && Wt(t, n, vt, null, r, P);
        for (I in r)
          if (P = r[I], q = s[I], r.hasOwnProperty(I) && P !== q && (P != null || q != null))
            switch (I) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (P != null)
                  throw Error(a(137, n));
                break;
              default:
                Wt(
                  t,
                  n,
                  I,
                  P,
                  r,
                  q
                );
            }
        return;
      default:
        if (ad(n)) {
          for (var _t in s)
            P = s[_t], s.hasOwnProperty(_t) && P !== void 0 && !r.hasOwnProperty(_t) && sm(
              t,
              n,
              _t,
              void 0,
              r,
              P
            );
          for (K in r)
            P = r[K], q = s[K], !r.hasOwnProperty(K) || P === q || P === void 0 && q === void 0 || sm(
              t,
              n,
              K,
              P,
              r,
              q
            );
          return;
        }
    }
    for (var H in s)
      P = s[H], s.hasOwnProperty(H) && P != null && !r.hasOwnProperty(H) && Wt(t, n, H, null, r, P);
    for (st in r)
      P = r[st], q = s[st], !r.hasOwnProperty(st) || P === q || P == null && q == null || Wt(t, n, st, P, r, q);
  }
  function nS(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function ON() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, n = 0, s = performance.getEntriesByType("resource"), r = 0; r < s.length; r++) {
        var u = s[r], d = u.transferSize, v = u.initiatorType, C = u.duration;
        if (d && C && nS(v)) {
          for (v = 0, C = u.responseEnd, r += 1; r < s.length; r++) {
            var j = s[r], I = j.startTime;
            if (I > C) break;
            var K = j.transferSize, st = j.initiatorType;
            K && nS(st) && (j = j.responseEnd, v += K * (j < C ? 1 : (C - I) / (j - I)));
          }
          if (--r, n += 8 * (d + v) / (u.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return n / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var om = null, am = null;
  function Hr(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function iS(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function sS(t, n) {
    if (t === 0)
      switch (n) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && n === "foreignObject" ? 0 : t;
  }
  function oS(t, n, s, r) {
    return s = Hr(
      s
    ).createElement(t), s[He] = r, s[un] = n, Ye(s, t, n), ze(s), s;
  }
  function rm(t, n) {
    return t === "textarea" || t === "noscript" || typeof n.children == "string" || typeof n.children == "number" || typeof n.children == "bigint" || typeof n.dangerouslySetInnerHTML == "object" && n.dangerouslySetInnerHTML !== null && n.dangerouslySetInnerHTML.__html != null;
  }
  var lm = null;
  function NN() {
    var t = window.event;
    return t && t.type === "popstate" ? t === lm ? !1 : (lm = t, !0) : (lm = null, !1);
  }
  var um = typeof setTimeout == "function" ? setTimeout : void 0, _N = typeof clearTimeout == "function" ? clearTimeout : void 0, aS = typeof Promise == "function" ? Promise : void 0, rS = typeof requestAnimationFrame == "function" ? requestAnimationFrame : um, LN = typeof queueMicrotask == "function" ? queueMicrotask : typeof aS < "u" ? function(t) {
    return aS.resolve(null).then(t).catch(jN);
  } : um;
  function jN(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Es(t) {
    return t === "head";
  }
  function lS(t, n) {
    var s = n, r = 0;
    do {
      var u = s.nextSibling;
      if (t.removeChild(s), u && u.nodeType === 8)
        if (s = u.data, s === "/$" || s === "/&") {
          if (r === 0) {
            t.removeChild(u), Ta(n);
            return;
          }
          r--;
        } else if (s === "$" || s === "$?" || s === "$~" || s === "$!" || s === "&")
          r++;
        else if (s === "html")
          ym(
            t.ownerDocument.documentElement
          );
        else if (s === "head") {
          s = t.ownerDocument.head, ym(s);
          for (var d = s.firstChild; d; ) {
            var v = d.nextSibling, C = d.nodeName;
            d[or] || C === "SCRIPT" || C === "STYLE" || C === "LINK" && d.rel.toLowerCase() === "stylesheet" || s.removeChild(d), d = v;
          }
        } else
          s === "body" && ym(t.ownerDocument.body);
      s = u;
    } while (s);
    Ta(n);
  }
  function uS(t, n) {
    var s = t;
    t = 0;
    do {
      var r = s.nextSibling;
      if (s.nodeType === 1 ? n ? (s._stashedDisplay = s.style.display, s.style.display = "none") : (s.style.display = s._stashedDisplay || "", s.getAttribute("style") === "" && s.removeAttribute("style")) : s.nodeType === 3 && (n ? (s._stashedText = s.nodeValue, s.nodeValue = "") : s.nodeValue = s._stashedText || ""), r && r.nodeType === 8)
        if (s = r.data, s === "/$") {
          if (t === 0) break;
          t--;
        } else
          s !== "$" && s !== "$?" && s !== "$~" && s !== "$!" || t++;
      s = r;
    } while (s);
  }
  function cS(t, n, s) {
    if (n = CSS.escape(n) !== n ? "r-" + btoa(n).replace(/=/g, "") : n, t.style.viewTransitionName = n, s != null && (t.style.viewTransitionClass = s), s = getComputedStyle(t), s.display === "inline") {
      if (n = t.getClientRects(), n.length === 1) var r = 1;
      else
        for (var u = r = 0; u < n.length; u++) {
          var d = n[u];
          0 < d.width && 0 < d.height && r++;
        }
      r === 1 && (t = t.style, t.display = n.length === 1 ? "inline-block" : "block", t.marginTop = "-" + s.paddingTop, t.marginBottom = "-" + s.paddingBottom);
    }
  }
  function fS(t, n) {
    t = t.style, n = n.style;
    var s = n != null ? n.hasOwnProperty("viewTransitionName") ? n.viewTransitionName : n.hasOwnProperty("view-transition-name") ? n["view-transition-name"] : null : null;
    t.viewTransitionName = s == null || typeof s == "boolean" ? "" : ("" + s).trim(), s = n != null ? n.hasOwnProperty("viewTransitionClass") ? n.viewTransitionClass : n.hasOwnProperty("view-transition-class") ? n["view-transition-class"] : null : null, t.viewTransitionClass = s == null || typeof s == "boolean" ? "" : ("" + s).trim(), t.display === "inline-block" && (n == null ? t.display = t.margin = "" : (s = n.display, t.display = s == null || typeof s == "boolean" ? "" : s, s = n.margin, s != null ? t.margin = s : (s = n.hasOwnProperty("marginTop") ? n.marginTop : n["margin-top"], t.marginTop = s == null || typeof s == "boolean" ? "" : s, n = n.hasOwnProperty("marginBottom") ? n.marginBottom : n["margin-bottom"], t.marginBottom = n == null || typeof n == "boolean" ? "" : n)));
  }
  function zN(t, n, s) {
    return s = s.ownerDocument.defaultView, {
      rect: t,
      abs: n.position === "absolute" || n.position === "fixed",
      clip: n.clipPath !== "none" || n.overflow !== "visible" || n.filter !== "none" || n.mask !== "none" || n.mask !== "none" || n.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= s.innerHeight && t.left <= s.innerWidth
    };
  }
  function cm(t) {
    var n = t.getBoundingClientRect(), s = getComputedStyle(t);
    return zN(n, s, t);
  }
  function VN(t) {
    return t.documentElement.clientHeight;
  }
  function BN(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function UN(t, n, s, r, u, d, v, C, j) {
    var I = n.nodeType === 9 ? n : n.ownerDocument;
    try {
      var K = I.startViewTransition({
        update: function() {
          var P = I.defaultView, q = P.navigation && P.navigation.transition, ft = I.fonts.status;
          r();
          var vt = [];
          if (ft === "loaded" && (VN(I), I.fonts.status === "loading" && vt.push(I.fonts.ready)), ft = vt.length, t !== null)
            for (var _t = t.suspenseyImages, H = 0, U = 0; U < _t.length; U++) {
              var F = _t[U];
              if (!F.complete) {
                var it = F.getBoundingClientRect();
                if (0 < it.bottom && 0 < it.right && it.top < P.innerHeight && it.left < P.innerWidth) {
                  if (H += _S(F), H > ic) {
                    vt.length = ft;
                    break;
                  }
                  F = new Promise(
                    BN.bind(F)
                  ), vt.push(F);
                }
              }
            }
          if (0 < vt.length)
            return P = Promise.race([
              Promise.all(vt),
              new Promise(function(pt) {
                return setTimeout(pt, 500);
              })
            ]).then(u, u), (q ? Promise.allSettled([q.finished, P]) : P).then(d, d);
          if (u(), q)
            return q.finished.then(
              d,
              d
            );
          d();
        },
        types: s
      });
      I.__reactViewTransition = K;
      var st = [];
      return K.ready.then(
        function() {
          for (var P = I.documentElement.getAnimations({
            subtree: !0
          }), q = 0; q < P.length; q++) {
            var ft = P[q], vt = ft.effect, _t = vt.pseudoElement;
            if (_t != null && _t.startsWith("::view-transition")) {
              st.push(ft), ft = vt.getKeyframes();
              for (var H = _t = void 0, U = !0, F = 0; F < ft.length; F++) {
                var it = ft[F], pt = it.width;
                if (_t === void 0) _t = pt;
                else if (_t !== pt) {
                  U = !1;
                  break;
                }
                if (pt = it.height, H === void 0) H = pt;
                else if (H !== pt) {
                  U = !1;
                  break;
                }
                delete it.width, delete it.height, it.transform === "none" && delete it.transform;
              }
              U && _t !== void 0 && H !== void 0 && (vt.setKeyframes(ft), U = getComputedStyle(
                vt.target,
                vt.pseudoElement
              ), U.width !== _t || U.height !== H) && (U = ft[0], U.width = _t, U.height = H, U = ft[ft.length - 1], U.width = _t, U.height = H, vt.setKeyframes(ft));
            }
          }
          v();
        },
        function(P) {
          I.__reactViewTransition === K && (I.__reactViewTransition = null);
          try {
            typeof P == "object" && P !== null && P.name === "InvalidStateError" && (P.message === "View transition was skipped because document visibility state is hidden." || P.message === "Skipping view transition because document visibility state has become hidden." || P.message === "Skipping view transition because viewport size changed." || P.message === "Transition was aborted because of invalid state") && (P = null), P !== null && j(P);
          } finally {
            r(), u(), v();
          }
        }
      ), K.finished.finally(function() {
        for (var P = 0; P < st.length; P++)
          st[P].cancel();
        I.__reactViewTransition === K && (I.__reactViewTransition = null), C();
      }), K;
    } catch {
      return r(), u(), v(), null;
    }
  }
  function co(t, n) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + n + ")";
  }
  co.prototype.animate = function(t, n) {
    return n = typeof n == "number" ? { duration: n } : M({}, n), n.pseudoElement = this._selector, this._scope.animate(t, n);
  }, co.prototype.getAnimations = function() {
    for (var t = this._scope, n = this._selector, s = t.getAnimations({ subtree: !0 }), r = [], u = 0; u < s.length; u++) {
      var d = s[u].effect;
      d !== null && d.target === t && d.pseudoElement === n && r.push(s[u]);
    }
    return r;
  }, co.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function dS(t) {
    return {
      name: t,
      group: new co("group", t),
      imagePair: new co("image-pair", t),
      old: new co("old", t),
      new: new co("new", t)
    };
  }
  function Nn(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Nn.prototype.addEventListener = function(t, n, s) {
    var r = null, u = null;
    if (!(s != null && typeof s != "boolean" && (r = s.signal || null, r !== null && r.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var d = this._eventListeners;
      if (mS(d, t, n, s) === -1) {
        var v = this, C = n;
        s != null && typeof s != "boolean" && s.once === !0 && (C = function(j) {
          v.removeEventListener(
            t,
            n,
            s
          ), typeof n == "function" ? n.call(this, j) : n.handleEvent(j);
        }), r !== null && (u = v.removeEventListener.bind(
          v,
          t,
          n,
          s
        ), r.addEventListener("abort", u, { once: !0 }), u = r.removeEventListener.bind(r, "abort", u)), r = ga(s), d.push({
          type: t,
          listener: n,
          optionsOrUseCapture: s,
          attachedListener: C,
          cleanup: u
        }), g(
          this._fragmentFiber.child,
          !1,
          PN,
          t,
          C,
          r
        );
      }
      this._eventListeners = d;
    }
  };
  function PN(t, n, s, r) {
    return E(t).addEventListener(
      n,
      s,
      r
    ), !1;
  }
  Nn.prototype.removeEventListener = function(t, n, s) {
    var r = this._eventListeners;
    if (r !== null && (n = mS(
      r,
      t,
      n,
      s
    ), n !== -1)) {
      var u = r[n];
      s = u.attachedListener;
      var d = u.cleanup;
      u = ga(u.optionsOrUseCapture), g(
        this._fragmentFiber.child,
        !1,
        kN,
        t,
        s,
        u
      ), r.splice(n, 1), d !== null && d();
    }
  };
  function kN(t, n, s, r) {
    return E(t).removeEventListener(
      n,
      s,
      r
    ), !1;
  }
  function ga(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function hS(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function mS(t, n, s, r) {
    if (t.length === 0) return -1;
    r = hS(r);
    for (var u = 0; u < t.length; u++) {
      var d = t[u];
      if (d.type === n && d.listener === s && hS(d.optionsOrUseCapture) === r)
        return u;
    }
    return -1;
  }
  Nn.prototype.dispatchEvent = function(t) {
    var n = b(
      this._fragmentFiber
    );
    if (n === null) return !0;
    n = E(n);
    var s = this._eventListeners;
    if (s !== null && 0 < s.length || !t.bubbles) {
      var r = n.nodeType === 9 ? n.createComment("") : document.createTextNode("");
      if (s)
        for (var u = 0; u < s.length; u++) {
          var d = s[u];
          r.addEventListener(
            d.type,
            d.attachedListener,
            ga(d.optionsOrUseCapture)
          );
        }
      if (n.appendChild(r), t = r.dispatchEvent(t), s)
        for (u = 0; u < s.length; u++)
          d = s[u], r.removeEventListener(
            d.type,
            d.attachedListener,
            ga(d.optionsOrUseCapture)
          );
      return n.removeChild(r), t;
    }
    return n.dispatchEvent(t);
  }, Nn.prototype.focus = function(t) {
    g(
      this._fragmentFiber.child,
      !0,
      pS,
      t,
      void 0,
      void 0
    );
  };
  function pS(t, n) {
    return t.tag === 6 ? !1 : (t = E(t), JN(t, n));
  }
  Nn.prototype.focusLast = function(t) {
    var n = [];
    g(
      this._fragmentFiber.child,
      !0,
      fm,
      n,
      void 0,
      void 0
    );
    for (var s = n.length - 1; 0 <= s && !pS(n[s], t); s--) ;
  };
  function fm(t, n) {
    return n.push(t), !1;
  }
  Nn.prototype.blur = function() {
    var t = b(
      this._fragmentFiber
    );
    t !== null && (t = E(t), t = Hr(t).activeElement, t !== null && g(
      this._fragmentFiber.child,
      !1,
      HN,
      t,
      void 0,
      void 0
    ));
  };
  function HN(t, n) {
    return t.tag === 6 ? !1 : (t = E(t), t === n || t.contains(n) ? (n.blur(), !0) : !1);
  }
  Nn.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), g(
      this._fragmentFiber.child,
      !1,
      IN,
      t,
      void 0,
      void 0
    );
  };
  function IN(t, n) {
    return t.tag === 6 || (t = E(t), n.observe(t)), !1;
  }
  Nn.prototype.unobserveUsing = function(t) {
    var n = this._observers;
    if (n !== null && n.has(t)) {
      n.delete(t), g(
        this._fragmentFiber.child,
        !1,
        GN,
        t,
        void 0,
        void 0
      );
      for (var s = n = 0; s < Qn.length; s++) {
        var r = Qn[s];
        r.fragmentInstance === this && r.observer === t ? t.unobserve(r.instance) : Qn[n++] = r;
      }
      Qn.length = n;
    }
  };
  function GN(t, n) {
    return t.tag === 6 || (t = E(t), n.unobserve(t)), !1;
  }
  var Qn = [], dm = !1;
  function FN(t, n, s) {
    Qn.push({
      fragmentInstance: t,
      observer: n,
      instance: s
    }), dm || (dm = !0, WN(function() {
      dm = !1;
      var r = Qn;
      Qn = [];
      for (var u = 0; u < r.length; u++) {
        var d = r[u];
        d.observer.unobserve(d.instance);
      }
    }));
  }
  Nn.prototype.getClientRects = function() {
    var t = [];
    return g(
      this._fragmentFiber.child,
      !1,
      qN,
      t,
      void 0,
      void 0
    ), t;
  };
  function qN(t, n) {
    if (t.tag === 6) {
      t = t.stateNode;
      var s = t.ownerDocument.createRange();
      s.selectNodeContents(t), n.push.apply(n, s.getClientRects());
    } else
      t = E(t), n.push.apply(n, t.getClientRects());
    return !1;
  }
  Nn.prototype.getRootNode = function(t) {
    var n = b(
      this._fragmentFiber
    );
    return n === null ? this : E(n).getRootNode(t);
  }, Nn.prototype.compareDocumentPosition = function(t) {
    var n = b(
      this._fragmentFiber
    );
    if (n === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var s = [];
    g(
      this._fragmentFiber.child,
      !1,
      fm,
      s,
      void 0,
      void 0
    );
    var r = E(n);
    if (s.length === 0) {
      if (s = r, x(this._fragmentFiber)) {
        t: {
          for (n = this._fragmentFiber.return; n !== null; ) {
            if (n.tag === 4) {
              n = n.stateNode.containerInfo;
              break t;
            }
            if (n.tag === 3 || n.tag === 5 || n.tag === 27)
              break;
            n = n.return;
          }
          n = null;
        }
        n != null && (s = n);
      }
      n = this._fragmentFiber;
      var u = r = s.compareDocumentPosition(t);
      return s === t ? u = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (s = w(n)[1], s === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (t = E(s).compareDocumentPosition(
        t
      ), u = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    n = E(s[0]), u = E(s[s.length - 1]);
    var d = x(this._fragmentFiber) ? n.parentElement : r;
    if (d == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    r = d.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY, d = d.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var v = n.compareDocumentPosition(t), C = u.compareDocumentPosition(t), j = v & Node.DOCUMENT_POSITION_CONTAINED_BY || C & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return C = r && d && v & Node.DOCUMENT_POSITION_FOLLOWING && C & Node.DOCUMENT_POSITION_PRECEDING, n = r && n === t || d && u === t || j || C ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && n === t || !d && u === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : v, n & Node.DOCUMENT_POSITION_DISCONNECTED || n & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || YN(
      n,
      this._fragmentFiber,
      s[0],
      s[s.length - 1],
      t
    ) ? n : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function YN(t, n, s, r, u) {
    var d = Gs(u);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (s = !!d)
        t: {
          for (; d !== null; ) {
            if (d.tag === 7 && (d === n || d.alternate === n)) {
              s = !0;
              break t;
            }
            d = d.return;
          }
          s = !1;
        }
      return s;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (d === null)
        return d = u.ownerDocument, u === d || u === d.documentElement || u === d.body;
      t: {
        for (d = n, n = b(n); d !== null; ) {
          if (!(d.tag !== 5 && d.tag !== 3 && d.tag !== 27 || d !== n && d.alternate !== n)) {
            d = !0;
            break t;
          }
          d = d.return;
        }
        d = !1;
      }
      return d;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((n = !!d) && !(n = d === s) && (n = L(
      s,
      d,
      A
    ), n === null ? n = !1 : (g(
      n,
      !0,
      _,
      d,
      s
    ), d = O, O = null, n = d !== null)), n) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((n = !!d) && !(n = d === r) && (n = L(
      r,
      d,
      A
    ), n === null ? n = !1 : (g(
      n,
      !0,
      V,
      d,
      r
    ), d = O, N = O = null, n = d !== null)), n) : !1;
  }
  function gS(t, n) {
    var s = t.ownerDocument.createRange();
    s.selectNodeContents(t), t = s.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      n ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Nn.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(a(566));
    var n = [];
    g(
      this._fragmentFiber.child,
      !1,
      fm,
      n,
      void 0,
      void 0
    );
    var s = t !== !1;
    if (n.length === 0) {
      var r = w(
        this._fragmentFiber
      );
      if (r = s ? r[1] || r[0] || b(this._fragmentFiber) : r[0] || r[1], r === null) return;
      if (r.tag === 6) {
        t = E(r), gS(t, s);
        return;
      }
      if (r = E(r), r.nodeType !== 9) {
        if (r.nodeType === 11) {
          s = "host" in r ? r.host : null, s !== null && s.scrollIntoView(t);
          return;
        }
        r.scrollIntoView(t);
      }
    }
    for (r = s ? n.length - 1 : 0; r !== (s ? -1 : n.length); ) {
      var u = n[r];
      u.tag === 6 ? (u = E(u), gS(u, s)) : E(u).scrollIntoView(t), r += s ? -1 : 1;
    }
  };
  function XN(t, n) {
    return t = E(t), yS(t, n), !1;
  }
  function yS(t, n) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(n);
  }
  function vS(t, n) {
    var s = n._eventListeners;
    if (s !== null)
      for (var r = 0; r < s.length; r++) {
        var u = s[r];
        t.addEventListener(
          u.type,
          u.attachedListener,
          ga(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (s = n._observers, s !== null && s.forEach(function(d) {
      for (var v = 0, C = 0; C < Qn.length; C++) {
        var j = Qn[C];
        (j.fragmentInstance !== n || j.observer !== d || j.instance !== t) && (Qn[v++] = j);
      }
      Qn.length = v, d.observe(t);
    }), yS(t, n));
  }
  function KN(t, n) {
    var s = n._eventListeners;
    if (s !== null)
      for (var r = 0; r < s.length; r++) {
        var u = s[r];
        t.removeEventListener(
          u.type,
          u.attachedListener,
          ga(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (s = n._observers, s !== null && s.forEach(function(d) {
      typeof d.rootMargin == "string" ? FN(
        n,
        d,
        t
      ) : d.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(n));
  }
  function hm(t) {
    var n = t.firstChild;
    for (n && n.nodeType === 10 && (n = n.nextSibling); n; ) {
      var s = n;
      switch (n = n.nextSibling, s.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          hm(s), ql(s);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (s.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(s);
    }
  }
  function ZN(t, n, s, r) {
    for (; t.nodeType === 1; ) {
      var u = s;
      if (t.nodeName.toLowerCase() !== n.toLowerCase()) {
        if (!r && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (r) {
        if (!t[or])
          switch (n) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (d = t.getAttribute("rel"), d === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (d !== u.rel || t.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || t.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (d = t.getAttribute("src"), (d !== (u.src == null ? null : u.src) || t.getAttribute("type") !== (u.type == null ? null : u.type) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && d && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (n === "input" && t.type === "hidden") {
        var d = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && t.getAttribute("name") === d)
          return t;
      } else return t;
      if (t = Hn(t.nextSibling), t === null) break;
    }
    return null;
  }
  function QN(t, n, s) {
    if (n === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !s || (t = Hn(t.nextSibling), t === null)) return null;
    return t;
  }
  function bS(t, n) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !n || (t = Hn(t.nextSibling), t === null)) return null;
    return t;
  }
  function mm(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function pm(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function $N(t, n) {
    var s = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = n;
    else if (t.data !== "$?" || s.readyState !== "loading")
      n();
    else {
      var r = function() {
        n(), s.removeEventListener("DOMContentLoaded", r);
      };
      s.addEventListener("DOMContentLoaded", r), t._reactRetry = r;
    }
  }
  function Hn(t) {
    for (; t != null; t = t.nextSibling) {
      var n = t.nodeType;
      if (n === 1 || n === 3) break;
      if (n === 8) {
        if (n = t.data, n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&" || n === "F!" || n === "F")
          break;
        if (n === "/$" || n === "/&") return null;
      }
    }
    return t;
  }
  var gm = null;
  function SS(t) {
    t = t.nextSibling;
    for (var n = 0; t; ) {
      if (t.nodeType === 8) {
        var s = t.data;
        if (s === "/$" || s === "/&") {
          if (n === 0)
            return Hn(t.nextSibling);
          n--;
        } else
          s !== "$" && s !== "$!" && s !== "$?" && s !== "$~" && s !== "&" || n++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function xS(t) {
    t = t.previousSibling;
    for (var n = 0; t; ) {
      if (t.nodeType === 8) {
        var s = t.data;
        if (s === "$" || s === "$!" || s === "$?" || s === "$~" || s === "&") {
          if (n === 0) return t;
          n--;
        } else s !== "/$" && s !== "/&" || n++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function JN(t, n) {
    function s() {
      r = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var r = !1;
    try {
      t.ownerDocument.addEventListener("focus", s, !0), (t.focus || HTMLElement.prototype.focus).call(t, n);
    } finally {
      t.ownerDocument.removeEventListener("focus", s, !0);
    }
    return r;
  }
  function WN(t) {
    rS(function() {
      rS(function(n) {
        return t(n);
      });
    });
  }
  function TS(t, n, s) {
    switch (n = Hr(s), t) {
      case "html":
        if (t = n.documentElement, !t) throw Error(a(452));
        return t;
      case "head":
        if (t = n.head, !t) throw Error(a(453));
        return t;
      case "body":
        if (t = n.body, !t) throw Error(a(454));
        return t;
      default:
        throw Error(a(451));
    }
  }
  function ES(t, n, s) {
    for (var r in s) {
      var u = s[r];
      s.hasOwnProperty(r) && u != null && Wt(t, n, r, null, RN, u);
    }
    s.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === oi && (t.onclick = null), ql(t);
  }
  function ym(t) {
    for (var n = t.attributes; n.length; )
      t.removeAttributeNode(n[0]);
    ql(t);
  }
  var In = /* @__PURE__ */ new Map(), CS = /* @__PURE__ */ new Set();
  function Ir(t) {
    if (typeof t.getRootNode == "function") {
      var n = t.getRootNode();
      if (n.nodeType === 9 || n.nodeType === 11) return n;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Hi = dt.d;
  dt.d = {
    f: t2,
    r: e2,
    D: n2,
    C: i2,
    L: s2,
    m: o2,
    X: r2,
    S: a2,
    M: l2
  };
  function t2() {
    var t = Hi.f(), n = Ku();
    return t || n;
  }
  function e2(t) {
    var n = zo(t);
    n !== null && n.tag === 5 && n.type === "form" ? Ab(n) : Hi.r(t);
  }
  var ya = typeof document > "u" ? null : document;
  function wS(t, n, s) {
    var r = ya;
    if (r && typeof n == "string" && n) {
      var u = jn(n);
      u = 'link[rel="' + t + '"][href="' + u + '"]', typeof s == "string" && (u += '[crossorigin="' + s + '"]'), CS.has(u) || (CS.add(u), t = { rel: t, crossOrigin: s, href: n }, r.querySelector(u) === null && (n = r.createElement("link"), Ye(n, "link", t), ze(n), r.head.appendChild(n)));
    }
  }
  function n2(t) {
    Hi.D(t), wS("dns-prefetch", t, null);
  }
  function i2(t, n) {
    Hi.C(t, n), wS("preconnect", t, n);
  }
  function s2(t, n, s) {
    Hi.L(t, n, s);
    var r = ya;
    if (r && t && n) {
      var u = 'link[rel="preload"][as="' + jn(n) + '"]';
      n === "image" && s && s.imageSrcSet ? (u += '[imagesrcset="' + jn(
        s.imageSrcSet
      ) + '"]', typeof s.imageSizes == "string" && (u += '[imagesizes="' + jn(
        s.imageSizes
      ) + '"]')) : u += '[href="' + jn(t) + '"]';
      var d = u;
      switch (n) {
        case "style":
          d = va(t);
          break;
        case "script":
          d = ba(t);
      }
      if (!(In.has(d) || (t = M(
        {
          rel: "preload",
          href: n === "image" && s && s.imageSrcSet ? void 0 : t,
          as: n
        },
        s
      ), In.set(d, t), r.querySelector(u) !== null || n === "style" && r.querySelector(Gr(d)) || n === "script" && r.querySelector(Fr(d))))) {
        var v = r.createElement("link");
        Ye(v, "link", t), n === "style" && (v[Fl] = !0, v.onload = v.onerror = function() {
          Uv(v);
        }), ze(v), r.head.appendChild(v);
      }
    }
  }
  function o2(t, n) {
    Hi.m(t, n);
    var s = ya;
    if (s && t) {
      var r = n && typeof n.as == "string" ? n.as : "script", u = 'link[rel="modulepreload"][as="' + jn(r) + '"][href="' + jn(t) + '"]', d = u;
      switch (r) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          d = ba(t);
      }
      if (!In.has(d) && (t = M({ rel: "modulepreload", href: t }, n), In.set(d, t), s.querySelector(u) === null)) {
        switch (r) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (s.querySelector(Fr(d)))
              return;
        }
        r = s.createElement("link"), Ye(r, "link", t), ze(r), s.head.appendChild(r);
      }
    }
  }
  function a2(t, n, s) {
    Hi.S(t, n, s);
    var r = ya;
    if (r && t) {
      var u = Vo(r).hoistableStyles, d = va(t);
      n = n || "default";
      var v = u.get(d);
      if (!v) {
        var C = { loading: 0, preload: null };
        if (v = r.querySelector(
          Gr(d)
        ))
          C.loading = 5;
        else {
          t = M(
            { rel: "stylesheet", href: t, "data-precedence": n },
            s
          ), (s = In.get(d)) && vm(t, s);
          var j = v = r.createElement("link");
          ze(j), Ye(j, "link", t), j._p = new Promise(function(I, K) {
            j.onload = I, j.onerror = K;
          }), j.addEventListener("load", function() {
            C.loading |= 1;
          }), j.addEventListener("error", function() {
            C.loading |= 2;
          }), C.loading |= 4, ec(v, n, r);
        }
        v = {
          type: "stylesheet",
          instance: v,
          count: 1,
          state: C
        }, u.set(d, v);
      }
    }
  }
  function r2(t, n) {
    Hi.X(t, n);
    var s = ya;
    if (s && t) {
      var r = Vo(s).hoistableScripts, u = ba(t), d = r.get(u);
      d || (d = s.querySelector(Fr(u)), d || (t = M({ src: t, async: !0 }, n), (n = In.get(u)) && bm(t, n), d = s.createElement("script"), ze(d), Ye(d, "link", t), s.head.appendChild(d)), d = {
        type: "script",
        instance: d,
        count: 1,
        state: null
      }, r.set(u, d));
    }
  }
  function l2(t, n) {
    Hi.M(t, n);
    var s = ya;
    if (s && t) {
      var r = Vo(s).hoistableScripts, u = ba(t), d = r.get(u);
      d || (d = s.querySelector(Fr(u)), d || (t = M({ src: t, async: !0, type: "module" }, n), (n = In.get(u)) && bm(t, n), d = s.createElement("script"), ze(d), Ye(d, "link", t), s.head.appendChild(d)), d = {
        type: "script",
        instance: d,
        count: 1,
        state: null
      }, r.set(u, d));
    }
  }
  function AS(t, n, s, r) {
    var u = (u = Zt.current) ? Ir(u) : null;
    if (!u) throw Error(a(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof s.precedence == "string" && typeof s.href == "string" ? (s = va(s.href), n = Vo(
          u
        ).hoistableStyles, r = n.get(s), r || (r = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, n.set(s, r)), r) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (s.rel === "stylesheet" && typeof s.href == "string" && typeof s.precedence == "string") {
          t = va(s.href);
          var d = Vo(
            u
          ).hoistableStyles, v = d.get(t);
          if (v || (u = u.ownerDocument || u, v = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, d.set(t, v), (d = u.querySelector(
            Gr(t)
          )) ? d._p || (v.instance = d, v.state.loading = 5) : (d = In.get(t), d || (d = {
            rel: "preload",
            as: "style",
            href: s.href,
            crossOrigin: s.crossOrigin,
            integrity: s.integrity,
            media: s.media,
            hrefLang: s.hrefLang,
            referrerPolicy: s.referrerPolicy
          }, In.set(t, d)), u2(
            u,
            t,
            d,
            v.state
          ))), n && r === null)
            throw Error(a(528, ""));
          return v;
        }
        if (n && r !== null)
          throw Error(a(529, ""));
        return null;
      case "script":
        return n = s.async, s = s.src, typeof s == "string" && n && typeof n != "function" && typeof n != "symbol" ? (s = ba(s), n = Vo(
          u
        ).hoistableScripts, r = n.get(s), r || (r = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, n.set(s, r)), r) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(a(444, t));
    }
  }
  function va(t) {
    return 'href="' + jn(t) + '"';
  }
  function Gr(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function MS(t) {
    return M({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function u2(t, n, s, r) {
    if (n = t.querySelector(
      'link[rel="preload"][as="style"][' + n + "]"
    )) {
      if (n[Fl] !== !0) {
        r.loading = 1;
        return;
      }
    } else
      n = t.createElement("link"), n[Fl] = !0, n.onload = n.onerror = Uv.bind(null, n), Ye(n, "link", s), ze(n), t.head.appendChild(n);
    r.preload = n, n.addEventListener("load", function() {
      return r.loading |= 1;
    }), n.addEventListener("error", function() {
      return r.loading |= 2;
    });
  }
  function ba(t) {
    return '[src="' + jn(t) + '"]';
  }
  function Fr(t) {
    return "script[async]" + t;
  }
  function RS(t, n, s) {
    if (n.count++, n.instance === null)
      switch (n.type) {
        case "style":
          var r = t.querySelector(
            'style[data-href~="' + jn(s.href) + '"]'
          );
          if (r)
            return n.instance = r, ze(r), r;
          var u = M({}, s, {
            "data-href": s.href,
            "data-precedence": s.precedence,
            href: null,
            precedence: null
          });
          return r = (t.ownerDocument || t).createElement(
            "style"
          ), ze(r), Ye(r, "style", u), ec(r, s.precedence, t), n.instance = r;
        case "stylesheet":
          u = va(s.href);
          var d = t.querySelector(
            Gr(u)
          );
          if (d)
            return n.state.loading |= 4, n.instance = d, ze(d), d;
          r = MS(s), (u = In.get(u)) && vm(r, u), d = (t.ownerDocument || t).createElement("link"), ze(d);
          var v = d;
          return v._p = new Promise(function(C, j) {
            v.onload = C, v.onerror = j;
          }), Ye(d, "link", r), n.state.loading |= 4, ec(d, s.precedence, t), n.instance = d;
        case "script":
          return d = ba(s.src), (u = t.querySelector(
            Fr(d)
          )) ? (n.instance = u, ze(u), u) : (r = s, (u = In.get(d)) && (r = M({}, s), bm(r, u)), t = t.ownerDocument || t, u = t.createElement("script"), ze(u), Ye(u, "link", r), t.head.appendChild(u), n.instance = u);
        case "void":
          return null;
        default:
          throw Error(a(443, n.type));
      }
    else
      n.type === "stylesheet" && (n.state.loading & 4) === 0 && (r = n.instance, n.state.loading |= 4, ec(r, s.precedence, t));
    return n.instance;
  }
  function ec(t, n, s) {
    for (var r = s.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = r.length ? r[r.length - 1] : null, d = u, v = 0; v < r.length; v++) {
      var C = r[v];
      if (C.dataset.precedence === n) d = C;
      else if (d !== u) break;
    }
    d ? d.parentNode.insertBefore(t, d.nextSibling) : (n = s.nodeType === 9 ? s.head : s, n.insertBefore(t, n.firstChild));
  }
  function vm(t, n) {
    t.crossOrigin == null && (t.crossOrigin = n.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = n.referrerPolicy), t.title == null && (t.title = n.title);
  }
  function bm(t, n) {
    t.crossOrigin == null && (t.crossOrigin = n.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = n.referrerPolicy), t.integrity == null && (t.integrity = n.integrity);
  }
  var nc = null;
  function DS(t, n, s) {
    if (nc === null) {
      var r = /* @__PURE__ */ new Map(), u = nc = /* @__PURE__ */ new Map();
      u.set(s, r);
    } else
      u = nc, r = u.get(s), r || (r = /* @__PURE__ */ new Map(), u.set(s, r));
    if (r.has(t)) return r;
    for (r.set(t, null), s = s.getElementsByTagName(t), u = 0; u < s.length; u++) {
      var d = s[u];
      if (!(d[or] || d[He] || t === "link" && d.getAttribute("rel") === "stylesheet") && d.namespaceURI !== "http://www.w3.org/2000/svg") {
        var v = d.getAttribute(n) || "";
        v = t + v;
        var C = r.get(v);
        C ? C.push(d) : r.set(v, [d]);
      }
    }
    return r;
  }
  function Sm(t, n, s) {
    t = t.ownerDocument || t, t.head.insertBefore(
      s,
      n === "title" ? t.querySelector("head > title") : null
    );
  }
  function c2(t, n, s) {
    if (s === 1 || n.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof n.precedence != "string" || typeof n.href != "string" || n.href === "")
          break;
        return !0;
      case "link":
        if (typeof n.rel != "string" || typeof n.href != "string" || n.href === "" || n.onLoad || n.onError)
          break;
        return n.rel === "stylesheet" ? (t = n.disabled, typeof n.precedence == "string" && t == null) : !0;
      case "script":
        if (n.async && typeof n.async != "function" && typeof n.async != "symbol" && !n.onLoad && !n.onError && n.src && typeof n.src == "string")
          return !0;
    }
    return !1;
  }
  function OS(t, n) {
    return t === "img" && n.src != null && n.src !== "" && n.onLoad == null && n.loading !== "lazy";
  }
  function NS(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function _S(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function LS(t, n) {
    typeof n.decode == "function" && (t.imgCount++, n.complete || (t.imgBytes += _S(n), t.suspenseyImages.push(n)), t = h2.bind(t), n.decode().then(t, t));
  }
  function f2(t, n, s, r) {
    if (s.type === "stylesheet" && (typeof r.media != "string" || matchMedia(r.media).matches !== !1) && (s.state.loading & 4) === 0) {
      if (s.instance === null) {
        var u = va(r.href), d = n.querySelector(
          Gr(u)
        );
        if (d) {
          n = d._p, n !== null && typeof n == "object" && typeof n.then == "function" && (t.count++, t = qr.bind(t), n.then(t, t)), s.state.loading |= 4, s.instance = d, ze(d);
          return;
        }
        d = n.ownerDocument || n, r = MS(r), (u = In.get(u)) && vm(r, u), d = d.createElement("link"), ze(d);
        var v = d;
        v._p = new Promise(function(C, j) {
          v.onload = C, v.onerror = j;
        }), Ye(d, "link", r), s.instance = d;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(s, n), (n = s.state.preload) && (s.state.loading & 3) === 0 && (t.count++, s = qr.bind(t), n.addEventListener("load", s), n.addEventListener("error", s));
    }
  }
  var ic = 0;
  function d2(t, n) {
    return t.stylesheets && t.count === 0 && oc(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(s) {
      var r = setTimeout(function() {
        if (t.stylesheets && oc(t, t.stylesheets), t.unsuspend) {
          var d = t.unsuspend;
          t.unsuspend = null, d();
        }
      }, 6e4 + n);
      0 < t.imgBytes && ic === 0 && (ic = 62500 * ON());
      var u = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && oc(t, t.stylesheets), t.unsuspend)) {
            var d = t.unsuspend;
            t.unsuspend = null, d();
          }
        },
        (t.imgBytes > ic ? 50 : 800) + n
      );
      return t.unsuspend = s, function() {
        t.unsuspend = null, clearTimeout(r), clearTimeout(u);
      };
    } : null;
  }
  function jS(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) oc(t, t.stylesheets);
      else if (t.unsuspend) {
        var n = t.unsuspend;
        t.unsuspend = null, n();
      }
    }
  }
  function qr() {
    this.count--, jS(this);
  }
  function h2() {
    this.imgCount--, jS(this);
  }
  var sc = null;
  function oc(t, n) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, sc = /* @__PURE__ */ new Map(), n.forEach(m2, t), sc = null, qr.call(t));
  }
  function m2(t, n) {
    if (!(n.state.loading & 4)) {
      var s = sc.get(t);
      if (s) var r = s.get(null);
      else {
        s = /* @__PURE__ */ new Map(), sc.set(t, s);
        for (var u = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), d = 0; d < u.length; d++) {
          var v = u[d];
          (v.nodeName === "LINK" || v.getAttribute("media") !== "not all") && (s.set(v.dataset.precedence, v), r = v);
        }
        r && s.set(null, r);
      }
      u = n.instance, v = u.getAttribute("data-precedence"), d = s.get(v) || r, d === r && s.set(null, u), s.set(v, u), this.count++, r = qr.bind(this), u.addEventListener("load", r), u.addEventListener("error", r), d ? d.parentNode.insertBefore(u, d.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(u, t.firstChild)), n.state.loading |= 4;
    }
  }
  var Sa = {
    $$typeof: rt,
    Provider: null,
    Consumer: null,
    _currentValue: Vt,
    _currentValue2: Vt,
    _threadCount: 0
  };
  function p2(t, n, s, r, u, d, v, C, j) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = td(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = td(0), this.hiddenUpdates = td(null), this.identifierPrefix = r, this.onUncaughtError = u, this.onCaughtError = d, this.onRecoverableError = v, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = j, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function zS(t, n, s, r, u, d, v, C, j, I, K, st) {
    return t = new p2(
      t,
      n,
      s,
      v,
      j,
      I,
      K,
      st,
      C
    ), n = 1, d === !0 && (n |= 24), d = cn(3, null, null, n), t.current = d, d.stateNode = t, n = zd(), n.refCount++, t.pooledCache = n, n.refCount++, d.memoizedState = {
      element: r,
      isDehydrated: s,
      cache: n
    }, Pd(d), t;
  }
  function VS(t) {
    return t ? (t = Yo, t) : Yo;
  }
  function BS(t, n, s, r, u, d) {
    u = VS(u), r.context === null ? r.context = u : r.pendingContext = u, r = fs(n), r.payload = { element: s }, d = d === void 0 ? null : d, d !== null && (r.callback = d), s = ds(t, r, n), s !== null && (mn(s, t, n), Tr(s, t, n));
  }
  function US(t, n) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var s = t.retryLane;
      t.retryLane = s !== 0 && s < n ? s : n;
    }
  }
  function xm(t, n) {
    US(t, n), (t = t.alternate) && US(t, n);
  }
  function PS(t) {
    if (t.tag === 13 || t.tag === 31) {
      var n = Xs(t, 67108864);
      n !== null && mn(n, t, 67108864), xm(t, 67108864);
    }
  }
  function kS(t) {
    if (t.tag === 13 || t.tag === 31) {
      var n = On();
      n = ed(n);
      var s = Xs(t, n);
      s !== null && mn(s, t, n), xm(t, n);
    }
  }
  var xa = !0;
  function g2(t, n, s, r) {
    var u = ot.T;
    ot.T = null;
    var d = dt.p;
    try {
      dt.p = 2, Tm(t, n, s, r);
    } finally {
      dt.p = d, ot.T = u;
    }
  }
  function y2(t, n, s, r) {
    var u = ot.T;
    ot.T = null;
    var d = dt.p;
    try {
      dt.p = 8, Tm(t, n, s, r);
    } finally {
      dt.p = d, ot.T = u;
    }
  }
  function Tm(t, n, s, r) {
    if (xa) {
      var u = Em(r);
      if (u === null)
        im(
          t,
          n,
          r,
          ac,
          s
        ), IS(t, r);
      else if (b2(
        u,
        t,
        n,
        s,
        r
      ))
        r.stopPropagation();
      else if (IS(t, r), n & 4 && -1 < v2.indexOf(t)) {
        for (; u !== null; ) {
          var d = zo(u);
          if (d !== null)
            switch (d.tag) {
              case 3:
                if (d = d.stateNode, d.current.memoizedState.isDehydrated) {
                  var v = Is(d.pendingLanes);
                  if (v !== 0) {
                    var C = d;
                    for (C.pendingLanes |= 2, C.entangledLanes |= 2; v; ) {
                      var j = 1 << 31 - En(v);
                      C.entanglements[1] |= j, v &= ~j;
                    }
                    pi(d), (qt & 6) === 0 && (qu = me() + 500, Ur(0));
                  }
                }
                break;
              case 31:
              case 13:
                C = Xs(d, 2), C !== null && mn(C, d, 2), Ku(), xm(d, 2);
            }
          if (d = Em(r), d === null && im(
            t,
            n,
            r,
            ac,
            s
          ), d === u) break;
          u = d;
        }
        u !== null && r.stopPropagation();
      } else
        im(
          t,
          n,
          r,
          null,
          s
        );
    }
  }
  function Em(t) {
    return t = ld(t), Cm(t);
  }
  var ac = null;
  function Cm(t) {
    if (ac = null, t = Gs(t), t !== null) {
      var n = c(t);
      if (n === null) t = null;
      else {
        var s = n.tag;
        if (s === 13) {
          if (t = f(n), t !== null) return t;
          t = null;
        } else if (s === 31) {
          if (t = h(n), t !== null) return t;
          t = null;
        } else if (s === 3) {
          if (n.stateNode.current.memoizedState.isDehydrated)
            return n.tag === 3 ? n.stateNode.containerInfo : null;
          t = null;
        } else n !== t && (t = null);
      }
    }
    return ac = t, null;
  }
  function HS(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (es()) {
          case Lo:
            return 2;
          case Mv:
            return 8;
          case Pl:
          case ND:
            return 32;
          case Rv:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var wm = !1, Cs = null, ws = null, As = null, Yr = /* @__PURE__ */ new Map(), Xr = /* @__PURE__ */ new Map(), Ms = [], v2 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function IS(t, n) {
    switch (t) {
      case "focusin":
      case "focusout":
        Cs = null;
        break;
      case "dragenter":
      case "dragleave":
        ws = null;
        break;
      case "mouseover":
      case "mouseout":
        As = null;
        break;
      case "pointerover":
      case "pointerout":
        Yr.delete(n.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Xr.delete(n.pointerId);
    }
  }
  function Kr(t, n, s, r, u, d) {
    return t === null || t.nativeEvent !== d ? (t = {
      blockedOn: n,
      domEventName: s,
      eventSystemFlags: r,
      nativeEvent: d,
      targetContainers: [u]
    }, n !== null && (n = zo(n), n !== null && PS(n)), t) : (t.eventSystemFlags |= r, n = t.targetContainers, u !== null && n.indexOf(u) === -1 && n.push(u), t);
  }
  function b2(t, n, s, r, u) {
    switch (n) {
      case "focusin":
        return Cs = Kr(
          Cs,
          t,
          n,
          s,
          r,
          u
        ), !0;
      case "dragenter":
        return ws = Kr(
          ws,
          t,
          n,
          s,
          r,
          u
        ), !0;
      case "mouseover":
        return As = Kr(
          As,
          t,
          n,
          s,
          r,
          u
        ), !0;
      case "pointerover":
        var d = u.pointerId;
        return Yr.set(
          d,
          Kr(
            Yr.get(d) || null,
            t,
            n,
            s,
            r,
            u
          )
        ), !0;
      case "gotpointercapture":
        return d = u.pointerId, Xr.set(
          d,
          Kr(
            Xr.get(d) || null,
            t,
            n,
            s,
            r,
            u
          )
        ), !0;
    }
    return !1;
  }
  function GS(t) {
    var n = Gs(t.target);
    if (n !== null) {
      var s = c(n);
      if (s !== null) {
        if (n = s.tag, n === 13) {
          if (n = f(s), n !== null) {
            t.blockedOn = n, zv(t.priority, function() {
              kS(s);
            });
            return;
          }
        } else if (n === 31) {
          if (n = h(s), n !== null) {
            t.blockedOn = n, zv(t.priority, function() {
              kS(s);
            });
            return;
          }
        } else if (n === 3 && s.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = s.tag === 3 ? s.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function rc(t) {
    if (t.blockedOn !== null) return !1;
    for (var n = t.targetContainers; 0 < n.length; ) {
      var s = Em(t.nativeEvent);
      if (s === null) {
        s = t.nativeEvent;
        var r = new s.constructor(
          s.type,
          s
        );
        rd = r, s.target.dispatchEvent(r), rd = null;
      } else
        return n = zo(s), n !== null && PS(n), t.blockedOn = s, !1;
      n.shift();
    }
    return !0;
  }
  function FS(t, n, s) {
    rc(t) && s.delete(n);
  }
  function S2() {
    wm = !1, Cs !== null && rc(Cs) && (Cs = null), ws !== null && rc(ws) && (ws = null), As !== null && rc(As) && (As = null), Yr.forEach(FS), Xr.forEach(FS);
  }
  function lc(t, n) {
    t.blockedOn === n && (t.blockedOn = null, wm || (wm = !0, e.unstable_scheduleCallback(
      e.unstable_NormalPriority,
      S2
    )));
  }
  var uc = null;
  function qS(t) {
    uc !== t && (uc = t, e.unstable_scheduleCallback(
      e.unstable_NormalPriority,
      function() {
        uc === t && (uc = null);
        for (var n = 0; n < t.length; n += 3) {
          var s = t[n], r = t[n + 1], u = t[n + 2];
          if (typeof r != "function") {
            if (Cm(r || s) === null)
              continue;
            break;
          }
          var d = zo(s);
          d !== null && (t.splice(n, 3), n -= 3, ah(
            d,
            {
              pending: !0,
              data: u,
              method: s.method,
              action: r
            },
            r,
            u
          ));
        }
      }
    ));
  }
  function Ta(t) {
    function n(j) {
      return lc(j, t);
    }
    Cs !== null && lc(Cs, t), ws !== null && lc(ws, t), As !== null && lc(As, t), Yr.forEach(n), Xr.forEach(n);
    for (var s = 0; s < Ms.length; s++) {
      var r = Ms[s];
      r.blockedOn === t && (r.blockedOn = null);
    }
    for (; 0 < Ms.length && (s = Ms[0], s.blockedOn === null); )
      GS(s), s.blockedOn === null && Ms.shift();
    if (s = (t.ownerDocument || t).$$reactFormReplay, s != null)
      for (r = 0; r < s.length; r += 3) {
        var u = s[r], d = s[r + 1], v = u[un] || null;
        if (typeof d == "function")
          v || qS(s);
        else if (v) {
          var C = null;
          if (d && d.hasAttribute("formAction")) {
            if (u = d, v = d[un] || null)
              C = v.formAction;
            else if (Cm(u) !== null) continue;
          } else C = v.action;
          typeof C == "function" ? s[r + 1] = C : (s.splice(r, 3), r -= 3), qS(s);
        }
      }
  }
  function YS() {
    function t(d) {
      d.canIntercept && d.info === "react-transition" && d.intercept({
        handler: function() {
          return new Promise(function(v) {
            return u = v;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function n() {
      u !== null && (u(), u = null), r || setTimeout(s, 20);
    }
    function s() {
      if (!r && !navigation.transition) {
        var d = navigation.currentEntry;
        d && d.url != null && navigation.navigate(d.url, {
          state: d.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var r = !1, u = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", n), navigation.addEventListener("navigateerror", n), setTimeout(s, 100), function() {
        r = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", n), navigation.removeEventListener("navigateerror", n), u !== null && (u(), u = null);
      };
    }
  }
  function Am(t) {
    this._internalRoot = t;
  }
  cc.prototype.render = Am.prototype.render = function(t) {
    var n = this._internalRoot;
    if (n === null) throw Error(a(409));
    var s = n.current, r = On();
    BS(s, r, t, n, null, null);
  }, cc.prototype.unmount = Am.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var n = t.containerInfo;
      BS(t.current, 2, null, t, null, null), Ku(), n[jo] = null;
    }
  };
  function cc(t) {
    this._internalRoot = t;
  }
  cc.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var n = jv();
      t = { blockedOn: null, target: t, priority: n };
      for (var s = 0; s < Ms.length && n !== 0 && n < Ms[s].priority; s++) ;
      Ms.splice(s, 0, t), s === 0 && GS(t);
    }
  };
  var XS = i.version;
  if (XS !== "19.3.1")
    throw Error(
      a(
        527,
        XS,
        "19.3.1"
      )
    );
  dt.findDOMNode = function(t) {
    var n = t._reactInternals;
    if (n === void 0)
      throw typeof t.render == "function" ? Error(a(188)) : (t = Object.keys(t).join(","), Error(a(268, t)));
    return t = p(n), t = t !== null ? y(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var x2 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ot,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var fc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!fc.isDisabled && fc.supportsFiber)
      try {
        nr = fc.inject(
          x2
        ), Tn = fc;
      } catch {
      }
  }
  return Qr.createRoot = function(t, n) {
    if (!l(t)) throw Error(a(299));
    var s = !1, r = "", u = Vb, d = Bb, v = Ub;
    return n != null && (n.unstable_strictMode === !0 && (s = !0), n.identifierPrefix !== void 0 && (r = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (d = n.onCaughtError), n.onRecoverableError !== void 0 && (v = n.onRecoverableError)), n = zS(
      t,
      1,
      !1,
      null,
      null,
      s,
      r,
      null,
      u,
      d,
      v,
      YS
    ), t[jo] = n.current, nm(t), new Am(n);
  }, Qr.hydrateRoot = function(t, n, s) {
    if (!l(t)) throw Error(a(299));
    var r = !1, u = "", d = Vb, v = Bb, C = Ub, j = null;
    return s != null && (s.unstable_strictMode === !0 && (r = !0), s.identifierPrefix !== void 0 && (u = s.identifierPrefix), s.onUncaughtError !== void 0 && (d = s.onUncaughtError), s.onCaughtError !== void 0 && (v = s.onCaughtError), s.onRecoverableError !== void 0 && (C = s.onRecoverableError), s.formState !== void 0 && (j = s.formState)), n = zS(
      t,
      1,
      !0,
      n,
      s ?? null,
      r,
      u,
      j,
      d,
      v,
      C,
      YS
    ), n.context = VS(null), s = n.current, r = On(), r = ed(r), u = fs(r), u.callback = null, ds(s, u, r), s = r, n.current.lanes = s, sr(n, s), pi(n), t[jo] = n.current, nm(t), new cc(n);
  }, Qr.version = "19.3.1", Qr;
}
var ax;
function L2() {
  if (ax) return Om.exports;
  ax = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (i) {
        console.error(i);
      }
  }
  return e(), Om.exports = _2(), Om.exports;
}
var Jg = L2();
const Wg = /* @__PURE__ */ S.createContext({});
function $i(e) {
  const i = S.useRef(null);
  return i.current === null && (i.current = e()), i.current;
}
const j2 = typeof window < "u", zs = j2 ? S.useLayoutEffect : S.useEffect, Af = /* @__PURE__ */ S.createContext(null);
class z2 {
  constructor(i) {
    this.stop = () => {
      for (const a of this.animations)
        a.stop();
    };
    const o = /* @__PURE__ */ new Set();
    for (const a of i)
      a && o.add(a.grouped || a);
    this.animations = [...o];
  }
  get finished() {
    return Promise.all(this.animations.map((i) => i.finished));
  }
  /**
   * TODO: Filter out cancelled or stopped animations before returning
   */
  getAll(i) {
    return this.animations[0][i];
  }
  attachTimeline(i) {
    const o = this.animations.map((a) => a.attachTimeline(i));
    return () => {
      o.forEach((a, l) => {
        a && a(), this.animations[l].stop();
      });
    };
  }
  get time() {
    return this.getAll("time");
  }
  /**
   * Setters and methods name the property directly, rather than through
   * a shared helper, so each call site stays monomorphic. Sequences
   * call these on every animation, many times a second.
   */
  set time(i) {
    for (const o of this.animations)
      o.time = i;
  }
  get speed() {
    return this.getAll("speed");
  }
  set speed(i) {
    for (const o of this.animations)
      o.speed = i;
  }
  get state() {
    return this.getAll("state");
  }
  get startTime() {
    return this.getAll("startTime");
  }
  get duration() {
    return rx(this.animations, "duration");
  }
  get iterationDuration() {
    return rx(this.animations, "iterationDuration");
  }
  play() {
    for (const i of this.animations)
      i.play();
  }
  pause() {
    for (const i of this.animations)
      i.pause();
  }
  cancel() {
    for (const i of this.animations)
      i.cancel();
  }
  complete() {
    for (const i of this.animations)
      i.complete();
  }
}
function rx(e, i) {
  let o = 0;
  for (let a = 0; a < e.length; a++) {
    const l = e[a][i];
    l !== null && l > o && (o = l);
  }
  return o;
}
class lx extends z2 {
  then(i, o) {
    return this.finished.finally(i).then(() => {
    });
  }
}
function DC(e, i) {
  e.indexOf(i) === -1 && e.push(i);
}
function Ya(e, i) {
  const o = e.indexOf(i);
  o > -1 && e.splice(o, 1);
}
const ii = (e, i, o) => o > i ? i : o < e ? e : o;
function V2(e, i) {
  return e;
}
const ni = {}, ty = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(e), ey = (e) => typeof e == "object" && e !== null, ny = (e) => /^0[^.\s]+$/u.test(e);
// @__NO_SIDE_EFFECTS__
function B2(e) {
  let i;
  return () => (i === void 0 && (i = e()), i);
}
const De = /* @__NO_SIDE_EFFECTS__ */ (e) => e, ml = (...e) => e.reduce((i, o) => (a) => o(i(a))), Vs = /* @__NO_SIDE_EFFECTS__ */ (e, i, o) => {
  const a = i - e;
  return a ? (o - e) / a : 1;
};
class Xa {
  constructor() {
    this.subscriptions = [];
  }
  add(i) {
    return DC(this.subscriptions, i), () => this.remove(i);
  }
  remove(i) {
    Ya(this.subscriptions, i);
  }
  notify(i, o, a) {
    const l = this.subscriptions.length;
    if (l)
      if (l === 1)
        this.subscriptions[0](i, o, a);
      else
        for (let c = 0; c < l; c++) {
          const f = this.subscriptions[c];
          f && f(i, o, a);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const Le = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, xi = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, iy = /* @__NO_SIDE_EFFECTS__ */ (e, i) => i ? e * (1e3 / i) : 0, ux = /* @__PURE__ */ new Set();
function U2(e, i, o) {
  ux.has(i) || (console.warn(V2(i)), ux.add(i));
}
const P2 = (e, i, o) => {
  const a = i - e;
  return ((o - e) % a + a) % a + e;
}, jm = (e, i, o) => e * (3 * (1 - e) * ((1 - e) * i + e * o) + e * e);
// @__NO_SIDE_EFFECTS__
function Nl(e, i, o, a) {
  return e === i && o === a ? De : (l) => {
    let c = 0, f = 1, h = l;
    for (let m = 0; ; m++) {
      h >= c && h <= f || (h = (c + f) / 2);
      const p = jm(h, e, o) - l;
      if (p * p < 1e-28 || m === 40)
        break;
      p > 0 ? f = h : c = h, h -= p * 1e-7 / (jm(h + 1e-7, e, o) - l - p);
    }
    return jm(h, i, a);
  };
}
const OC = /* @__NO_SIDE_EFFECTS__ */ (e) => (i) => i <= 0.5 ? e(2 * i) / 2 : (2 - e(2 * (1 - i))) / 2, sy = /* @__NO_SIDE_EFFECTS__ */ (e) => (i) => 1 - e(1 - i), NC = /* @__PURE__ */ Nl(0.33, 1.53, 0.69, 0.99), oy = /* @__PURE__ */ sy(NC), k2 = /* @__PURE__ */ OC(oy), H2 = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? 0.5 * oy(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))), ay = (e) => 1 - Math.sin(Math.acos(e)), _C = /* @__PURE__ */ sy(ay), I2 = /* @__PURE__ */ OC(ay), G2 = /* @__PURE__ */ Nl(0.42, 0, 1, 1), F2 = /* @__PURE__ */ Nl(0, 0, 0.58, 1), ry = /* @__PURE__ */ Nl(0.42, 0, 0.58, 1), Mf = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] != "number";
// @__NO_SIDE_EFFECTS__
function LC(e, i) {
  return /* @__PURE__ */ Mf(e) ? e[P2(0, e.length, i)] : e;
}
const ly = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] == "number", q2 = {
  linear: De,
  easeIn: G2,
  easeInOut: ry,
  easeOut: F2,
  circIn: ay,
  circInOut: I2,
  circOut: _C,
  backIn: oy,
  backInOut: k2,
  backOut: NC,
  anticipate: H2
}, Y2 = (e) => typeof e == "string", pl = (e) => {
  if (/* @__PURE__ */ ly(e)) {
    const [i, o, a, l] = e;
    return /* @__PURE__ */ Nl(i, o, a, l);
  } else if (Y2(e))
    return q2[e];
  return e;
}, ve = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
};
let _c;
function X2() {
  _c = void 0;
}
const te = {
  now: () => (_c === void 0 && te.set(ve.isProcessing || ni.useManualTiming ? ve.timestamp : performance.now()), _c),
  set: (e) => {
    _c = e, queueMicrotask(X2);
  }
}, K2 = 5;
function Z2(e, i, o) {
  const a = Math.max(i - K2, 0);
  return /* @__PURE__ */ iy(o - e(a), i - a);
}
function Q2(e, i, o = 0) {
  return i <= 0 ? o : e.velocity ? e.velocity(i) : Z2((a) => e.next(a).value, i, e.next(i).value);
}
const Rf = (e) => e.startsWith("--");
function gl(e, i, o) {
  Rf(i) ? e.style.setProperty(i, o) : e.style[i] = o;
}
const jC = (e, i, o) => e.animate(i, o), $2 = (e, i, o) => new Animation(new KeyframeEffect(e, i, o)), Ep = 10;
function Df(e, { repeat: i, repeatType: o = "loop" }, a, l = 1) {
  let c, f, h = 0;
  for (let y = 0; y < e.length; y++) {
    const g = e[y];
    g !== null && (h++ || (c = g), f = g);
  }
  const p = l < 0 || i && o !== "loop" && i % 2 === 1 ? 0 : h - 1;
  return !p || a === void 0 ? p ? f : c : a;
}
const Mo = (e, i, o = 10) => {
  let a = "";
  const l = Math.max(Math.round(i / o), 2);
  for (let c = 0; c < l; c++)
    a += Math.round(e(c / (l - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${a.substring(0, a.length - 2)})`;
}, uy = 2e4;
function Of(e, i = 50, o = uy, a) {
  let l = 0, c = e.next(l);
  for (; !c.done && l < o; )
    l += i, c = e.next(l);
  return l >= o ? 1 / 0 : l;
}
function _l(e, i = 100, o) {
  const { keyframes: a, velocity: l } = e, c = a && a[a.length - 1] - a[0], f = o({
    ...e,
    velocity: l && c ? l * i / c : l,
    keyframes: [0, i]
  }), h = Math.min(Of(f), uy);
  return {
    type: "keyframes",
    ease: (m) => f.next(h * m).value / i,
    duration: /* @__PURE__ */ xi(h)
  };
}
const cx = 100, fx = 10, J2 = 1, W2 = 800, zC = 0.3, t_ = 0.3, e_ = 0.01, n_ = 2, i_ = 5e-3, s_ = 0.5, o_ = 0.01, a_ = 10, dx = 0.05, VC = (e) => e < 0 ? 1 / Math.max(1 + e, dx) : Math.max(1 - e, dx);
function BC(e, i) {
  if (!(e > 1))
    return 1;
  const o = Math.sqrt(e * e - 1), a = e - o, l = e + o, c = 2 * o * Math.exp(-i) * (1 + i);
  return UC((f) => l * Math.exp(-a * f) - a * Math.exp(-l * f) - c, (f) => Math.exp(-l * f) - Math.exp(-a * f), i) / i;
}
function Cp(e, i) {
  return e * Math.sqrt(1 - i * i);
}
const r_ = 12;
function UC(e, i, o) {
  let a = o;
  for (let l = 1; l < r_; l++)
    a = a - e(a) / i(a);
  return a;
}
const zm = 1e-3;
function l_({ duration: e = W2, bounce: i = zC }) {
  let o, a;
  const l = VC(i);
  e = ii(o_, a_, /* @__PURE__ */ xi(e)), l < 1 ? (o = (p) => {
    const y = p * l, g = y * e, b = Cp(p, l), x = Math.exp(-g);
    return zm - y / b * x;
  }, a = (p) => {
    const g = p * l * e, b = l * l * p * p * e, x = Math.exp(-g), w = Cp(p * p, l);
    return (-o(p) + zm > 0 ? -1 : 1) * -b * x / w;
  }) : (o = (p) => {
    const y = Math.exp(-p * e), g = p * e + 1;
    return -zm + y * g;
  }, a = (p) => {
    const y = Math.exp(-p * e), g = -p * (e * e);
    return y * g;
  });
  const c = 5 / e, f = UC(o, a, c), h = f * BC(l, f * e), m = h * h;
  return {
    stiffness: m,
    damping: l * 2 * Math.sqrt(m),
    duration: /* @__PURE__ */ Le(e)
  };
}
const wp = (e, i) => (i ? e >= 0 : e > 0) && e < 1 / 0;
function Vm(e, i) {
  if (wp(e, i))
    return e;
}
function PC(e) {
  const i = Vm(e.stiffness), o = Vm(e.damping, !0), a = Vm(e.mass), l = {
    ...e,
    stiffness: i ?? cx,
    damping: o ?? fx,
    mass: a ?? J2,
    isResolvedFromDuration: !1,
    // stiffness/damping/mass overrides duration/bounce
    isTimeDefined: (i ?? o ?? a) === void 0 && (e.duration !== void 0 || e.bounce !== void 0)
  };
  if (l.isTimeDefined) {
    if (e.visualDuration) {
      const c = VC(e.bounce || 0), f = 2 * Math.PI / (e.visualDuration * 1.2) * BC(c, 2 * Math.PI / 1.2);
      l.stiffness = f * f, l.damping = 2 * c * Math.sqrt(l.stiffness);
    } else
      Object.assign(l, l_(l)), l.isResolvedFromDuration = !0;
    (!wp(l.stiffness) || !wp(l.damping, !0)) && (l.stiffness = cx, l.damping = fx);
  }
  return l;
}
function hx(e = t_, i = zC) {
  const o = typeof e != "object" ? {
    visualDuration: e,
    keyframes: [0, 1],
    bounce: i
  } : e, a = o.keyframes[0], l = o.keyframes[o.keyframes.length - 1], c = { done: !1, value: a }, { stiffness: f, damping: h, mass: m, duration: p, isResolvedFromDuration: y, isTimeDefined: g } = PC(o), b = (M) => y ? 0 : -/* @__PURE__ */ xi(M), x = h / (2 * Math.sqrt(f * m)), w = /* @__PURE__ */ xi(Math.sqrt(f / m)), T = x * w, E = {
    target: l,
    delta: l - a,
    velocity: b(o.velocity) || 0,
    restSpeed: 0,
    restDelta: 0
  }, O = () => {
    const M = Math.abs(E.delta) < 5;
    E.restSpeed = o.restSpeed || (M ? e_ : n_), E.restDelta = o.restDelta || (M ? i_ : s_);
  };
  O();
  let N, _, V;
  if (x < 1) {
    const M = Cp(w, x), R = { A: 0, sinC: 0, cosC: 0, t: -1, env: 0, sin: 0, cos: 0 };
    V = () => {
      R.A = (E.velocity + T * E.delta) / M, R.sinC = T * R.A + E.delta * M, R.cosC = T * E.delta - R.A * M;
    };
    const z = (k) => {
      k !== R.t && (R.t = k, R.env = Math.exp(-T * k), R.sin = Math.sin(M * k), R.cos = Math.cos(M * k));
    };
    N = (k) => (z(k), E.target - R.env * (R.A * R.sin + E.delta * R.cos)), _ = (k) => (z(k), R.env * (R.sinC * R.sin + R.cosC * R.cos));
  } else if (x === 1) {
    const M = { C: 0 };
    V = () => {
      M.C = E.velocity + w * E.delta;
    }, N = (R) => E.target - Math.exp(-w * R) * (E.delta + M.C * R), _ = (R) => Math.exp(-w * R) * (w * M.C * R - E.velocity);
  } else {
    const M = w * Math.sqrt(x * x - 1), R = T - M, z = T + M, k = M < 1 || g ? 1 / 0 : 300 / M, W = (G, $) => Math.exp($ > k ? (T - G) * k - T * $ : -G * $), X = { S: 0, F: 0 };
    V = () => {
      const G = (E.velocity + T * E.delta) / M;
      X.S = (E.delta + G) / 2, X.F = (E.delta - G) / 2;
    }, N = (G) => E.target - X.S * W(R, G) - X.F * W(z, G), _ = (G) => R * X.S * W(R, G) + z * X.F * W(z, G);
  }
  V();
  const A = y && p || null, L = {
    calculatedDuration: A,
    /**
     * Aim the spring at a new target from its current position and
     * velocity, reusing the resolved physics and closures.
     */
    retarget: (M, R) => {
      E.target = M[M.length - 1], E.delta = E.target - M[0], E.velocity = b(R), o.restSpeed && o.restDelta || O(), L.calculatedDuration = A, c.done = !1, V();
    },
    velocity: (M) => /* @__PURE__ */ Le(_(M)),
    next: (M) => {
      const R = N(M);
      if (y)
        c.done = M >= p;
      else {
        const z = /* @__PURE__ */ Le(_(M));
        c.done = Math.abs(z) <= E.restSpeed && Math.abs(E.target - R) <= E.restDelta;
      }
      return c.value = c.done ? E.target : R, c;
    },
    toString: () => {
      const M = Math.min(Of(L), uy), R = Mo((z) => L.next(M * z).value, M, 30);
      return M + "ms " + R;
    }
  };
  return L;
}
const Ci = /* @__PURE__ */ Object.assign(hx, {
  applyToOptions: (e) => {
    const i = _l(e, 100, hx);
    return e.ease = i.ease, e.duration = /* @__PURE__ */ Le(i.duration), e.type = "keyframes", e;
  }
});
function yl({ keyframes: e, velocity: i = 0, power: o = 0.8, timeConstant: a = 325, bounceDamping: l = 10, bounceStiffness: c = 500, modifyTarget: f, min: h, max: m, restDelta: p = 0.5, restSpeed: y }) {
  const g = e[0], b = {
    done: !1,
    value: g
  }, x = (M) => M < h || M > m, w = (M) => h === void 0 ? m : m === void 0 || Math.abs(h - M) < Math.abs(m - M) ? h : m;
  let T = o * i;
  const E = g + T, O = f ? f(E) : E;
  O !== E && (T = O - g);
  const N = (M) => -T * Math.exp(-M / a), _ = (M) => {
    const R = N(M);
    b.done = Math.abs(R) <= p, b.value = b.done ? O : M ? O + R : g;
  };
  let V, A;
  const L = (M) => {
    x(b.value) && (V = M, A = Ci({
      keyframes: [b.value, w(b.value)],
      /**
       * The friction curve is target + calcDelta(t), so its exact
       * derivative is -calcDelta(t) / timeConstant in units/ms,
       * converted here to the units/second expected by spring.
       */
      velocity: -N(M) / a * 1e3,
      damping: l,
      stiffness: c,
      restDelta: p,
      restSpeed: y
    }));
  };
  return L(0), {
    calculatedDuration: null,
    next: (M) => {
      let R = !1;
      return !A && V === void 0 && (R = !0, _(M), L(M)), V !== void 0 && M >= V ? A.next(M - V) : (!R && _(M), b);
    }
  };
}
const Bm = [
  "setup",
  // Compute
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "preUpdate",
  // Compute
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
];
function u_(e) {
  let i = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), a = !1, l = !1, c;
  const f = /* @__PURE__ */ new Set();
  let h;
  function m(y) {
    f.has(y) && (o.add(y), e());
    try {
      (c = y)(h);
    } catch (g) {
      queueMicrotask(() => {
        throw g;
      });
    }
  }
  const p = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (y, g = !1, b = !1) => {
      const x = b && a, w = x ? i : o;
      return g && f.add(y), x && y !== c && w.delete(y), w.add(y), y;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (y) => {
      o.delete(y), f.delete(y);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (y) => {
      if (h = y, a) {
        l = !0;
        return;
      }
      a = !0;
      const g = i;
      i = o, o = g, i.forEach(m), i.clear(), c = void 0, a = !1, l && (l = !1, p.process(y));
    }
  };
  return p;
}
const c_ = 40;
function kC(e, i, o = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
}) {
  let a = !1, l = !0;
  const c = () => a = !0, f = {}, h = {};
  for (const _ of Bm) {
    const V = f[_] = u_(c);
    h[_] = (A, L = !1, M = !1) => (a || O(), V.schedule(A, L, M));
  }
  const { setup: m, read: p, resolveKeyframes: y, preUpdate: g, update: b, preRender: x, render: w, postRender: T } = f, E = () => {
    const _ = ni.useManualTiming, V = _ ? o.timestamp : performance.now();
    a = !1, _ || (o.delta = l ? 1e3 / 60 : Math.max(Math.min(V - o.timestamp, c_), 1)), o.timestamp = V, o.isProcessing = !0, m.process(o), p.process(o), y.process(o), g.process(o), b.process(o), x.process(o), w.process(o), T.process(o), o.isProcessing = !1, a && i && (l = !1, e(E));
  }, O = () => {
    a = !0, l = !0, o.isProcessing || e(E);
  };
  return { schedule: h, cancel: (_) => {
    for (let V = 0; V < Bm.length; V++)
      f[Bm[V]].cancel(_);
  }, state: o, steps: f };
}
const cy = /* @__PURE__ */ kC(typeof requestAnimationFrame < "u" ? requestAnimationFrame : De, !0, ve), Lt = cy.schedule, $e = cy.cancel, Um = cy.steps, f_ = (e) => {
  const i = ({ timestamp: o }) => e(o);
  return {
    start: (o = !0) => Lt.update(i, o),
    stop: () => $e(i),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => ve.isProcessing ? ve.timestamp : te.now()
  };
}, Ha = (e) => Math.round(e * 1e5) / 1e5, HC = (e) => (i) => typeof i == "string" && i.startsWith(e), d_ = /* @__PURE__ */ HC("--"), h_ = /* @__PURE__ */ HC("var(--"), Nf = (e) => h_(e) ? m_.test(e.split("/*")[0].trim()) : !1, m_ = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Pm(e) {
  return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--");
}
const fy = (e) => typeof e == "number", IC = {
  test: fy,
  parse: parseFloat,
  transform: (e) => e
}, vl = {
  test: fy,
  parse: parseFloat,
  transform: (e) => ii(0, 1, e)
}, dc = {
  test: fy,
  parse: parseFloat,
  transform: (e) => e,
  default: 1
}, GC = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu, p_ = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu, dy = (e, i) => (o) => !!(typeof o == "string" && p_.test(o) && o.startsWith(e) || i && o != null && Object.prototype.hasOwnProperty.call(o, i)), FC = (e, i, o) => (a) => {
  if (typeof a != "string")
    return a;
  const [l, c, f, h] = a.match(GC);
  return {
    [e]: parseFloat(l),
    [i]: parseFloat(c),
    [o]: parseFloat(f),
    alpha: h !== void 0 ? parseFloat(h) : 1
  };
}, km = {
  test: (e) => typeof e == "number",
  parse: parseFloat,
  transform: (e) => Math.round(ii(0, 255, e))
}, qC = ({ red: e, green: i, blue: o, alpha: a = 1 }) => "rgba(" + km.transform(e) + ", " + km.transform(i) + ", " + km.transform(o) + ", " + Ha(vl.transform(a)) + ")", La = {
  test: /* @__PURE__ */ dy("rgb", "red"),
  parse: /* @__PURE__ */ FC("red", "green", "blue"),
  transform: qC
}, hc = (e, i, o) => {
  const a = e.substring(1 + i * o, 1 + (i + 1) * o);
  return o > 1 ? a : a + a;
};
function g_(e) {
  const i = e.length > 5 ? 2 : 1, o = hc(e, 3, i);
  return {
    red: parseInt(hc(e, 0, i), 16),
    green: parseInt(hc(e, 1, i), 16),
    blue: parseInt(hc(e, 2, i), 16),
    alpha: o ? parseInt(o, 16) / 255 : 1
  };
}
const Ap = {
  test: /* @__PURE__ */ dy("#"),
  parse: g_,
  transform: qC
}, Ll = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
  test: (i) => typeof i == "string" && i.endsWith(e) && i.split(" ").length === 1,
  parse: parseFloat,
  transform: (i) => `${i}${e}`
}), Gi = /* @__PURE__ */ Ll("deg"), Ti = /* @__PURE__ */ Ll("%"), yt = /* @__PURE__ */ Ll("px"), y_ = /* @__PURE__ */ Ll("vh"), v_ = /* @__PURE__ */ Ll("vw"), mx = {
  ...Ti,
  parse: (e) => Ti.parse(e) / 100,
  transform: (e) => Ti.transform(e * 100)
}, ja = {
  test: /* @__PURE__ */ dy("hsl", "hue"),
  parse: /* @__PURE__ */ FC("hue", "saturation", "lightness"),
  transform: ({ hue: e, saturation: i, lightness: o, alpha: a = 1 }) => "hsla(" + Math.round(e) + ", " + Ti.transform(Ha(i)) + ", " + Ti.transform(Ha(o)) + ", " + Ha(vl.transform(a)) + ")"
}, Xi = {
  test: (e) => La.test(e) || Ap.test(e) || ja.test(e),
  parse: (e) => La.test(e) ? La.parse(e) : ja.test(e) ? ja.parse(e) : Ap.parse(e),
  transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? La.transform(e) : ja.transform(e),
  getAnimatableNone: (e) => {
    const i = Xi.parse(e);
    return i.alpha = 0, Xi.transform(i);
  }
}, b_ = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/, S_ = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;
function x_(e) {
  return isNaN(e) && typeof e == "string" && KC(e);
}
const YC = "number", XC = "color", T_ = "var", E_ = "var(", px = "${}", C_ = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;
function KC(e) {
  const i = e.toString();
  return b_.test(i) || S_.test(i);
}
function Ka(e) {
  const i = e.toString(), o = [], a = {
    color: [],
    number: [],
    var: []
  }, l = [];
  let c = 0;
  const h = i.replace(C_, (m) => (Xi.test(m) ? (a.color.push(c), l.push(XC), o.push(Xi.parse(m))) : m.startsWith(E_) ? (a.var.push(c), l.push(T_), o.push(m)) : (a.number.push(c), l.push(YC), o.push(parseFloat(m))), ++c, px)).split(px);
  return { values: o, split: h, indexes: a, types: l };
}
function w_(e) {
  return Ka(e).values;
}
function _f({ split: e, types: i }) {
  const o = e.length;
  return (a) => {
    let l = "";
    for (let c = 0; c < o; c++)
      if (l += e[c], a[c] !== void 0) {
        const f = i[c];
        f === YC ? l += Ha(a[c]) : f === XC ? l += Xi.transform(a[c]) : l += a[c];
      }
    return l;
  };
}
function A_(e) {
  return _f(Ka(e));
}
const M_ = (e, i) => typeof e == "number" ? i?.trim().endsWith("/") ? e : 0 : Xi.test(e) ? Xi.getAnimatableNone(e) : e;
function R_(e) {
  const i = Ka(e);
  return _f(i)(i.values.map((a, l) => M_(a, i.split[l])));
}
const Ei = {
  test: x_,
  parse: w_,
  createTransformer: A_,
  getAnimatableNone: R_
};
function Hm(e, i, o) {
  return o < 0 && (o += 1), o > 1 && (o -= 1), o < 1 / 6 ? e + (i - e) * 6 * o : o < 1 / 2 ? i : o < 2 / 3 ? e + (i - e) * (2 / 3 - o) * 6 : e;
}
function D_({ hue: e, saturation: i, lightness: o, alpha: a }) {
  e /= 360, i /= 100, o /= 100;
  let l = 0, c = 0, f = 0;
  if (!i)
    l = c = f = o;
  else {
    const h = o < 0.5 ? o * (1 + i) : o + i - o * i, m = 2 * o - h;
    l = Hm(m, h, e + 1 / 3), c = Hm(m, h, e), f = Hm(m, h, e - 1 / 3);
  }
  return {
    red: Math.round(l * 255),
    green: Math.round(c * 255),
    blue: Math.round(f * 255),
    alpha: a
  };
}
function ef(e, i) {
  return (o) => o > 0 ? i : e;
}
const ae = (e, i, o) => e + (i - e) * o, O_ = (e, i) => (o) => ae(e, i, o), Im = (e, i, o) => {
  const a = e * e, l = o * (i * i - a) + a;
  return l < 0 ? 0 : Math.sqrt(l);
}, N_ = [Ap, La, ja], __ = (e) => N_.find((i) => i.test(e));
function gx(e) {
  const i = __(e);
  if (!i)
    return !1;
  let o = i.parse(e);
  return i === ja && (o = D_(o)), o;
}
const yx = (e, i) => {
  const o = gx(e), a = gx(i);
  if (!o || !a)
    return ef(e, i);
  const l = { ...o };
  return (c) => (l.red = Im(o.red, a.red, c), l.green = Im(o.green, a.green, c), l.blue = Im(o.blue, a.blue, c), l.alpha = ae(o.alpha, a.alpha, c), La.transform(l));
}, Mp = /* @__PURE__ */ new Set(["none", "hidden"]);
function L_(e, i) {
  return Mp.has(e) ? (o) => o <= 0 ? e : i : (o) => o >= 1 ? i : e;
}
function hy(e) {
  return typeof e == "number" ? O_ : typeof e == "string" ? Nf(e) ? ef : Xi.test(e) ? yx : V_ : Array.isArray(e) ? ZC : typeof e == "object" ? Xi.test(e) ? yx : j_ : ef;
}
function ZC(e, i) {
  const o = [...e], a = o.length, l = e.map((c, f) => hy(c)(c, i[f]));
  return (c) => {
    for (let f = 0; f < a; f++)
      o[f] = l[f](c);
    return o;
  };
}
function j_(e, i) {
  const o = { ...e, ...i }, a = {};
  for (const l in o)
    e[l] !== void 0 && i[l] !== void 0 && (a[l] = hy(e[l])(e[l], i[l]));
  return (l) => {
    for (const c in a)
      o[c] = a[c](l);
    return o;
  };
}
function z_(e, i) {
  const o = [], a = { color: 0, var: 0, number: 0 };
  for (let l = 0; l < i.values.length; l++) {
    const c = i.types[l], f = e.indexes[c][a[c]], h = e.values[f] ?? 0;
    o[l] = h, a[c]++;
  }
  return o;
}
const V_ = (e, i) => {
  const o = Ka(e), a = Ka(i);
  return o.indexes.var.length === a.indexes.var.length && o.indexes.color.length === a.indexes.color.length && o.indexes.number.length >= a.indexes.number.length ? Mp.has(e) && !a.values.length || Mp.has(i) && !o.values.length ? L_(e, i) : ml(ZC(z_(o, a), a.values), _f(a)) : ef(e, i);
}, vx = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function B_(e, i) {
  const o = vx.exec(e);
  if (!o)
    return;
  const a = vx.exec(i);
  if (!a || o[2] !== a[2])
    return;
  const l = o[2], c = parseFloat(o[1]), f = parseFloat(a[1]);
  return (h) => Ha(ae(c, f, h)) + l;
}
function my(e, i, o) {
  if (typeof e == "number" && typeof i == "number" && typeof o == "number")
    return ae(e, i, o);
  if (typeof e == "string" && typeof i == "string") {
    const l = B_(e, i);
    if (l)
      return l;
  }
  return hy(e)(e, i);
}
function U_(e, i, o) {
  const a = [], l = ni.mix || my, c = e.length - 1;
  for (let f = 0; f < c; f++) {
    let h = o?.(e[f], e[f + 1]) || l(e[f], e[f + 1]);
    if (i) {
      const m = Array.isArray(i) ? i[f] || De : i;
      h = ml(m, h);
    }
    a.push(h);
  }
  return a;
}
function QC(e, i, { clamp: o = !0, ease: a, mixer: l } = {}) {
  const c = e.length;
  if (c === 1)
    return () => i[0];
  if (c === 2 && i[0] === i[1])
    return () => i[1];
  const f = e[0] === e[1];
  e[0] > e[c - 1] && (e = [...e].reverse(), i = [...i].reverse());
  const h = U_(i, a, l), m = h.length, p = (y) => {
    if (f && y < e[0])
      return i[0];
    let g = 0;
    if (m > 1)
      for (; g < e.length - 2 && !(y < e[g + 1]); g++)
        ;
    const b = /* @__PURE__ */ Vs(e[g], e[g + 1], y);
    return h[g](b);
  };
  return o ? (y) => p(ii(e[0], e[c - 1], y)) : p;
}
function py(e) {
  const i = [0], o = e.length - 1;
  for (let a = 1; a <= o; a++)
    i.push(a / o);
  return i;
}
function P_(e, i) {
  return e.map((o) => o * i);
}
function k_(e, i) {
  return e.map(() => i || ry).splice(0, e.length - 1);
}
function Fi(e) {
  return H_(e, my, QC);
}
function H_({ duration: e = 300, keyframes: i, times: o, ease: a = "easeInOut", mixer: l }, c, f) {
  const h = typeof i[0] == "number" ? void 0 : l, m = /* @__PURE__ */ Mf(a) ? a.map(pl) : pl(a) || ry, p = {
    done: !1,
    value: i[0]
  };
  let y = f ? -1 : 0;
  if (f && !h) {
    for (let w = 1; w < i.length; w++)
      if (i[w] !== i[w - 1]) {
        if (y >= 0) {
          y = -2;
          break;
        }
        y = w - 1;
      }
  }
  const g = o && o.length === i.length ? o : py(i);
  if (y >= 0 || !f) {
    const w = g[y] * e, T = g[y + 1] * e, E = i[y], O = i[y + 1], N = Array.isArray(m) ? m[y] : m, _ = (ni.mix || c)(E, O), V = i.length - 2;
    return {
      calculatedDuration: e,
      next: (A) => (p.value = y && A < w ? _(0) : y < V && (A >= T || !e) ? typeof O == "number" ? O : _(1) : _(N(A >= T || !e ? 1 : A <= w ? 0 : (A - w) / (T - w))), p.done = A >= e, p)
    };
  }
  const b = P_(g, e), x = f(b, i, {
    ease: Array.isArray(m) ? m : k_(i, m),
    mixer: h
  });
  return {
    calculatedDuration: e,
    next: (w) => (p.value = x(w), p.done = w >= e, p)
  };
}
const I_ = {
  decay: yl,
  inertia: yl,
  spring: Ci
};
function $C(e, i) {
  const { type: o } = e;
  typeof o == "string" && (e.type = o === "tween" || o === "keyframes" ? i : I_[o]);
}
function sl(e, i) {
  const { options: o } = e;
  $C(o, Fi);
  const { type: a, repeat: l = 0, repeatDelay: c = 0, repeatType: f, velocity: h = 0 } = o;
  let { keyframes: m } = o;
  const p = a || Fi;
  if (i && p === Fi && f !== "mirror") {
    bx(e, o.duration ?? 300, l, c), e.generator = void 0, e.mixKeyframes = void 0;
    return;
  }
  if (e.mixKeyframes = void 0, p !== Fi && typeof m[0] != "number") {
    const g = o.mixer?.(m[0], m[1]) || my(m[0], m[1]);
    e.mixKeyframes = (b) => g(b / 100), m = [0, 100];
  }
  const y = p(m === o.keyframes ? o : { ...o, keyframes: m });
  f === "mirror" && (e.mirroredGenerator = p({
    ...o,
    keyframes: [...m].reverse(),
    velocity: -h
  })), y.calculatedDuration === null && (y.calculatedDuration = Of(y)), bx(e, y.calculatedDuration, l, c), e.generator = y;
}
function bx(e, i, o, a) {
  e.calculatedDuration = i, e.resolvedDuration = i + a, e.totalDuration = e.resolvedDuration * (o + 1) - a;
}
function JC(e, i, o) {
  const { generator: a, totalDuration: l, mixKeyframes: c, mirroredGenerator: f, resolvedDuration: h } = e, { keyframes: m, repeat: p, repeatType: y, repeatDelay: g } = e.options;
  if (o) {
    const T = e.delayState || (e.delayState = {
      done: !1,
      value: void 0
    });
    return T.value = m[0], T;
  }
  let b = i, x = a;
  if (p) {
    const T = Math.min(i, l) / h;
    let E = Math.floor(T), O = T % 1;
    !O && T >= 1 && (O = 1), O === 1 && E--, E = Math.min(E, p + 1), E % 2 && (y === "reverse" ? (O = 1 - O, g && (O -= g / h)) : y === "mirror" && (x = f)), b = ii(0, 1, O) * h;
  }
  const w = x.next(b);
  return c && (w.value = c(w.value)), w;
}
const G_ = 40, WC = (e, i) => i - e > G_ && !ni.useManualTiming ? i : e;
function tw(e, i) {
  return {
    kind: e,
    animation: i,
    timestamp: te.now(),
    frameTimestamp: ve.timestamp,
    frameIsProcessing: ve.isProcessing
  };
}
function ew(e, i, o) {
  const a = globalThis.__MOTION_INSPECT__;
  if (a)
    try {
      a({
        ...tw("animation-start", e),
        options: o ? { ...i, ...o } : i
      });
    } catch {
    }
}
function F_(e, i) {
  const o = globalThis.__MOTION_INSPECT__;
  if (o)
    try {
      o({
        ...tw("layout-animation-start", e),
        node: i
      });
    } catch {
    }
}
class gy {
  constructor() {
    this.isResolved = !1;
  }
  get finished() {
    return this._finished || (this._finished = this.isResolved ? Promise.resolve() : new Promise((i) => {
      this._resolve = i;
    }));
  }
  /** @internal */
  updateFinished() {
    this._finished = this._resolve = void 0, this.isResolved = !1;
  }
  /** @internal */
  notifyFinished() {
    this.isResolved = !0, this._resolve?.();
  }
  /**
   * Allows the animation to be awaited.
   *
   * @deprecated Use `finished` instead.
   */
  then(i, o) {
    return this.finished.then(i, o);
  }
}
const Za = /* @__PURE__ */ new WeakMap(), nw = {}, ol = /* @__PURE__ */ new Set();
let iw = 0;
const Rp = (e, i) => {
  i ? ol.add(e) : ol.delete(e), iw = ol.size;
}, q_ = 6;
let bo = /* @__PURE__ */ new Map(), ei = /* @__PURE__ */ new Map();
const nf = (e) => e.size >= q_, sw = () => nf(ei) || nf(bo), Y_ = (e) => nf(ei) && ei.has(e) || nf(bo) && bo.has(e), sf = /* @__PURE__ */ new Set();
let So = 1e3 / 60, al = So, of = 0, af = 0, po = 0, rl = 0, mc = 0, Dp = 0, ll = 0, Gm;
const X_ = () => rl = performance.now(), Op = 4, ow = () => {
  const e = performance.now();
  if (!po || e - rl > 500)
    return ll = 0;
  Dp += Math.max(e - ll - Op - 1, 0), ll = e, setTimeout(ow, Op);
}, rf = { computer: 2e3, touch: 100, max: 500 };
let Sx;
const aw = () => typeof matchMedia < "u" && (Sx || (Sx = matchMedia("(pointer:coarse)"))).matches, Np = (e) => Math.max(ei.size, bo.size) > e, rw = () => Np(aw() ? rf.touch : rf.computer), xx = (e) => al > So * e && of > (Np(rf.max) && aw() ? Np(rf.max * 2) ? 1 / 0 : So : Math.max(So, af) / 4);
let Lf = !1, lf = 0, _p = 0, Lp = 30;
const K_ = (e) => e.schedule(!0), jp = (e) => {
  Lf = e, lf = 12, _p = 0, e ? (sf.forEach(K_), sf.clear()) : ol.forEach(lw);
}, Z_ = () => {
  const { timestamp: e } = ve;
  if (po && e - po < 500 && (al += (Math.min(e - po, 100) - al) * 0.1, of += (Math.max(Dp - mc, 0) - of) * 0.1, af += (mc - af) * 0.1, So = Math.max(4, Math.min(So, al))), po = e, Dp = 0, mc = (rl = performance.now()) - e, !Gm && typeof MessageChannel < "u" && typeof requestAnimationFrame < "u") {
    const i = new MessageChannel();
    Gm = i.port2, i.port1.onmessage = () => {
      mc += performance.now() - rl, requestAnimationFrame(X_);
    };
  }
  ll || (ll = rl, setTimeout(ow, Op)), Gm?.postMessage(0), !(lf && --lf) && (Lf ? xx(1.1) ? _p = 0 : ++_p >= Lp && (Lp *= 2, jp(!1)) : xx(1.25) ? jp(!0) : ol.forEach(lw));
}, yy = (e) => !!(nw.mark = cw) && sw() && !Lf && rw() && !!sf.add(e), lw = (e) => e.isScrolling || yy(e) && e.demote(!0), uf = (e) => sf.delete(e), uw = () => {
  bo = ei, ei = /* @__PURE__ */ new Map(), bo.forEach((e, i) => e?.animation?.state === "running" && ei.set(i, e)), sw() && rw() ? Z_() : (jp(!0), Lf = !1, lf = po = of = af = 0, al = So = 1e3 / 60, Lp = 30), bo.size ? Lt.postRender(uw) : po = 0;
}, cw = (e, i) => {
  if (ei.has(e)) {
    i && ei.set(e, i);
    return;
  }
  ei.size || Lt.postRender(uw), ei.set(e, i);
};
class fw extends gy {
  constructor(i, o, a, l, c) {
    super(), this.parent = i, this.options = o, this.value = a, this.plan = l, this.onDone = c, this.name = o.name, this.calculatedDuration = this.resolvedDuration = this.totalDuration = 0, this.stop = () => Q_(this);
  }
  /**
   * Set the value, and call the transition's onUpdate.
   */
  update(i) {
    this.value.set(i), this.plan.transition.onUpdate?.(i);
  }
  /**
   * Keyframes are resolved: work out the generator and durations.
   */
  init() {
    this.resolver = void 0, !this.isStopped && (this.isReady = !0, this.composition && (this.canAccelerate = this.composition.canAccelerate(this.options)), sl(this, this.canAccelerate), this.parent.onTrackReady(this), this.composition && this.parent.state === "running" && dw(this));
  }
  /**
   * Its time in ms, delay included: the shared clock's, or where a
   * native scroll timeline has it.
   */
  at(i) {
    return (this.scrollTimeline && this.group?.scrollTime(this)) ?? bw(this.parent, this, $_(this.parent, i));
  }
  sampleAt(i, o) {
    return this.sampleTime(this.at(i), o);
  }
  /**
   * Its value at a time in ms, delay included. Past its end that's its
   * final keyframe, unless `sampled`, which reads its generator there
   * too.
   */
  sampleTime(i, o, a) {
    this.generator || sl(this);
    const { options: l, totalDuration: c } = this;
    return i -= l.delay || 0, !a && i >= c && l.type !== yl ? Df(l.keyframes, l, o ? void 0 : l.finalKeyframe) : JC(this, Math.max(i, 0), i < 0).value;
  }
  /**
   * Whether its group runs it on the compositor.
   */
  isAccelerated() {
    const { group: i } = this;
    return i && !i.isJS && this.canAccelerate && !this.isDone && i.tracks.has(this);
  }
  /**
   * A `transform` moves from WAAPI to the main thread, while too many
   * elements repaint.
   */
  demote() {
    const { parent: i } = this;
    this.native && (xw(i, this), this.generator || sl(this), i.state === "running" && i.driver?.start());
  }
  /**
   * And back, from where the clock has it. One that follows a timeline
   * from the main thread stays there, as WAAPI would run it on a clock.
   */
  schedule() {
    const { parent: i, pooled: o } = this;
    if (!(this.native || this.isDone || this.isStopped || i.isStopped || i.isCancelled || i.unfollow || !o))
      try {
        const a = gw(this, ...o);
        a.playbackRate = i.playbackSpeed, ff(i, a);
      } catch {
      }
  }
  /**
   * Write where the compositor has it, and its velocity, to the value.
   */
  sync() {
    yw(this, (i) => this.sampleAt(i, !0));
  }
  /**
   * What a group of animations holds for this value: the shared animation, while
   * the value plays in it.
   */
  get grouped() {
    return this.parent;
  }
  /**
   * The value now, while WAAPI plays it and doesn't set it.
   */
  liveValue() {
    return this.native && !this.isDone || this.isAccelerated() ? this.sampleAt(te.now()) : void 0;
  }
  get state() {
    return this.isDone ? "finished" : this.isStopped ? "idle" : this.parent.state;
  }
  get startTime() {
    return this.parent.startTime;
  }
  get speed() {
    return this.parent.playbackSpeed;
  }
  set speed(i) {
    this.parent.speed = i;
  }
  /**
   * Finish this value now, at its end, or played backwards, its start.
   * Inertia has no target to end at, only where it is by now.
   */
  complete() {
    this.isDone || (this.update(this.options.type === yl ? this.sampleAt(te.now()) : by(this)), vy(this));
  }
}
function dw(e) {
  xy(e.parent, te.now());
  const i = e.group = e.composition.join(e);
  i.isJS || i.schedule(!1);
}
function vy(e) {
  const { parent: i, group: o } = e;
  e.isDone || i.numDone++, e.isDone = !0, e.notifyFinished(), e.onDone(), e.pooled && uf(e), e.plan.transition.onComplete?.(), o && !o.isFinishing && o.release(e), (e.native || o) && Tw(i);
}
function by(e) {
  const { options: i } = e;
  return Df(i.keyframes, i, i.finalKeyframe, e.parent.playbackSpeed);
}
function Q_(e) {
  e.isStopped || (e.parent.state === "idle" || e.options.onStop?.(), e.isStopped = !0, e.resolver?.cancel(), ww(e), W_(e.parent, e));
}
const hw = {};
class mw extends gy {
  constructor(i) {
    super(), this.state = "idle", this.playbackSpeed = 1, this.tracks = [], this.startTime = this.holdTime = null, this.calculatedDuration = this.totalDuration = this.currentTime = this.numPending = this.numDone = this.numOut = 0, this.options = { driver: i }, this.stop = () => this.stopAnimation();
  }
  updateTime(i) {
    this.currentTime = this.holdTime ?? Math.round(i - this.startTime) * this.playbackSpeed;
  }
  /**
   * Add a value. Its track joins the clock once init() is called with
   * its keyframes resolved.
   */
  add(i, o, a, l) {
    const c = new fw(this, i, o, a, l);
    return this.tracks.push(c), this.numPending++, c;
  }
  onTrackReady(i, o = i) {
    ew(o, i.options), this.numPending--, this.js?.start();
    const { calculatedDuration: a, totalDuration: l, options: c } = i;
    a > this.calculatedDuration && (this.calculatedDuration = a);
    const f = l + (c.delay || 0);
    f > this.totalDuration && (this.totalDuration = f);
  }
  /**
   * Start the clock, once every value is added.
   */
  start() {
    Ew(this), this.options.autoplay === !1 ? Cw(this) : ul(this, !1, !0), ho(this, (i) => ff(this, i));
  }
  /**
   * Play a track on WAAPI, pooled with the animation's other WAAPI values:
   * the shared animation controls each one directly, with timing worked out once
   * for the plan.
   */
  pool(i, o, a) {
    if (i.name === "transform" && !a[0].pseudoElement && (i.pooled = [o, a], yy(i)))
      return i.init();
    i.resolver = void 0;
    const l = J_(i, a);
    let c;
    l && Jn?.[0] === this && Jn[1] === o && Jn[2] === l ? (Jn[4][i.name] = i.options.keyframes, c = Jn[3], cf.set(c, (cf.get(c) || 1) + 1), c.effect.setKeyframes(Jn[4]), Bs(i.native = c, i)) : (c = gw(i, o, a), l && c.effect.setKeyframes && (Jn || queueMicrotask(() => Jn = void 0), Jn = [this, o, l, c, pw]));
    const { duration: f, iterations: h } = a[0];
    i.calculatedDuration = i.resolvedDuration = f, i.totalDuration = f * h, i.isReady = !0, this.onTrackReady(i), ff(this, c);
  }
  /**
   * Run the clock again, for values that move to the main thread.
   */
  get js() {
    return this.isOffloaded ? this.driver : void 0;
  }
  tick(i) {
    if (this.startTime === null)
      return;
    xy(this, i);
    const { playbackSpeed: o, holdTime: a, totalDuration: l, tracks: c } = this;
    o && (this.startTime = Math.min(this.startTime, o > 0 ? i : i - l / o)), this.updateTime(i);
    const f = this.currentTime, h = o >= 0, m = a === null, p = this.state === "finished" && m, y = this.state === "running" && m, g = Sw(this);
    let b = this.numPending, x = 0, w = !1;
    for (let T = 0; T < c.length; T++) {
      const E = c[T];
      if (E.isDone || E.isStopped || !E.isReady)
        continue;
      const { options: O } = E, N = O.delay || 0, _ = E.totalDuration, V = bw(this, E, f, g) - (h ? N : -N), A = h ? V < 0 : V > _, L = p ? _ : Math.max(V, 0);
      if (w || (w = !0, this.currentTime = L), E.native || !p && !this.isCancelling && E.isAccelerated()) {
        b++, x++;
        continue;
      }
      if (A && !p && E.value.get?.() === O.keyframes[0] && !E.plan.transition.onUpdate && !E.value.passiveEffect) {
        b++;
        continue;
      }
      E.generator || sl(E);
      const M = JC(E, L, A);
      let { value: R } = M;
      const z = !A && (h ? E.calculatedDuration < 1 / 0 ? L >= _ : M.done : L <= 0), k = p || y && z;
      k && O.type !== yl && (R = by(E)), E.update(R), k ? vy(E) : b++;
    }
    this.numOut && (this.tracks = c.filter((T) => !T.isStopped), this.numOut = 0), this.isOffloaded = b > 0 && b === x, !b && (y || p) && this.finish();
  }
  finish() {
    bl(this, "finished"), Tw(this);
  }
  stopAnimation() {
    for (const i of this.tracks)
      i.isStopped || Rw(this, i);
    this.isStopped = !0, Aw(this), this.state !== "idle" && (bl(this), Sy(this, "onStop")), Mw(this);
  }
}
function $_(e, i) {
  return e.holdTime ?? Math.round((i - e.startTime) * e.playbackSpeed * 1e4) / 1e4;
}
function Sy(e, i) {
  for (const o of e.tracks)
    o.isStopped || o.options[i]?.();
}
let Jn, pw;
const J_ = ({ name: e, plan: i, options: { delay: o, times: a, keyframes: l } }, [c, f]) => e !== "transform" && e !== "opacity" || c.pseudoElement || f || a ? "" : [
  c.duration,
  c.easing,
  c.iterations,
  c.direction,
  o,
  /**
   * Keyframe counts that differ would be spaced by the
   * browser over both, and a scroll timeline flattens the
   * easing of only some values.
   */
  l.length,
  i.base.allowFlatten
] + "", cf = /* @__PURE__ */ new WeakMap();
function gw(e, i, [o, a]) {
  const { name: l, keyframes: c, times: f, delay: h } = e.options, m = pw = {
    [l]: c
  };
  f && (m.offset = f), a && (m.easing = a);
  const p = jC(i, m, { ...o, delay: h });
  return Bs(e.native = p, e), p;
}
function ff(e, i) {
  if (e.isCancelled)
    return i.cancel();
  e.startTime !== null && (e.state === "paused" ? (i.pause(), i.currentTime = e.holdTime ?? 0) : (i.startTime = xy(e, te.now()), e.holdTime === null || (i.currentTime = e.holdTime)));
}
function xy(e, i) {
  return e.startTime === e.pendingStartTime && (e.startTime = WC(e.startTime, i)), e.pendingStartTime = void 0, e.startTime;
}
function ho(e, i, o) {
  for (const a of e.tracks) {
    const { native: l } = a;
    l && !a.isStopped && (o || !a.isScrolling) && i(l, a);
  }
}
function yw(e, i) {
  const o = te.now(), { state: a, playbackSpeed: l } = e.parent, c = i(o);
  return e.value.setWithVelocity(a === "running" && l ? i(o - Ep) : c, c, Ep), c;
}
const vw = (e, i) => e.sampleTime(e.at(i), !1, !0);
function bw(e, { calculatedDuration: i, options: o }, a, l = Sw(e)) {
  return l ? a * (i + (o.delay || 0)) / l : a;
}
function Sw(e) {
  return e.unfollow && /* @__PURE__ */ Le(e.iterationDuration);
}
function xw(e, i) {
  const o = i.native, a = i.options.pseudoElement;
  i.native = void 0, Bs(o, i, !1), Jn?.[3] === o && (Jn = void 0);
  const l = (cf.get(o) || 1) - 1, c = l > 0;
  if (c && cf.set(o, l), c && o.effect.setKeyframes(o.effect.getKeyframes().map(({ [i.name]: f, ...h }) => h)), !i.isDone && e.startTime !== null) {
    const f = yw(i, (h) => vw(i, h));
    a || Dw(i, f);
  }
  a || c || o.cancel();
}
function Tw(e) {
  e.numDone < e.tracks.length - e.numOut || (e.startTime !== null && (e.currentTime = e.playbackSpeed < 0 ? 0 : e.totalDuration, bl(e, "finished")), e.isInterrupted || e.notifyFinished());
}
function Ew(e) {
  const { driver: i = f_, startTime: o } = e.options;
  e.driver || (e.driver = i((l) => {
    e.tick(l), e.isOffloaded && e.driver?.stop();
  })), Sy(e, "onPlay");
  const a = e.driver.now();
  e.state === "finished" ? (e.updateFinished(), e.startTime = a + (e.playbackSpeed < 0 ? e.calculatedDuration : 0)) : e.holdTime !== null ? e.startTime = a - e.holdTime / (e.playbackSpeed || 1) : e.startTime || (e.startTime = o ?? (e.pendingStartTime = a)), e.holdTime = null, e.state = "running", e.driver.start();
}
function Cw(e) {
  e.state = "paused", e.updateTime(te.now()), e.holdTime = e.currentTime;
}
function ul(e, i, o) {
  for (const a of e.tracks) {
    const { group: l } = a;
    !a.composition || !a.isReady || a.isStopped || a.isDone || a.scrollTimeline || (o ? dw(a) : l && !l.isJS && l.schedule(!1, i));
  }
}
function ww(e) {
  const { value: i } = e;
  i.animation === e && (i.animation = void 0);
}
function Aw(e) {
  e.tracks.forEach(ww);
}
function Mw(e) {
  for (const i of e.tracks)
    i.group?.release(i);
}
function bl(e, i = "idle") {
  e.state = i, e.driver?.stop(), e.driver = void 0, e.startTime = e.holdTime = null;
}
function Rw(e, i) {
  if (i.pooled && uf(i), i.native)
    xw(e, i);
  else if (i.isAccelerated())
    i.sync();
  else {
    const o = te.now();
    i.isReady && !i.isDone && e.startTime !== null && i.value.updatedAt !== o && (i.value.updatedAt = o, i.update(vw(i, o)));
  }
}
function W_(e, i) {
  Rw(e, i), i.group?.release(i), i.isReady || e.numPending--, i.isDone && (i.isDone = !1, e.numDone--), e.isInterrupted = !0, e.numOut++, e.numOut === e.tracks.length && bl(e);
}
function t3() {
  const e = this.tracks;
  if (Bs(this), !e[0].options.pseudoElement) {
    for (const i of e) {
      const o = by(i);
      i.update(o), Dw(i, o);
    }
    this.cancel();
  }
  e.forEach((i) => i.isStopped || vy(i));
}
const Dw = (e, i) => {
  const o = e.value.owner.current;
  o && gl(o, e.name, i);
};
function Bs(e, i, o = !0) {
  let a = e.tracks || [];
  for (const l of i ? [i] : a)
    l.pooled && Rp(l, !!i && o);
  a = i ? a.filter((l) => l !== i).concat(o ? i : []) : [], e.tracks = a.length ? a : void 0, e.onfinish = a.length ? t3 : null;
}
const e3 = {};
function Ty(e, i) {
  const o = /* @__PURE__ */ B2(e);
  return () => e3[i] ?? o();
}
const jf = /* @__PURE__ */ Ty(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Ow = /* @__PURE__ */ Ty(() => window.ViewTimeline !== void 0, "viewTimeline"), go = (e) => e * 180 / Math.PI, zp = (e) => {
  const i = go(Math.atan2(e[1], e[0]));
  return Vp(i);
}, n3 = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scaleZ: () => 1,
  scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
  rotate: zp,
  rotateZ: zp,
  skewX: (e) => go(Math.atan(e[1])),
  skewY: (e) => go(Math.atan(e[2])),
  skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, Vp = (e) => (e = e % 360, e < 0 && (e += 360), e), Tx = zp, Ex = (e) => Math.hypot(e[0], e[1]), Cx = (e) => Math.hypot(e[4], e[5]), i3 = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: Ex,
  scaleY: Cx,
  scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
  scale: (e) => (Ex(e) + Cx(e)) / 2,
  rotateX: (e) => Vp(go(Math.atan2(e[6], e[5]))),
  rotateY: (e) => Vp(go(Math.atan2(-e[2], e[0]))),
  rotateZ: Tx,
  rotate: Tx,
  skewX: (e) => go(Math.atan(e[4])),
  skewY: (e) => go(Math.atan(e[1])),
  skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function Qa(e) {
  return e.includes("scale") ? 1 : 0;
}
function Ey(e, i) {
  if (!e || e === "none")
    return Qa(i);
  const o = e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
  if (!o)
    return Qa(i);
  const a = (o[1] ? i3 : n3)[i], l = o[2].split(",").map((c) => parseFloat(c));
  return typeof a == "function" ? a(l) : l[a];
}
let Bp = !1, Up, Pp;
function s3(e) {
  Bp = !0;
  try {
    e();
  } finally {
    Bp = !1, Up = Pp = void 0;
  }
}
const Nw = (e, i) => ((!Bp || e !== Up) && (Up = e, Pp = getComputedStyle(e).transform || "none"), Ey(Pp, i)), o3 = /* @__PURE__ */ new Set([
  "brightness",
  "contrast",
  "saturate",
  "opacity"
]);
function a3(e) {
  const [i, o] = e.slice(0, -1).split("(");
  if (i === "drop-shadow")
    return e;
  const [a] = o.match(GC) || [];
  if (!a)
    return e;
  const l = o.replace(a, "");
  let c = o3.has(i) ? 1 : 0;
  return a !== o && (c *= 100), i + "(" + c + l + ")";
}
const r3 = /\b([a-z-]*)\(.*?\)/gu, l3 = /* @__PURE__ */ Object.assign({}, Ei, {
  getAnimatableNone: (e) => {
    const i = e.match(r3);
    return i ? i.map(a3).join(" ") : e;
  }
}), u3 = /* @__PURE__ */ Object.assign({}, Ei, {
  getAnimatableNone: (e) => {
    const i = Ei.parse(e);
    return Ei.createTransformer(e)(i.map((a) => typeof a == "number" ? 0 : typeof a == "object" ? { ...a, alpha: 1 } : a));
  }
});
let wx, Ax, Fm;
function Cy(e, i) {
  return e === wx && i === Ax || (Fm = (e === "filter" || e === "WebkitFilter" ? l3 : e === "mask" || e === "WebkitMask" ? u3 : Ei).getAnimatableNone(i), wx = e, Ax = i), Fm;
}
function _w(e) {
  for (let i = 1; i < e.length; i++)
    e[i] ?? (e[i] = e[i - 1]);
}
const Ki = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "scaleZ",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], We = /* @__PURE__ */ new Set([...Ki, "pathRotation"]), Mx = (e) => e === IC || e === yt, c3 = /* @__PURE__ */ new Set(["x", "y", "z"]), f3 = /* @__PURE__ */ Ki.filter((e) => !c3.has(e));
function d3(e) {
  const i = [];
  return f3.forEach((o) => {
    const a = e.getValue(o);
    if (a !== void 0) {
      const l = a.get(), c = Qa(o);
      if (l === c)
        return;
      i.push([o, l]), a.set(c);
    }
  }), i;
}
const h3 = /* @__PURE__ */ new Set(["bottom", "right"]);
function Rx(e, i, o, a, l, c) {
  const f = parseFloat(e);
  if (!isNaN(f))
    return f;
  const { min: h, max: m } = i()[o], p = m - h;
  return c === "border-box" ? p : p - parseFloat(a) - parseFloat(l);
}
const Dx = ({ transform: e }) => Ey(e, "x"), Ox = ({ transform: e }) => Ey(e, "y"), qm = {
  // Dimensions
  width: ({ width: e, paddingLeft: i = "0", paddingRight: o = "0", boxSizing: a }, l) => Rx(e, l, "x", i, o, a),
  height: ({ height: e, paddingTop: i = "0", paddingBottom: o = "0", boxSizing: a }, l) => Rx(e, l, "y", i, o, a),
  top: ({ top: e }) => parseFloat(e),
  left: ({ left: e }) => parseFloat(e),
  bottom: ({ top: e }, i) => {
    const { y: o } = i();
    return parseFloat(e) + (o.max - o.min);
  },
  right: ({ left: e }, i) => {
    const { x: o } = i();
    return parseFloat(e) + (o.max - o.min);
  },
  // Transform, including translate longform names
  x: Dx,
  y: Ox,
  translateX: Dx,
  translateY: Ox
}, xo = /* @__PURE__ */ new Set();
let kp = !1, Hp = !1, Ip = !1;
function Lw() {
  if (Hp) {
    const e = [], i = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
    xo.forEach((l) => {
      l.needsMeasurement && (e.push(l), i.add(l.element), h3.has(l.name) && o.add(l.element));
    });
    const a = /* @__PURE__ */ new Map();
    o.forEach((l) => {
      const c = d3(l);
      c.length && (a.set(l, c), l.render());
    }), e.forEach((l) => l.measureInitialState()), i.forEach((l) => {
      l.render();
      const c = a.get(l);
      c && c.forEach(([f, h]) => {
        l.getValue(f)?.set(h);
      });
    }), e.forEach((l) => l.measureEndState()), e.forEach((l) => {
      l.suspendedScrollY !== void 0 && window.scrollTo(0, l.suspendedScrollY);
    });
  }
  Hp = !1, kp = !1, xo.forEach((e) => e.complete(Ip)), xo.clear();
}
function jw() {
  s3(() => xo.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (Hp = !0);
  }));
}
function df() {
  Ip = !0, jw(), Lw(), Ip = !1;
}
function m3(e, i, o) {
  if (typeof e == "string") {
    if (ty(e) || ny(e))
      return parseFloat(e);
    if (!Ei.test(e) && Ei.test(o))
      return Cy(i, o);
  }
  return e ?? void 0;
}
function p3(e, i, o, a) {
  e.setCurrent(i), a && o?.latestValues && (o.latestValues[a] = i);
}
class zw {
  constructor(i, o, a, l, c, f = !1) {
    this.state = "pending", this.needsMeasurement = !1, this.unresolvedKeyframes = [...i], this.onComplete = o, this.name = a, this.motionValue = l, this.element = c, this.isAsync = f;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (xo.add(this), kp || (kp = !0, Lt.read(jw), Lt.resolveKeyframes(Lw))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: i, name: o, element: a, motionValue: l } = this;
    if (i[0] === null) {
      const c = l?.get(), f = i[i.length - 1];
      if (c !== void 0)
        i[0] = c;
      else if (a && o) {
        const h = m3(a.readValue(o, f), o, f);
        h !== void 0 && (i[0] = h);
      }
      if (i[0] === void 0 && (i[0] = f), l && c === void 0) {
        const h = i[0];
        i.some((m) => m !== null && m !== h) ? p3(l, h, a, o) : l.set(h);
      }
    }
    _w(i);
  }
  measureInitialState() {
  }
  measureEndState() {
  }
  complete(i = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, i), xo.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (xo.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
function g3(e, i) {
  e.numPending && df();
  const o = i.timeline && jf();
  let a = !1;
  for (const l of e.tracks) {
    const { options: c } = l;
    if (l.isStopped)
      continue;
    o && l.schedule();
    const { native: f } = l;
    l.plan.base.allowFlatten && (f ? f.effect?.updateTiming({ easing: "linear" }) : (c.type = "keyframes", c.ease = "linear", /**
     * Not that of a spring made into an easing.
     */
    c.duration = l.plan.base.duration, l.isReady && sl(l))), f && o && (Bs(f), l.isScrolling = !0, f.timeline = i.timeline, i.onAttach?.(f)), l.composition && (o && l.canAccelerate ? l.scrollTimeline = i : l.observe(), l.group?.schedule(!0)), !l.isScrolling && !l.scrollTimeline && (a = !0);
  }
  return a && e.follow(i), () => e.unfollow?.();
}
const y3 = () => {
  hw.attach = g3;
}, Sl = (e, i) => i && typeof e == "number" ? i.transform(e) : e, Nx = {
  test: (e) => typeof e == "number",
  parse: parseFloat,
  transform: Math.round
}, Vw = {
  rotate: Gi,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: Gi,
  rotateX: Gi,
  rotateY: Gi,
  rotateZ: Gi,
  scale: dc,
  scaleX: dc,
  scaleY: dc,
  scaleZ: dc,
  skew: Gi,
  skewX: Gi,
  skewY: Gi,
  distance: yt,
  translateX: yt,
  translateY: yt,
  translateZ: yt,
  x: yt,
  y: yt,
  z: yt,
  perspective: yt,
  transformPerspective: yt,
  opacity: vl,
  originX: mx,
  originY: mx,
  originZ: yt
}, Ia = /* @__PURE__ */ Object.assign({
  // Border props
  borderWidth: yt,
  borderTopWidth: yt,
  borderRightWidth: yt,
  borderBottomWidth: yt,
  borderLeftWidth: yt,
  borderRadius: yt,
  borderTopLeftRadius: yt,
  borderTopRightRadius: yt,
  borderBottomRightRadius: yt,
  borderBottomLeftRadius: yt,
  // Positioning props
  width: yt,
  maxWidth: yt,
  height: yt,
  maxHeight: yt,
  top: yt,
  right: yt,
  bottom: yt,
  left: yt,
  inset: yt,
  insetBlock: yt,
  insetBlockStart: yt,
  insetBlockEnd: yt,
  insetInline: yt,
  insetInlineStart: yt,
  insetInlineEnd: yt,
  // Spacing props
  padding: yt,
  paddingTop: yt,
  paddingRight: yt,
  paddingBottom: yt,
  paddingLeft: yt,
  paddingBlock: yt,
  paddingBlockStart: yt,
  paddingBlockEnd: yt,
  paddingInline: yt,
  paddingInlineStart: yt,
  paddingInlineEnd: yt,
  margin: yt,
  marginTop: yt,
  marginRight: yt,
  marginBottom: yt,
  marginLeft: yt,
  marginBlock: yt,
  marginBlockStart: yt,
  marginBlockEnd: yt,
  marginInline: yt,
  marginInlineStart: yt,
  marginInlineEnd: yt,
  // Typography
  fontSize: yt,
  // Misc
  backgroundPositionX: yt,
  backgroundPositionY: yt
}, Vw, {
  zIndex: Nx,
  // SVG
  fillOpacity: vl,
  strokeOpacity: vl,
  numOctaves: Nx
}), v3 = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, _x = {}, Gp = (e, i, o = Sl(i, Vw[e])) => (_x[e] || (_x[e] = (v3[e] || e) + "(")) + o + ")", Bw = (e, i) => (typeof i == "number" ? i : parseFloat(i)) === (e.startsWith("scale") ? 1 : 0);
function Uw(e, i, o, a = Ki) {
  let l = "";
  for (let f = 0; f < a.length; f++) {
    const h = a[f], m = e[h];
    if (m === void 0)
      continue;
    const p = o && (i[h] = Sl(m, Ia[h]));
    Bw(h, m) || (l += (l && " ") + Gp(h, m, p || void 0));
  }
  const c = e.pathRotation;
  return c && (l += (l && " ") + Gp("rotate", c)), o ? o(i, l) : l || "none";
}
const za = ([e, i, o, a]) => `cubic-bezier(${e}, ${i}, ${o}, ${a})`, Fp = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ za([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ za([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ za([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ za([0.33, 1.53, 0.69, 0.99])
}, jl = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
]), b3 = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/, S3 = (e) => e.some((i) => typeof i == "string" && b3.test(i)), x3 = ({ mixer: e, keyframes: i }) => e && typeof i[0] != "number" && i.some((o, a) => a && e(i[a - 1], o)), T3 = /* @__PURE__ */ new Set([
  "color",
  "backgroundColor",
  "outlineColor",
  "fill",
  "stroke",
  "borderColor",
  "borderTopColor",
  "borderRightColor",
  "borderBottomColor",
  "borderLeftColor"
]), Pw = () => !ni.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function kw(e, i) {
  const { onUpdate: o, transformTemplate: a } = e.motionValue.owner.getProps();
  return !o && !e.hasOnUpdate && (!i || !a) && e.type !== "inertia" && !x3(e);
}
function E3(e) {
  const { motionValue: i, name: o, repeatDelay: a, repeatType: l, damping: c, keyframes: f } = e, h = !!(o && jl.has(o));
  if (!h && !(o && T3.has(o)))
    return !1;
  const m = i?.owner?.current;
  return !(m instanceof HTMLElement) && !(m instanceof SVGElement) ? !1 : Pw() && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (h || S3(f)) && !a && l !== "mirror" && c !== 0 && kw(e, o === "transform");
}
const zf = /* @__PURE__ */ Ty(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), Hw = {}, qp = 50, Ym = /* @__PURE__ */ new Map(), C3 = (e, i, o) => {
  e = Math.ceil(e);
  let a = Ym.get(e);
  if (!a) {
    const l = a = /* @__PURE__ */ new Set();
    Ym.set(e, a), setTimeout(() => {
      Ym.delete(e), l.forEach((c) => c());
    }, e - i);
  }
  return a.add(o), () => a.delete(o);
}, Lx = 16, w3 = 100, jx = /* @__PURE__ */ new WeakMap(), A3 = (e, i) => {
  let o = jx.get(e);
  return o?.[0] !== i && jx.set(e, o = [i, Mo(e, i + 1, 1)]), o[1];
}, M3 = (e, i) => {
  if (/* @__PURE__ */ ly(e))
    return za(e);
  const o = typeof e == "string" && Fp[e];
  return o && o[0] !== "c" ? o : A3(pl(e), i);
}, zx = (e, i) => e - i, Iw = (e) => e.motionValue.owner, Gw = (e) => Za.get(e), Xm = ({ state: e }) => e === "idle" || e === "finished", yi = (e) => !e.scrollTimeline && (e.parent.holdTime !== null || !e.speed), Km = (e) => e.startTime + ((e.options.delay || 0) + e.totalDuration) / e.speed, mo = (e, i) => {
  const o = e.getValue(i);
  return o ? o.get() : e.latestValues?.[i];
}, Zm = (e) => {
  let i = "";
  for (const o in e)
    i += Gp(o, e[o]) + " ";
  return i || "none";
}, R3 = { canAccelerate: D3, join: L3 }, wy = (e, i, o) => (e !== "pathRotation" && We.has(e) || o && e !== "transform" && jl.has(e)) && i.owner?.current instanceof HTMLElement && Pw() && zf() ? R3 : void 0;
function D3(e) {
  const i = Iw(e);
  return (
    /**
     * A literal transform, or pathRotation, replaces or adds to the
     * transform we'd build. styleEffect builds its own as "none".
     */
    (mo(i, "transform") || "none") === "none" && !mo(i, "pathRotation") && /**
     * Layout animations write transform every frame.
     */
    !i.projection?.isProjecting() && /**
     * onUpdate, transformTemplate, inertia and custom mixers stay on
     * the main thread. Mixer is asked last, as it's user code.
     */
    kw(e, !0)
  );
}
function O3(e, i) {
  const { startTime: o, calculatedDuration: a, resolvedDuration: l, totalDuration: c, options: f } = e;
  let { speed: h } = e;
  const { keyframes: m, repeat: p, repeatType: y, repeatDelay: g, type: b, delay: x } = f, w = ii(2, qp, Math.ceil(a / Ep));
  let { ease: T, times: E } = f, O = E || py(m), N;
  if (!(l < 1 / 0) || !h || y === "mirror" || i && p || O.length !== m.length || O[0] || O[O.length - 1] !== 1 || O.some((z, k) => k && z <= O[k - 1]))
    return;
  if (b === Fi)
    T ?? (T = "easeInOut"), N = O.slice(1).map((z, k) => M3(/* @__PURE__ */ Mf(T) ? T[k] || "linear" : T, w));
  else {
    const z = parseFloat(m[0]), k = parseFloat(m[1]) - z;
    if (!(Math.abs(k) > 0))
      return;
    O = [0, 1], N = [
      Mo((W) => (parseFloat(e.sampleTime(x + W * a, !0)) - z) / k, w + 1, 1)
    ];
  }
  let _ = m, V = o + x / h, A = p ? l : c, L = p + 1;
  const M = y === "reverse", R = () => {
    O.unshift(0), _ = [_[0], ..._], N.unshift("linear");
  };
  if (i) {
    if (x) {
      const z = c / (x + c);
      O = O.map((k) => 1 - z + k * z), R();
    }
    V = A = 0, L = h = 1;
  } else if (p && g) {
    const z = a / l, k = M ? (1 - z) / 2 : 0;
    O = [...O.map((W) => k + W * z), 1], _ = [..._, _[_.length - 1]], N.push("linear"), M && (R(), V -= k * l / h), L -= 1 - z - k;
  }
  return [
    V,
    A,
    L,
    /**
     * Over a scroll timeline nothing repeats, as checked above.
     */
    p && M ? "alternate" : "normal",
    h,
    O,
    _,
    N
  ];
}
let Ea;
const N3 = (e, i) => e.length === i.length && e.every((o, a) => o === i[a]);
let $r;
const Qm = 100, _3 = (e) => {
  $r || queueMicrotask(() => {
    const i = $r;
    $r = void 0, i.forEach((o) => o());
  }), ($r || ($r = [])).push(e);
};
function L3(e) {
  const i = Iw(e.options), o = Gw(i.current) || j3(i);
  return o.tracks.add(e), o;
}
function j3(e) {
  const i = e.current, o = /* @__PURE__ */ new Set();
  let a = {}, l = [], c = [];
  const f = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Map();
  let m;
  const p = () => Rt(!0), y = (Z) => {
    clearTimeout(m), Z === void 0 || (m = setTimeout(p, Z));
  };
  let g, b, x, w = 0, T = 0, E = !1, O = !1, N, _ = !1, V = !1, A = !1, L = !1, M = !1, R = -1 / 0;
  const z = (Z) => {
    for (const nt of o)
      if (nt.name === Z)
        return !0;
  }, k = () => {
    const Z = {};
    let nt;
    for (const lt of Ki) {
      const at = mo(e, lt);
      at !== void 0 && (nt = Z[lt] = at);
    }
    f.forEach((lt) => {
      const at = mo(e, lt);
      at !== void 0 && gl(i, lt, at);
    }), nt !== void 0 && gl(i, "transform", Uw(Z, {}));
  }, W = (Z = !0) => {
    Z && k(), clearTimeout(m), N?.(), g = void 0, b && (b.onfinish = b.oncancel = null, b.cancel(), b = x = void 0, Q.isScrolling = !1, Rp(Q, !1));
  }, X = (Z) => {
    const nt = {};
    a = {}, c = [];
    for (const lt of o) {
      const { name: at } = lt;
      nt[at] = lt, We.has(at) || (c.push(at), f.add(at), yi(lt) && (a[at] = lt.sampleAt(Z)));
    }
    return l = Ki.filter((lt) => {
      const at = nt[lt];
      if (at && !yi(at))
        return !0;
      const gt = a[lt] = at ? at.sampleAt(Z) : mo(e, lt);
      return gt !== void 0 && !Bw(lt, gt);
    }), nt;
  }, G = () => {
    const Z = l.length ? { transform: [] } : {};
    for (const nt of c)
      Z[nt] = [];
    return Z;
  }, $ = (Z, nt) => {
    const lt = $2(i, Z, nt);
    return lt.oncancel = () => b === lt && B(), b || Rp(Q, !0), b = lt;
  }, rt = (Z, nt) => {
    const lt = {};
    let at, gt = !1;
    const ot = [], dt = l.concat(c), Vt = {};
    for (const At of dt) {
      const xt = Z[At];
      if (!xt || yi(xt))
        continue;
      const Gt = O3(xt, nt);
      if (!Gt)
        return;
      lt[At] = Gt;
      const { curve: Yt } = xt.options;
      Yt && !(Vt[Yt]?.[1] >= Gt[1]) && (Vt[Yt] = Gt);
    }
    for (const At in lt) {
      const xt = lt[At], Gt = Vt[Z[At].options.curve];
      if (Gt && (xt[1] = Gt[1], xt[7] = Gt[7]), at) {
        if (xt[2] !== at[2] || xt[3] !== at[3] || xt[4] !== at[4])
          return;
        gt || (gt = Math.abs(xt[0] - at[0]) > 1 || Math.abs(xt[1] - at[1]) > 1);
      }
      at || (at = xt);
    }
    if (!at)
      return null;
    let { 0: Dt, 1: wt, 2: Tt, 3: Ot, 4: bt } = at;
    const ee = Object.values(lt);
    if (gt) {
      if (Tt !== 1 || !(bt > 0))
        return;
      Dt = Math.min(...ee.map((xt) => xt[0])), wt = Math.max(...ee.map(([xt, Gt]) => (xt - Dt) * bt + Gt));
      let At = Dt;
      for (const [xt, Gt] of [...ee].sort((Yt, xe) => Yt[0] - xe[0])) {
        if (xt > At + 1)
          return;
        At = Math.max(At, xt + Gt / bt);
      }
      for (const xt of ee) {
        const Gt = (xt[0] - Dt) * bt;
        xt[5] = xt[5].map((Yt) => (Gt + Yt * xt[1]) / wt);
      }
    }
    for (const At of ee)
      for (const xt of At[5])
        ot.includes(xt) || ot.push(xt);
    if (ot.sort(zx), ee.every((At) => At[5].length === ot.length)) {
      const At = [], xt = G();
      let Gt = !0;
      for (let Yt = 0; Yt < ot.length; Yt++) {
        const xe = {};
        let ke;
        for (const ln of dt) {
          const xn = lt[ln], me = xn ? xn[6][Yt] : a[ln];
          xn && me !== xn[6][Yt + 1] && (ke && ke !== xn[7][Yt] && (Gt = !1), ke = xn[7][Yt]), xt[ln] ? xt[ln].push(me) : xe[ln] = me;
        }
        xt.transform?.push(Zm(xe)), Yt < ot.length - 1 && At.push(ke || "linear");
      }
      if (Gt)
        return [
          Dt,
          wt,
          Tt,
          Ot,
          bt,
          ot,
          xt,
          At
        ];
    }
    const fe = Tt === 1 && !nt, Zt = (At) => Dt + At * wt / bt, Se = (At, xt) => {
      const Gt = At.length - 1, Yt = At.indexOf(xt);
      return Yt >= 0 || xt > At[Gt] ? Yt >= 0 ? Yt : Gt : At.findIndex((xe) => xe > xt) - 1;
    }, ue = (At, xt) => xt >= 0 && xt < At.length - 1 && At[xt] !== At[xt + 1], Qt = ot.slice(1).map((At, xt) => {
      let Gt = "linear", Yt, xe = !0;
      for (const ke in lt) {
        const { 5: ln, 6: xn, 7: me } = lt[ke], es = Se(ln, ot[xt]);
        if (!ue(xn, es))
          continue;
        const Lo = me[es];
        ((ln[es] !== ot[xt] || ln[es + 1] !== At) && (nt || Lo !== "linear") || Yt && Yt !== Lo) && (xe = !1), Gt = Yt = Lo;
      }
      if (xe)
        return Gt;
    });
    let ce = 0;
    if (Qt.forEach((At, xt) => At === void 0 && (ce += ot[xt + 1] - ot[xt])), ce && !fe)
      return;
    const vn = Math.max(2 * Lx * bt / wt, 2 * ce / qp), Ai = [], bn = [], Sn = G(), _o = (At, xt, Gt) => {
      const Yt = {};
      for (const xe of dt) {
        let ke = a[xe];
        if (lt[xe]) {
          const { 5: ln, 6: xn } = lt[xe], me = Se(ln, ot[xt]);
          if (ke = xn[Math.max(me, 0)], ue(xn, me) && (Gt || ln[me] !== At)) {
            const es = ke;
            if (ke = Z[xe].sampleAt(Zt(At)), typeof ke != typeof es)
              return !0;
          }
        }
        Sn[xe] ? Sn[xe].push(ke) : Yt[xe] = ke;
      }
      Sn.transform?.push(Zm(Yt)), Ai.push(At);
    };
    for (let At = 0; At < ot.length; At++) {
      if (_o(ot[At], At))
        return;
      if (At < Qt.length) {
        const xt = Qt[At];
        if (xt === void 0) {
          for (let Gt = ot[At] + vn; Gt < ot[At + 1] - vn / 2; Gt += vn)
            if (bn.push("linear"), _o(Gt, At, !0))
              return;
        }
        bn.push(xt || "linear");
      }
    }
    return _ = gt, [
      Dt,
      wt,
      Tt,
      Ot,
      bt,
      Ai,
      Sn,
      bn
    ];
  }, J = (Z, nt) => {
    const lt = [nt, l + "", c + ""];
    for (const ot of l.concat(c)) {
      const dt = Z[ot];
      if (dt && !yi(dt)) {
        const { delay: Vt, velocity: Dt, times: wt, keyframes: Tt } = dt.options;
        lt.push(dt.plan, dt.startTime, dt.speed, Vt, Dt, wt + "", Tt.length, ...Tt);
      } else
        lt.push(a[ot]);
    }
    let at;
    if (Ea && N3(Ea[0], lt))
      [, at, _] = Ea;
    else {
      if (at = rt(Z), !at)
        return at;
      Ea || Lt.postRender(() => Ea = void 0), Ea = [lt, at, _];
    }
    const gt = [...at];
    return gt[6] = { ...at[6] }, gt;
  }, et = (Z, nt) => {
    let lt = 1 / 0;
    const at = [], gt = [];
    for (const wt of o) {
      if (wt.speed < 0)
        return;
      yi(wt) || (gt.push(wt), lt = Math.min(lt, Km(wt)));
    }
    if (!(lt < 1 / 0))
      return;
    const ot = lt - nt, dt = Math.max(Lx, ot / qp);
    for (let wt = nt; wt < lt; wt += dt)
      at.push(wt);
    at.push(lt);
    for (const wt of gt) {
      const { startTime: Tt, speed: Ot, resolvedDuration: bt, options: ee } = wt, { delay: fe, repeat: Zt, repeatType: Se } = ee;
      if (!Zt || Se !== "loop")
        continue;
      const ue = Tt + fe / Ot, Qt = bt / Ot;
      for (let ce = ue + Qt * Math.ceil((nt - ue) / Qt); ce < lt; ce += Qt)
        ce > nt && at.push(ce, ce + 0.01);
    }
    at.sort(zx);
    const Vt = (wt, Tt) => {
      const Ot = Z[wt];
      return Ot && !yi(Ot) ? Ot.sampleAt(Tt) : a[wt];
    }, Dt = G();
    for (const wt of at) {
      const Tt = {};
      for (const Ot of l)
        Tt[Ot] = Vt(Ot, wt);
      Dt.transform?.push(Zm(Tt));
      for (const Ot of c)
        Dt[Ot].push(Vt(Ot, wt));
    }
    return [
      nt,
      ot,
      1,
      "normal",
      1,
      at.map((wt) => (wt - nt) / ot),
      Dt
    ];
  }, tt = (Z) => {
    A = !1, h.clear();
    for (const Zt of o)
      h.set(Zt, [Zt.at(Z), Zt.speed, yi(Zt)]);
    const nt = X(Z);
    _ = !1;
    let lt = J(nt, Z);
    if (lt === void 0 && (lt = et(nt, Z)), W(!1), lt === null)
      return k(), !0;
    if (!lt)
      return;
    let [at, gt, ot, dt, Vt, Dt, wt, Tt] = lt, Ot = 0;
    if (ot === 1 && Vt > 0) {
      const Zt = Object.values(wt), Se = (ce) => Zt.map((vn) => vn[ce]) + "";
      let ue = 0, Qt = Dt.length - 1;
      for (; ue < Qt && Se(ue + 1) === Se(ue); )
        ue++;
      for (; Qt > ue && Se(Qt - 1) === Se(Qt); )
        Qt--;
      if (ue < Qt) {
        const ce = Dt[ue], vn = Dt[Qt] - ce;
        at += ce * gt / Vt, Ot = (1 - Dt[Qt]) * gt, gt *= vn, Dt = Dt.slice(ue, Qt + 1).map((bn) => (bn - ce) / vn);
        for (const bn in wt)
          wt[bn] = wt[bn].slice(ue, Qt + 1);
        Tt && (Tt = Tt.slice(ue, Qt));
        const Ai = Math.floor((at - Qm) / Qm) * Qm - Z;
        if (Ai > 0)
          return o.forEach((bn) => bn.sync()), y(g = Ai), !0;
      }
    }
    let bt = null, ee = !1;
    for (const Zt in wt) {
      const Se = wt[Zt];
      Se.some((ue) => ue !== Se[0]) ? (bt || (bt = {}))[Zt] = Se : ee = !0;
    }
    ee && k(), bt && Dt.length > 2 && (bt.offset = Dt, Tt?.some((Zt) => Zt !== "linear") && (bt.easing = Tt)), w = at - Z, T = gt * ot + Ot;
    const fe = $(bt, {
      duration: gt,
      iterations: ot,
      direction: dt,
      endDelay: Ot,
      easing: Dt.length > 2 ? "linear" : Tt?.[0] || "linear",
      fill: "both"
    });
    return Vt !== 1 && (fe.playbackRate = Vt), fe.startTime = te.now() + w, ot < 1 / 0 && (fe.onfinish = p), !0;
  }, ct = (Z) => {
    h.clear();
    const nt = rt(X(te.now()), !0);
    if (W(!1), !nt)
      return nt === null ? k() : B(!0);
    const lt = nt[6];
    lt.offset = nt[5], lt.easing = nt[7];
    const at = $(lt, { duration: 1e3, fill: "both" });
    at.timeline = Z.timeline, Z.onAttach ? Z.onAttach(at) : at.play(), x = at, Q.isScrolling = !0, uf(Q);
  }, Y = () => o.size ? !1 : (L = !0, uf(Q), Gw(i) === Q && Za.delete(i), Q.isJS || W(), !0), ut = () => {
    const Z = te.now();
    if (Q.isJS || (Q.isFinishing = !0, o.forEach((ot) => {
      if (ot.state !== "running" || ot.scrollTimeline)
        return;
      const { speed: dt } = ot;
      (dt > 0 ? Km(ot) <= Z + 1 : dt < 0 && ot.at(Z) <= 1) && (ot.complete(), a[ot.name] = mo(e, ot.name), h.has(ot) || (E = !0));
    }), Q.isFinishing = !1), O = !1, L || (o.forEach((ot) => Xm(ot) && o.delete(ot)), Y()))
      return;
    let nt = !1;
    for (const ot of o) {
      const { scrollTimeline: dt } = ot;
      if (!ot.canAccelerate || nt !== !1 && dt !== nt)
        return B(!0);
      nt = dt;
    }
    if (!nt && yy(Q))
      return B(!0);
    Q.isJS && (Q.isJS = !1, E = !0);
    const lt = E, at = M, gt = V && b;
    if (E = M = V = !1, nt)
      return ct(nt);
    if (A || (A = !!gt), !gt && (lt || A || !Hw.retime?.(o, h, b, g, w, T, y, Z, at))) {
      if (at) {
        if (Z - R < w3)
          return B();
        R = Z;
      }
      if (!tt(Z))
        return B(!0);
    } else if (g !== void 0 && !at)
      return;
    Et(Z), o.forEach((ot) => yi(ot) && ot.sync());
  }, Et = (Z) => {
    if (N?.(), !b || !_)
      return;
    let nt = 1 / 0, lt = 0;
    for (const at of o) {
      if (yi(at) || at.speed <= 0)
        continue;
      const gt = Km(at);
      gt > Z + 1 && (nt = Math.min(nt, gt)), lt = Math.max(lt, gt);
    }
    nt < lt - 1 && (N = C3(nt, Z, () => {
      const at = O;
      Rt(!1), V = !at;
    }));
  }, Rt = (Z, nt) => {
    L || (V = !1, E || (E = Z), M || (M = !!nt), O || (O = !0, ve.isProcessing ? Lt.render(ut, !1, !0) : _3(ut)));
  }, B = (Z) => {
    if (!(Q.isJS || L))
      return o.forEach((nt) => {
        nt.isAccelerated() && nt.sync(), Z || (nt.canAccelerate = !1);
      }), Q.isJS = !0, h.clear(), W(), o.forEach((nt) => Xm(nt) || nt.parent.js?.start()), o.forEach((nt) => nt.scrollTimeline && nt.observe()), !0;
  }, Q = {
    tracks: o,
    isJS: !1,
    isFinishing: !1,
    schedule: Rt,
    demote: B,
    scrollTime(Z) {
      const nt = !Q.isJS && x?.effect?.getComputedTiming().progress;
      return typeof nt == "number" ? nt * Z.iterationDuration * 1e3 : void 0;
    },
    /**
     * End the group now, rather than when it next builds, so the
     * element's transform is the caller's again as soon as its last
     * animation is stopped.
     */
    release(Z) {
      Xm(Z) && o.delete(Z), Y() || Rt(!0);
    },
    /**
     * An outside write. Rebuild once, but if it keeps happening, move
     * to the main thread.
     */
    check() {
      if (!Q.isJS) {
        for (const Z in a)
          if (mo(e, Z) !== a[Z] && !z(Z))
            return Rt(!0, !0);
      }
    }
  };
  return Za.set(i, Q), Q;
}
const z3 = (e, i, o, a, l, c, f, h, m) => {
  let p, y = 0, g;
  for (const x of e) {
    g = x;
    const w = i.get(x);
    if (!w)
      return !1;
    const [T, E, O] = w, N = x.at(h), _ = yi(x);
    if (O) {
      if (_ && (N === T || !o))
        continue;
      return !1;
    }
    const V = (N - T) / E, A = _ ? 0 : x.speed / E;
    if (p === void 0)
      p = V, y = A;
    else if (Math.abs(V - p) > 1 || A !== y)
      return !1;
  }
  if (a !== void 0) {
    if (p === void 0 || m && y)
      return !1;
    if (f(), y < 0)
      f(g.at(h) / -g.speed + 16);
    else if (y) {
      const x = (a - p) / y;
      if (x < 1)
        return !1;
      f(x);
    }
    return !0;
  }
  if (p === void 0 || !o)
    return !0;
  const b = p - l;
  return b < 0 && (m || l <= 0) || b >= c ? !1 : (y ? o.updatePlaybackRate && o.playState === "running" && Math.abs(Number(o.currentTime) - b) < 20 ? o.playbackRate !== y && o.updatePlaybackRate(y) : (o.playbackRate !== y && (o.playbackRate = y), o.startTime = h - b / y) : (o.startTime = null, o.currentTime = b), !0);
};
function Fw(e) {
  for (const i of e.tracks)
    i.isDone && (i.isDone = !1, e.numDone--, i.updateFinished());
}
function Vx(e, i, o) {
  Fw(e), e.state === "finished" && e.updateFinished(), e.currentTime = i;
  const { driver: a, playbackSpeed: l } = e;
  a ? (e.startTime === null || e.holdTime !== null || !l ? e.holdTime = i : e.startTime = a.now() - i / l, a.start(!1)) : (e.startTime = 0, e.state = "paused", e.holdTime = i, e.tick(i)), ho(e, (c, f) => {
    Bs(c, f), c.currentTime = i, e.holdTime === null && c.play();
  }), o && ul(e, !0);
}
const V3 = {
  get duration() {
    return this.numPending && df(), /* @__PURE__ */ xi(this.calculatedDuration);
  },
  get iterationDuration() {
    this.numPending && df();
    let e = 0;
    for (const { calculatedDuration: i, options: o } of this.tracks)
      e = Math.max(e, i + (o.delay || 0));
    return /* @__PURE__ */ xi(e);
  },
  play() {
    this.isStopped || (this.state === "finished" && Fw(this), this.isCancelled = !1, Ew(this), ho(this, (e, i) => {
      Bs(e, i), e.play();
    }), ul(this, !1, !0));
  },
  pause() {
    Cw(this), ho(this, (e) => ff(this, e)), ul(this);
  },
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null, this.js?.start(), ho(this, (e) => e.finish());
  },
  cancel() {
    this.isCancelling = this.isCancelled = !0, this.holdTime = null, this.startTime = 0, this.tick(0), bl(this), Sy(this, "onCancel"), Aw(this), this.isCancelling = !1, ho(this, (e) => {
      Bs(e), e.cancel();
    }, !0), Mw(this);
  },
  get time() {
    return this.isOffloaded && this.tick(te.now()), /* @__PURE__ */ xi(this.currentTime);
  },
  set time(e) {
    Vx(this, /* @__PURE__ */ Le(e), !0);
  },
  get speed() {
    return this.playbackSpeed;
  },
  set speed(e) {
    const i = this.playbackSpeed !== e && this.driver;
    i && this.updateTime(te.now()), this.playbackSpeed = e, i && Vx(this, this.currentTime), ho(this, (o) => o.playbackRate = e), ul(this);
  },
  /**
   * Follow a timeline. The work is done by what `timelineSupport` holds,
   * which the code that makes animations to attach sets, so that
   * animations that are never attached don't carry it.
   */
  attachTimeline(e) {
    return hw.attach(this, e);
  },
  follow(e) {
    this.unfollow || (this.unfollow = (this.driver?.stop(), e.observe(this)));
  }
}, B3 = {
  observe() {
    const e = this.scrollTimeline;
    this.scrollTimeline = void 0, this.canAccelerate = !1, e && this.parent.follow(e);
  },
  get duration() {
    return this.isReady || df(), /* @__PURE__ */ xi(this.calculatedDuration);
  },
  get iterationDuration() {
    return this.duration + /* @__PURE__ */ xi(this.options.delay || 0);
  },
  get time() {
    return this.parent.time;
  },
  set time(e) {
    this.parent.time = e;
  },
  play() {
    this.parent.play();
  },
  pause() {
    this.parent.pause();
  },
  cancel() {
    this.parent.cancel();
  },
  attachTimeline(e) {
    return this.parent.attachTimeline(e);
  }
}, Bx = (e, i) => {
  const o = Object.getOwnPropertyDescriptors(i);
  for (const a in o)
    o[a].enumerable = !1;
  Object.defineProperties(e, o);
};
let Ux;
const Ay = () => {
  Ux || (Ux = !0, Bx(mw.prototype, V3), Bx(fw.prototype, B3), Hw.retime = z3);
};
function qw(e, i) {
  if (e)
    return typeof e == "function" ? zf() ? Mo(e, i) : "ease-out" : /* @__PURE__ */ ly(e) ? za(e) : Array.isArray(e) ? e.map((o) => qw(o, i) || Fp.easeOut) : Fp[e];
}
function My(e) {
  return typeof e == "function" && "applyToOptions" in e;
}
const Yw = (e) => Array.from(e).sort((i, o) => i.sortNodePosition(o));
function Xw(e, i, o, a = 0, l = 1, c) {
  const f = typeof o == "function";
  if (!f && !a)
    return 0;
  const h = (c || Yw(e)).indexOf(i), m = e.size;
  return f ? o(h, m) : l === 1 ? h * a : (m - 1 - h) * a;
}
const Px = 30, kx = (e) => !isNaN(parseFloat(e)), Lc = {
  current: void 0
};
class U3 {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(i, o = {}) {
    this.canTrackVelocity = null, this.hasAnimated = !1, this.setCurrent(i), this.owner = o.owner;
  }
  setCurrent(i) {
    this.current = i, this.updatedAt = te.now(), this.canTrackVelocity === null && i !== void 0 && (this.canTrackVelocity = kx(this.current));
  }
  setPrevFrameValue(i = this.current) {
    this.prevFrameValue = i, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(i) {
    return this.on("change", i);
  }
  on(i, o) {
    var a;
    return i === "change" ? (this.addChangeSubscriber(o), () => this.removeChangeSubscriber(o)) : ((a = this.events || (this.events = {}))[i] || (a[i] = new Xa())).add(o);
  }
  /**
   * on("change"), without making a function to unsubscribe, for
   * subscribers that unsubscribe with removeChangeSubscriber().
   */
  addChangeSubscriber(i) {
    var o;
    if (!this.events?.change && !this.changeSubscriber)
      this.changeSubscriber = i;
    else {
      const l = (o = this.events || (this.events = {})).change || (o.change = new Xa());
      this.changeSubscriber && (l.add(this.changeSubscriber), this.changeSubscriber = void 0), l.add(i);
    }
  }
  removeChangeSubscriber(i) {
    this.changeSubscriber === i ? this.changeSubscriber = void 0 : this.events?.change?.remove(i), this.stopIfUnobserved();
  }
  /**
   * If we have no more change listeners by the start
   * of the next frame, stop active animations.
   */
  stopIfUnobserved() {
    Lt.read(() => {
      !this.changeSubscriber && !this.events?.change?.getSize() && this.stop();
    });
  }
  clearListeners() {
    this.changeSubscriber = void 0;
    for (const i in this.events)
      this.events[i].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(i, o) {
    this.passiveEffect = i, this.stopPassiveEffect = o;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(i) {
    this.passiveEffect ? this.passiveEffect(i, this.boundUpdateAndNotify || (this.boundUpdateAndNotify = (o) => this.updateAndNotify(o))) : this.updateAndNotify(i);
  }
  setWithVelocity(i, o, a) {
    this.set(o), this.prev = void 0, this.prevFrameValue = i, this.prevUpdatedAt = this.updatedAt - a;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(i, o = !0) {
    o && (this.updatedAt = te.now(), this.stop()), this.updateAndNotify(i), this.prev = i, this.prevUpdatedAt = this.prevFrameValue = void 0, this.stopPassiveEffect?.();
  }
  dirty() {
    const { current: i, changeSubscriber: o } = this;
    o ? o(i) : this.events?.change?.notify(i);
  }
  addDependent(i) {
    (this.dependents || (this.dependents = /* @__PURE__ */ new Set())).add(i);
  }
  removeDependent(i) {
    this.dependents?.delete(i);
  }
  updateAndNotify(i) {
    const o = te.now(), a = this.prev = this.current;
    if (this.updatedAt !== o && (this.prevFrameValue = a, this.prevUpdatedAt = this.updatedAt), this.current = i, this.updatedAt = o, this.canTrackVelocity === null && i !== void 0 && (this.canTrackVelocity = kx(i)), i !== a && (this.dirty(), this.dependents))
      for (const l of this.dependents)
        l.dirty();
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    Lc.current?.push(this);
    const i = this.animation?.liveValue?.();
    return i === void 0 ? this.current : i;
  }
  /**
   * The value as last set. Unlike get(), this doesn't read an animation
   * running on the compositor, which renders the value itself.
   */
  getCurrent() {
    return this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const i = te.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || i - this.updatedAt > Px)
      return 0;
    const o = Math.min(this.updatedAt - this.prevUpdatedAt, Px), { current: a, prevFrameValue: l } = this;
    return /* @__PURE__ */ iy(typeof a == "number" && typeof l == "number" ? a - l : parseFloat(a) - parseFloat(l), o);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   */
  start(i) {
    return new Promise((o) => this.run(i, o));
  }
  /**
   * As start(), without making a promise, for animations started
   * internally, which complete through their own controls.
   */
  run(i, o) {
    this.stop(), this.hasAnimated = !0;
    let a = !1, l;
    l = i(() => {
      a = !0, this.events?.animationComplete?.notify(), this.animation === l && (this.animation = void 0), o?.();
    }), a || (this.animation = l), this.events?.animationStart?.notify();
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    this.animation && (this.animation.stop(), this.events?.animationCancel?.notify()), this.animation = void 0;
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    this.dependents?.clear(), this.events?.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect?.();
  }
}
function rn(e, i) {
  return new U3(e, i);
}
const Hx = (e, i) => i === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && // It's animatable if we have a string
(Ei.test(e) || e === "0") && // And it contains numbers and/or colors
!e.startsWith("url("));
function P3(e) {
  const i = e[0];
  if (e.length === 1)
    return !0;
  for (let o = 0; o < e.length; o++)
    if (e[o] !== i)
      return !0;
}
function k3(e, i, o, a) {
  const l = e[0];
  if (l === null)
    return !1;
  if (i === "display" || i === "visibility")
    return !0;
  const c = e[e.length - 1], f = Hx(l, i), h = Hx(c, i);
  return !f || !h ? !1 : P3(e) || (o === "spring" || My(o)) && a;
}
const H3 = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, I3 = (e) => ({
  type: "spring",
  stiffness: 550,
  damping: e === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), G3 = {
  type: "keyframes",
  duration: 0.8
}, F3 = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, q3 = (e, { keyframes: i }) => i.length > 2 ? G3 : We.has(e) ? e.startsWith("scale") ? I3(i[1]) : H3 : F3;
function Ry(e, i) {
  if (e?.inherit && i) {
    const { inherit: o, ...a } = e;
    return { ...i, ...a };
  }
  return e;
}
function Dy(e, i) {
  const o = e?.[i] ?? e?.default ?? e;
  return o !== e ? Ry(o, e) : o;
}
const Y3 = /* @__PURE__ */ new Set([
  "when",
  "delay",
  "delayChildren",
  "staggerChildren",
  "staggerDirection",
  "repeat",
  "repeatType",
  "repeatDelay",
  "from",
  "elapsed",
  "out",
  "mixer"
]);
function X3(e) {
  for (const i in e)
    if (!Y3.has(i))
      return !0;
  return !1;
}
function Kw(e) {
  e.duration = 0, e.type = "keyframes";
}
function K3(e) {
  e.autoplay ?? (e.autoplay = !0), e.delay ?? (e.delay = 0), e.type ?? (e.type = "keyframes"), e.repeat ?? (e.repeat = 0), e.repeatDelay ?? (e.repeatDelay = 0), e.repeatType ?? (e.repeatType = "loop");
}
function Z3(e, i) {
  if (e === i)
    return !0;
  let o = 0;
  for (const a in e) {
    if (a !== "delay" && a !== "times" && !Q3(e[a], i[a]))
      return !1;
    o++;
  }
  for (const a in i)
    o--;
  return o === 0;
}
const Q3 = (e, i) => e === i || Array.isArray(e) && Array.isArray(i) && e.length === i.length && e.every((o, a) => o === i[a]);
function $3(e, i, o, a) {
  const l = {
    ease: "easeOut",
    ...i,
    name: e,
    element: a,
    hasOnUpdate: !!i.onUpdate
  };
  l.onUpdate = l.onComplete = l.velocity = void 0, X3(i) || Object.assign(l, q3(e, { keyframes: o })), l.duration && (l.duration = /* @__PURE__ */ Le(l.duration)), l.repeatDelay && (l.repeatDelay = /* @__PURE__ */ Le(l.repeatDelay));
  const c = l.type === !1 || l.duration === 0 && !l.repeatDelay, f = !!(ni.instantAnimations || ni.skipAnimations || a?.shouldSkipAnimations || i.skipAnimations);
  return (c || f) && Kw(l), l.allowFlatten = !i.type && !i.ease, K3(l), {
    transition: i,
    base: l,
    isInstant: c,
    isSkipped: f,
    isLong: o.length > 2,
    target: o[1]
  };
}
function J3(e) {
  if (!("ease" in e)) {
    const { ease: i } = e.base;
    e.ease = /* @__PURE__ */ Mf(i) ? i : pl(i);
  }
  return e.ease;
}
function W3(e, i, o, a, l) {
  const c = e.plans || (e.plans = {});
  let f = c[i];
  return (!f || !Z3(f.transition, o) || f.isLong !== a.length > 2 || f.target !== a[1] && (f.target === 0 || a[1] === 0) || f.base.element?.shouldSkipAnimations !== l?.shouldSkipAnimations) && (f = c[i] = $3(i, o, a, l)), f;
}
function Ix(e, i) {
  const { type: o, repeat: a = 0, repeatType: l, pseudoElement: c } = e;
  let { duration: f = 300 } = e;
  if (My(o))
    zf() && ({ duration: f, ease: i } = o.applyToOptions({ ...e }));
  else if (o !== Fi)
    return !1;
  const h = qw(i === "anticipate" || i === "backInOut" || i === "circInOut" ? pl(i) : i, f), m = Array.isArray(h);
  return [
    {
      duration: f,
      easing: m ? "linear" : h,
      fill: "both",
      iterations: a + 1,
      direction: l === "reverse" ? "alternate" : "normal",
      pseudoElement: c
    },
    m ? h : void 0
  ];
}
function tL(e, i) {
  const o = [...e];
  if (o[0] === null) {
    const a = i.get();
    o[0] = a ?? o[o.length - 1], a === void 0 && i.set(o[0]);
  }
  return _w(o), o;
}
function eL(e, i) {
  const { keyframes: o } = e, a = Math.abs(parseFloat(o[1]) - parseFloat(o[0])) || 100, l = [
    e.stiffness,
    e.damping,
    e.mass,
    e.duration,
    e.bounce,
    e.visualDuration,
    e.restDelta,
    e.restSpeed
  ] + "", c = l + a;
  if (!i[c]) {
    const f = _l(e, a, Ci);
    i[c] = {
      ease: f.ease,
      duration: /* @__PURE__ */ Le(f.duration),
      type: Fi,
      curve: l
    };
  }
  Object.assign(e, i[c]);
}
function nL(e, i, o, a, l) {
  const { options: c } = e, f = (m, p) => {
    const { name: y, type: g, velocity: b, delay: x } = c, w = k3(m, y, g, b);
    if (w || ((ni.instantAnimations || !x) && e.update(Df(m, c, p)), m[0] = m[m.length - 1], Kw(c), c.repeat = 0), c.finalKeyframe = p, c.keyframes = m, l && w && eL(c, l), w && !e.composition && E3(c)) {
      $C(c, Fi);
      const { plan: T } = e, E = c.type === Fi ? T.waapi ?? (T.waapi = Ix(c, T.base.ease)) : Ix(c, T.base.ease);
      if (e.isStopped || i.isStopped)
        return;
      if (E)
        try {
          return i.pool(e, o.owner.current, E);
        } catch {
        }
    }
    e.init();
  }, h = a && (a.KeyframeResolver || zw);
  if (h) {
    const m = new h(c.keyframes, f, c.name, o, a);
    e.resolver = m, m.scheduleResolve();
  } else
    f(tL(c.keyframes, o));
}
const zl = (e, i, o, a, l = {}, c, f, h, m) => (p) => {
  const y = e || {}, g = Dy(l, i) || {}, b = Array.isArray(a) ? a : [null, a], x = W3(y, i, g, b, f), { base: w } = x, T = x.isSkipped ? 0 : -((l.elapsed || 0) - /* @__PURE__ */ Le(g.delay || l.delay || 0));
  if (w.from !== void 0 && (b[0] = w.from), (x.isSkipped || x.isInstant && !T) && !m && o.get() !== void 0) {
    const z = Df(b, g);
    if (z !== void 0) {
      Lt.update(() => {
        o.set(z), g.onUpdate?.(z), p(), g.onComplete?.();
      });
      return;
    }
  }
  const E = "velocity" in g ? g.velocity : o.getVelocity(), O = c?.(i, o, h), N = y.animation || (y.animation = new mw(w.driver)), _ = N.options;
  w.autoplay === !1 && (_.autoplay = !1), _.startTime ?? (_.startTime = w.startTime);
  const V = m || w.isSync ? void 0 : f, A = {
    ...w,
    element: V,
    ease: O ? w.ease : J3(x),
    keyframes: b,
    times: g.times,
    delay: T,
    velocity: E,
    motionValue: o
  }, { type: L } = A, M = O && (L === "spring" || L === Ci) && !E && (y.springs || (y.springs = {})), R = N.add(A, o, x, p);
  return R.composition = O, nL(R, N, o, V, M), e || N.start(), R;
}, iL = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function sL(e) {
  const i = iL.exec(e);
  if (!i)
    return [,];
  const [, o, a, l] = i;
  return [`--${o ?? a}`, l];
}
function Oy(e, i, o = 1) {
  const [a, l] = sL(e);
  if (!a)
    return;
  const c = window.getComputedStyle(i).getPropertyValue(a);
  if (c) {
    const f = c.trim();
    return ty(f) ? parseFloat(f) : f;
  }
  return Nf(l) ? Oy(l, i, o + 1) : l;
}
const oL = (e, i, o, a, l, c) => zl(void 0, e, i, o, a, wy, l, !1, c), Ny = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...Ki
]);
function aL(e) {
  const i = [{}, {}];
  return e?.values.forEach((o, a) => {
    i[0][a] = o.get(), i[1][a] = o.getVelocity();
  }), i;
}
function Zw(e, i, o, a) {
  const l = (c) => typeof c == "function" ? c(o !== void 0 ? o : e.custom, ...aL(a)) : c;
  return i = l(i), typeof i == "string" && (i = e.variants && e.variants[i]), l(i);
}
function To(e, i, o) {
  return Zw(e.getProps(), i, o, e);
}
const Qw = (e, i) => i === "exit" ? e.presenceContext?.custom : void 0, rL = (e) => Array.isArray(e);
function lL(e, i, o) {
  e.hasValue(i) ? e.getValue(i).set(o) : e.addValue(i, rn(o));
}
function uL(e) {
  return rL(e) ? e[e.length - 1] || 0 : e;
}
function $w(e, i) {
  const o = To(e, i);
  let { transitionEnd: a = {}, transition: l = {}, ...c } = o || {};
  c = { ...c, ...a };
  for (const f in c) {
    const h = uL(c[f]);
    lL(e, f, h);
  }
}
const be = (e) => !!(e && e.getVelocity);
function cL(e) {
  return !!(be(e) && e.add);
}
function Yp(e, i) {
  const o = e.getValue("willChange");
  if (cL(o))
    return o.add(i);
  if (!o && ni.WillChange) {
    const a = new ni.WillChange("auto");
    e.addValue("willChange", a), a.add(i);
  }
}
const Jw = "data-framer-appear-id";
function Ww(e) {
  return e.props[Jw];
}
const fL = typeof window < "u";
function dL({ protectedKeys: e, needsAnimating: i }, o) {
  const a = o in e && !i[o];
  return i[o] = !1, a;
}
function tA(e, i, { delay: o = 0, transitionOverride: a, type: l } = {}) {
  let { transition: c, transitionEnd: f, ...h } = i;
  const m = e.getDefaultTransition();
  c = c ? Ry(c, m) : m;
  const p = c?.reduceMotion, y = c?.skipAnimations;
  a && (c = a);
  const g = [], b = {}, x = {}, w = l && e.animationState?.getState()[l], T = c?.path;
  T && (T.animateValues ? T.animateValues((E) => e.getValue(E, e.latestValues[E] ?? 0), h, c, o, g) : T.animateVisualElement?.(e, h, c, o, g));
  for (const E in h) {
    const O = e.getValue(E, e.latestValues[E] ?? null), N = h[E];
    if (N === void 0 || w && dL(w, E))
      continue;
    const _ = {
      delay: o,
      ...Dy(w?.out[E] || c, E)
    };
    y && (_.skipAnimations = !0);
    const V = O.get();
    if (V !== void 0 && !O.isAnimating() && !Array.isArray(N) && N === V && !_.velocity) {
      Lt.update(() => O.set(N));
      continue;
    }
    let A = !1;
    if (fL && window.MotionHandoffAnimation) {
      const R = Ww(e);
      if (R) {
        const z = window.MotionHandoffAnimation(R, E, Lt);
        z !== null && (_.startTime = z, A = !0);
      }
    }
    Yp(e, E);
    const L = p ?? e.shouldReduceMotion;
    O.run(zl(A ? x : b, E, O, N, L && Ny.has(E) ? { type: !1 } : _, wy, e, !1, A));
    const M = O.animation;
    M && g.push(M);
  }
  if (b.animation?.start(), x.animation?.start(), f) {
    const E = () => Lt.update(() => $w(e, f));
    g.length ? Promise.all(g).then(E) : E();
  }
  return g;
}
function Xp(e, i, o = {}) {
  const a = To(e, i, Qw(e, o.type)), l = o.transitionOverride || (a?.transition ?? (e.getDefaultTransition() || {})), c = () => Promise.all(a ? tA(e, a, o) : []), f = (m = 0) => {
    const { variantChildren: p } = e, { delayChildren: y = 0, staggerChildren: g, staggerDirection: b } = l, x = [], w = p && (typeof y == "function" || g) && Yw(p);
    return p?.forEach((T) => {
      T.notify("AnimationStart", i), x.push(Xp(T, i, {
        ...o,
        delay: m + (typeof y == "function" ? 0 : y) + Xw(p, T, y, g, b, w || void 0)
      }).then(() => T.notify("AnimationComplete", i)));
    }), Promise.all(x);
  }, { when: h } = l;
  return h ? h === "beforeChildren" ? c().then(() => f()) : f().then(c) : Promise.all([c(), f(o.delay)]);
}
function Gx(e, i, o = {}) {
  return e.notify("AnimationStart", i), (Array.isArray(i) ? Promise.all(i.map((l) => Xp(e, l, o))) : typeof i == "string" ? Xp(e, i, o) : Promise.all(tA(e, To(e, i, o.custom), o))).then(() => {
    e.notify("AnimationComplete", i);
  });
}
const hL = {
  test: (e) => e === "auto",
  parse: (e) => e
}, mL = (e) => (i) => i.test(e), pL = [IC, yt, Ti, Gi, v_, y_, hL], Fx = (e) => pL.find(mL(e));
function gL(e) {
  return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || ny(e) : !0;
}
const yL = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function vL(e, i, o) {
  let a = 0, l;
  for (; a < e.length && !l; ) {
    const c = e[a];
    typeof c == "string" && !yL.has(c) && KC(c) && (l = e[a]), a++;
  }
  if (l && o)
    for (const c of i)
      e[c] !== l && (e[c] = Cy(o, l));
}
class eA extends zw {
  /**
   * Passes isAsync to the base constructor rather than setting it as a
   * class field, which would compile to a constructor that spreads
   * `arguments` into super(). That spread is slow in the interpreter,
   * and animate() constructs one resolver per value.
   */
  constructor(i, o, a, l, c) {
    super(i, o, a, l, c, !0);
  }
  /**
   * Keyframes that don't need reading from the DOM, or measuring,
   * resolve straight away rather than in the frame loop's batched read.
   */
  scheduleResolve() {
    if (this.canReadNow() && (this.readKeyframes(), !this.needsMeasurement))
      return this.complete();
    super.scheduleResolve();
  }
  canReadNow() {
    const { unresolvedKeyframes: i, element: o, motionValue: a } = this, l = i[0] ?? a?.get();
    if (!o?.current || l === void 0)
      return !1;
    for (let c = 0; c < i.length; c++)
      if (Pm(c ? i[c] : l))
        return !1;
    return !0;
  }
  readKeyframes() {
    const { unresolvedKeyframes: i, element: o, name: a } = this;
    if (!o?.current)
      return;
    super.readKeyframes();
    for (let y = 0; y < i.length; y++) {
      let g = i[y];
      if (typeof g == "string" && (g = g.trim(), Nf(g))) {
        const b = Oy(g, o.current);
        b !== void 0 && (i[y] = b), y === i.length - 1 && (this.finalKeyframe = g);
      }
    }
    if (this.resolveNoneKeyframes(), !Ny.has(a) || i.length !== 2)
      return;
    const [l, c] = i;
    if (typeof l == "number" && typeof c == "number")
      return;
    const f = Fx(l), h = Fx(c), m = Pm(l), p = Pm(c);
    if (m !== p && qm[a]) {
      this.needsMeasurement = !0;
      return;
    }
    if (f !== h)
      if (Mx(f) && Mx(h))
        for (let y = 0; y < i.length; y++) {
          const g = i[y];
          typeof g == "string" && (i[y] = parseFloat(g));
        }
      else qm[a] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: i, name: o } = this, a = [];
    for (let l = 0; l < i.length; l++)
      (i[l] === null || gL(i[l])) && a.push(l);
    a.length && vL(i, a, o);
  }
  measure() {
    const { element: i, name: o } = this;
    return qm[o](window.getComputedStyle(i.current), () => i.measureViewportBox());
  }
  measureInitialState() {
    const { element: i, unresolvedKeyframes: o, name: a } = this;
    if (!i?.current)
      return;
    a === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = this.measure(), o[0] = this.measuredOrigin;
    const l = o[o.length - 1];
    l !== void 0 && this.motionValue?.jump(l, !1);
  }
  measureEndState() {
    const { element: i, unresolvedKeyframes: o } = this;
    if (!i?.current)
      return;
    this.motionValue?.jump(this.measuredOrigin, !1);
    const a = o.length - 1, l = o[a];
    o[a] = this.measure(), l !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = l), this.resolveNoneKeyframes();
  }
}
function bL(e, i) {
  const o = e[e.length - 1];
  for (let a = 1; a <= i; a++) {
    const l = /* @__PURE__ */ Vs(0, i, a);
    e.push(ae(o, 1, l));
  }
}
function SL(e, i, o) {
  const { factory: a, keyframes: l, times: c, ease: f, duration: h } = o, m = /* @__PURE__ */ Le(h), p = (E) => E && zf() ? Mo(E, m) : "ease-out", y = Array.isArray(f), g = y ? f.map(p) : p(f), b = {
    [i]: l,
    offset: c
  };
  y && (b.easing = g);
  const x = jC(e, b, {
    duration: m,
    easing: y ? "linear" : g,
    fill: "both"
  });
  x.onfinish = () => {
    gl(e, i, l[l.length - 1]), x.cancel();
  };
  const w = {
    attachTimeline({ timeline: E, onAttach: O, observe: N }) {
      return x.onfinish = null, E && jf() ? (x.timeline = E, O?.(x), De) : N(w);
    },
    pause: () => x.pause(),
    set time(E) {
      x.currentTime = /* @__PURE__ */ Le(E);
    },
    iterationDuration: h,
    cancel() {
      x.onfinish = null;
      try {
        x.cancel();
      } catch {
      }
    }
  };
  ew(w, {
    element: e,
    name: i,
    keyframes: l,
    times: c,
    ease: f,
    duration: m
  });
  const T = a(w);
  return () => {
    T(), w.cancel();
  };
}
const _y = [];
function xL(e) {
  nA(e), _y.unshift(e);
}
function nA(e) {
  Ya(_y, e);
}
function TL(e) {
  return _y.find((i) => i.test(e));
}
function iA(e, i, o = {}, a, l) {
  Ay();
  const c = [], { velocity: f, path: h } = o, m = l || {}, p = o.reduceMotion ?? a?.shouldReduceMotion;
  h?.animateValues && a && (i = { ...i }, h.animateValues(e, i, o, 0, c));
  let y = !1;
  const g = a?.current instanceof HTMLElement;
  if (g)
    for (const x in i)
      y || (y = We.has(x));
  for (const x in i) {
    if (x === "transition" || x === "transitionEnd")
      continue;
    const w = i[x];
    if (w === void 0)
      continue;
    const T = e(x), E = T.get();
    if (E !== void 0 && !T.isAnimating() && !Array.isArray(w) && w === E && !f) {
      Lt.update(() => T.set(w));
      continue;
    }
    T.run(zl(m, x, T, w, p && Ny.has(x) ? { type: !1 } : o, wy, a, y)), T.animation && c.push(T.animation), g && !(We.has(x) || jl.has(x) || x.startsWith("origin") || x.startsWith("transition")) && cw(a.current, T);
  }
  l || m.animation?.start();
  const { transitionEnd: b } = i;
  if (b) {
    const x = () => Lt.update(() => {
      for (const w in b)
        e(w).set(b[w]);
    });
    c.length ? Promise.all(c).then(x) : x();
  }
  return c;
}
function EL(e, i, o, a, l) {
  return iA((c) => {
    let f = e.getValue(c);
    if (!f) {
      const h = i[c], m = wL(h) ?? e.readValue(c, h);
      f = e.getValue(c, m);
    }
    return f;
  }, i, o, a, l);
}
const CL = (e, i, o, a, l, c) => EL(e.node(i), o, a, l, c);
function wL(e) {
  const i = Array.isArray(e) ? e[0] : void 0;
  return i === null ? void 0 : i;
}
const Vf = /* @__PURE__ */ new WeakMap();
function Ga(e) {
  return ey(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
function Wa(e) {
  return ey(e) && "ownerSVGElement" in e;
}
const Si = {};
function $a(e) {
  return Si.current?.add(e), e;
}
const Bf = (e) => Si.current ? Si.current.bind(e) : e;
function Ly(e, i, o) {
  if (e == null)
    return [];
  if (e instanceof EventTarget)
    return [e];
  if (typeof e == "string") {
    const a = i ? i.current : Si.current?.root || document, l = o?.[e] ?? a.querySelectorAll(e);
    return l ? Array.from(l) : [];
  }
  return Array.from(e).filter((a) => a != null);
}
const qx = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), Va = () => ({
  x: qx(),
  y: qx()
}), Yx = () => ({ min: 0, max: 0 }), Re = () => ({
  x: Yx(),
  y: Yx()
}), AL = {}, Xx = /* @__PURE__ */ new Map();
function ML(e) {
  let i = Xx.get(e);
  if (!i) {
    const o = {
      nodes: [],
      flush: () => {
        const { nodes: a } = o;
        o.nodes = [];
        for (let l = 0; l < a.length; l++)
          a[l].flush();
        o.nodes.length && e(o.flush);
      }
    };
    Xx.set(e, i = o);
  }
  return i;
}
class sA {
  /**
   * @param step - The frameloop step writes are scheduled in. Defaults
   * to `frame.render`. Nodes that feed a render loop running in
   * `frame.render` (GPU scenes) should write in `frame.preRender`.
   * @param isSync - During a frame, write each change as it's made
   * rather than in `step`, for subjects a write can't make the browser
   * lay out, like plain objects and 3D scenes. Outside a frame, changes
   * still wait for `step`.
   */
  constructor(i = Lt.render, o) {
    this.step = i, this.isSync = o, this.current = null, this.latestValues = {}, this.values = /* @__PURE__ */ new Map(), this.bindings = {}, this.pending = [], this.numPending = 0, this.batch = ML(i);
  }
  /**
   * Bind `value` to `name`, writing it with `render` whenever it changes.
   *
   * @param render - Writes to the subject. Reads `latestValues`, or the
   * motion value itself. Keys that write the same thing pass the same
   * function, marked `shared`.
   */
  set(i, o, a) {
    this.unbind(i);
    const { latestValues: l, isSync: c, onChange: f } = this, h = {
      render: a,
      value: o,
      onChange: void 0
    };
    if (this.bindings[i] = h, o) {
      this.values.set(i, o);
      const m = o.get();
      m !== void 0 && (l[i] = m, a && !this.isSilent && this.schedule(a)), o.addChangeSubscriber(h.onChange = (p) => {
        c && ve.isProcessing ? a?.(p) : (l[i] = p, f?.call(this, i), a && this.schedule(a));
      });
    } else a && this.schedule(a);
    return () => {
      this.bindings[i] === h && (this.unbind(i), this.values.delete(i));
    };
  }
  unbind(i) {
    const o = this.bindings[i];
    if (!o)
      return;
    const { render: a } = o;
    if (this.stop(o), a)
      if (a.shared)
        this.schedule(a);
      else {
        const { pending: l } = this;
        for (let c = 0; c < this.numPending; c++)
          l[c] === a && (l[c] = l[--this.numPending]);
      }
    this.bindings[i] = void 0;
  }
  /**
   * Stop a binding listening to its value.
   */
  stop({ value: i, onChange: o, stop: a }) {
    o && i.removeChangeSubscriber(o), a?.();
  }
  /**
   * Bind a key to the subject, with the motion value it has, if any.
   */
  bindValue(i, o) {
    this.bind ? this.bind(this.current, this, i, o) : this.set(i, o);
  }
  /**
   * Add a motion value and bind it to the subject, if there is one.
   * A value that starts undefined (it's read from the subject when it
   * animates) leaves the key's latest value in place.
   */
  addValue(i, o) {
    if (o === this.values.get(i))
      return;
    if (this.current)
      return this.bindValue(i, o);
    this.unbind(i), this.values.set(i, o);
    const a = o.get();
    a !== void 0 && (this.latestValues[i] = a);
  }
  /**
   * Remove a motion value and what binds it to the subject.
   */
  removeValue(i) {
    this.unbind(i), this.values.delete(i), delete this.latestValues[i];
  }
  getValue(i, o) {
    let a = this.values.get(i);
    return !a && o !== void 0 && (a = rn(o ?? this.getDefaultValue?.(i), {
      owner: this
    }), this.addValue(i, a)), a;
  }
  /**
   * The current value of a key, read from the subject if the node has
   * never been given one.
   */
  readValue(i, o) {
    return this.latestValues[i] ?? (this.current && this.read?.(this.current, i, o));
  }
  queue(i) {
    const { pending: o, numPending: a } = this;
    for (let l = 0; l < a; l++)
      if (o[l] === i)
        return;
    o[this.numPending++] = i;
  }
  /**
   * Have the node flushed in its step. `immediate`, so a flush asked
   * for by something else in the same step runs in this frame.
   */
  requestFlush() {
    if (this.isScheduled)
      return;
    this.isScheduled = !0;
    const { batch: i } = this;
    i.nodes.length || this.step(i.flush, !1, !0), i.nodes.push(this);
  }
  schedule(i) {
    this.requestFlush(), this.queue(i);
  }
  /**
   * Run the pending writes. Resetting the count first means a write
   * scheduled while flushing lands in the next frame, as with the
   * frameloop itself.
   */
  flush() {
    this.isScheduled = !1, this.isAllPending && (this.isAllPending = !1, this.queueAll());
    const { pending: i, numPending: o } = this;
    this.numPending = 0;
    for (let a = 0; a < o; a++)
      i[a]();
  }
  /**
   * Queue every key that has a value, or with `test`, those it passes.
   * One that hasn't been read from the subject yet has nothing to
   * write, and writing first could change what is read.
   */
  queueAll(i) {
    const { bindings: o, latestValues: a } = this;
    for (const l in o) {
      const c = o[l]?.render;
      c && a[l] !== void 0 && (!i || i(l)) && this.queue(c);
    }
  }
  /**
   * Write every key now, e.g. so the subject can be measured.
   */
  render() {
    this.current && (this.isAllPending = !0, this.flush());
  }
  measureViewportBox() {
    return Re();
  }
  getProps() {
    return AL;
  }
}
function jy(e, { step: i, sync: o, nodes: a, ...l } = {}) {
  const c = /* @__PURE__ */ new WeakMap(), f = (p) => {
    const y = a?.get(p);
    return y?.bind === e ? y : c.get(p);
  }, h = (p) => {
    let y = f(p);
    return y || (y = new sA(i, o), y.current = p, y.bind = e, y.read = l.read, (a && !a.has(p) ? a : c).set(p, y)), y;
  };
  return Object.assign((p, y) => {
    const g = h(p), b = [];
    for (const x in y)
      b.push(e(p, g, x, y[x]));
    return () => {
      for (const x of b)
        x();
    };
  }, l, {
    get: (p, y) => f(p)?.getValue(y),
    flush: (p) => f(p)?.flush(),
    state: f,
    node: h
  });
}
const zy = (e, i, o) => {
  const a = e.shared || (e.shared = {});
  return a[i] || (a[i] = Object.assign(o(), { shared: !0 }));
}, RL = /^(c[xy]|r[xy]?)$/, jc = (e, i) => Sl(e.latestValues[i], Ia[i] || (RL.test(i) ? yt : void 0)), DL = {}, Vy = (e, i, o) => {
  const a = zy(i, "transform", () => {
    const f = [], h = (b) => i.values?.get(b)?.isAnimating(), m = i.scheduleRender ? void 0 : f, { style: p } = e, y = e.ownerSVGElement !== void 0 && e.tagName !== "svg", g = () => {
      Za.get(e)?.check();
      const { latestValues: b } = i;
      if (b.transform)
        return;
      const { transformTemplate: x } = i.getProps(), w = Uw(b, x ? {} : DL, x, m), T = w === "none" && p.transform && p.transform !== "none" && f.some(h);
      p.transform = T ? "translateX(0px)" : w, T && i.schedule?.(g), y && (p.transformOrigin || (p.transformOrigin = "50% 50%"), p.transformBox || (p.transformBox = b.transformBox || i.getProps().style?.transformBox || "fill-box"));
    };
    return Object.assign(g, { keys: f });
  }), { keys: l } = a, c = o ? Ki.indexOf(o) : -1;
  if (c >= 0 && !l.includes(o)) {
    let f = l.length;
    for (; f && Ki.indexOf(l[f - 1]) > c; )
      f--;
    l.splice(f, 0, o);
  }
  return a;
}, Uf = (e, i, o) => We.has(o) ? Vy(e, i, o) : o.startsWith("origin") ? zy(i, "origin", () => () => {
  e.style.transformOrigin = `${jc(i, "originX") ?? "50%"} ${jc(i, "originY") ?? "50%"} ${jc(i, "originZ") ?? 0}`;
}) : OL(e, i, o), OL = (e, i, o) => {
  const a = jl.has(o);
  return () => {
    if (!a) {
      const l = i.values?.get(o);
      l?.isAnimating() && nw.mark?.(e, l);
    }
    gl(e, o, jc(i, o));
  };
}, oA = (e, i, o, a) => i.set(o, a, Uf(e, i, o)), NL = (e) => Ga(e) || Wa(e), aA = (e, i) => {
  if (We.has(i))
    return Nw(e, i);
  const o = getComputedStyle(e), a = Rf(i) ? o.getPropertyValue(i) : o[i];
  return typeof a == "string" && a.trim() || 0;
}, Kx = /* @__PURE__ */ jy(oA, {
  nodes: Vf
});
function Kp(e) {
  return e.replace(/([A-Z])/g, (i) => `-${i.toLowerCase()}`);
}
const rA = [
  "transform",
  "opacity",
  "clipPath",
  "filter",
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function _L(e, i) {
  if (!(i in e))
    return !1;
  const o = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), i) || Object.getOwnPropertyDescriptor(e, i);
  return o && typeof o.set == "function";
}
const Zx = (e, { latestValues: i }, o, a = o) => {
  const l = _L(e, a);
  !l && (a.startsWith("data") || a.startsWith("aria")) && (a = Kp(a));
  const c = Ia[o] || Ia[a];
  return l ? () => {
    e[a] = Sl(i[o], Ia[o]);
  } : () => {
    const f = Sl(i[o], c);
    f == null ? e.removeAttribute(a) : e.setAttribute(a, String(f));
  };
}, LL = (e) => We.has(e) || e.startsWith("origin") || Rf(e), lA = (e, i, o) => {
  const { latestValues: a } = i;
  return o.startsWith("path") && !We.has(o) ? o === "pathOffset" ? () => {
    e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dashoffset", `${-a.pathOffset}`);
  } : zy(i, "dash", () => () => {
    const { pathLength: l = 1, pathSpacing: c } = a;
    e.setAttribute("pathLength", "1"), e.setAttribute("stroke-dasharray", `${l} ${c ?? 1 - Number(l)}`);
  }) : o.startsWith("attr") ? Zx(e, i, o, fA(o)) : o === "d" ? () => {
    const l = a.d?.replace(/path\(|["')]/g, "");
    l === void 0 ? e.removeAttribute(o) : e.setAttribute(o, l);
  } : (LL(o) || o in e.style && !(o === "offset" && e.tagName === "stop") ? Uf : Zx)(e, i, o);
}, uA = (e, i, o, a) => i.set(o, a, lA(e, i, o)), cA = (e, i) => We.has(i) ? Ia[i]?.default || 0 : Rf(i) || rA.includes(i) ? aA(e, i) || e.getAttribute(Kp(i)) || 0 : (i = fA(i), e.getAttribute(Kp(i)) ?? e.getAttribute(i) ?? void 0), Qx = /* @__PURE__ */ jy(uA, {
  nodes: Vf
});
function fA(e) {
  return e.replace(/^attr([A-Z])/, (i, o) => o.toLowerCase());
}
function dA({ top: e, left: i, right: o, bottom: a }) {
  return {
    x: { min: i, max: o },
    y: { min: e, max: a }
  };
}
function jL({ x: e, y: i }) {
  return { top: i.min, right: e.max, bottom: i.max, left: e.min };
}
function zL(e, i) {
  if (!i)
    return e;
  const o = i({ x: e.left, y: e.top }), a = i({ x: e.right, y: e.bottom });
  return {
    top: o.y,
    left: o.x,
    bottom: a.y,
    right: a.x
  };
}
function By(e, i) {
  return dA(zL(e.getBoundingClientRect(), i));
}
const VL = () => (Object.assign(Kx, {
  test: NL,
  read: aA
}), Object.assign(Qx, { test: Wa, read: cA }), [Kx, Qx]), BL = /* @__PURE__ */ VL();
function UL() {
  return By(this.current);
}
function PL(e) {
  const i = BL[Wa(e) ? 1 : 0], o = Vf.get(e) || i.node(e);
  return o.KeyframeResolver || (o.KeyframeResolver = eA, o.measureViewportBox = UL, o.read || (o.read = i.read)), o;
}
function kL(e, i, o, a = PL(e), l) {
  return Si.current?.track(e), iA((c) => a.getValue(c, null), i, o, a, l);
}
const HL = /* @__PURE__ */ jy((e, i, o, a) => i.set(o, a, (l = a.get()) => {
  e[o] = l;
}), {
  test: (e) => ey(e),
  read: (e, i) => {
    const o = e[i];
    return typeof o == "string" || typeof o == "number" ? o : void 0;
  },
  sync: !0
}), hA = /* @__PURE__ */ kC(queueMicrotask, !1), Us = hA.schedule, mA = hA.cancel;
function IL() {
  const e = te.now();
  ve.delta = ii(0, 1e3 / 60, e - ve.timestamp), ve.timestamp = e, ve.isProcessing = !0, Um.update.process(ve), Um.preRender.process(ve), Um.render.process(ve), ve.isProcessing = !1;
}
const yo = {};
function GL(e, i) {
  const o = te.now();
  e = Bf(e);
  const a = ({ timestamp: l }) => {
    const c = l - o;
    c >= i && ($e(a), e(c - i));
  };
  return Lt.setup(a, !0), $a(() => $e(a));
}
function FL(e) {
  return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
function qL(e) {
  return Wa(e) && e.tagName === "svg";
}
function zc(e) {
  return be(e) ? e.get() : e;
}
const Zp = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
], Ba = (e) => typeof e == "number" ? e : parseFloat(e);
function $m(e) {
  return e === void 0 || e === 1;
}
function Vc({ scale: e, scaleX: i, scaleY: o }) {
  return !$m(e) || !$m(i) || !$m(o);
}
const xl = [
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skewX",
  "skewY"
];
function Ns(e) {
  return Vc(e) || Qp(e) || pA(e);
}
function pA(e) {
  return e.z || e.rotate || e.rotateX || e.rotateY || e.rotateZ || e.skewX || e.skewY;
}
function Qp(e) {
  return $x(e.x) || $x(e.y);
}
function $x(e) {
  return e && e !== "0%";
}
const Jx = (e) => typeof e == "number" || yt.test(e);
function YL(e, i, o, a, l, c) {
  l ? (e.opacity = ae(0, o.opacity ?? 1, XL(a)), e.opacityExit = ae(i.opacity ?? 1, 0, KL(a))) : c && (e.opacity = ae(i.opacity ?? 1, o.opacity ?? 1, a));
  for (let f = 0; f < Zp.length; f++) {
    const h = Zp[f];
    let m = Wx(i, h), p = Wx(o, h);
    if (m === void 0 && p === void 0)
      continue;
    m || (m = 0), p || (p = 0), m === 0 || p === 0 || Jx(m) === Jx(p) ? (e[h] = Math.max(ae(Ba(m), Ba(p), a), 0), (Ti.test(p) || Ti.test(m)) && (e[h] += "%")) : e[h] = p;
  }
  for (let f = 0; f < xl.length; f++) {
    const h = xl[f];
    (i[h] || o[h]) && (e[h] = ae(i[h] || 0, o[h] || 0, a));
  }
}
function Wx(e, i) {
  return e[i] !== void 0 ? e[i] : e.borderRadius;
}
const XL = /* @__PURE__ */ gA(0, 0.5, _C), KL = /* @__PURE__ */ gA(0.5, 0.95, De);
function gA(e, i, o) {
  return (a) => a < e ? 0 : a > i ? 1 : o(/* @__PURE__ */ Vs(e, i, a));
}
const ZL = (e, i, { x: o, y: a }) => {
  const l = e * e + i * i;
  return l < 1 ? 0 : -1e3 * (o * e + a * i) / l;
}, QL = (e, i = 300) => {
  const o = ii(0.25, 2, i / 300), { stiffness: a, damping: l } = PC({
    ...e,
    duration: e.duration && /* @__PURE__ */ Le(e.duration)
  });
  return { ...e, stiffness: a, damping: l * Math.sqrt(o), mass: o };
};
function $p(e, i) {
  e.min = i.min, e.max = i.max;
}
function $n(e, i) {
  $p(e.x, i.x), $p(e.y, i.y);
}
function tT(e, i) {
  e.translate = i.translate, e.scale = i.scale, e.originPoint = i.originPoint, e.origin = i.origin;
}
function hf(e, i, o) {
  const a = e - o, l = i * a;
  return o + l;
}
function eT(e, i, o, a, l) {
  return l !== void 0 && (e = hf(e, l, a)), hf(e, o, a) + i;
}
function Jp(e, i = 0, o = 1, a, l) {
  e.min = eT(e.min, i, o, a, l), e.max = eT(e.max, i, o, a, l);
}
function yA(e, { x: i, y: o }) {
  Jp(e.x, i.translate, i.scale, i.originPoint), Jp(e.y, o.translate, o.scale, o.originPoint);
}
const nT = 0.999999999999, iT = 1.0000000000001;
function $L(e, i, o, a = !1) {
  const l = o.length;
  if (!l)
    return;
  i.x = i.y = 1;
  let c, f;
  for (let h = 0; h < l; h++)
    c = o[h], f = c.projectionDelta, c.options.visualElement?.props.style?.display !== "contents" && (a === !0 && c.options.layoutScroll && c.scroll && c !== c.root && (ti(e.x, -c.scroll.offset.x), ti(e.y, -c.scroll.offset.y)), f && (i.x *= f.x.scale, i.y *= f.y.scale, yA(e, f)), a && (a.path?.[h] || a) !== c && Ns(c.latestValues) && Bc(e, c.latestValues, c.layout?.layoutBox));
  i.x < iT && i.x > nT && (i.x = 1), i.y < iT && i.y > nT && (i.y = 1);
}
function ti(e, i) {
  e.min += i, e.max += i;
}
function sT(e, i, o, a, l = 0.5) {
  const c = ae(e.min, e.max, l);
  Jp(e, i, o, c, a);
}
function oT(e, i) {
  return typeof e == "string" ? parseFloat(e) / 100 * (i.max - i.min) : e;
}
function Bc(e, i, o) {
  const a = o ?? e;
  sT(e.x, oT(i.x, a.x), i.scaleX, i.scale, i.originX), sT(e.y, oT(i.y, a.y), i.scaleY, i.scale, i.originY);
}
const vA = 1e-4, JL = 1 - vA, WL = 1 + vA, bA = 0.01, tj = 0 - bA, ej = 0 + bA;
function Je(e) {
  return e.max - e.min;
}
function nj(e, i, o) {
  return Math.abs(e - i) <= o;
}
function aT(e, i, o, a = 0.5) {
  e.origin = a, e.originPoint = ae(i.min, i.max, e.origin), e.scale = Je(o) / Je(i), e.translate = ae(o.min, o.max, e.origin) - e.originPoint, (e.scale >= JL && e.scale <= WL || isNaN(e.scale)) && (e.scale = 1), (e.translate >= tj && e.translate <= ej || isNaN(e.translate)) && (e.translate = 0);
}
function mf(e, i, o, a) {
  aT(e.x, i.x, o.x, a?.originX), aT(e.y, i.y, o.y, a?.originY);
}
function rT(e, i, o, a = 0) {
  const l = a ? ae(o.min, o.max, a) : o.min;
  e.min = l + i.min, e.max = e.min + Je(i);
}
function ij(e, i, o, a) {
  rT(e.x, i.x, o.x, a?.x), rT(e.y, i.y, o.y, a?.y);
}
function lT(e, i, o, a = 0) {
  const l = a ? ae(o.min, o.max, a) : o.min;
  e.min = i.min - l, e.max = e.min + Je(i);
}
function pf(e, i, o, a) {
  lT(e.x, i.x, o.x, a?.x), lT(e.y, i.y, o.y, a?.y);
}
function uT(e, i, o, a, l) {
  return e -= i, e = hf(e, 1 / o, a), l !== void 0 && (e = hf(e, 1 / l, a)), e;
}
function sj(e, i = 0, o = 1, a = 0.5, l, c = e, f = e) {
  if (Ti.test(i) && (i = parseFloat(i), i = ae(f.min, f.max, i / 100) - f.min), typeof i != "number")
    return;
  let h = ae(c.min, c.max, a);
  e === c && (h -= i), e.min = uT(e.min, i, o, h, l), e.max = uT(e.max, i, o, h, l);
}
function cT(e, i, [o, a, l], c, f) {
  sj(e, i[o], i[a], i[l], i.scale, c, f);
}
const oj = ["x", "scaleX", "originX"], aj = ["y", "scaleY", "originY"];
function fT(e, i, o, a) {
  cT(e.x, i, oj, o?.x, a?.x), cT(e.y, i, aj, o?.y, a?.y);
}
const dT = (e) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e);
let pc;
function hT(e, i) {
  e.min = i(e.min), e.max = i(e.max);
}
function SA(e) {
  pc ?? (pc = dT("applewebkit/") && !dT("chrome/") ? Math.round : De), hT(e.x, pc), hT(e.y, pc);
}
function mT(e) {
  return e.translate === 0 && e.scale === 1;
}
function Uy(e) {
  return mT(e.x) && mT(e.y);
}
function pT(e, i) {
  return e.min === i.min && e.max === i.max;
}
function rj(e, i) {
  return pT(e.x, i.x) && pT(e.y, i.y);
}
function gT(e, i) {
  return Math.round(e.min) === Math.round(i.min) && Math.round(e.max) === Math.round(i.max);
}
function xA(e, i) {
  return gT(e.x, i.x) && gT(e.y, i.y);
}
function yT(e) {
  return Je(e.x) / Je(e.y);
}
function vT(e, i) {
  return e.translate === i.translate && e.scale === i.scale && e.originPoint === i.originPoint;
}
class lj {
  constructor() {
    this.members = [];
  }
  add(i) {
    DC(this.members, i);
    for (let o = this.members.length - 1; o >= 0; o--) {
      const a = this.members[o];
      if (a === i || a === this.lead || a === this.prevLead)
        continue;
      const l = a.instance;
      (!l || l.isConnected === !1) && !a.snapshot && (Ya(this.members, a), a.unmount());
    }
    i.scheduleRender();
  }
  remove(i) {
    if (Ya(this.members, i), i === this.prevLead && (this.prevLead = void 0), i === this.lead) {
      const o = this.members[this.members.length - 1];
      o && this.promote(o);
    }
  }
  relegate(i) {
    for (let o = this.members.indexOf(i) - 1; o >= 0; o--) {
      const a = this.members[o];
      if (a.isPresent !== !1 && a.instance?.isConnected !== !1)
        return this.promote(a), !0;
    }
    return !1;
  }
  promote(i, o) {
    const a = this.lead;
    if (i !== a && (this.prevLead = a, this.lead = i, i.show(), a)) {
      a.updateSnapshot(), i.scheduleRender();
      const { layoutDependency: l } = a.options, { layoutDependency: c } = i.options;
      (l === void 0 || l !== c) && (i.resumeFrom = a, o && (a.preserveOpacity = !0), a.snapshot && (i.snapshot = a.snapshot, i.snapshot.latestValues = a.animationValues || a.latestValues), i.root?.isUpdating && (i.isLayoutDirty = !0)), i.options.crossfade === !1 && a.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((i) => {
      i.options.onExitComplete?.(), i.resumingFrom?.options.onExitComplete?.();
    });
  }
  scheduleRender() {
    this.members.forEach((i) => i.instance && i.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    this.lead?.snapshot && (this.lead.snapshot = void 0);
  }
}
function bT(e, i) {
  return i.max === i.min ? 0 : e / (i.max - i.min) * 100;
}
const Jr = {
  correct: (e, i) => {
    if (!i.target)
      return e;
    if (typeof e == "string")
      if (yt.test(e))
        e = parseFloat(e);
      else
        return e;
    const o = bT(e, i.target.x), a = bT(e, i.target.y);
    return `${o}% ${a}%`;
  }
};
let ST, Jm, xT;
const uj = {
  correct: (e, { treeScale: i, projectionDelta: o }) => {
    if (e !== ST) {
      const p = Ka(e);
      ST = e, Jm = p.values, xT = _f(p);
    }
    if (Jm.length > 5)
      return e;
    const a = Jm.slice(), l = xT, c = typeof a[0] != "number" ? 1 : 0, f = o.x.scale * i.x, h = o.y.scale * i.y;
    a[0 + c] /= f, a[1 + c] /= h;
    const m = ae(f, h, 0.5);
    return typeof a[2 + c] == "number" && (a[2 + c] /= m), typeof a[3 + c] == "number" && (a[3 + c] /= m), l(a);
  }
}, cj = {
  borderRadius: /* @__PURE__ */ Object.assign({}, Jr, {
    applyTo: /* @__PURE__ */ Zp.slice()
  }),
  borderTopLeftRadius: Jr,
  borderTopRightRadius: Jr,
  borderBottomLeftRadius: Jr,
  borderBottomRightRadius: Jr,
  boxShadow: uj
};
function fj(e, i, o) {
  let a = "";
  const l = e.x.translate / i.x, c = e.y.translate / i.y, f = o?.z || 0;
  f ? a = `translate3d(${l}px, ${c}px, ${f}px) ` : (l || c) && (a = `translate(${l}px, ${c}px) `);
  let h = "";
  if (o) {
    const { transformPerspective: m } = o;
    m && (a = `perspective(${m}px) ${a}`);
    for (let p = 0; p < xl.length; p++) {
      const y = xl[p], g = o[y];
      g && (h += `${y}(${g}deg) `), !p && o.pathRotation && (h += `rotate(${o.pathRotation}deg) `);
    }
  }
  if (h) {
    (i.x !== 1 || i.y !== 1) && (a += `scale(${1 / i.x}, ${1 / i.y}) `), a += h;
    const m = e.x.scale * i.x, p = e.y.scale * i.y;
    (m !== 1 || p !== 1) && (a += `scale(${m}, ${p})`);
  } else e.x.scale !== 1 || e.y.scale !== 1 ? a += `scale(${e.x.scale}, ${e.y.scale})` : !a && (i.x !== 1 || i.y !== 1) && (a = "scale(1, 1)");
  return a || "none";
}
function vi(e) {
  return [e("x"), e("y")];
}
const dj = (e, i) => e.depth - i.depth;
class hj {
  constructor() {
    this.children = /* @__PURE__ */ new Set();
  }
  add(i) {
    this.children.add(i), this.sorted = void 0;
  }
  remove(i) {
    this.children.delete(i) && (this.sorted = void 0);
  }
  forEach(i) {
    const { children: o } = this, a = this.sorted || (this.sorted = [...o].sort(dj));
    for (let l = 0; l < a.length; l++) {
      const c = a[l];
      (a === this.sorted || o.has(c)) && i(c);
    }
  }
}
const Uc = {
  /**
   * Global flag as to whether the tree has animated since the last time
   * we resized the window
   */
  hasAnimatedSinceResize: !0,
  /**
   * We set this to true once, on the first update. Any nodes added to the tree beyond that
   * update will be given a `data-projection-id` attribute.
   */
  hasEverUpdated: !1
}, mj = 1e3, pj = () => window.matchMedia?.("(pointer: coarse)").matches ? 100 : 300;
let Wp = 0;
const Pc = [], gj = (e) => {
  const { projectionDelta: i, treeScale: o } = e;
  if (i.x.scale * o.x !== 1 || i.y.scale * o.y !== 1) {
    const a = e.animationValues || e.latestValues;
    for (const l in yo)
      if (a[l] !== void 0)
        return !0;
  }
}, TT = (e) => gj(e) || Y_(e.instance), yj = (e) => {
  const { projectionDelta: i, treeScale: o } = e;
  (e.relativeTarget || e.targetDelta) && e.layout && i ? e.hasLayer ? TT(e) ? e.hasLayer = !1 : Wp++ : e.hasLayer === void 0 && (!Uy(i) || o.x !== 1 || o.y !== 1) && (TT(e) ? e.hasLayer = !1 : Pc.push(e)) : e.hasLayer = void 0;
}, ET = (e) => !!(e.scroll?.wasRoot || e.options.layoutScroll || Ns(e.latestValues)), CT = (e, i, o, a) => Math.max(e.max, i.max) > o - a && Math.min(e.min, i.min) < o + a * 2, vj = (e, i, o, a, l) => !e.target || ET(e) || e.path.some((c, f) => !!f && ET(c)) || CT(e.target.x, e.layout.layoutBox.x, i, a) && CT(e.target.y, e.layout.layoutBox.y, o, l);
let bj = 0;
const gf = (e) => e.instance && Za.get(e.instance)?.demote() && e.resetSkewAndRotation();
function TA(e) {
  if (e.hasCheckedOptimisedAppear = !0, e.root === e)
    return;
  const { visualElement: i } = e.options;
  if (!i)
    return;
  const o = Ww(i);
  if (window.MotionHasOptimisedAnimation(o, "transform")) {
    const { layout: l, layoutId: c } = e.options;
    window.MotionCancelOptimisedAnimation(o, "transform", Lt, !(l || c));
  }
  const { parent: a } = e;
  a && !a.hasCheckedOptimisedAppear && TA(a);
}
function EA(e) {
  if (e)
    return e.options.allowProjection !== !1 && !e.projection?.isMeasureOnly ? e.projection : EA(e.parent);
}
function CA({ attachResizeListener: e, defaultParent: i, measureScroll: o, checkIsScrollRoot: a, resetTransform: l }) {
  return Object.assign(yo, {
    ...cj,
    ...yo
  }), class {
    /**
     * Create the projection node of a `motion` component's VisualElement,
     * from its props. This runs while the component renders, before its
     * children. It's here rather than in the component so React
     * bundles only include it with the features that supply a
     * ProjectionNode. Vanilla bundles that use the projection node
     * (drag(), animateLayout()) include it too, as a class static
     * can't be tree-shaken.
     */
    static create(f, h, m) {
      const p = f.projection;
      if (p && !p.isMeasureOnly)
        return;
      const { layoutId: y, layout: g, drag: b, dragConstraints: x, layoutScroll: w, layoutRoot: T, layoutAnchor: E, layoutCrossfade: O } = h, N = f.projection = new this(f.latestValues, h["data-framer-portal-id"] ? void 0 : EA(f.parent));
      N.setOptions({
        layoutId: y,
        layout: g,
        alwaysMeasureLayout: !!b || x && FL(x),
        visualElement: f,
        /**
         * TODO: Update options in an effect. This could be tricky as it'll be too late
         * to update by the time layout animations run.
         * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
         * ensuring it gets called if there's no potential layout animations.
         *
         */
        animationType: typeof g == "string" ? g : "both",
        initialPromotionConfig: m,
        crossfade: O,
        layoutScroll: w,
        layoutRoot: T,
        layoutAnchor: E
      }), p?.isMeasureOnly && p.upgrade?.([N]), f.current && !N.instance && N.mount(f.current);
      const _ = N.getStack()?.lead;
      _ && !N.root.isUpdateBlocked() && (_.willUpdate(), _.scheduleCheckAfterUnmount());
    }
    constructor(f = {}, h = i?.()) {
      this.id = bj++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        if (this.projectionUpdateScheduled = !1, this.nodes.forEach(Tj), this.nodes.forEach(Nj), this.nodes.forEach(_j), this.nodes.forEach(Ej), Wp = iw, this.nodes.forEach(yj), Pc.length) {
          const { x: m, y: p } = this.scroll?.offset || { x: 0, y: 0 }, { innerWidth: y, innerHeight: g } = window, b = Pc.filter((x) => x.hasLayer = vj(x, m, p, y, g));
          Wp + b.length > pj() && b.forEach((x) => x.hasLayer = !1), Pc.length = 0;
        }
      }, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.written = {}, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.stacksChanged = 0, this.latestValues = f, this.root = h ? h.root || h : this, this.path = h ? [...h.path, h] : [], this.parent = h, this.depth = h ? h.depth + 1 : 0;
      for (let m = 0; m < this.path.length; m++)
        this.path[m].shouldResetTransform = !0;
      this.root === this && (this.nodes = new hj());
    }
    addEventListener(f, h) {
      return this.eventHandlers.has(f) || this.eventHandlers.set(f, new Xa()), this.eventHandlers.get(f).add(h);
    }
    notifyListeners(f, ...h) {
      this.eventHandlers.get(f)?.notify(...h);
    }
    hasListeners(f) {
      return this.eventHandlers.has(f);
    }
    /**
     * Lifecycles
     */
    mount(f) {
      if (this.instance)
        return;
      this.isSVG = Wa(f) && !qL(f), this.instance = f, this.written = {};
      const { layoutId: h, layout: m, visualElement: p } = this.options;
      if (p && !p.current && p.mount(f), this.inTree ? this.root.nodes.add(this) : kc(this), this.parent?.children.add(this), this.root.hasTreeAnimated && (m || h) && (this.isLayoutDirty = !0), e) {
        let y, g = 0;
        const b = () => this.root.updateBlockedByResize = !1;
        Lt.read(() => {
          g = window.innerWidth;
        }), e(f, () => {
          const x = window.innerWidth;
          x !== g && (g = x, this.root.updateBlockedByResize = !0, y?.(), y = GL(b, 250), Uc.hasAnimatedSinceResize && (Uc.hasAnimatedSinceResize = !1, this.nodes.forEach(MT)));
        });
      }
      h && this.root.registerSharedNode(h, this), this.addLayoutListener();
    }
    /**
     * Only register the layout animation handler if this node requires
     * layout animation. This is called on mount, and again whenever options
     * change, as `layout` or `layoutId` may be enabled after mount.
     */
    addLayoutListener() {
      const { layoutId: f, layout: h, visualElement: m, animate: p } = this.options;
      !this.instance || this.hasLayoutListener || p === !1 || !m || !(f || h) || (this.hasLayoutListener = !0, this.addEventListener("didUpdate", ({ delta: y, hasLayoutChanged: g, hasRelativeLayoutChanged: b, layout: x }) => {
        if (this.isAnimationBlocked) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const w = this.options.transition || m.getDefaultTransition() || Hj, { onLayoutAnimationStart: T, onLayoutAnimationComplete: E } = m.getProps(), O = !this.targetLayout || !xA(this.targetLayout, x), N = !g && b;
        if (this.options.layoutRoot || this.resumeFrom || N || g && (O || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const _ = {
            ...Dy(w, "layout"),
            onPlay: T,
            onComplete: E
          };
          (m.shouldReduceMotion || this.options.layoutRoot) && (_.delay = 0, _.type = !1), this.startAnimation(_), this.setAnimationOrigin(y, N, _.path);
        } else
          g || MT(this), this.isLead() && this.options.onExitComplete?.();
        this.targetLayout = x;
      }));
    }
    unmount() {
      this.options.layoutId && this.willUpdate(!0, !0), this.root.nodes.remove(this), this.getStack()?.remove(this), this.parent?.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), this.hasLayoutListener = !1, $e(this.updateProjection);
    }
    // only on the root
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    // Note: currently only running on root node
    startUpdate(f) {
      this.isUpdateBlocked() || (this.isUpdating = !0, this.pageBoxes = /* @__PURE__ */ new Map(), this.nodes?.forEach(Lj), this.animationId++, f || this.nodes?.forEach(Mj));
    }
    getTransformTemplate() {
      const { visualElement: f } = this.options;
      return f?.getProps().transformTemplate;
    }
    willUpdate(f = !0, h) {
      if (this.root.hasTreeAnimated = !0, kc(this, !0), this.root.isUpdateBlocked()) {
        this.options.onExitComplete?.();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && TA(this), !this.root.isUpdating && this.root.startUpdate(h), h && (this.root.pageBoxes = void 0), this.isLayoutDirty)
        return;
      gf(this), this.isLayoutDirty = !0;
      for (let g = 0; g < this.path.length; g++) {
        const b = this.path[g];
        wA(b), b.options.layoutRoot && b.willUpdate(!1), b.isAnimationBlocked && (b.dragSnapshot || (b.dragSnapshot = b.measure()), this.dragAncestor = b);
      }
      const { layoutId: m, layout: p } = this.options;
      if (m === void 0 && !p)
        return;
      const y = this.getTransformTemplate();
      this.prevTransformTemplateValue = y ? y(this.latestValues, "") : void 0, this.updateSnapshot(), f && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.pageBoxes = void 0, this.isUpdateBlocked()) {
        const h = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), h && this.nodes.forEach(wj), this.nodes.forEach(wT);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(AT);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(Rj), this.nodes.forEach(Dj), this.nodes.forEach(Oj), this.pageBoxes = /* @__PURE__ */ new Map(), this.nodes.forEach(Sj), this.pageBoxes = void 0, this.nodes.forEach(xj)) : this.nodes.forEach(AT), this.clearAllSnapshots(), IL();
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, Us.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.pageBoxes = void 0, this.nodes.forEach(Cj), this.sharedNodes.forEach((f, h) => f.members.length ? f.removeLeadSnapshot() : this.sharedNodes.delete(h) && this.stacksChanged++);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, Lt.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      Lt.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      if (this.snapshot || !this.instance)
        return;
      const f = this.measure(), { x: h, y: m } = f.measuredBox;
      if (this.snapshot = Je(h) || Je(m) ? f : void 0, this.snapshot) {
        const { visualElement: p } = this.options, y = this.currentAnimation?.state === "running", g = y && this.animationEdges;
        y && this.relativeTarget && (this.snapshot.relativeVelocity = this.relativeVelocity?.slice() || []);
        const b = this.motionValue, x = g && (b.current - b.prevFrameValue) / (b.updatedAt - b.prevUpdatedAt) || 0, w = [0, 1, 2, 3, 4, 5].map((T) => (T < 4 ? g && (this.edgeValues ? this.edgeVelocity(T) : -g[T] * x) : p?.getValue(T < 5 ? "x" : "y")?.getVelocity()) || 0);
        w.some(Boolean) && (this.snapshot.velocity = w);
      }
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let m = 0; m < this.path.length; m++)
          this.path[m].updateScroll();
      const f = this.layout;
      this.layout = this.measure(!1), this.layoutCorrected || (this.layoutCorrected = Re()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: h } = this.options;
      h?.notify("LayoutMeasure", this.layout.layoutBox, f?.layoutBox);
    }
    updateScroll(f = "measure") {
      const { scroll: h, instance: m } = this, { animationId: p } = this.root;
      if (this.options.layoutScroll && m && !(h && h.animationId === p && h.phase === f)) {
        const y = a(m);
        this.scroll = {
          animationId: p,
          phase: f,
          isRoot: y,
          offset: o(m),
          wasRoot: h ? h.isRoot : y
        };
      }
    }
    resetTransform() {
      if (!l)
        return;
      const f = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout;
      f && gf(this);
      const h = this.projectionDelta && !Uy(this.projectionDelta), m = this.getTransformTemplate(), p = m ? m(this.latestValues, "") : void 0, y = p !== this.prevTransformTemplateValue;
      f && this.instance && (h || Ns(this.latestValues) || y) && (l(this.instance, p), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(f = !0) {
      const h = this.measurePageBox();
      let m = this.removeElementScroll(h);
      return f && (m = this.removeTransform(m)), SA(m), {
        animationId: this.root.animationId,
        measuredBox: h,
        layoutBox: m,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      const { visualElement: f } = this.options;
      if (!f)
        return Re();
      const h = f.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(Ij))) {
        const { scroll: p } = this.root;
        p && (ti(h.x, p.offset.x), ti(h.y, p.offset.y));
      }
      return h;
    }
    removeElementScroll(f) {
      const h = Re();
      if ($n(h, f), this.scroll?.wasRoot)
        return h;
      for (let m = 0; m < this.path.length; m++) {
        const p = this.path[m], { scroll: y, options: g } = p;
        p !== this.root && y && g.layoutScroll && (y.wasRoot && $n(h, f), ti(h.x, y.offset.x), ti(h.y, y.offset.y));
      }
      return h;
    }
    applyTransform(f, h = !1, m, p, y = 0) {
      const g = m || Re();
      $n(g, f);
      for (let b = y; b < this.path.length; b++) {
        const x = this.path[b];
        !h && x.options.layoutScroll && x.scroll && x !== x.root && (ti(g.x, -x.scroll.offset.x), ti(g.y, -x.scroll.offset.y)), Ns(x.latestValues) && Bc(g, x.latestValues, x.layout?.layoutBox);
      }
      return !p && Ns(this.latestValues) && Bc(g, this.latestValues, this.layout?.layoutBox), g;
    }
    removeTransform(f) {
      const h = Re();
      $n(h, f);
      for (let m = 0; m < this.path.length; m++) {
        const p = this.path[m];
        if (!Ns(p.latestValues))
          continue;
        let y;
        if (p.instance) {
          Vc(p.latestValues) && p.updateSnapshot();
          const { pageBoxes: g } = this.root;
          y = g?.get(p), y || (y = Re(), $n(y, p.measurePageBox()), g?.set(p, y));
        }
        fT(h, p.latestValues, p.snapshot?.layoutBox, y);
      }
      return Ns(this.latestValues) && fT(h, this.latestValues), h;
    }
    setTargetDelta(f) {
      this.targetDelta = f, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(f) {
      this.options = { ...this.options, ...f }, this.addLayoutListener(), kc(this);
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      const { relativeParent: f } = this;
      f && f.resolvedRelativeTargetAt !== ve.timestamp && f.resolveTargetDelta(!0);
    }
    resolveTargetDelta(f = !1) {
      const h = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = h.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = h.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = h.isSharedProjectionDirty);
      const m = !!this.resumingFrom || this !== h;
      if (!(f || m && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: y, layoutId: g } = this.options;
      if (!this.layout || !(y || g))
        return;
      this.resolvedRelativeTargetAt = ve.timestamp;
      const b = this.getClosestProjectingParent();
      !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && b?.layout ? this.createRelativeTarget(b, this.layout.layoutBox, b.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Re(), this.targetWithTransforms = Re()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent?.target ? (this.forceRelativeParentToResolveTarget(), ij(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target, !0) : $n(this.target, this.layout.layoutBox), yA(this.target, this.targetDelta)) : $n(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && b && (!b.resumingFrom == !this.resumingFrom || /**
       * Shared layout animations within a layoutRoot
       * animate relative to it.
       */
      b.options.layoutRoot && !b.resumingFrom) && !b.options.layoutScroll && b.target && this.animationProgress !== 1 ? this.createRelativeTarget(b, this.target, b.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Vc(this.parent.latestValues) || Qp(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(f, h, m) {
      this.relativeParent = f, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Re(), this.relativeTargetOrigin = Re(), pf(this.relativeTargetOrigin, h, m, this.options.layoutAnchor || void 0), $n(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    /**
     * Before its element's node flushes: queue the keys the projection
     * can write over, if only the projection asked for the flush. If
     * anything else will be written to the element, forget what was
     * last written, so it's all written again.
     */
    prepareFlush(f) {
      f.isProjectionPending && (f.isProjectionPending = !1, f.isAllPending || f.queueAll(Bj)), (f.numPending || f.isAllPending) && (this.written = {});
    }
    calcProjection() {
      const f = this.getLead(), h = !!this.resumingFrom || this !== f;
      if (!(this.isProjectionDirty || this.parent?.isProjectionDirty || h && (this.isSharedProjectionDirty || this.isTransformDirty) || this.resolvedRelativeTargetAt === ve.timestamp))
        return;
      const { layout: m, layoutId: p } = this.options;
      if (this.isTreeAnimating = !!(this.parent?.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(m || p))
        return;
      $n(this.layoutCorrected, this.layout.layoutBox);
      const y = this.treeScale.x, g = this.treeScale.y;
      $L(this.layoutCorrected, this.treeScale, this.path, h && (f.relativeTarget && !f.relativeParent.resumingFrom ? f.relativeParent : !0)), f.layout && !f.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (f.target = f.layout.layoutBox, f.targetWithTransforms = Re());
      const { target: b } = f;
      if (!b) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (tT(this.prevProjectionDelta.x, this.projectionDelta.x), tT(this.prevProjectionDelta.y, this.projectionDelta.y)), mf(this.projectionDelta, this.layoutCorrected, b, this.latestValues), (this.treeScale.x !== y || this.treeScale.y !== g || !vT(this.projectionDelta.x, this.prevProjectionDelta.x) || !vT(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", b));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(f = !0) {
      const h = this.options.visualElement;
      h?.current && (h.isProjectionPending = !0, h.requestFlush()), f && this.getStack()?.scheduleRender(), this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = Va(), this.projectionDelta = Va(), this.projectionDeltaWithTransform = Va();
    }
    setAnimationOrigin(f, h = !1, m) {
      const p = this.snapshot, y = p ? p.latestValues : {}, g = { ...this.latestValues }, b = Va();
      this.relativeParent?.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !h;
      const x = Re(), w = p?.source !== this.layout?.source, T = this.getStack(), E = !T || T.members.length <= 1, O = w && !E && this.options.crossfade !== !1 && !this.path.some(kj);
      this.animationProgress = 0;
      let N;
      const _ = m?.interpolateProjection(f), V = this.layout?.layoutBox;
      let A = V && [V.x.min, V.x.max, V.y.min, V.y.max].map((R, z) => {
        const { translate: k, scale: W, originPoint: X } = f[z < 2 ? "x" : "y"];
        return (R - X) * (W - 1) + k;
      });
      A?.every(isFinite) || (A = void 0), this.animationEdges = A, this.edgeValues = this.startVelocity = this.impulse = this.relativeVelocity = this.relativeStart = void 0;
      const L = p?.velocity, M = p?.relativeVelocity || L;
      if (M?.slice(0, 4).some(Boolean) && this.getClosestProjectingParent() && (this.relativeStart = M), L && A) {
        const R = L.slice(0, 4).map((z, k) => z + (w ? L[4 + (k >> 1)] : 0));
        R.some(Boolean) && (this.startVelocity = _ ? ZL(f.x.translate, f.y.translate, { x: (R[0] + R[1]) / 2, y: (R[2] + R[3]) / 2 }) : R);
      }
      this.mixTargetDelta = (R) => {
        const z = R / 1e3, k = _?.(z), W = this.edgeValues;
        for (let X = 0; X < 2; X++) {
          const G = X ? "y" : "x";
          W ? jj(b[G], f[G], this.layout.layoutBox[G], W[X * 2], W[X * 2 + 1]) : zj(b[G], f[G], z);
        }
        if (k && (b.x.translate = k.x, b.y.translate = k.y), this.setTargetDelta(b), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent?.layout) {
          pf(x, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0);
          const X = this.relativeTargetOrigin, G = x;
          if (Vj(this.relativeTarget, X, G, z), this.isSpringLayout) {
            const $ = this.relativeTarget, rt = this.impulse || 0, J = this.relativeStart, et = te.now(), tt = (et - this.relativeTime) / 1e3;
            this.relativeTime = et;
            const ct = this.relativeVelocity || (this.relativeVelocity = [0, 0, 0, 0]);
            for (let Y = 0; Y < 4; Y++) {
              const ut = Y < 2 ? "x" : "y", Et = Y & 1 ? "max" : "min";
              J && ($[ut][Et] += J[Y] * rt), N && tt > 0 && (ct[Y] = ($[ut][Et] - N[ut][Et]) / tt);
            }
          }
          N && rj(this.relativeTarget, N) && (this.isProjectionDirty = !1), N || (N = Re()), $n(N, this.relativeTarget);
        }
        w && (this.animationValues = g, YL(g, y, this.latestValues, z, O, E)), k?.rotate !== void 0 && (this.animationValues || (this.animationValues = g), this.animationValues.pathRotation = k.rotate), this.animationValues && this.scheduleRender(), this.animationProgress = z;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(f) {
      this.notifyListeners("animationStart");
      const h = this.isSpringLayout = f.type === "spring", { transition: m } = this.options;
      this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.resumingFrom && (this.resumingFrom.edgeValues = void 0), this.pendingAnimation && $e(this.pendingAnimation), this.pendingAnimation = Lt.update(() => {
        Uc.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = rn(0)), this.motionValue.jump(0, !1);
        const p = this.startVelocity;
        this.startVelocity = void 0;
        let y = f, g = 0;
        if (h) {
          if (f.mass === "auto") {
            const x = this.layout?.layoutBox;
            y = QL(f, x && Math.sqrt(Je(x.x) * Je(x.y)));
          }
          const b = this.relativeStart;
          if ((p || b) && !f.repeat)
            if (typeof p == "number")
              g = p;
            else {
              const x = p && this.animationEdges;
              y = {
                ...y,
                type: (w) => {
                  const T = [
                    w.velocity,
                    ...p || []
                  ].map((V, A) => Ci({
                    ...w,
                    keyframes: A ? [x[A - 1], 0] : w.keyframes,
                    velocity: V
                  })), E = T.length;
                  b && T.push(Ci({
                    ...w,
                    keyframes: [0, 0],
                    velocity: 1e3,
                    restDelta: 0.5,
                    restSpeed: 5
                  }));
                  let O = 0;
                  const N = [], _ = {
                    calculatedDuration: null,
                    next: (V) => {
                      O = V;
                      const A = T[0].next(V);
                      let L = A.done;
                      for (let M = 1; M < T.length; M++) {
                        const { value: R, done: z } = T[M].next(V);
                        M < E ? N[M - 1] = R : this.impulse = R / 1e3, L = L && z;
                      }
                      return x && (this.edgeValues = N), A.done = L, A;
                    }
                  };
                  return _.calculatedDuration = Of(_), _.next(0), this.edgeVelocity = (V) => T[V + 1].velocity(O), _;
                }
              };
            }
        }
        this.motionValue.run(zl(Uj(m), "", this.motionValue, [0, 1e3], {
          ...y,
          velocity: g,
          isSync: !0,
          onUpdate: (b) => {
            this.mixTargetDelta(b), f.onUpdate && f.onUpdate(b);
          },
          onComplete: () => {
            f.onComplete && f.onComplete(), this.completeAnimation();
          }
        })), this.currentAnimation = this.motionValue.animation, F_(this.currentAnimation, this), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0), this.getStack()?.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = this.edgeValues = this.edgeVelocity = this.impulse = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.edgeValues = this.impulse = void 0, this.mixTargetDelta?.(mj), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const f = this.getLead(), { targetWithTransforms: h, layout: m, latestValues: p } = f;
      let { target: y } = f;
      if (!(!h || !y || !m)) {
        if (this !== f && this.layout && AA(this.options.animationType, this.layout.layoutBox, m.layoutBox)) {
          const { layoutBox: g } = this.layout, b = y;
          y = this.target || Re(), DT(y.x, b.x, g.x), DT(y.y, b.y, g.y);
        }
        $n(h, y), Bc(h, p), mf(this.projectionDeltaWithTransform, this.layoutCorrected, h, p);
      }
    }
    registerSharedNode(f, h) {
      this.sharedNodes.has(f) || (this.sharedNodes.set(f, new lj()), this.stacksChanged++), this.sharedNodes.get(f).add(h);
      const p = h.options.initialPromotionConfig;
      h.promote({
        transition: p?.transition,
        preserveFollowOpacity: p?.shouldPreserveFollowOpacity ? p.shouldPreserveFollowOpacity(h) : void 0
      });
    }
    isLead() {
      const f = this.getStack();
      return f ? f.lead === this : !0;
    }
    getLead() {
      return this.getStack()?.lead || this;
    }
    getPrevLead() {
      return this.getStack()?.prevLead;
    }
    getStack() {
      const { layoutId: f } = this.options;
      if (!f)
        return;
      const { root: h } = this, m = h.stacksChanged + ":" + f;
      return this.stackFor !== m && (this.stack = h.sharedNodes.get(f), this.stackFor = m), this.stack;
    }
    promote({ needsReset: f, transition: h, preserveFollowOpacity: m } = {}) {
      this.getStack()?.promote(this, m), f && (this.projectionDelta = void 0, this.needsReset = !0), h && this.setOptions({ transition: h });
    }
    relegate() {
      return this.getStack()?.relegate(this) || !1;
    }
    resetSkewAndRotation() {
      const { visualElement: f } = this.options;
      if (!f)
        return;
      const { latestValues: h } = f;
      if (!pA(h))
        return;
      const m = {};
      ["z", "skew", "skewZ", ...xl].forEach((p) => {
        h[p] && (m[p] = h[p], f.setStaticValue(p, 0), this.animationValues && (this.animationValues[p] = 0));
      }), f.render();
      for (const p in m)
        f.setStaticValue(p, m[p]), this.animationValues && (this.animationValues[p] = m[p]);
      f.scheduleRender();
    }
    applyProjectionStyles(f, h) {
      if (!this.instance || this.isSVG)
        return;
      const { written: m } = this, p = (N, _) => {
        m[N] !== _ && (f[N] = m[N] = _);
      }, y = this.getLead(), g = (N) => {
        (N || this.wroteLayer) && !h?.willChange && !this.latestValues.willChange && (this.wroteLayer = N, p("willChange", N ? "transform" : ""));
      };
      if (!this.isVisible && y !== this) {
        p("visibility", "hidden"), g();
        return;
      }
      const b = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, p("visibility", ""), p("opacity", ""), p("pointerEvents", zc(h?.pointerEvents) || ""), f.transform = b ? b(this.latestValues, "") : "none", g();
        return;
      }
      if (!this.projectionDelta || !this.layout || !y.target) {
        (this.options.layoutId || this.needsShow) && (this.needsShow = !1, p("visibility", ""), p("opacity", this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1), p("pointerEvents", zc(h?.pointerEvents) || "")), this.hasProjected && !Ns(this.latestValues) && (f.transform = b ? b({}, "") : "none", this.hasProjected = !1), g();
        return;
      }
      p("visibility", "");
      const x = y.animationValues || y.latestValues, w = y !== this || Vc(this.latestValues) || Qp(this.latestValues) ? (this.applyTransformsToTarget(), this.projectionDeltaWithTransform) : this.projectionDelta;
      let T = fj(w, this.treeScale, x);
      g(T !== "none" && this.hasLayer), b && (T = b(x, T)), f.transform = T;
      const { x: E, y: O } = this.projectionDelta;
      p("transformOrigin", `${E.origin * 100}% ${O.origin * 100}% 0`), p("opacity", y.animationValues ? (
        /**
         * If the lead component is animating, assign this either
         * the entering/leaving opacity.
         */
        y === this ? x.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : x.opacityExit
      ) : (
        /**
        * Or we're not animating at all, set the lead component to
        * its layout opacity and other components to hidden.
        */
        y === this ? x.opacity !== void 0 ? x.opacity : "" : x.opacityExit !== void 0 ? x.opacityExit : 0
      ));
      for (const N in yo) {
        if (x[N] === void 0)
          continue;
        const { correct: _, applyTo: V, isCSSVariable: A } = yo[N], L = T === "none" ? x[N] : _(x[N], y);
        if (V) {
          const M = V.length;
          for (let R = 0; R < M; R++)
            f[V[R]] = L;
        } else
          A ? f.setProperty(N, L) : f[N] = L;
      }
      this.options.layoutId && p("pointerEvents", y === this ? zc(h?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = this.dragSnapshot = this.dragAncestor = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((f) => f.currentAnimation?.stop()), this.root.nodes.forEach(wT), this.root.sharedNodes.clear(), this.root.stacksChanged++;
    }
  };
}
function kc(e, i) {
  const { options: o } = e;
  !e.inTree && (i || o.layout || o.layoutId || o.alwaysMeasureLayout || !e.parent || o.visualElement?.getProps().onBeforeLayoutMeasure) && (e.inTree = !0, e.parent && kc(e.parent, !0), e.instance && (e.root.nodes.add(e), i && e.root.isUpdating && e.resetSkewAndRotation()));
}
function Sj(e) {
  e.updateLayout(), Aj(e);
}
function xj(e) {
  const i = e.resumeFrom?.snapshot || e.snapshot;
  if (e.isLead() && e.layout && i && e.hasListeners("didUpdate")) {
    const { layoutBox: o, measuredBox: a } = e.layout, { animationType: l } = e.options, c = i.source !== e.layout.source, f = (x, w) => {
      if (l === "size")
        vi((T) => {
          const E = Je(x[T]);
          x[T].min = w[T].min, x[T].max = x[T].min + E;
        });
      else if (l === "x" || l === "y") {
        const T = l === "x" ? "y" : "x";
        $p(x[T], w[T]);
      } else AA(l, i.layoutBox, o) && vi((T) => {
        const E = Je(w[T]);
        x[T].max = x[T].min + E, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[T].max = e.relativeTarget[T].min + E);
      });
    }, h = c ? i.measuredBox : i.layoutBox;
    f(h, o);
    const m = Va();
    mf(m, o, i.layoutBox);
    const p = Va();
    mf(p, c ? e.applyTransform(a, !0) : o, h);
    const y = !Uy(m);
    let g = !1;
    const b = e.getClosestProjectingParent();
    if ((!c || b?.options.layoutRoot && e.resumeFrom?.path.includes(b)) && b && !b.resumeFrom) {
      const { snapshot: x, layout: w } = b;
      if (x && w) {
        const T = e.options.layoutAnchor || void 0, E = Re();
        pf(E, c ? e.resumeFrom.applyTransform(i.layoutBox, !0, void 0, !0, b.depth + 1) : i.layoutBox, x.layoutBox, T);
        const O = Re();
        pf(O, o, w.layoutBox, T), c && f(E, O), xA(E, O) || (g = !0), b.options.layoutRoot && (e.relativeTarget = O, e.relativeTargetOrigin = E, e.relativeParent = b);
      }
    }
    e.notifyListeners("didUpdate", {
      layout: o,
      snapshot: i,
      delta: p,
      layoutDelta: m,
      hasLayoutChanged: y,
      hasRelativeLayoutChanged: g
    });
  } else e.isLead() && e.options.onExitComplete?.();
  e.options.transition = void 0;
}
function Tj(e) {
  e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)), e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
}
function Ej(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function Cj(e) {
  e.clearSnapshot();
}
function wT(e) {
  e.clearMeasurements();
}
function wj(e) {
  e.isLayoutDirty = !0, e.updateLayout();
}
function AT(e) {
  e.isLayoutDirty = !1;
}
function Aj(e) {
  const { snapshot: i, dragAncestor: o } = e, a = o?.isAnimationBlocked && o.layout;
  if (!i || !a || e.resumeFrom || e.isAnimationBlocked)
    return;
  const l = o.dragSnapshot;
  vi((c) => ti(i.layoutBox[c], a.layoutBox[c].min - l.layoutBox[c].min));
}
function wA(e) {
  e.shouldResetTransform = !0, gf(e), (typeof e.latestValues.x == "string" || typeof e.latestValues.y == "string") && (e.isLayoutDirty = !0), e.updateScroll("snapshot");
}
function Mj(e) {
  e.isAnimationBlocked && e.layout && (e.path.forEach(wA), gf(e), e.dragSnapshot = e.measure());
}
function Rj(e) {
  e.isAnimationBlocked && e.layout && !e.isLayoutDirty && (e.snapshot = e.dragSnapshot || e.layout, e.isLayoutDirty = !0);
}
function Dj(e) {
  e.relativeTarget && e.relativeParent?.isLayoutDirty && (e.currentAnimation ? e.isLayoutDirty = !0 : (e.targetDelta = void 0, e.removeRelativeTarget()));
}
function Oj(e) {
  const { visualElement: i } = e.options;
  i?.getProps().onBeforeLayoutMeasure && i.notify("BeforeLayoutMeasure"), e.resetTransform();
}
function MT(e) {
  e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0;
}
function Nj(e) {
  e.resolveTargetDelta();
}
function _j(e) {
  e.calcProjection();
}
function Lj(e) {
  e.resetSkewAndRotation();
}
function jj(e, i, o, a, l) {
  const c = o.max - o.min, f = c ? Math.max(0, (c + l - a) / c) : 1, h = e.originPoint = i.originPoint;
  e.origin = i.origin, e.scale = f, e.translate = o.min + a - (h + (o.min - h) * f);
}
function zj(e, i, o) {
  e.translate = ae(i.translate, 0, o), e.scale = ae(i.scale, 1, o), e.origin = i.origin, e.originPoint = i.originPoint;
}
function RT(e, i, o, a) {
  e.min = ae(i.min, o.min, a), e.max = ae(i.max, o.max, a);
}
function Vj(e, i, o, a) {
  RT(e.x, i.x, o.x, a), RT(e.y, i.y, o.y, a);
}
const Bj = (e) => We.has(e) || !!yo[e] || /^(transform|origin|opacity|visibility|pointerEvents)/.test(e);
let Ua;
function Uj(e) {
  Ua || (Ua = /* @__PURE__ */ new Map(), Lt.update(Pj, !1, !0));
  let i = Ua.get(e);
  return i || Ua.set(e, i = {}), i;
}
function Pj() {
  const e = Ua;
  Ua = void 0, e.forEach((i) => i.animation?.start());
}
function kj(e) {
  return e.animationValues?.opacityExit !== void 0;
}
const Hj = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
};
function DT(e, i, o) {
  e.max = Je(o) + (e.min = i.min);
}
function AA(e, i, o) {
  return e === "position" || e === "preserve-aspect" && !nj(yT(i), yT(o), 0.2);
}
function Ij(e) {
  return e !== e.root && e.scroll?.wasRoot;
}
function Eo(e, i, o, a = { passive: !0 }) {
  return e.addEventListener(i, o, a), () => e.removeEventListener(i, o, a);
}
function MA(e, i, o) {
  const a = By(e, o), { scroll: l } = i;
  return l && (ti(a.x, l.offset.x), ti(a.y, l.offset.y)), a;
}
const RA = () => ({
  x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
  y: document.documentElement.scrollTop || document.body?.scrollTop || 0
}), Gj = /* @__PURE__ */ CA({
  attachResizeListener: (e, i) => Eo(e, "resize", i),
  measureScroll: () => {
    const e = RA(), { body: i } = document, o = i && getComputedStyle(i);
    if (o?.position === "fixed") {
      const { left: a, top: l } = i.getBoundingClientRect();
      e.x || (e.x = Math.max(0, parseFloat(o.marginLeft) - a)), e.y || (e.y = Math.max(0, parseFloat(o.marginTop) - l));
    }
    return e;
  },
  checkIsScrollRoot: () => !0
}), Hc = {
  current: void 0
}, Fj = /* @__PURE__ */ CA({
  measureScroll: (e) => ({
    x: e.scrollLeft,
    y: e.scrollTop
  }),
  defaultParent: () => {
    if (!Hc.current) {
      const e = new Gj({});
      e.mount(window), e.setOptions({ layoutScroll: !0 }), Hc.current = e;
    }
    return Hc.current;
  },
  resetTransform: (e, i) => {
    e.style.transform = i !== void 0 ? i : "none";
  },
  checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed"
}), tg = { current: null }, DA = { current: !1 }, qj = typeof window < "u";
function Yj() {
  if (DA.current = !0, !!qj)
    if (window.matchMedia) {
      const e = window.matchMedia("(prefers-reduced-motion)"), i = () => tg.current = e.matches;
      e.addEventListener("change", i), i();
    } else
      tg.current = !1;
}
const cl = {
  updateScroll: () => {
    cl.scroll || (cl.scroll = { offset: RA() });
  }
};
function Xj(e, i, o) {
  const a = {
    measure: new Xa(),
    didUpdate: new Xa()
  };
  let l, c = [];
  const f = {
    instance: i,
    root: cl,
    path: [cl],
    options: {},
    isMeasureOnly: !0,
    setOptions: (m) => {
      f.options = { ...f.options, ...m }, l?.setOptions(m);
    },
    /**
     * Truthy like the full node's method, which HTMLVisualElement reads
     * (rather than calls) to default transform values.
     */
    isProjecting: De,
    applyProjectionStyles: De,
    prepareFlush: De,
    removeElementScroll: (m) => m,
    mount: (m) => {
      f.instance = m;
    },
    updateLayout: () => {
      const { instance: m } = f;
      if (!m)
        return;
      const { style: p } = m, { transform: y } = p, { transformTemplate: g } = e.getProps();
      p.transform = g ? g({}, "") : "none";
      const b = MA(m, cl, e.getTransformPagePoint());
      p.transform = y, SA(b), f.layout = { layoutBox: b }, a.measure.notify();
    },
    addEventListener: (m, p) => l ? l.addEventListener(m, p) : a[m]?.add(p) || De,
    /**
     * Hand over to a full node, and forward its events to listeners
     * added to this one. `release` is for a node drag() then owns, and
     * runs when this node is released.
     */
    upgrade: ([m, p]) => {
      l = m, m.setOptions(f.options), f.isAnimationBlocked && (m.isAnimationBlocked = !0), c = ["measure", "didUpdate"].map((y) => m.addEventListener(y, (...g) => a[y].notify(...g))), p && c.push(p);
    },
    /**
     * Keep the VisualElement's reference, so a remount (e.g. in
     * StrictMode) mounts this node again.
     */
    unmount: () => {
      f.instance = void 0;
    }
  }, h = () => {
    c.forEach((m) => m()), f.unmount(), e.projection === f && (e.projection = void 0);
  };
  return e.projection = f, [f, h];
}
const el = /* @__PURE__ */ new Set(), OT = ({ timestamp: e }) => {
  el.forEach((i) => i.tick(e));
};
class Kj extends gy {
  constructor(i) {
    super(), this.state = "idle", this.startTime = 0, this.currentTime = 0, this.started = !1, this.hasNextTarget = !1, this.nextTarget = 0, this.stop = () => {
      this.state !== "idle" && (this.teardown(), this.options.onStop?.());
    }, this.options = i, this.factory = i.type, this.generator = this.factory(i);
    const { driver: o } = i;
    o && (this.driver = o((a) => this.tick(a))), this.startTime = this.now(), this.state = "running", this.driver ? this.driver.start() : (el.size || Lt.update(OT, !0), el.add(this));
  }
  /**
   * Aim at a new target from wherever the animation has reached by the
   * next tick. `velocity` fixes the velocity to steer with, otherwise
   * the generator's is used.
   */
  setTarget(i, o) {
    this.nextTarget = i, this.nextVelocity = o, this.hasNextTarget = !0;
  }
  /**
   * Steer towards new keyframes from the current position and velocity.
   * Springs are updated in place; other generators are recreated.
   */
  retarget(i, o) {
    const { options: a, generator: l } = this;
    a.keyframes = i, a.velocity = o, this.startTime = this.now(), this.currentTime = 0, l.retarget ? l.retarget(i, o) : this.generator = this.factory(a);
  }
  tick(i) {
    const { options: o, hasNextTarget: a } = this, { delay: l = 0, onUpdate: c, onPlay: f } = o;
    this.started || (this.startTime = WC(this.startTime, i));
    const h = Math.round(i - this.startTime) - l, m = this.currentTime = Math.max(0, h), p = this.generator.next(m), y = h < 0 ? o.keyframes[0] : p.value;
    if (a) {
      this.hasNextTarget = !1;
      const { keyframes: g } = o;
      g[0] = y, g[1] = this.nextTarget, this.retarget(g, this.nextVelocity ?? this.getGeneratorVelocity());
    }
    (a || !this.started) && (this.started = !0, f?.()), this.state === "running" && (c?.(y), p.done && h >= 0 && !a && !this.hasNextTarget && this.state === "running" && (this.notifyFinished(), this.teardown(), this.state = "finished", o.onComplete?.()));
  }
  getGeneratorVelocity() {
    return Q2(this.generator, this.currentTime, this.options.velocity);
  }
  now() {
    return this.driver ? this.driver.now() : te.now();
  }
  teardown() {
    this.state = "idle", this.driver ? this.driver.stop() : (el.delete(this), el.size || $e(OT));
  }
}
const Ja = (e) => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1;
function Py(e) {
  return {
    point: {
      x: e.pageX,
      y: e.pageY
    }
  };
}
const Zj = (e) => (i) => Ja(i) && e(i, Py(i));
function fl(e, i, o, a) {
  return Eo(e, i, Zj(o), a);
}
const NT = /* @__PURE__ */ new Set(["auto", "scroll"]);
class OA {
  constructor(i, o, { transformPagePoint: a, contextWindow: l, dragSnapToOrigin: c = !1, distanceThreshold: f = 3, element: h, immediate: m } = {}) {
    if (this.handlers = {}, this.scrollPositions = /* @__PURE__ */ new Map(), this.isOtherPointer = ({ pointerId: E }) => this.pointerId != null && E != null && E !== this.pointerId, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.hasPendingMove = !1, this.lastRawMoveEventInfo && (this.lastMoveEventInfo = gc(this.lastRawMoveEventInfo, this.transformPagePoint));
      const E = tp(this.lastMoveEventInfo, this.history), O = !!this.startEvent, { point: N, offset: _ } = E;
      if (!O && !(Math.sqrt(_.x ** 2 + _.y ** 2) >= this.distanceThreshold))
        return;
      this.history.push({ ...N, timestamp: te.now() });
      const { onStart: V, onMove: A } = this.handlers;
      O || (V?.(this.lastMoveEvent, E), this.startEvent = this.lastMoveEvent), A?.(this.lastMoveEvent, E);
    }, this.handlePointerMove = (E, O, N) => {
      this.isOtherPointer(E) || (N && E.preventDefault(), this.handleScroll(window), this.lastMoveEvent = E, this.lastRawMoveEventInfo = O, this.lastMoveEventInfo = gc(O, this.transformPagePoint), this.hasPendingMove = !0, Lt.update(this.updatePoint, !0));
    }, this.handlePointerUp = (E, O) => {
      if (this.isOtherPointer(E))
        return;
      this.hasPendingMove && this.updatePoint(), this.end();
      const { onEnd: N, onSessionEnd: _, resumeAnimation: V } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && V?.(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const A = tp(E.type === "pointercancel" ? this.lastMoveEventInfo : gc(O, this.transformPagePoint), this.history);
      this.startEvent && N?.(E, A), _?.(E, A);
    }, !Ja(i))
      return;
    this.pointerId = i.pointerId, this.dragSnapToOrigin = c, this.handlers = o, this.transformPagePoint = a, this.distanceThreshold = m ? 0 : f;
    const p = l || window, y = Py(i), g = gc(y, this.transformPagePoint), { point: b } = g;
    this.history = [{ ...b, timestamp: te.now() }];
    const { onSessionStart: x } = o;
    if (x && x(i, tp(g, this.history)), h) {
      let E = h.parentElement;
      for (; E; ) {
        const O = getComputedStyle(E);
        (NT.has(O.overflowX) || NT.has(O.overflowY)) && this.scrollPositions.set(E, Wm(E)), E = E.parentElement;
      }
      this.scrollPositions.set(window, Wm(window)), this.removeScrollListeners = ml(
        // Capture listener catches element scroll events as they bubble
        Eo(window, "scroll", (O) => this.handleScroll(O.target), {
          capture: !0
        }),
        // Direct window scroll listener (window scroll doesn't bubble)
        Eo(window, "scroll", () => this.handleScroll(window), {})
      );
    }
    const w = i.pointerType === "mouse" && this.scrollPositions.size > 1, T = { passive: !w, capture: !0 };
    this.removeListeners = ml(fl(p, "pointermove", (E, O) => this.handlePointerMove(E, O, w), T), fl(p, "pointerup", this.handlePointerUp, T), fl(p, "pointercancel", this.handlePointerUp, T)), m && (this.handlePointerMove(i, y), this.updatePoint());
  }
  /**
   * Handle scroll compensation during drag.
   *
   * For element scroll: adjusts history origin since pageX/pageY doesn't change.
   * For window scroll: adjusts lastMoveEventInfo since pageX/pageY would change.
   */
  handleScroll(i) {
    const o = this.scrollPositions.get(i);
    if (!o)
      return;
    const a = i === window, l = Wm(i), c = { x: l.x - o.x, y: l.y - o.y };
    c.x === 0 && c.y === 0 || (a ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += c.x, this.lastMoveEventInfo.point.y += c.y) : (this.history[0].x -= c.x, this.history[0].y -= c.y), this.scrollPositions.set(i, l), Lt.update(this.updatePoint, !0));
  }
  updateHandlers(i) {
    this.handlers = i;
  }
  end() {
    this.removeListeners?.(), this.removeScrollListeners?.(), this.scrollPositions.clear(), $e(this.updatePoint);
  }
}
const Wm = (e) => e === window ? { x: window.scrollX, y: window.scrollY } : {
  x: e.scrollLeft,
  y: e.scrollTop
};
function gc(e, i) {
  return i ? { point: i(e.point) } : e;
}
function _T(e, i) {
  return { x: e.x - i.x, y: e.y - i.y };
}
function tp({ point: e }, i) {
  return {
    point: e,
    delta: _T(e, NA(i)),
    offset: _T(e, Qj(i)),
    velocity: $j(i, 0.1)
  };
}
function Qj(e) {
  return e[0];
}
function NA(e) {
  return e[e.length - 1];
}
function $j(e, i) {
  if (e.length < 2)
    return { x: 0, y: 0 };
  let o = e.length - 1, a;
  const l = NA(e);
  for (; o >= 0 && (a = e[o], !(l.timestamp - a.timestamp > /* @__PURE__ */ Le(i))); )
    o--;
  a === e[0] && e.length > 2 && l.timestamp - a.timestamp > /* @__PURE__ */ Le(i) * 2 && (a = e[1]);
  const c = /* @__PURE__ */ xi(l.timestamp - a.timestamp);
  if (c === 0)
    return { x: 0, y: 0 };
  const f = {
    x: (l.x - a.x) / c,
    y: (l.y - a.y) / c
  };
  return f.x === 1 / 0 && (f.x = 0), f.y === 1 / 0 && (f.y = 0), f;
}
const Jj = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function Wj(e) {
  return Jj.has(e.tagName) || e.isContentEditable === !0;
}
const tz = /* @__PURE__ */ new WeakMap(), Wn = {
  x: !1,
  y: !1
};
function yf() {
  return Wn.x || Wn.y;
}
function ez(e) {
  return e === "x" || e === "y" ? Wn[e] ? null : (Wn[e] = !0, () => {
    Wn[e] = !1;
  }) : Wn.x || Wn.y ? null : (Wn.x = Wn.y = !0, () => {
    Wn.x = Wn.y = !1;
  });
}
function nz(e, { min: i, max: o }, a) {
  return i !== void 0 && e < i ? e = a ? ae(i, e, a.min) : Math.max(e, i) : o !== void 0 && e > o && (e = a ? ae(o, e, a.max) : Math.min(e, o)), e;
}
function LT(e, i) {
  const o = {};
  return e !== void 0 && (o.min = e), i !== void 0 && (o.max = i), o;
}
function jT(e, i) {
  let o = i.min - e.min, a = i.max - e.max;
  return i.max - i.min < e.max - e.min && ([o, a] = [a, o]), { min: o, max: a };
}
function iz(e, i) {
  return {
    x: jT(e.x, i.x),
    y: jT(e.y, i.y)
  };
}
function sz(e, i) {
  let o = 0.5;
  const a = Je(e), l = Je(i);
  return l > a ? o = /* @__PURE__ */ Vs(i.min, i.max - a, e.min) : a > l && (o = /* @__PURE__ */ Vs(e.min, e.max - l, i.min)), ii(0, 1, o);
}
const eg = 0.35;
function oz(e = eg) {
  return e === !1 ? e = 0 : e === !0 && (e = eg), {
    x: zT(e, "left", "right"),
    y: zT(e, "top", "bottom")
  };
}
function zT(e, i, o) {
  return {
    min: VT(e, i),
    max: VT(e, o)
  };
}
function VT(e, i) {
  return typeof e == "number" ? e : e[i] || 0;
}
function ep(e) {
  let i = "";
  for (const o of e.path) {
    o.scroll = void 0, o.updateScroll();
    const { scroll: a } = o;
    o !== e.root && a && (i += a.offset.x + "," + a.offset.y + ",");
  }
  return i;
}
class az {
  constructor(i, o, a = () => i.getProps()) {
    this.releaseAxis = o, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.elastic = Re(), this.press = (l) => {
      const c = this.visualElement.current, { drag: f, dragListener: h = !0 } = this.getProps(), m = l.target, p = m !== c && Wj(m);
      f && h && !p && this.start(l);
    }, this.visualElement = i, this.readProps = a;
  }
  start(i, o = {}) {
    if (this.visualElement.presenceContext?.isPresent === !1)
      return;
    const a = (p) => {
      o.snapToCursor && this.snapToCursor(p), this.stopAnimation();
    }, l = (p, y) => {
      const { drag: g, dragConstraints: b, dragPropagation: x, onDragStart: w } = this.getProps();
      if (g && !x && (this.openDragLock?.(), this.openDragLock = ez(g), !this.openDragLock))
        return;
      this.latestPointerEvent = p, this.latestPanInfo = y, this.isDragging = !0, this.currentDirection = null;
      const { projection: T } = this.visualElement;
      T?.isMeasureOnly && (ep(T), T.updateLayout()), this.resolveConstraints(), T && (T.isAnimationBlocked = !0, T.target = void 0), vi((E) => {
        let O = this.getAxisMotionValue(E).get() || 0;
        if (Nf(O) && (O = Oy(O, this.visualElement.current) || 0), yt.test(O))
          O = parseFloat(O);
        else if (Ti.test(O)) {
          const N = T?.layout?.layoutBox[E];
          N && (O = Je(N) * (parseFloat(O) / 100));
        }
        this.originPoint[E] = O;
      }), this.point = typeof b == "function" && b(this), w && Lt.update(() => w(p, y), !1, !0), Yp(this.visualElement, "transform"), this.visualElement.animationState?.setActive("whileDrag", !0);
    }, c = (p, y) => {
      this.latestPointerEvent = p, this.latestPanInfo = y;
      const { dragPropagation: g, dragDirectionLock: b, onDirectionLock: x, onDrag: w } = this.getProps();
      if (!g && !this.openDragLock)
        return;
      const { offset: T } = y;
      if (b && this.currentDirection === null) {
        if (this.currentDirection = lz(T), this.currentDirection === null)
          return;
        x && x(this.currentDirection);
      }
      this.updateAxis("x", T), this.updateAxis("y", T), this.point && this.point.move(), this.visualElement.render(), w && Lt.update(() => w(p, y), !1, !0);
    }, f = (p, y) => {
      this.stop(p, y), this.latestPointerEvent = this.latestPanInfo = null;
    }, h = () => {
      const { dragSnapToOrigin: p } = this.getProps();
      (p || this.constraints || this.point) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: m } = this.getProps();
    this.panSession && this.stop(), this.panSession = new OA(i, {
      onSessionStart: a,
      onStart: l,
      onMove: c,
      onSessionEnd: f,
      resumeAnimation: h
    }, {
      ...o,
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: m,
      contextWindow: this.visualElement.current?.ownerDocument.defaultView,
      element: this.visualElement.current
    });
  }
  /**
   * @param dragAxes - The axes to animate on release, if not the `drag`
   * prop's, e.g. when drag was disabled mid-gesture.
   */
  stop(i, o, a) {
    const l = i || this.latestPointerEvent, c = o || this.latestPanInfo, f = this.isDragging;
    if (this.cancel(), !f || !c || !l)
      return;
    const { velocity: h } = c;
    this.startAnimation(h, a);
    const { onDragEnd: m } = this.getProps();
    m && Lt.postRender(() => m(l, c));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: i, animationState: o } = this.visualElement;
    i && (i.isAnimationBlocked = !1), this.endPanSession(), !this.getProps().dragPropagation && this.openDragLock && (this.openDragLock(), this.openDragLock = null), o?.setActive("whileDrag", !1);
  }
  /**
   * Clean up the pan session without modifying other drag state.
   * This is used during unmount to ensure event listeners are removed
   * without affecting projection animations or drag locks.
   */
  endPanSession() {
    this.panSession?.end(), this.panSession = void 0;
  }
  updateAxis(i, o) {
    const { drag: a } = this.readProps();
    if (!o || !Ca(i, a, this.currentDirection))
      return;
    const l = this.getAxisMotionValue(i);
    let c = this.originPoint[i] + o[i];
    const f = this.constraints && this.constraints[i];
    f && (c = nz(c, f, this.elastic[i])), this.point ? this.point[i] = c : l.set(c);
  }
  resolveConstraints() {
    const { dragConstraints: i, dragElastic: o } = this.getProps();
    if (yc(i))
      (!this.constraints || this.scroll !== ep(this.visualElement.projection)) && (this.constraints = this.resolveRefConstraints());
    else if (i && typeof i == "object") {
      const { top: a, left: l, bottom: c, right: f } = i;
      this.constraints = {
        x: LT(l, f),
        y: LT(a, c)
      };
    } else
      this.constraints = !1;
    this.elastic = oz(o);
  }
  resolveRefConstraints() {
    const { dragConstraints: i, onMeasureDragConstraints: o } = this.getProps();
    if (!yc(i))
      return !1;
    const a = BT(i), { projection: l } = this.visualElement;
    if (!l || !l.layout)
      return !1;
    this.scroll = ep(l);
    const c = MA(a, l.root, this.visualElement.getTransformPagePoint());
    let f = iz(l.layout.layoutBox, l.removeElementScroll(c));
    if (o) {
      const h = o(jL(f));
      h && (f = dA(h));
    }
    return f;
  }
  startAnimation(i, o) {
    const { drag: a, dragMomentum: l, dragElastic: c, dragTransition: f, dragSnapToOrigin: h, onDragTransitionEnd: m } = this.getProps(), p = {
      bounceStiffness: c ? 200 : 1e6,
      bounceDamping: c ? 40 : 1e7,
      timeConstant: 750,
      restDelta: 1,
      restSpeed: 10,
      ...f
    }, y = (x) => l && !(this.point && h) && Ca(x, o || a, this.currentDirection) ? i[x] : 0;
    if (this.point && !h)
      return this.point.release({ x: y("x"), y: y("y") }, p).then(m);
    const g = this.constraints || {}, b = vi((x) => {
      if (!Ca(x, o || a, this.currentDirection))
        return;
      let w = g[x] || {};
      (h === !0 || h === x) && (w = { min: 0, max: 0 });
      const T = {
        type: "inertia",
        velocity: y(x),
        ...p,
        ...w
      }, E = this.getAxisMotionValue(x);
      return Yp(this.visualElement, x), this.releaseAxis(x, E, T, this.visualElement);
    });
    return Promise.all(b).then(m);
  }
  stopAnimation() {
    vi((i) => this.getAxisMotionValue(i).stop());
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(i) {
    const o = `_drag${i.toUpperCase()}`, l = this.readProps()[o];
    return l || this.visualElement.getValue(i, this.visualElement.latestValues[i] ?? 0);
  }
  /**
   * Measure the live box - projection.layout may or may not include the
   * drag transform, depending on when it was measured.
   */
  snapToCursor({ clientX: i, clientY: o }) {
    const { drag: a } = this.getProps(), l = { x: i, y: o }, c = this.visualElement.getTransformPagePoint()?.(l) || l, f = this.visualElement.measureViewportBox();
    vi((h) => {
      if (!Ca(h, a, this.currentDirection))
        return;
      const m = this.getAxisMotionValue(h), { min: p, max: y } = f[h];
      m.set((m.get() || 0) + c[h] - ae(p, y, 0.5));
    });
  }
  /**
   * When the viewport resizes we want to check if the measured constraints
   * have changed and, if so, reposition the element within those new constraints
   * relative to where it was before the resize.
   */
  scalePositionWithinConstraints() {
    if (!this.visualElement.current)
      return;
    const { drag: i, dragConstraints: o } = this.getProps(), { projection: a } = this.visualElement;
    if (!yc(o) || !a || !this.constraints)
      return;
    this.stopAnimation();
    const l = this.constraints, c = { x: 0, y: 0 };
    vi((h) => {
      const m = this.getAxisMotionValue(h).get();
      c[h] = sz({ min: m, max: m }, l[h]);
    });
    const { transformTemplate: f } = this.visualElement.getProps();
    this.visualElement.current.style.transform = f ? f({}, "") : "none", a.root?.updateScroll(), a.updateLayout(), this.constraints = !1, this.resolveConstraints(), vi((h) => {
      const m = this.getAxisMotionValue(h);
      if (!Ca(h, i, null) || !m.get())
        return;
      const { min: p, max: y } = this.constraints[h];
      m.set(ae(p, y, c[h]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    tz.set(this.visualElement, this);
    const i = this.visualElement.current, o = fl(i, "pointerdown", this.press);
    let a;
    const l = () => {
      const { dragConstraints: p } = this.getProps(), y = yc(p) && BT(p);
      y && (this.constraints = this.resolveRefConstraints(), a || (a = rz(i, y, () => this.scalePositionWithinConstraints())));
    }, { projection: c } = this.visualElement, f = c.addEventListener("measure", l);
    c.layout || (c.root?.updateScroll(), c.updateLayout()), Lt.read(l);
    const h = Eo(window, "resize", () => this.scalePositionWithinConstraints()), m = c.addEventListener("didUpdate", (({ delta: p, hasLayoutChanged: y }) => {
      this.isDragging && y && (vi((g) => {
        if (!Ca(g, this.getProps().drag, this.currentDirection))
          return;
        const b = this.getAxisMotionValue(g);
        this.originPoint[g] += p[g].translate, b.set(b.get() + p[g].translate);
      }), this.visualElement.render());
    }));
    return () => {
      h(), o(), f(), m(), a?.();
    };
  }
  getProps() {
    const i = this.readProps(), { dragElastic: o = eg, dragMomentum: a = !0 } = i;
    return { ...i, dragElastic: o, dragMomentum: a };
  }
}
function yc(e) {
  return !!e && typeof e == "object" && ("current" in e || "nodeType" in e);
}
const BT = (e) => "current" in e ? e.current : e;
function rz(e, i, o) {
  if (typeof ResizeObserver > "u")
    return De;
  const a = /* @__PURE__ */ new Set([e, i]), l = new ResizeObserver((c) => c.forEach(({ target: f }) => a.delete(f) || o()));
  return a.forEach((c) => l.observe(c)), $a(() => l.disconnect());
}
function Ca(e, i, o) {
  return (i === !0 || i === e) && (o === null || o === e);
}
const lz = (e, i = 10) => Math.abs(e.y) > i ? "y" : Math.abs(e.x) > i ? "x" : null, uz = (e, i, o, a) => i.start(oL(e, i, 0, o, a, !1));
class cz extends az {
  constructor(i, o) {
    super(i, uz, o);
  }
}
function _A(e, i) {
  const o = Ly(e), a = new AbortController(), l = {
    passive: !0,
    ...i,
    signal: a.signal
  }, c = $a(() => a.abort());
  return [o, l, c];
}
function fz(e) {
  return !(e.pointerType === "touch" || yf());
}
function dz(e, i, o = {}) {
  i = Bf(i);
  const [a, l, c] = _A(e, o);
  return a.forEach((f) => {
    let h = !1, m = !1, p;
    const y = () => {
      f.removeEventListener("pointerleave", w);
    }, g = (E) => {
      p && (p(E), p = void 0), y();
    }, b = (E) => {
      h = !1, window.removeEventListener("pointerup", b), window.removeEventListener("pointercancel", b), m && (m = !1, g(E));
    }, x = () => {
      h = !0, window.addEventListener("pointerup", b, l), window.addEventListener("pointercancel", b, l);
    }, w = (E) => {
      if (E.pointerType !== "touch") {
        if (h) {
          m = !0;
          return;
        }
        g(E);
      }
    }, T = (E) => {
      if (!fz(E))
        return;
      m = !1;
      const O = i(f, E);
      typeof O == "function" && (p = O, f.addEventListener("pointerleave", w, l));
    };
    f.addEventListener("pointerenter", T, l), f.addEventListener("pointerdown", x, l);
  }), c;
}
const LA = (e, i) => i ? e === i ? !0 : LA(e, i.parentElement) : !1, hz = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function mz(e) {
  return hz.has(e.tagName) || e.isContentEditable === !0;
}
const ng = /* @__PURE__ */ new WeakSet();
function UT(e) {
  return (i) => {
    i.key === "Enter" && e(i);
  };
}
function np(e, i) {
  e.dispatchEvent(new PointerEvent("pointer" + i, { isPrimary: !0, bubbles: !0 }));
}
const pz = (e, i) => {
  let o = !1;
  const a = UT(() => {
    o || ng.has(e) || (o = !0, np(e, "down"));
  }), l = UT(() => {
    o && (o = !1, np(e, "up"));
  });
  e.addEventListener("keydown", a, i), e.addEventListener("keyup", l, i), e.addEventListener("blur", () => {
    e.removeEventListener("keydown", a), e.removeEventListener("keyup", l), o && np(e, "cancel");
  }, { ...i, once: !0 });
};
function gz(e) {
  return Ja(e) && !yf();
}
const PT = /* @__PURE__ */ new WeakSet(), yz = 100, vz = 8, kT = (e, i, o) => Math.hypot(e.clientX - i.clientX, e.clientY - i.clientY) > o, HT = (e) => e.preventDefault();
function bz(e, i, o = {}) {
  i = Bf(i);
  const [a, l, c] = _A(e, o), f = /* @__PURE__ */ new WeakMap(), h = (m) => {
    const p = m.currentTarget;
    if (!gz(m) || PT.has(m))
      return;
    o.stopPropagation && PT.add(m);
    const { count: y = 1, countTimeout: g = 0.3, hold: b = 0, repeat: x } = o, w = te.now(), T = /* @__PURE__ */ Le(b), E = /* @__PURE__ */ Le(g);
    let O = f.get(p);
    O?.expire(kT(O.event, m, yz)) ? O = void 0 : O && ($e(O.expire), f.delete(p));
    const N = O ? O.count + 1 : 1, _ = N >= y, V = _ && (b || x);
    let A = !b, L = 0, M;
    if (ng.add(p), O)
      M = O.handlers;
    else {
      const tt = i(p, m);
      M = typeof tt == "function" ? { onComplete: tt } : tt || {};
    }
    _ && A && M.onActive?.();
    const R = /* @__PURE__ */ Le(x);
    let z = T || R, k = w + z, W = !0;
    const X = () => {
      if (l.signal.aborted)
        return $e(X);
      let tt = Math.min(1 - (k - te.now()) / z, 1);
      W && tt < 1 && (tt = 0), W = !1, M.onHold?.(tt), !(tt < 1) && (A ? M.onRepeat?.(++L) : (A = !0, M.onActive?.()), x ? (W = !0, k += z = R) : $e(X));
    }, G = { ...l, capture: !0 }, $ = (tt, ct) => {
      if (Ja(tt))
        if (window.removeEventListener("pointerup", rt, G), window.removeEventListener("pointercancel", J, G), window.removeEventListener("pointermove", et, G), p.removeEventListener("contextmenu", HT), $e(X), ng.delete(p), yf() && (ct = !1), ct && !_) {
          const Y = te.now(), ut = (Et) => {
            const Rt = l.signal.aborted;
            if (Rt || Et === !0 || te.now() - Y > E)
              return $e(ut), f.delete(p), Rt || M.onComplete?.(tt, { success: !1 }), !0;
          };
          f.set(p, {
            count: N,
            event: m,
            handlers: M,
            expire: ut
          }), Lt.update(ut, !0);
        } else
          M.onComplete?.(tt, {
            success: ct && A
          });
    }, rt = (tt) => {
      $(tt, p === window || p === document || o.useGlobalTarget || LA(p, tt.target));
    }, J = (tt) => {
      $(tt, !1);
    }, et = (tt) => {
      Ja(tt) && ((x || !A) && kT(m, tt, vz) || y > 1 && yf()) && J(tt);
    };
    window.addEventListener("pointerup", rt, G), window.addEventListener("pointercancel", J, G), (V || y > 1) && window.addEventListener("pointermove", et, G), V && (Lt.update(X, !0), p.addEventListener("contextmenu", HT, {
      ...l,
      passive: !1
    }));
  };
  return a.forEach((m) => {
    (o.useGlobalTarget ? window : m).addEventListener("pointerdown", h, l), Ga(m) && (m.addEventListener("focus", () => pz(m, l), l), !mz(m) && !m.hasAttribute("tabindex") && (m.tabIndex = 0));
  }), c;
}
const Ic = /* @__PURE__ */ new WeakMap();
let Gc;
const jA = (e, i, o) => (a, l) => l && l[0] ? l[0][e + "Size"] : Wa(a) && "getBBox" in a ? a.getBBox()[i] : a[o], Sz = /* @__PURE__ */ jA("inline", "width", "offsetWidth"), xz = /* @__PURE__ */ jA("block", "height", "offsetHeight");
function Tz({ target: e, borderBoxSize: i }) {
  Ic.get(e)?.forEach((o) => {
    o(e, {
      get width() {
        return Sz(e, i);
      },
      get height() {
        return xz(e, i);
      }
    });
  });
}
function Ez(e) {
  e.forEach(Tz);
}
function Cz() {
  typeof ResizeObserver > "u" || (Gc = new ResizeObserver(Ez));
}
function wz(e, i) {
  Gc || Cz();
  const o = Ly(e);
  return o.forEach((a) => {
    let l = Ic.get(a);
    l || (l = /* @__PURE__ */ new Set(), Ic.set(a, l)), l.add(i), Gc?.observe(a);
  }), () => {
    o.forEach((a) => {
      const l = Ic.get(a);
      l?.delete(i), l?.size || Gc?.unobserve(a);
    });
  };
}
const Fc = /* @__PURE__ */ new Set();
let Pa;
function Az() {
  Pa = () => {
    const e = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Fc.forEach((i) => i(e));
  }, window.addEventListener("resize", Pa);
}
function Mz(e) {
  return Fc.add(e), Pa || Az(), () => {
    Fc.delete(e), !Fc.size && typeof Pa == "function" && (window.removeEventListener("resize", Pa), Pa = void 0);
  };
}
function ig(e, i) {
  return $a(typeof e == "function" ? Mz(e) : wz(e, i));
}
function Rz(...e) {
  const i = !Array.isArray(e[0]), o = i ? 0 : -1, a = e[0 + o], l = e[1 + o], c = e[2 + o], f = e[3 + o], h = QC(l, c, f);
  return i ? h(a) : h;
}
function Dz(e, i, o) {
  const a = e.get();
  let l = null, c;
  const f = typeof a == "string" ? a.replace(/[\d.-]+(?:e[-+]?\d+)?/gi, "") : void 0, h = (y) => c(f ? y + f : y), m = () => e.events?.animationStart?.notify(), p = () => {
    l && (l.stop(), l = null), e.animation = void 0;
  };
  if (e.attach((y, g) => {
    c = g;
    const b = Ba(y);
    if (l?.state === "running") {
      l.setTarget(b, o.velocity);
      return;
    }
    const x = Ba(e.get()), w = l ? l.getGeneratorVelocity() : e.getVelocity();
    if (p(), x === b)
      return;
    const T = {
      keyframes: [x, b],
      velocity: w,
      restDelta: 1e-3,
      restSpeed: 0.01,
      ...o,
      onUpdate: h
    }, E = l = new Kj({
      ...T,
      onPlay: m
    });
    e.animation = E, E.then(() => {
      l === E && (l = null, e.animation = void 0, e.events?.animationComplete?.notify());
    });
  }, p), be(i)) {
    let y = o.skipInitialAnimation === !0;
    const g = (T) => {
      y ? (y = !1, e.jump(IT(T, f), !1)) : e.set(IT(T, f));
    }, b = i.on("change", g), x = i.get();
    Ba(x) - Ba(e.get()) && g(x);
    const w = e.on("destroy", b);
    return () => {
      b(), w(), p();
    };
  }
  return p;
}
function IT(e, i) {
  return i ? e + i : e;
}
function Oz(e, i, o) {
  return Dz(e, i, { ...o, type: Ci });
}
let vf = {};
function Nz(e) {
  vf = e;
}
function zA() {
  return vf;
}
function Pf(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
function Tl(e) {
  return typeof e == "string" || Array.isArray(e);
}
const kf = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "whilePinch",
  "exit"
], GT = /* @__PURE__ */ ["initial"].concat(kf);
function Hf(e) {
  if (Pf(e.animate))
    return !0;
  for (let i = 0; i < GT.length; i++)
    if (Tl(e[GT[i]]))
      return !0;
  return !1;
}
function VA(e) {
  return !!(Hf(e) || e.variants);
}
function _z(e, i, o) {
  for (const a in i) {
    const l = i[a], c = o[a];
    if (be(l))
      e.addValue(a, l);
    else if (be(c))
      e.addValue(a, rn(l, { owner: e }));
    else if (c !== l)
      if (e.hasValue(a)) {
        const f = e.getValue(a);
        f.liveStyle === !0 ? f.jump(l) : f.hasAnimated || f.set(l);
      } else {
        const f = e.getStaticValue(a);
        e.addValue(a, rn(f !== void 0 ? f : l, { owner: e }));
      }
  }
  for (const a in o)
    i[a] === void 0 && e.removeValue(a);
  return i;
}
const FT = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
class Lz extends sA {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(i, o, a) {
    return {};
  }
  constructor({ parent: i, props: o, presenceContext: a, reducedMotionConfig: l, skipAnimations: c, blockInitialAnimation: f, visualState: h }, m = {}) {
    super(), this.children = /* @__PURE__ */ new Set(), this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.features = {}, this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.scheduleRender = () => {
      this.current && (this.requestFlush(), this.isAllPending = !0);
    }, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.renderNow = () => this.render();
    const { latestValues: p, motionValues: y } = h;
    this.latestValues = p, this.baseTarget = { ...p }, this.initialValues = o.initial ? { ...p } : {}, this.parent = i, this.props = o, this.presenceContext = a, this.depth = i ? i.depth + 1 : 0, this.reducedMotionConfig = l, this.skipAnimationsConfig = c, this.options = m, this.blockInitialAnimation = !!f, this.isControllingVariants = Hf(o), this.isVariantNode = VA(o), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(i && i.current);
    const g = this.scrapeMotionValuesFromProps(o, {}, this);
    for (const b in g) {
      const x = g[b];
      b !== "willChange" && p[b] !== void 0 && be(x) && (y && x.get() !== y[b] ? p[b] = x.get() : x.set(p[b]));
    }
  }
  mount(i) {
    const o = this.presenceContext;
    if (this.hasBeenMounted && o?.isPresent !== !1 && !o?.keepValuesOnRemount)
      for (const l in this.initialValues)
        this.values.get(l)?.jump(this.initialValues[l]), this.latestValues[l] = this.initialValues[l];
    if (this.current = i, Vf.set(i, this), this.projection?.instance || this.projection?.mount(i), this.isVariantNode && !this.isControllingVariants) {
      let l = this;
      do
        l = l.props.inherit !== !1 && l.parent;
      while (l && !l.isVariantNode);
      if (l) {
        const { variantChildren: c } = l;
        c.add(this), this.removeFromVariantTree = () => c.delete(this);
      }
    }
    this.values.forEach((l, c) => this.bindValue(c, l)), this.hasBeenMounted && this.scheduleRender();
    const { reducedMotionConfig: a } = this;
    this.shouldReduceMotion = a !== "never" && (a === "always" || (DA.current || Yj(), tg.current)), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    this.projection?.unmount(), $e(this.notifyUpdate);
    for (const i in this.bindings) {
      const o = this.bindings[i];
      o && this.stop(o);
    }
    this.bindings = {}, this.shared = void 0, this.numPending = 0, this.isAllPending = !1, this.removeFromVariantTree?.(), this.parent?.removeChild(this);
    for (const i in this.events)
      this.events[i].clear();
    for (const i in this.features) {
      const o = this.features[i];
      o && (o.unmount(), o.isMounted = !1);
    }
    this.current = null;
  }
  addChild(i) {
    this.children.add(i), (this.enteringChildren || (this.enteringChildren = /* @__PURE__ */ new Set())).add(i);
  }
  removeChild(i) {
    this.children.delete(i), this.enteringChildren?.delete(i);
  }
  bindValue(i, o) {
    const a = o?.accelerate;
    if (a?.bind && jl.has(i) && this.current instanceof HTMLElement) {
      this.unbind(i), this.values.set(i, o);
      const l = o.get();
      l !== void 0 && (this.latestValues[i] = l), this.bindings[i] = {
        stop: a.bind(this.current, i, a)
      };
      return;
    }
    if (this.isSilent = !0, super.bindValue(i, o), this.isSilent = !1, o && typeof window < "u" && window.MotionCheckAppearSync) {
      const l = this.bindings[i];
      if (l) {
        const { stop: c } = l, f = window.MotionCheckAppearSync(this, i, o);
        l.stop = () => {
          c?.(), f?.();
        };
      }
    }
  }
  hasValue(i) {
    return this.values.has(i);
  }
  getStaticValue(i) {
    return this.latestValues[i];
  }
  /**
   * Set the latest value of a key without a motion value. It's written
   * by the next render.
   */
  setStaticValue(i, o) {
    this.latestValues[i] = o;
  }
  /**
   * Keys that have a latest value but no motion value are bound when
   * they're first rendered.
   */
  queueAll(i) {
    if (!i)
      for (const o in this.latestValues)
        this.bindings[o] || this.bindValue(o);
    super.queueAll(i);
  }
  onChange(i) {
    this.props.onUpdate && Lt.preRender(this.notifyUpdate), this.projection && We.has(i) && (this.projection.isTransformDirty = !0);
  }
  sortNodePosition(i) {
    return !this.current || !i.current || !this.sortInstanceNodePosition || this.type !== i.type ? 0 : this.sortInstanceNodePosition(this.current, i.current);
  }
  updateFeatures() {
    let i = "animation";
    for (i in vf) {
      const o = vf[i];
      if (!o)
        continue;
      const { isEnabled: a, Feature: l } = o;
      if (!this.features[i] && l && a(this.props) && (this.features[i] = new l(this)), this.features[i]) {
        const c = this.features[i];
        c.isMounted ? c.update() : (c.mount(), c.isMounted = !0);
      }
    }
  }
  /**
   * Measure the current viewport box with or without transforms.
   * Only measures axis-aligned boxes, rotate and skew must be manually
   * removed with a re-render to work.
   */
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Re();
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(i, o) {
    const { transformTemplate: a, onUpdate: l } = this.props;
    (i.transformTemplate || a) && this.current && (this.requestFlush(), this.queueAll()), (i.transformTemplate && !a || i.onUpdate && !l) && Za.get(this.current)?.demote(), this.prevProps = this.props, this.props = i, this.prevPresenceContext = this.presenceContext, this.presenceContext = o;
    for (let c = 0; c < FT.length; c++) {
      const f = FT[c], h = i["on" + f];
      this.propEventSubscriptions[f]?.(), this.propEventSubscriptions[f] = h ? this.on(f, h) : void 0;
    }
    this.prevMotionValues = _z(this, this.scrapeMotionValuesFromProps(i, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue?.();
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(i) {
    return this.props.variants?.[i];
  }
  /**
   * Returns the defined default transition on this component.
   */
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getValue(i, o) {
    return this.props.values?.[i] || super.getValue(i, o);
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(i, o) {
    let a = this.latestValues[i] !== void 0 || !this.current ? this.latestValues[i] : this.getBaseTargetFromProps(this.props, i) ?? this.readValueFromInstance(this.current, i, this.options);
    return a != null && (typeof a == "string" && (ty(a) || ny(a)) ? a = parseFloat(a) : (
      /**
       * If the value as read isn't animatable (e.g. "none") but
       * the target is, derive an animatable none from the target.
       * A value is animatable if it's a number or contains a
       * number or color, which is cheaper to check than trying
       * every value type in turn.
       */
      typeof a != "number" && !Ei.test(a) && Ei.test(o) && (a = Cy(i, o))
    ), this.setBaseTarget(i, be(a) ? a.get() : a)), be(a) ? a.get() : a;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(i, o) {
    this.baseTarget[i] = o;
  }
  on(i, o) {
    return (this.events[i] || (this.events[i] = new Xa())).add(o);
  }
  notify(i, ...o) {
    this.events[i]?.notify(...o);
  }
  scheduleRenderMicrotask() {
    Us.render(this.renderNow);
  }
}
class BA extends Lz {
  /**
   * Declared rather than implicit, as the implicit constructor compiles
   * to super(...arguments), which is slow to run per element.
   */
  constructor(i, o) {
    super(i, o), this.KeyframeResolver = eA;
  }
  sortInstanceNodePosition(i, o) {
    return i.compareDocumentPosition(o) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(i, o) {
    const a = i.style;
    return a ? a[o] : void 0;
  }
  /**
   * A transformTemplate is called even when no transform is set.
   */
  queueAll(i) {
    super.queueAll(i), this.props.transformTemplate && this.queue(Vy(this.current, this));
  }
  /**
   * Projection styles are written over the values, after any of them
   * is written.
   */
  flush() {
    this.projection?.prepareFlush(this), super.flush(), this.current && this.projection?.applyProjectionStyles(this.current.style, this.props.style);
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: i } = this.props;
    be(i) && (this.childSubscription = i.on("change", (o) => {
      this.current && (this.current.textContent = `${o}`);
    }));
  }
}
class ks {
  constructor(i) {
    this.isMounted = !1, this.node = i;
  }
  update() {
  }
}
function UA(e, { layout: i, layoutId: o }) {
  return We.has(e) || e.startsWith("origin") || (i || o !== void 0) && (!!yo[e] || e === "opacity");
}
function ky(e, i, o) {
  const a = e.style, l = i?.style, c = {};
  if (!a)
    return c;
  for (const f in a)
    (be(a[f]) || l && be(l[f]) || UA(f, e) || o?.getValue(f)?.liveStyle !== void 0) && (c[f] = a[f]);
  return c;
}
function jz(e) {
  return window.getComputedStyle(e);
}
class zz extends BA {
  /**
   * Declared rather than implicit, as the implicit constructor compiles
   * to super(...arguments), which is slow to run per element.
   */
  constructor(i, o) {
    super(i, o), this.type = "html", this.bind = oA;
  }
  mount(i) {
    super.mount(i);
  }
  readValueFromInstance(i, o) {
    if (We.has(o))
      return this.projection?.isProjecting ? Qa(o) : Nw(i, o);
    {
      const a = jz(i), l = (d_(o) ? a.getPropertyValue(o) : a[o]) || 0;
      return typeof l == "string" ? l.trim() : l;
    }
  }
  measureInstanceViewportBox(i, { transformPagePoint: o }) {
    return By(i, o);
  }
  scrapeMotionValuesFromProps(i, o, a) {
    return ky(i, o, a);
  }
}
function PA(e, i, o) {
  const a = ky(e, i, o);
  for (const l in e)
    if (l !== "children" && (be(e[l]) || be(i[l]))) {
      const c = Ki.indexOf(l) !== -1 ? "attr" + l.charAt(0).toUpperCase() + l.substring(1) : l;
      a[c] = e[l];
    }
  return a;
}
class Vz extends BA {
  /**
   * Declared rather than implicit, as the implicit constructor compiles
   * to super(...arguments), which is slow to run per element.
   */
  constructor(i, o) {
    super(i, o), this.type = "svg", this.measureInstanceViewportBox = Re, this.bind = uA;
  }
  getBaseTargetFromProps(i, o) {
    return We.has(o) ? super.getBaseTargetFromProps(i, o) ?? Qa(o) : i[o];
  }
  /**
   * An independent transform's origin is never read from the DOM, so it
   * starts from its latest or default value and renders on mount.
   */
  getDefaultValue(i) {
    return We.has(i) ? this.latestValues[i] ?? Qa(i) : void 0;
  }
  readValueFromInstance(i, o) {
    return cA(i, o);
  }
  scrapeMotionValuesFromProps(i, o, a) {
    return PA(i, o, a);
  }
}
function kA(e, i) {
  if (!Array.isArray(i))
    return !1;
  const o = i.length;
  if (o !== e.length)
    return !1;
  for (let a = 0; a < o; a++)
    if (i[a] !== e[a])
      return !1;
  return !0;
}
const Bz = [...kf].reverse(), sg = {}, qT = (e) => e?.out === !0 ? e : e?.out;
function Uz(e) {
  let i = (h) => Promise.all(h.map(({ animation: m, options: p }) => Gx(e, m, p))), o = YT(), a = !0, l = !1;
  function c(h) {
    const { props: m, parent: p, manuallyAnimateOnMount: y } = e, { initial: g } = m, b = a || l, x = [], w = (A = g) => typeof A != "boolean" && To(e, Array.isArray(A) ? A[0] : A, e.presenceContext?.custom) || void 0;
    let T, E = {}, O = 1 / 0, N = e;
    do
      N = N.props.inherit !== !1 && N.parent;
    while (N && !N.isControllingVariants);
    const _ = b && qT(w(g ?? (N && N.props.initial))?.transition);
    if (Bz.forEach((A, L) => {
      const M = o[A], R = m[A], z = N && N.props[A], k = R !== void 0 ? R : Tl(z) || z === !1 ? z : void 0, W = Tl(k), X = A === h ? M.isActive : null, G = W && R === void 0 && !(b && y);
      if (M.protectedKeys = E, !M.isActive && X === null || !k && !M.prevProp || Pf(k) || typeof k == "boolean")
        return;
      if (X === !1 && (O = L), A === "exit" && M.isActive && X !== !0) {
        E = {
          ...E,
          ...M.prevResolvedValues
        };
        return;
      }
      const $ = Pz(M.prevProp, k);
      let rt = $ || W && (X && !G || L > O), J = !1;
      const et = Array.isArray(k) ? k : [k], tt = {};
      let ct;
      if (X !== !1)
        for (const ut of et) {
          const { transition: Et, transitionEnd: Rt, ...B } = To(e, ut, Qw(e, A)) || {};
          Object.assign(tt, B, Rt), ct = qT(Et) || ct;
        }
      const { prevResolvedValues: Y } = M;
      M.protectedKeys = { ...E };
      for (const ut in { ...Y, ...tt }) {
        if (ut in E)
          continue;
        const Et = tt[ut], Rt = Y[ut], B = Array.isArray(Et) && Array.isArray(Rt) ? !kA(Et, Rt) || $ : Et !== Rt;
        let Q;
        if (B && Et == null)
          T || (T = /* @__PURE__ */ new Map()), T.has(ut) || T.set(ut, M.prevOut);
        else if (B || Et !== void 0 && T?.has(ut)) {
          rt = !0, Q = T?.get(ut) || _, T?.delete(ut) && (J = !0), M.needsAnimating[ut] = !0;
          const Z = e.getValue(ut);
          Z && (Z.liveStyle = !1);
        } else
          M.protectedKeys[ut] = !0;
        M.out[ut] = Q;
      }
      if (M.prevProp = k, M.prevResolvedValues = tt, M.prevOut = ct, M.isActive && (E = { ...E, ...tt }), rt && (!(G && $) || J))
        for (const ut of et) {
          const Et = { type: A };
          if (typeof ut == "string" && b && y && p?.enteringChildren) {
            const Rt = To(p, ut)?.transition?.delayChildren;
            Et.delay = Xw(p.enteringChildren, e, Rt);
          }
          x.push({ animation: ut, options: Et });
        }
    }), T?.size) {
      const A = {}, L = w();
      let M = L?.transition;
      T.forEach((R, z) => {
        R && (M = {
          ...M || e.getDefaultTransition(),
          [z]: R
        });
        const k = e.getValue(z);
        k && (k.liveStyle = !0);
        const W = L && !Array.isArray(g) ? L[z] : void 0, X = e.getBaseTargetFromProps(m, z);
        A[z] = (W !== void 0 ? W : X !== void 0 && !be(X) ? X : e.initialValues[z] === void 0 ? e.baseTarget[z] : void 0) ?? null;
      }), M && (A.transition = M), x.push({ animation: A });
    }
    const V = b && e.blockInitialAnimation || a && !y && (m.initial === !1 || m.initial === m.animate);
    return a = l = !1, !V && x.length ? i(x) : Promise.resolve();
  }
  function f(h, m) {
    if (o[h].isActive === m)
      return Promise.resolve();
    e.variantChildren?.forEach((y) => y.animationState?.setActive(h, m)), o[h].isActive = m;
    const p = c(h);
    for (const y in o)
      o[y].protectedKeys = sg;
    return p;
  }
  return {
    animateVisualElement: Gx,
    setTarget: $w,
    animateChanges: c,
    setActive: f,
    /**
     * Allows tests to inject a mocked animate function.
     * @internal
     */
    setAnimateFunction: (h) => {
      i = h(e);
    },
    getState: () => o,
    reset: () => {
      o = YT(), l = !0;
    }
  };
}
function Pz(e, i) {
  return typeof i == "string" ? i !== e : Array.isArray(i) ? !kA(i, e) : !1;
}
function YT() {
  const e = {};
  for (const i of kf)
    e[i] = {
      isActive: i === "animate",
      protectedKeys: sg,
      needsAnimating: {},
      prevResolvedValues: sg,
      out: {}
    };
  return e;
}
function HA(e, i, o) {
  Ay();
  const a = be(e) ? e : rn(e);
  return a.run(zl(void 0, "", a, i, o)), a.animation;
}
const kz = {
  setProperty(e, i) {
    this[e] = i;
  }
};
function IA(e, i, o, a) {
  const l = {}, c = {
    style: Object.create(kz),
    attrs: l,
    tagName: a,
    ownerSVGElement: a && null,
    /**
     * A framework takes the dash attributes by their camel case
     * names.
     */
    setAttribute: (h, m) => l[h.replace(/^stroke-d/, "strokeD")] = m,
    removeAttribute: (h) => delete l[h]
  }, f = { latestValues: i, getProps: () => o };
  for (const h in i) {
    const m = e(c, f, h);
    m.shared || m();
  }
  o.transformTemplate && Vy(c, f);
  for (const h in f.shared)
    f.shared[h]();
  return c;
}
const Hz = (e, i, o) => (e.tagName === "svg" ? o !== "viewBox" : rA.includes(o)) ? Uf(e, i, o) : lA(e, i, o);
let XT = !1;
function Iz(e) {
  return !!this[e];
}
function Vl() {
  if (XT)
    return zA();
  const e = {
    animation: ["variants", ...kf],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"]
  }, i = {};
  for (const o in e) {
    const a = e[o];
    i[o] = {
      isEnabled: (l) => a.some(Iz, l)
    };
  }
  return Nz(i), XT = !0, i;
}
function El(e) {
  const i = Vl();
  for (const o in e)
    i[o] = {
      ...i[o],
      ...e[o]
    };
}
let Gz = 0;
class GA extends ks {
  constructor() {
    super(...arguments), this.id = Gz++;
  }
  update() {
    const { presenceContext: i, animationState: o } = this.node;
    if (!i || !o)
      return;
    this.stop || (this.stop = i.register?.(this.id, this.node));
    const { isPresent: a, onExitComplete: l } = i;
    if (a === !this.exit)
      return;
    if (a) {
      if (this.exit === !0) {
        const { initial: f } = this.node.getProps();
        if (f && !Array.isArray(f)) {
          const { transition: h, transitionEnd: m, ...p } = To(this.node, f) || {};
          for (const y in p)
            this.node.getValue(y)?.jump(p[y]);
        }
        this.node.blockInitialAnimation = !1, o.reset(), o.animateChanges();
      } else
        o.setActive("exit", !1);
      this.exit = void 0;
      return;
    }
    const c = this.exit = o.setActive("exit", !0);
    l && c.then(() => {
      this.exit === c && (this.exit = !0, l(this.id));
    });
  }
  mount() {
    this.update();
  }
  unmount() {
    this.stop?.(), this.stop = void 0;
  }
}
let KT = !1;
const Fz = () => {
  KT || (KT = !0, El({ exit: { Feature: GA } }));
}, Ps = /* @__PURE__ */ S.createContext({
  transformPagePoint: (e) => e,
  isStatic: !1,
  reducedMotion: "never"
});
function ZT(e, i) {
  if (typeof e == "function")
    return e(i);
  e != null && (e.current = i);
}
function qz(...e) {
  return (i) => {
    let o = !1;
    const a = e.map((l) => {
      const c = ZT(l, i);
      return !o && typeof c == "function" && (o = !0), c;
    });
    if (o)
      return () => {
        for (let l = 0; l < a.length; l++) {
          const c = a[l];
          typeof c == "function" ? c() : ZT(e[l], null);
        }
      };
  };
}
function Yz(...e) {
  return S.useCallback(qz(...e), e);
}
const QT = (e) => {
  const { width: i, height: o } = e?.getBoundingClientRect() || {};
  return [
    i / e?.offsetWidth || 1,
    o / e?.offsetHeight || 1
  ];
}, FA = (e) => {
  let { left: i, top: o } = e.getBoundingClientRect(), a = e;
  for (; a = a.parentElement || a.parentNode?.host; ) {
    const { scrollLeft: f, scrollTop: h } = a;
    if (f || h) {
      const [m, p] = QT(a);
      i += f * m, o += h * p;
    }
    if (getComputedStyle(a).position === "fixed")
      break;
  }
  const [l, c] = QT(e.offsetParent);
  return [i / l, o / c];
};
class Xz extends S.Component {
  getSnapshotBeforeUpdate(i) {
    const o = this.props.getElement();
    if (Ga(o) && i.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const a = o.offsetParent, l = Ga(a) && a.offsetWidth || 0, c = Ga(a) && a.offsetHeight || 0, f = getComputedStyle(o), h = this.props.sizeRef.current;
      h.height = parseFloat(f.height), h.width = parseFloat(f.width), h.top = o.offsetTop, h.left = o.offsetLeft, h.right = l - h.width - h.left, h.bottom = c - h.height - h.top, h.direction = f.direction, h.point = FA(o);
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function Kz({ children: e, isPresent: i, anchorX: o, anchorY: a, root: l, pop: c, popNode: f }) {
  const h = S.useId(), m = S.useRef(null), p = S.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: "ltr"
  }), { nonce: y } = S.useContext(Ps), g = c !== !1 ? e.props?.ref ?? e?.ref : void 0, b = Yz(m, g), x = () => m.current || f?.current?.current, w = (T) => {
    const { width: E, height: O, top: N, left: _, right: V, bottom: A, direction: L } = p.current, M = L === "rtl", R = o === "left" ? M ? `right:${V}` : `left:${_}` : M ? `left:${_}` : `right:${V}`, z = a === "bottom" ? `bottom:${A}` : `top:${N}`;
    T?.insertRule(`[data-motion-pop-id="${h}"]{position:absolute!important;width:${E}px!important;height:${O}px!important;${R}px!important;${z}px!important}`);
  };
  return S.useInsertionEffect(() => {
    const { width: T, height: E } = p.current, O = x();
    if (i || !O)
      return;
    const N = O.hasAttribute("inert"), _ = () => {
      N || O.removeAttribute("inert");
    };
    if (O.setAttribute("inert", ""), c === !1 || !T || !E)
      return _;
    O.dataset.motionPopId = h;
    const V = O.ownerDocument, A = V.createElement("style");
    y && (A.nonce = y);
    const L = l ?? V.head;
    L.appendChild(A), w(A.sheet);
    let M = 0, R = 0;
    return Us.setup(() => {
      const [z, k] = FA(O);
      M = p.current.point[0] - z, R = p.current.point[1] - k;
    }), Us.read(() => {
      const { sheet: z } = A;
      if (!z || !M && !R)
        return;
      const k = p.current;
      k.left += M, k.right -= M, k.top += R, k.bottom -= R, z.deleteRule(0), w(z);
    }), () => {
      _(), O.removeAttribute("data-motion-pop-id"), L.contains(A) && L.removeChild(A);
    };
  }, [i]), D.jsx(Xz, { isPresent: i, getElement: x, sizeRef: p, pop: c, children: c === !1 ? e : S.cloneElement(e, { ref: b }) });
}
const Zz = ({ children: e, initial: i, isPresent: o, onExitComplete: a, custom: l, presenceAffectsLayout: c, mode: f, anchorX: h, anchorY: m, root: p }) => {
  Fz();
  const y = $i(Qz), g = S.useId(), b = S.useRef(), x = S.useRef(o), w = S.useRef(a);
  zs(() => {
    x.current = o, w.current = a;
  });
  let T = !0, E = S.useMemo(() => (T = !1, {
    id: g,
    initial: i,
    isPresent: o,
    custom: l,
    onExitComplete: (O) => {
      y.set(O, !0);
      for (const N of y.values())
        if (!N)
          return;
      a && a();
    },
    register: (O, N) => (y.set(O, !1), N && N.parent?.presenceContext?.id !== g && (b.current = N), () => {
      y.delete(O), !x.current && !y.size && w.current?.();
    })
  }), [o, y, a]);
  return c && T && (E = { ...E }), S.useMemo(() => {
    y.forEach((O, N) => y.set(N, !1));
  }, [o]), S.useEffect(() => {
    !o && !y.size && a && a();
  }, [o]), e = D.jsx(Kz, { pop: f === "popLayout", isPresent: o, anchorX: h, anchorY: m, root: p, popNode: b, children: e }), D.jsx(Af.Provider, { value: E, children: e });
};
function Qz() {
  return /* @__PURE__ */ new Map();
}
function Hy(e = !0) {
  const i = S.useContext(Af);
  if (i === null)
    return [!0, null];
  const { isPresent: o, onExitComplete: a, register: l } = i, c = S.useId();
  S.useEffect(() => {
    if (e)
      return l(c);
  }, [e]);
  const f = S.useCallback(() => e && a && a(c), [c, a, e]);
  return !o && a ? [!1, f] : [!0];
}
const Wr = (e) => e.key || "";
function $T(e) {
  const i = [];
  return S.Children.forEach(e, (o) => {
    S.isValidElement(o) && i.push(o);
  }), i;
}
const qc = ({ children: e, custom: i, initial: o = !0, onExitComplete: a, presenceAffectsLayout: l = !0, mode: c = "sync", propagate: f = !1, anchorX: h = "left", anchorY: m = "top", root: p }) => {
  const [y, g] = Hy(f), b = S.useMemo(() => $T(e), [e]), x = f && !y ? [] : b.map(Wr), w = S.useRef(!0), T = $i(() => /* @__PURE__ */ new Map()), E = S.useRef(/* @__PURE__ */ new Set()), [O, N] = S.useState(b), [_, V] = S.useState(b);
  zs(() => {
    f && !y && !_.length && g?.();
  }, [y, f, _.length, g]);
  const A = S.useRef();
  S.useEffect(() => () => {
    const R = A.current;
    A.current = void 0, R?.();
  }, [_]), zs(() => {
    w.current = !1;
    for (let R = 0; R < _.length; R++) {
      const z = Wr(_[R]);
      x.includes(z) ? (T.delete(z), E.current.delete(z)) : T.get(z) !== !0 && T.set(z, !1);
    }
  }, [_, x.length, x.join("-")]);
  const L = [];
  if (b !== O) {
    let R = [...b], z = 0;
    for (const k of _) {
      const W = x.indexOf(Wr(k));
      W === -1 ? (R.splice(z++, 0, k), L.push(k)) : z = W + L.length + 1;
    }
    return L.every((k) => T.get(Wr(k))) ? R = b : c === "wait" && (R = L), V($T(R)), N(b), null;
  }
  const { forceRender: M } = S.useContext(Wg);
  return D.jsx(D.Fragment, { children: _.map((R) => {
    const z = Wr(R), k = f && !y ? !1 : b === _ || x.includes(z), W = () => {
      if (E.current.has(z))
        return;
      if (T.has(z))
        E.current.add(z), T.set(z, !0);
      else
        return;
      let X = !0;
      T.forEach((G) => {
        G || (X = !1);
      }), X && (M?.(), N([]), f && g?.(), A.current = a);
    };
    return D.jsx(Zz, { isPresent: k, initial: !w.current || o ? void 0 : !1, custom: i, presenceAffectsLayout: l, mode: c, root: p, onExitComplete: k ? void 0 : W, anchorX: h, anchorY: m, children: R }, z);
  }) });
}, qA = /* @__PURE__ */ S.createContext({
  strict: !1
});
function Iy({ children: e, features: i, strict: o = !1 }) {
  const [, a] = S.useState(!ip(i)), l = S.useRef(void 0);
  if (!ip(i)) {
    const { renderer: c, ...f } = i;
    l.current = c, El(f);
  }
  return S.useEffect(() => {
    ip(i) && i().then(({ renderer: c, ...f }) => {
      El(f), l.current = c, S.startTransition(() => a(!0));
    }, De);
  }, []), D.jsx(qA.Provider, { value: { renderer: l.current, strict: o }, children: e });
}
function ip(e) {
  return typeof e == "function";
}
function $z({ children: e, ...i }) {
  const o = S.useContext(Ps);
  i = { ...o, ...i }, i.transition = Ry(i.transition, o.transition), i.isStatic = $i(() => i.isStatic);
  const a = S.useMemo(() => i, [
    JSON.stringify(i.transition),
    i.transformPagePoint,
    i.reducedMotion,
    i.skipAnimations,
    i.isValidProp
  ]);
  return D.jsx(Ps.Provider, { value: a, children: e });
}
const Bl = /* @__PURE__ */ S.createContext({});
function Jz(e, i) {
  if (Hf(e)) {
    const { initial: o, animate: a } = e;
    return {
      initial: o === !1 || Tl(o) ? o : void 0,
      animate: Tl(a) ? a : void 0
    };
  }
  return e.inherit !== !1 ? i : {};
}
function Wz(e) {
  const { initial: i, animate: o } = Jz(e, S.useContext(Bl));
  return S.useMemo(() => ({ initial: i, animate: o }), [JT(i), JT(o)]);
}
function JT(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
function YA(e, i, o) {
  for (const a in i)
    !be(i[a]) && !UA(a, o) && (e[a] = i[a]);
}
function t5(e, i) {
  return S.useMemo(() => ({ ...IA(Uf, i, e).style }), [i]);
}
function e5(e, i) {
  const o = e.style || {}, a = {};
  return YA(a, o, e), Object.assign(a, t5(e, i)), a;
}
function n5(e, i) {
  const o = {}, a = e5(e, i);
  return e.drag && e.dragListener !== !1 && (o.draggable = !1, a.userSelect = a.WebkitUserSelect = a.WebkitTouchCallout = "none", a.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (o.tabIndex = 0), o.style = a, o;
}
function i5(e, i, o, a) {
  const l = S.useMemo(() => {
    const { attrs: c, style: f } = IA(Hz, i, e, a);
    return { ...c, style: { ...f } };
  }, [i]);
  if (e.style) {
    const c = {};
    return YA(c, e.style, e), { ...l, style: { ...c, ...l.style } };
  }
  return l;
}
const s5 = /* @__PURE__ */ new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "tap",
  "propagate",
  "ignoreStrict",
  "viewport",
  "pinch"
]);
function bf(e) {
  return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || s5.has(e);
}
function o5(e, i) {
  return e.startsWith("on") ? !bf(e) : i?.(e) ?? !bf(e);
}
function a5(e, i, o, a) {
  const l = {};
  for (const c in e)
    if (!(c === "values" && typeof e.values == "object") && !be(e[c])) {
      if (c === "fx") {
        e.fx && (l.fx = "");
        continue;
      }
      (o5(c, a) || o === !0 && bf(c) || !i && !bf(c) || // If trying to use native HTML drag events, forward drag listeners
      e.draggable && c.startsWith("onDrag")) && (l[c] = e[c]);
    }
  return l;
}
const r5 = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view"
];
function Gy(e) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof e != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    e.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(r5.indexOf(e) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(e))
    )
  );
}
function l5(e, i, o, { latestValues: a }, l, c = !1, f, h) {
  const p = (f ?? Gy(e) ? i5 : n5)(i, a, l, e), y = a5(i, typeof e == "string", c, h), { children: g } = i, b = S.useMemo(() => be(g) ? g.get() : g, [g]);
  return S.createElement(e, e !== S.Fragment ? {
    ...y,
    ...p,
    ref: o,
    children: b
  } : { children: b });
}
function u5({ scrapeMotionValuesFromProps: e }, i, o, a) {
  const l = {};
  return {
    latestValues: c5(i, o, a, e, l),
    motionValues: l
  };
}
function c5(e, i, o, a, l) {
  const c = {}, f = a(e, {});
  for (const x in f)
    c[x] = l[x] = zc(f[x]);
  let { initial: h, animate: m } = e;
  const p = Hf(e), y = VA(e);
  i && y && !p && e.inherit !== !1 && (h === void 0 && (h = i.initial), m === void 0 && (m = i.animate));
  let g = o ? o.initial === !1 : !1;
  g = g || h === !1;
  const b = g ? m : h;
  if (b && typeof b != "boolean" && !Pf(b)) {
    const x = Array.isArray(b) ? b : [b];
    for (let w = 0; w < x.length; w++) {
      const T = Zw(e, x[w]);
      if (T) {
        const { transitionEnd: E, transition: O, ...N } = T;
        for (const _ in N) {
          let V = N[_];
          if (Array.isArray(V)) {
            const A = g ? V.length - 1 : 0;
            V = V[A];
          }
          V !== null && (c[_] = _ === "opacity" && V === 0 && !g && !f.opacity ? 1e-3 : V);
        }
        for (const _ in E)
          c[_] = E[_];
      }
    }
  }
  return c;
}
const XA = (e) => (i, o) => {
  const a = S.useContext(Bl), l = S.useContext(Af), c = () => u5(e, i, a, l);
  return o ? c() : $i(c);
}, f5 = /* @__PURE__ */ XA({
  scrapeMotionValuesFromProps: ky
}), d5 = /* @__PURE__ */ XA({
  scrapeMotionValuesFromProps: PA
});
function WT(e, i, o = (a, l) => a === l) {
  if (e === i)
    return !0;
  const a = e?.constructor;
  if (!i || a !== i.constructor || a !== Object && a !== Array)
    return !1;
  let l = 0;
  for (const c in i)
    if (l++, !o(e[c], i[c]))
      return !1;
  for (const c in e)
    l--;
  return !l;
}
const KA = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
function h5(e, i, o) {
  const a = S.useRef(o);
  S.useInsertionEffect(() => {
    a.current = o;
  });
  const l = S.useRef(null);
  return S.useCallback((c) => {
    c && e.onMount?.(c), i && (c ? i.mount(c) : i.unmount());
    const f = a.current;
    if (typeof f == "function")
      if (c) {
        const h = f(c);
        typeof h == "function" && (l.current = h);
      } else l.current ? (l.current(), l.current = null) : f(c);
    else f && (f.current = c);
  }, [i]);
}
const Fy = /* @__PURE__ */ S.createContext({});
function m5(e, i, o, a, l, c) {
  const { visualElement: f, project: h } = S.useContext(Bl), m = S.useContext(qA), p = S.useContext(Af), y = S.useContext(Ps), g = y.reducedMotion, b = y.skipAnimations, x = S.useRef(null), w = S.useRef(!1);
  a = a || m.renderer, !x.current && a && (x.current = a(e, {
    visualState: i,
    parent: f,
    props: o,
    presenceContext: p,
    blockInitialAnimation: p ? p.initial === !1 : !1,
    reducedMotionConfig: g,
    skipAnimations: b,
    isSVG: c
  }), w.current && x.current && (x.current.manuallyAnimateOnMount = !0));
  const T = x.current, E = S.useContext(Fy);
  T && l && (T.type === "html" || T.type === "svg") && (h?.(), l.create(T, o, E)), S.useInsertionEffect(() => {
    T && T.props !== o && T.update(o, p);
  });
  const O = o[Jw], N = S.useRef(!!O && typeof window < "u" && !window.MotionHandoffIsComplete?.(O) && window.MotionHasOptimisedAnimation?.(O));
  return zs(() => {
    !w.current || !T || (T.animationState?.animateChanges(), T.enteringChildren = void 0);
  }, []), zs(() => {
    w.current = !0, T && (window.MotionIsMounted = !0, T.updateFeatures(), T.scheduleRenderMicrotask(), N.current && T.animationState?.animateChanges());
  }), S.useEffect(() => {
    T && (N.current || T.animationState?.animateChanges(), N.current && (queueMicrotask(() => {
      window.MotionHandoffMarkAsComplete?.(O);
    }), N.current = !1), T.enteringChildren = void 0);
  }), T;
}
function tE(e, { forwardMotionProps: i = !1, type: o } = {}, a, l, c) {
  a && El(a);
  const f = o ? o === "svg" : Gy(e), h = f ? d5 : f5;
  function m(g, b) {
    let x;
    const w = y5(g);
    $i(() => !!Hc.current?.sharedNodes.get(w)?.lead && g.initial) && (g = { ...g, initial: !1 });
    const T = {
      ...S.useContext(Ps),
      ...g,
      layoutId: w
    }, { isStatic: E, isValidProp: O } = T, N = Wz(g), _ = h(g, E);
    if (E && p5(g), !E && typeof window < "u") {
      const V = c?.(T, N), A = S.useRef(void 0), L = v5(T);
      N.visualElement = m5(e, _, T, l, L.ProjectionNode, f), (L.isEnabled || N.visualElement?.projection?.options.layoutId) && (x = A.current || (A.current = V || L.MeasureLayout));
    }
    return D.jsxs(Bl.Provider, { value: N, children: [x && N.visualElement ? D.jsx(x, { visualElement: N.visualElement, ...T }) : null, l5(e, g, h5(_, N.visualElement, b), _, E, i, f, O)] });
  }
  m.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
  const p = S.forwardRef(m), y = typeof e == "string" ? S.memo(p, g5) : p;
  return y[KA] = e, y;
}
function p5(e) {
  const [, i] = S.useReducer((o) => o + 1, 0);
  S.useEffect(() => {
    const o = [], a = () => queueMicrotask(i), l = (c = {}) => {
      for (const f in c) {
        const h = c[f];
        be(h) && o.push(h.on("change", a));
      }
    };
    return l(e), l(e.style), () => o.forEach((c) => c());
  });
}
const g5 = (e, i) => !i.layout && i.layoutId === void 0 && !i.drag && WT(e, i, WT);
function y5({ layoutId: e }) {
  const i = S.useContext(Wg).id;
  return i && e !== void 0 ? i + "-" + e : e;
}
function v5(e) {
  const { drag: i, layout: o } = Vl();
  return {
    ...i,
    ...o,
    isEnabled: i?.isEnabled(e) || o?.isEnabled(e)
  };
}
function b5(e, i, o) {
  if (typeof Proxy > "u")
    return tE;
  const a = /* @__PURE__ */ new Map(), l = (f, h) => tE(f, h, e, i, o), c = l;
  return new Proxy(c, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (f, h) => h === "create" ? l : (a.has(h) || a.set(h, l(h)), a.get(h))
  });
}
const ZA = (e, i) => i.isSVG ?? Gy(e) ? new Vz(i) : new zz(i, {
  allowProjection: e !== S.Fragment
});
class QA extends ks {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(i) {
    super(i), i.animationState || (i.animationState = Uz(i));
  }
  updateAnimationControlsSubscription() {
    const { animate: i } = this.node.getProps();
    Pf(i) && (this.unmountControls = i.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    this.node.getProps().animate !== this.node.prevProps?.animate && this.updateAnimationControlsSubscription();
  }
  unmount() {
    this.node.animationState.reset(), this.unmountControls?.();
  }
}
const S5 = {
  animation: {
    Feature: QA
  },
  exit: {
    Feature: GA
  }
};
let dl;
const x5 = (e) => {
  dl = Ja(e) ? e : void 0;
}, Sf = () => {
  dl = void 0;
}, eE = {
  pointerdown: x5,
  pointerup: Sf,
  pointercancel: Sf
}, nE = (e) => {
  for (const i in eE)
    window[e](i, eE[i], !0);
};
function T5() {
  return typeof window > "u" ? Sf : (nE("addEventListener"), () => {
    nE("removeEventListener"), Sf();
  });
}
class $A extends ks {
  constructor(i) {
    super(i), this.removeGroupControls = De, this.removeListeners = De, this.controls = new cz(i);
  }
  mount() {
    const { dragControls: i } = this.node.getProps();
    i && (this.removeGroupControls = i.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || De;
    const { current: o } = this.node;
    dl && o?.contains(dl.target) && this.controls.press(dl);
  }
  update() {
    const { dragControls: i, drag: o } = this.node.getProps(), { dragControls: a, drag: l } = this.node.prevProps || {};
    i !== a && (this.removeGroupControls(), i && (this.removeGroupControls = i.subscribe(this.controls))), l && !o && this.controls.stop(void 0, void 0, l);
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const sp = (e) => (i, o) => {
  e && Lt.update(() => e(i, o), !1, !0);
};
class E5 extends ks {
  onPointerDown(i) {
    this.session = new OA(i, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      // Fixes https://github.com/motiondivision/motion/issues/2270
      contextWindow: this.node.current?.ownerDocument.defaultView
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: i, onPanStart: o, onPan: a, onPanEnd: l } = this.node.getProps();
    return {
      onSessionStart: sp(i),
      onStart: sp(o),
      onMove: sp(a),
      onEnd: (c, f) => {
        delete this.session, l && Lt.postRender(() => l(c, f));
      }
    };
  }
  mount() {
    this.removePointerDownListener = fl(this.node.current, "pointerdown", (i) => this.onPointerDown(i));
  }
  update() {
    this.session?.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session?.end();
  }
}
const C5 = {
  pan: {
    Feature: E5
  },
  drag: {
    Feature: $A
  }
};
function og(e, i, o, a, l) {
  const { props: c } = e, f = "while" + o;
  !l && e.animationState && c[f] && e.animationState.setActive(f, a === "Start");
  const h = c["on" + o + a];
  h && Lt.postRender(() => h(i, Py(i)));
}
class w5 extends ks {
  mount() {
    const { current: i } = this.node;
    i && (this.unmount = dz(i, (o, a) => (og(this.node, a, "Hover", "Start"), (l) => og(this.node, l, "Hover", "End"))));
  }
  unmount() {
  }
}
class A5 extends ks {
  onFocus() {
    let i = !1;
    try {
      i = this.node.current.matches(":focus-visible");
    } catch {
      i = !0;
    }
    !i || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = ml(Eo(this.node.current, "focus", () => this.onFocus()), Eo(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function op(e, i, o, a) {
  e.current instanceof HTMLButtonElement && e.current.disabled || og(e, i, "Tap", o, a);
}
class M5 extends ks {
  constructor() {
    super(...arguments), this.options = {};
  }
  mount() {
    const { current: i } = this.node;
    i && (this.update(), this.unmount = bz(i, (o, a) => (op(this.node, a, "Start"), {
      onComplete: (l, { success: c }) => op(this.node, l, c ? "" : "Cancel"),
      onRepeat: () => op(this.node, a, "", !0)
    }), this.options));
  }
  update() {
    const { options: i, node: o } = this, { globalTapTarget: a, propagate: l, tap: c } = o.props;
    for (const f in i)
      delete i[f];
    Object.assign(i, c, {
      useGlobalTarget: a,
      stopPropagation: l?.tap === !1
    });
  }
  unmount() {
  }
}
const iE = /* @__PURE__ */ new WeakMap();
function R5({ root: e, ...i }) {
  const o = e || document;
  let a = iE.get(o);
  a || iE.set(o, a = {});
  const l = JSON.stringify(i);
  if (!a[l]) {
    const c = /* @__PURE__ */ new WeakMap();
    a[l] = {
      handlers: c,
      observer: new IntersectionObserver((f) => {
        for (let h = 0; h < f.length; h++) {
          const m = f[h], p = c.get(m.target);
          typeof p == "function" ? p(m) : p?.forEach((y) => y(m));
        }
      }, { root: e, ...i })
    };
  }
  return a[l];
}
function D5({ observer: e, handlers: i }, o, a) {
  const l = i.get(o);
  l ? (e.unobserve(o), typeof l == "function" ? i.set(o, /* @__PURE__ */ new Set([l, a])) : l.add(a)) : i.set(o, a), e.observe(o);
}
function O5({ observer: e, handlers: i }, o, a) {
  const l = i.get(o);
  if (l) {
    if (typeof l == "function") {
      if (l !== a)
        return;
    } else if (!l.delete(a) || l.size)
      return;
    i.delete(o), e.unobserve(o);
  }
}
function JA(e, i, o) {
  const a = R5(i);
  return D5(a, e, o), () => O5(a, e, o);
}
const N5 = {
  some: 0,
  all: 1
};
class _5 extends ks {
  startObserver() {
    this.stopObserver?.();
    const { viewport: i = {} } = this.node.getProps(), { root: o, margin: a, amount: l = "some", once: c } = i;
    if (c && this.hasEnteredView)
      return;
    const f = {
      root: o ? o.current : void 0,
      rootMargin: a,
      threshold: typeof l == "number" ? l : N5[l]
    }, h = (m) => {
      const { isIntersecting: p } = m;
      if (!this.isInView == !p || (this.isInView = p, c && !p && this.hasEnteredView))
        return;
      p && (this.hasEnteredView = !0, c && this.stopObserver?.()), this.node.animationState?.setActive("whileInView", p);
      const { onViewportEnter: y, onViewportLeave: g } = this.node.getProps();
      (p ? y : g)?.(m);
    };
    this.stopObserver = JA(this.node.current, f, h);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: i, prevProps: o } = this.node;
    ["amount", "margin", "root"].some(L5(i, o)) && this.startObserver();
  }
  unmount() {
    this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function L5({ viewport: e = {} }, { viewport: i = {} } = {}) {
  return (o) => e[o] !== i[o];
}
const WA = {
  inView: {
    Feature: _5
  },
  tap: {
    Feature: M5
  },
  focus: {
    Feature: A5
  },
  hover: {
    Feature: w5
  }
};
let ap = !1;
const sE = ({ layout: e, layoutDependency: i, layoutAnchor: o }) => ({
  layout: e,
  layoutDependency: i,
  layoutAnchor: o,
  animationType: typeof e == "string" ? e : "both"
}), oE = (e, i) => {
  const { snapshot: o } = e, a = e.getStack();
  a?.remove(e);
  const l = a?.lead;
  if (a?.prevLead === e && l.resumeFrom === e && (l.resumeFrom = l.currentAnimation = e.resumingFrom = void 0), e.options.layoutId = i, !i) {
    e.needsShow = !0;
    return;
  }
  return e.root.registerSharedNode(i, e), () => {
    const { resumeFrom: c } = e;
    c?.isPresent !== !1 && e.getStack().members.includes(c) && (c.hide(), e.resumeFrom = void 0, e.snapshot = o);
  };
}, j5 = ({ projection: e }) => e?.isMeasureOnly ? void 0 : e;
class z5 extends S.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    this.attach();
  }
  /**
   * Set a projection node up, when this mounts or when the node is made
   * later.
   */
  attach() {
    const { visualElement: i, layoutGroup: o, switchLayoutGroup: a, layoutId: l } = this.props, c = j5(i);
    Uc.hasEverUpdated = !0, c && c !== this.node && (this.node = c, o.group?.add(c), l && a?.register?.(c), ap && c.root.didUpdate(), c.options.layoutId !== l && oE(c, l)?.(), c.addEventListener("animationComplete", () => this.safeToRemove()), c.setOptions({
      ...sE(this.props),
      onExitComplete: () => this.safeToRemove()
    }));
  }
  getSnapshotBeforeUpdate(i) {
    const { layoutDependency: o, layoutId: a, drag: l, isPresent: c } = this.props;
    this.attach();
    const f = this.node;
    return f && (f.isPresent = c, this.takeOver = i.layoutId !== a ? (f.willUpdate(), oE(f, a)) : void 0, f.setOptions(sE(this.props)), ap = !0, l || i.layoutDependency !== o || o === void 0 || i.isPresent !== c ? f.willUpdate() : this.safeToRemove(), i.isPresent !== c && (c ? f.promote() : f.relegate() || Lt.postRender(() => {
      f.getStack()?.members.length || this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const i = this.node;
    i && (this.takeOver?.(), i.root.didUpdate(), Us.postRender(() => {
      !i.currentAnimation && i.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { layoutGroup: i, switchLayoutGroup: o } = this.props, a = this.node;
    ap = !0, a && (a.scheduleCheckAfterUnmount(), i.group?.remove(a), o?.deregister?.(a), this.node = void 0);
  }
  safeToRemove() {
    this.props.safeToRemove?.();
  }
  render() {
    return null;
  }
}
const qy = /* @__PURE__ */ Object.assign({ renderer: ZA }, S5, WA), V5 = {
  create(e, i) {
    !e.projection && (i.drag || i.dragControls) && Xj(e, e.current || void 0);
  }
}, B5 = /* @__PURE__ */ Object.assign({}, C5, {
  drag: {
    Feature: $A,
    ProjectionNode: V5
  }
}), U5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  dragMeasure: B5
}, Symbol.toStringTag, { value: "Module" }));
function ag(e, i, o) {
  S.useInsertionEffect(() => e.on(i, o), [e, i, o]);
}
const P5 = 50, aE = () => ({
  current: 0,
  offset: [],
  progress: 0,
  scrollLength: 0,
  targetOffset: 0,
  targetLength: 0,
  containerLength: 0,
  velocity: 0
}), rE = () => ({
  time: 0,
  x: aE(),
  y: aE()
}), If = {
  x: {
    length: "Width",
    position: "Left"
  },
  y: {
    length: "Height",
    position: "Top"
  }
}, lE = /* @__PURE__ */ new WeakMap();
function k5(e, i) {
  const o = e === document.scrollingElement, a = o && document.body || e;
  let l = lE.get(a);
  l || lE.set(a, l = getComputedStyle(a));
  const { writingMode: c, flexDirection: f } = l, h = i === "x" !== /^[vs]/.test(c);
  return (h ? l.direction === "rtl" != (c === "sideways-lr") : c.endsWith("rl")) !== /**
   * A reversed flex axis flips this. The main axis is the inline axis
   * unless flex-direction is a column.
   */
  (!o && l.display.includes("flex") && (h !== (f[0] === "c") ? f : l.flexWrap).endsWith("reverse"));
}
function H5(e, i, o, a) {
  const l = o[i], { length: c, position: f } = If[i], h = l.current, m = o.time, p = e[`scroll${f}`];
  l.current = k5(e, i) ? -p || 0 : p, l.containerLength = e[`client${c}`], l.targetLength = e[`scroll${c}`], l.scrollLength = l.targetLength - l.containerLength, l.offset.length = 0, l.offset[0] = 0, l.offset[1] = l.scrollLength, l.progress = ii(0, 1, /* @__PURE__ */ Vs(0, l.scrollLength, l.current));
  const y = a - m;
  l.velocity = y > P5 ? 0 : /* @__PURE__ */ iy(l.current - h, y);
}
function I5(e, i, o) {
  for (const a in If)
    H5(e, a, i, o);
  i.time = o;
}
const rg = {
  start: 0,
  center: 0.5,
  end: 1
};
function uE(e, i, o = 0) {
  let a = 0;
  if (e in rg && (e = rg[e]), typeof e == "string") {
    const l = parseFloat(e);
    e.endsWith("px") ? a = l : e.endsWith("%") ? e = l / 100 : e.endsWith("vw") ? a = l / 100 * document.documentElement.clientWidth : e.endsWith("vh") ? a = l / 100 * document.documentElement.clientHeight : e = l;
  }
  return typeof e == "number" && (a = i * e), o + a;
}
const G5 = [0, 0];
function Yc(e, i, o, a) {
  let l = Array.isArray(e) ? e : G5, c = 0, f = 0;
  return typeof e == "number" ? l = [e, e] : typeof e == "string" && (e = e.trim(), e.includes(" ") ? l = e.split(" ") : l = [e, rg[e] ? e : "0"]), c = uE(l[0], o, a), f = uE(l[1], i), c - f;
}
const tM = {
  All: [
    [0, 0],
    [1, 1]
  ]
};
function F5(e, i) {
  const o = e.length - 1;
  if (o < 1)
    return 0;
  const a = e[0] > e[o], l = (h) => e[a ? o - h : h];
  if (e[0] === e[1] && i < l(0))
    return a ? 1 : 0;
  let c = 0;
  for (; c < o - 1 && i >= l(c + 1); )
    c++;
  const f = (c + /* @__PURE__ */ Vs(l(c), l(c + 1), i)) / o;
  return a ? 1 - f : f;
}
function q5(e, { offset: i = tM.All }) {
  for (const o in If) {
    const a = e[o];
    a.offset.length = 0;
    for (let l = 0; l < i.length; l++)
      a.offset[l] = Yc(i[l], a.containerLength, a.targetLength, a.targetOffset);
    a.progress = ii(0, 1, F5(a.offset, a.current));
  }
}
function Y5(e, i) {
  const o = { x: 0, y: 0 };
  let a = e;
  for (; a && a !== i; )
    if (Ga(a))
      o.x += a.offsetLeft, o.y += a.offsetTop, a = a.offsetParent;
    else if (a.tagName === "svg") {
      const l = a.getBoundingClientRect();
      a = a.parentElement;
      const c = a.getBoundingClientRect();
      o.x += l.left - c.left, o.y += l.top - c.top;
    } else if (a instanceof SVGGraphicsElement) {
      const { x: l, y: c } = a.getBBox();
      o.x += l, o.y += c;
      let f = null, h = a.parentNode;
      for (; !f; )
        h.tagName === "svg" && (f = h), h = a.parentNode;
      a = f;
    } else
      break;
  return o;
}
function X5(e) {
  return "getBBox" in e && e.tagName !== "svg" ? e.getBBox() : { width: e.clientWidth, height: e.clientHeight };
}
function K5(e, i, o, a = {}) {
  const { target: l } = a, c = l || a.offset;
  return {
    measure: (f) => {
      if (c) {
        o.time = f.time;
        for (const h in If) {
          const m = h, { offset: p } = o[m];
          Object.assign(o[m], f[m]), o[m].offset = p;
        }
        if (l && l !== e) {
          const h = Y5(l, e), m = X5(l);
          o.x.targetOffset = h.x, o.y.targetOffset = h.y, o.x.targetLength = m.width, o.y.targetLength = m.height;
        }
        q5(o, a);
      }
    },
    notify: (f) => i(c ? o : f)
  };
}
const wa = /* @__PURE__ */ new WeakMap(), cE = /* @__PURE__ */ new WeakMap(), vc = /* @__PURE__ */ new WeakMap(), bc = /* @__PURE__ */ new WeakMap(), fE = (e) => e === document.scrollingElement ? window : e;
function eM(e, { container: i = document.scrollingElement, trackContentSize: o = !1, ...a } = {}) {
  if (!i)
    return De;
  let l = vc.get(i);
  l || (l = /* @__PURE__ */ new Set(), vc.set(i, l));
  const c = rE(), f = K5(i, e, c, a);
  if (l.add(f), !wa.has(i)) {
    const p = rE(), y = () => {
      I5(i, p, ve.timestamp);
      for (const w of l)
        w.measure(p);
      Lt.preUpdate(g);
    }, g = () => {
      for (const w of l)
        w.notify(p);
    }, b = () => Lt.read(y);
    wa.set(i, b);
    const x = fE(i);
    window.addEventListener("resize", b), i !== document.documentElement && cE.set(i, ig(i, b)), x.addEventListener("scroll", b), b();
  }
  const h = o && bc.get(i);
  if (h && h[1]++, o && !h) {
    const p = wa.get(i), y = {
      width: i.scrollWidth,
      height: i.scrollHeight
    }, g = () => {
      const b = i.scrollWidth, x = i.scrollHeight;
      (y.width !== b || y.height !== x) && (p(), y.width = b, y.height = x);
    };
    bc.set(i, [
      Lt.read(g, !0),
      1
    ]);
  }
  const m = wa.get(i);
  return Lt.read(m, !1, !0), () => {
    $e(m);
    const p = vc.get(i);
    if (!p)
      return;
    p.delete(f);
    const y = o && bc.get(i);
    if (y && !--y[1] && ($e(y[0]), bc.delete(i)), p.size)
      return;
    vc.delete(i);
    const g = wa.get(i);
    wa.delete(i), g && (fE(i).removeEventListener("scroll", g), cE.get(i)?.(), window.removeEventListener("resize", g));
  };
}
function Z5(e) {
  return typeof window > "u" ? !1 : e ? Ow() : jf();
}
const dE = /* @__PURE__ */ new Map();
function Q5({ container: e, target: i, axis: o }) {
  let a = dE.get(e);
  a || (a = /* @__PURE__ */ new Map(), dE.set(e, a));
  const l = i ?? "self";
  let c = a.get(l);
  return c || (c = {}, a.set(l, c)), c[o] || (c[o] = i ? new ViewTimeline({ subject: i, axis: o }) : new ScrollTimeline({ source: e, axis: o }));
}
const $5 = (e) => {
  if (/v/u.test(e))
    return [];
  const i = Yc(e, 0, 0, 0);
  return [Yc(e, 0, 1, 0) - i, i - Yc(e, 1, 0, 0), i];
}, hE = ([e, i, o]) => !o && (i === 0 || i === 1) && `${i ? "entry" : "exit"}-crossing ${e * 100}%`;
function nM(e = tM.All) {
  if (e.length !== 2)
    return;
  const [i, o] = e.map($5), a = [hE(i), hE(o)], l = o[0] - i[0], c = i[1] - o[1];
  if (a[0] && a[1] && (l || c))
    return {
      points: a,
      a: l,
      b: c,
      cover: !i[0] && l === 1 && c === 1
    };
}
function J5(e, i) {
  const { target: o, container: a, axis: l } = i, c = o && nM(i.offset), f = Z5(o) && (o ? !!c : !i.offset), h = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set();
  let p, y = !1;
  const g = (x, w) => {
    const [T, E] = c.points;
    w.effect.updateTiming({
      direction: y ? x === "normal" ? "reverse" : "alternate-reverse" : x
    }), Object.assign(w, {
      rangeStart: y ? E : T,
      rangeEnd: y ? T : E
    }), w.play();
  }, b = [
    e.attachTimeline({
      /**
       * Read only by WAAPI animations, so values driven from JS don't
       * create a native timeline they won't use.
       */
      get timeline() {
        return f ? Q5(i) : void 0;
      },
      onAttach: c && ((x) => {
        const w = x.effect.getTiming().direction;
        h.set(x, w), g(w, x);
      }),
      /**
       * Values driven from JS all track the offset with scrollInfo,
       * which measures once per frame for all of them.
       */
      observe: (x) => (x.pause(), m.add(x), p || (p = eM((w) => {
        m.forEach((T) => {
          T.time = T.iterationDuration * w[l].progress;
        });
      }, i)), () => m.delete(x))
    })
  ];
  if (f && c) {
    const { a: x, b: w } = c, T = l === "y" ? "clientHeight" : "clientWidth", E = () => {
      y !== (y = x * o[T] + w * a[T] < 0) && h.forEach(g);
    };
    E(), x * w < 0 && b.push(ig(E), ig([o, a], E));
  }
  return () => {
    b.forEach((x) => x()), p?.();
  };
}
function iM(e, { axis: i = "y", source: o, container: a = document.scrollingElement, ...l } = {}) {
  if (!a)
    return De;
  const c = {
    axis: i,
    container: o || a,
    ...l
  };
  if (typeof e == "function") {
    const f = Bf(e);
    return $a(eM((h) => f(h[i].progress, h), c));
  }
  return $a(J5(e, c));
}
const W5 = () => ({
  scrollX: rn(0),
  scrollY: rn(0),
  scrollXProgress: rn(0),
  scrollYProgress: rn(0),
  /**
   * The maximum scroll offset of each axis, so the distance from the end
   * of the container is `scrollYLength.get() - scrollY.get()`.
   */
  scrollXLength: rn(0),
  scrollYLength: rn(0)
}), ka = (e) => e ? !e.current : !1;
function mE(e, i, o, a) {
  return {
    bind: SL,
    // Refs attach child-first; defer so target.current is populated
    // before scroll() reads it.
    factory: (l) => {
      let c;
      const f = () => {
        if (ka(o) || ka(a)) {
          Us.read(f);
          return;
        }
        c = iM(l, {
          ...i,
          axis: e,
          container: o?.current || void 0,
          target: a?.current || void 0
        });
      };
      return Us.read(f), () => {
        mA(f), c?.();
      };
    },
    times: [0, 1],
    keyframes: [0, 1],
    ease: (l) => l,
    duration: 1
  };
}
function tV(e, i) {
  return typeof window > "u" ? !1 : e ? Ow() && !!nM(i) : jf() && !i;
}
function eV({ container: e, target: i, ...o } = {}) {
  const a = $i(W5);
  tV(i, o.offset) && (a.scrollXProgress.accelerate = mE("x", o, e, i), a.scrollYProgress.accelerate = mE("y", o, e, i));
  const l = S.useRef(null), c = S.useRef(!1), f = S.useCallback(() => (l.current = iM((h, { x: m, y: p }) => {
    a.scrollX.set(m.current), a.scrollXProgress.set(m.progress), a.scrollXLength.set(m.scrollLength), a.scrollY.set(p.current), a.scrollYProgress.set(p.progress), a.scrollYLength.set(p.scrollLength);
  }, {
    ...o,
    container: e?.current || void 0,
    target: i?.current || void 0
  }), () => {
    l.current?.();
  }), [e, i, JSON.stringify(o.offset)]);
  return zs(() => {
    if (c.current = !1, ka(e) || ka(i)) {
      c.current = !0;
      return;
    } else
      return f();
  }, [f]), S.useEffect(() => {
    if (!c.current)
      return;
    let h;
    const m = () => {
      const p = ka(e), y = ka(i);
      !p && !y && (h = f());
    };
    return Us.read(m), () => {
      mA(m), h?.();
    };
  }, [f]), a;
}
function Cl(e) {
  const i = $i(() => rn(e)), { isStatic: o } = S.useContext(Ps);
  if (o) {
    const [, a] = S.useState(e);
    S.useEffect(() => i.on("change", a), []);
  }
  return i;
}
function sM(e, i) {
  const o = Cl(i()), a = () => o.set(i());
  return a(), zs(() => {
    const l = () => Lt.preRender(a, !1, !0), c = e.map((f) => f.on("change", l));
    return a(), () => {
      c.forEach((f) => f()), $e(a);
    };
  }), o;
}
function oM(e) {
  Lc.current = [], e();
  const i = sM(Lc.current, e);
  return Lc.current = void 0, i;
}
function nV(e, i, o) {
  const { isStatic: a } = S.useContext(Ps), l = () => be(e) ? e.get() : e;
  if (a)
    return oM(l);
  const c = Cl(l());
  return S.useInsertionEffect(() => o(c, e, i), [c, JSON.stringify(i)]), c;
}
function Yy(e, i = {}) {
  return nV(e, i, Oz);
}
function aM(e, i, o, a) {
  if (typeof e == "function")
    return oM(e);
  const c = typeof i == "function" ? i : Rz(i, o, a), f = Array.isArray(e) ? pE(e, c) : pE([e], ([m]) => c(m)), h = Array.isArray(e) ? void 0 : e.accelerate;
  return h && !h.isTransformed && typeof i != "function" && Array.isArray(o) && a?.clamp !== !1 && (f.accelerate = {
    ...h,
    times: [0, ...i, 1],
    keyframes: [
      o[0],
      ...o,
      o[o.length - 1]
    ],
    isTransformed: !0
  }), f;
}
function pE(e, i) {
  const o = $i(() => []);
  return sM(e, () => {
    o.length = 0;
    const a = e.length;
    for (let l = 0; l < a; l++)
      o[l] = e[l].get();
    return i(o);
  });
}
function Xy(e) {
  return typeof e == "object" && !Array.isArray(e);
}
function rM(e, i, o, a) {
  return e == null ? [] : typeof e == "string" && Xy(i) ? Ly(e, o, a) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((l) => l != null) : [e];
}
function iV(e, i, o) {
  return e * (i + 1) + o * i;
}
function lM(e, i) {
  if (i.has(e))
    return i.get(e);
  const [, o, a] = e.match(/^(.+?)([+-][\d.]+)$/) || [];
  return i.has(o) ? Math.max(0, i.get(o) + parseFloat(a)) : void 0;
}
function sV(e, i, o, a) {
  return typeof i == "number" ? i : i.startsWith("-") || i.startsWith("+") ? Math.max(0, e + parseFloat(i)) : i === "<" ? o : i.startsWith("<") ? Math.max(0, o + parseFloat(i.slice(1))) : lM(i, a) ?? e;
}
function oV(e, i, o) {
  for (let a = 0; a < e.length; a++) {
    const l = e[a];
    l.at > i && l.at < o && (Ya(e, l), a--);
  }
}
function aV(e, i, o, a, l, c) {
  let f = gE.get(e);
  if (f === void 0) {
    f = -1 / 0;
    for (const { at: h } of e)
      h > f && (f = h);
  }
  f > l && oV(e, l, c);
  for (let h = 0; h < i.length; h++) {
    const m = ae(l, c, a[h]);
    m > f && (f = m), e.push({
      value: i[h],
      at: m,
      easing: /* @__PURE__ */ LC(o, h)
    });
  }
  gE.set(e, f);
}
const gE = /* @__PURE__ */ new WeakMap();
function rV(e, i, o = 0) {
  const a = i + 1 + i * o;
  for (let l = 0; l < e.length; l++)
    e[l] = e[l] / a;
}
function lV(e, i) {
  return e.at === i.at ? e.value === null ? 1 : i.value === null ? -1 : 0 : e.at - i.at;
}
const uV = "easeInOut", cV = 20;
function fV(e, { defaultTransition: i = {}, ...o } = {}, a, l, c) {
  const f = i.duration || 0.3, h = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), p = {}, y = /* @__PURE__ */ new Map();
  let g = 0, b = 0, x = 0;
  const w = (O, N) => {
    let _ = N;
    const V = (A) => typeof A == "number" ? N + A : sV(b, A, g, y);
    for (let A = 0; A < O.length; A++) {
      const L = O[A];
      if (typeof L == "string") {
        y.set(L, b);
        continue;
      } else if (!Array.isArray(L)) {
        const X = L.at === void 0 ? b : V(L.at);
        "sequence" in L ? (g = b = X, b = w(L.sequence, X), g = X, _ = Math.max(_, b)) : y.set(L.name, X);
        continue;
      }
      let [M, R, z = {}] = L;
      z.at !== void 0 && (b = V(z.at));
      let k = 0;
      const W = (X, G, $, rt = 0, J = 0) => {
        const et = dV(X), { delay: tt = 0, times: ct = py(et), type: Y = i.type || "keyframes", repeat: ut, repeatType: Et, repeatDelay: Rt = 0, ...B } = G;
        let { ease: Q = i.ease || "easeOut", duration: Z } = G;
        $.mixer || ($.mixer = G.mixer);
        const nt = typeof tt == "function" ? tt(rt, J) : tt, lt = et.length, at = My(Y) ? Y : l?.[Y || "keyframes"];
        if (lt <= 2 && at) {
          let Vt = 100;
          if (lt === 2 && pV(et)) {
            const Tt = et[1] - et[0];
            Vt = Math.abs(Tt);
          }
          const Dt = {
            ...i,
            ...B
          };
          Z !== void 0 && (Dt.duration = /* @__PURE__ */ Le(Z));
          const wt = _l(Dt, Vt, at);
          Q = wt.ease, Z = wt.duration;
        }
        Z ?? (Z = f);
        const gt = b + nt;
        ct.length === 1 && ct[0] === 0 && (ct[1] = 1);
        const ot = ct.length - et.length;
        if (ot > 0 && bL(ct, ot), et.length === 1 && et.unshift(null), ut && ut < cV) {
          const Vt = Z > 0 ? Rt / Z : 0;
          Z = iV(Z, ut, Rt);
          const Dt = [...et], wt = [...ct];
          Q = Array.isArray(Q) ? [...Q] : [Q];
          const Tt = [...Q], Ot = Et === "reverse" || Et === "mirror";
          let bt = Dt, ee = Tt;
          Ot && (bt = [...Dt].reverse(), Et === "reverse" && (ee = [...Tt].reverse().map((fe) => typeof fe == "function" ? /* @__PURE__ */ sy(fe) : fe)));
          for (let fe = 0; fe < ut; fe++) {
            const Zt = Ot && fe % 2 === 0, Se = Zt ? bt : Dt, ue = Zt ? ee : Tt, Qt = (fe + 1) * (1 + Vt);
            Vt > 0 && (et.push(et[et.length - 1]), ct.push(Qt), Q.push("linear")), et.push(...Se);
            for (let ce = 0; ce < Se.length; ce++)
              ct.push(wt[ce] + Qt), Q.push(ce === 0 ? "linear" : /* @__PURE__ */ LC(ue, ce - 1));
          }
          rV(ct, ut, Vt);
        }
        const dt = gt + Z;
        aV($, et, Q, ct, gt, dt), k = Math.max(nt + Z, k), x = Math.max(dt, x);
      };
      if (be(M)) {
        const X = yE(M, m);
        W(R, z, vE("default", X));
      } else {
        const X = rM(M, R, a, p), G = X.length;
        for (let $ = 0; $ < G; $++) {
          R = R, z = z;
          const rt = X[$], J = yE(rt, m);
          for (const et in R)
            W(R[et], hV(z, et), vE(et, J), $, G);
        }
      }
      g = b, b += k, _ = Math.max(_, b);
    }
    return _;
  };
  w(e, 0), c && (c.duration = x, c.labels = y);
  const { type: T, ...E } = i;
  return m.forEach((O, N) => {
    for (const _ in O) {
      const V = O[_];
      V.sort(lV);
      const A = [], L = [], M = [];
      for (let z = 0; z < V.length; z++) {
        const { at: k, value: W, easing: X } = V[z];
        A.push(W), L.push(/* @__PURE__ */ Vs(0, x, k)), M.push(X || "easeOut");
      }
      L[0] !== 0 && (L.unshift(0), A.unshift(A[0]), M.unshift(uV)), L[L.length - 1] !== 1 && (L.push(1), A.push(null)), h.has(N) || h.set(N, {
        keyframes: {},
        transition: {}
      });
      const R = h.get(N);
      R.keyframes[_] = A, R.transition[_] = {
        ...E,
        duration: x,
        ease: M,
        times: L,
        mixer: V.mixer || i.mixer,
        ...o
      };
    }
  }), h;
}
function yE(e, i) {
  return !i.has(e) && i.set(e, {}), i.get(e);
}
function vE(e, i) {
  return i[e] || (i[e] = []), i[e];
}
function dV(e) {
  return Array.isArray(e) ? e : [e];
}
function hV(e, i) {
  return e && e[i] ? {
    ...e,
    ...e[i]
  } : { ...e };
}
const mV = (e) => typeof e == "number", pV = (e) => e.every(mV);
function gV(e, i) {
  return be(e) || typeof e == "number" || typeof e == "string" && !Xy(i);
}
function uM(e, i, o, a, l) {
  const c = [];
  if (gV(e, i))
    c.push(HA(e, Xy(i) && i.default || i, o && (o.default || o)));
  else {
    if (e == null)
      return c;
    const f = rM(e, i, a), h = f.length, m = l || {};
    for (let p = 0; p < h; p++) {
      const y = f[p], g = typeof o?.delay == "function" ? { ...o, delay: o.delay(p, h) } : o;
      y instanceof Element ? c.push(...kL(y, i, g, void 0, m)) : c.push(...CL(TL(y) ?? HL, y, i, g, void 0, m));
    }
    l || m.animation?.start();
  }
  return c;
}
function yV(e, i, o, a) {
  const l = [], c = e.map((p) => {
    if (Array.isArray(p) && typeof p[0] == "function") {
      const y = p[0], g = rn(0);
      return g.on("change", y), p.length === 1 ? [g, [0, 1]] : p.length === 2 ? [g, [0, 1], p[1]] : [g, p[1], p[2]];
    }
    return p;
  }), f = fV(c, i, o, { spring: Ci }, a), h = i?.reduceMotion ?? i?.defaultTransition?.reduceMotion, m = {};
  return f.forEach(({ keyframes: p, transition: y }, g) => {
    l.push(...uM(g, p, {
      ...y,
      reduceMotion: h
    }, void 0, m));
  }), m.animation?.start(), l;
}
let bE = 0;
function Aa({ repeat: e = 0, repeatDelay: i = 0, repeatType: o = "loop", delay: a = 0 }, l, c, f) {
  const h = l + i, m = f === void 0;
  if (m) {
    const p = Math.max(0, c - a);
    f = h && p > 0 ? Math.min(e, Math.ceil(p / h - 1e-9) - 1) : 0, c = Math.min(p - f * h, l);
  }
  return o !== "loop" && f % 2 && (c = l - c), [f, m ? c : a + f * h + c];
}
function vV(e, i) {
  const o = [...e], a = typeof o[0] == "function" ? Math.max(1, o.length - 1) : 2;
  return o[a] = { ...o[a], at: i }, o;
}
const SE = (e, i) => i === void 0 ? e : { name: e, at: i };
function xE(e) {
  e.pause(), e.time = 0, e.stop();
}
class Fa {
  /**
   * `animations` are already running animations of `items`, as
   * animate() makes them. The timeline plays these until it's first
   * changed, so it costs nothing over the animations themselves until
   * then.
   */
  constructor(i = [], o = {}, a) {
    this.options = o, this.entries = [], this.repeatIndex = 0, this.prevTime = 0, this.markers = [], this.labels = /* @__PURE__ */ new Map(), this.totalDuration = 0, this.isDirty = !1, this.isDone = !1, this.isRebuilding = !1, this.playbackSpeed = 1, this.motionScope = Si.current, this.isKilled = !1, this.isWrapped = !1, this.stop = () => {
      this.flush(), this.group?.stop();
    }, Ay(), this.isPaused = o.autoplay === !1, this.newFinished(), i.forEach((l) => this.add(l)), a ? (this.isDirty = !1, this.isWrapped = !0, this.group = new lx(a), this.watch()) : (this.invalidate(), this.flush());
  }
  /**
   * Add a segment, label or timeline. `at` overrides any `at` already
   * on the segment. The item itself is the handle for `move()` and
   * `remove()`.
   */
  add(i, o) {
    return i instanceof Fa && i.adopt(this), this.push({ item: i, at: o });
  }
  /**
   * Fire a callback when the playhead crosses `at`, in either direction.
   * It receives the direction: 1 forwards, -1 backwards.
   */
  call(i, o) {
    return this.push({
      item: i,
      at: o,
      marker: { name: "_m" + bE++, time: 0, callback: i }
    });
  }
  /**
   * Pause when the playhead reaches `at`.
   */
  addPause(i, o) {
    return this.push({
      item: o || {},
      at: i,
      marker: { name: "_m" + bE++, time: 0, callback: o, pause: !0 }
    });
  }
  /**
   * Change where an item starts.
   */
  move(i, o) {
    return this.entries.forEach((a) => {
      a.item === i && (a.at = o);
    }), this.invalidate();
  }
  /**
   * Remove a segment, label, callback or timeline.
   */
  remove(i) {
    return i instanceof Fa && (i.parent = void 0), this.entries = this.entries.filter((o) => o.item !== i), this.invalidate();
  }
  clear() {
    return this.entries = [], this.invalidate();
  }
  /**
   * The time of a label in seconds, or `undefined` if there's no label
   * with this name.
   */
  getLabelTime(i) {
    return this.flush(), this.labels.get(i);
  }
  /**
   * Jump to a time in seconds or a label.
   */
  seek(i) {
    return this.time = this.resolve(i), this;
  }
  /**
   * Play forwards or backwards to a time or label, then pause there.
   */
  playTo(i) {
    const o = this.resolve(i), a = this.iterationDuration, l = this.time, [c] = Aa(this.options, a, l), f = Aa(this.options, a, o, c)[1], h = Math.abs(this.speed);
    return this.speed = f < l ? -h : h, this.stopAt = o, this.clock || this.invalidate(), this.play(), this;
  }
  reverse() {
    return this.speed = -this.speed, this.play(), this;
  }
  get progress() {
    return this.duration ? this.time / this.duration : 0;
  }
  set progress(i) {
    this.time = i * this.duration;
  }
  get time() {
    return this.active()?.time ?? 0;
  }
  set time(i) {
    this.flush(), this.prevTime = i, this.group && (this.group.time = i), this.repeatIndex = this.currentRepeat();
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(i) {
    this.playbackSpeed = i, this.group && (this.group.speed = i);
  }
  get duration() {
    return this.flush(), this.isWrapped ? this.group.duration : this.totalDuration;
  }
  get iterationDuration() {
    return this.flush(), this.isWrapped ? this.group.iterationDuration : this.totalDuration;
  }
  get state() {
    return this.active()?.state ?? "idle";
  }
  get startTime() {
    return this.active()?.startTime ?? null;
  }
  play() {
    this.flush(), this.isPaused = !1, this.group?.play(), this.isDone && (this.newFinished(), this.watch());
  }
  pause() {
    this.flush(), this.isPaused = !0, this.group?.pause();
  }
  cancel() {
    this.flush(), this.group?.cancel();
  }
  complete() {
    this.flush(), this.group?.complete();
  }
  attachTimeline(i) {
    return y3(), this.flush(), this.scrollTimeline = i, this.detachScroll = this.group?.attachTimeline(i), () => {
      this.scrollTimeline = void 0, this.detachScroll?.();
    };
  }
  then(i, o) {
    return this.finished.then(i, o);
  }
  /**
   * The current animations, if any are running. Skipped animations
   * (skipAnimations, reduced motion) can leave the group empty.
   */
  active() {
    return this.flush(), this.group?.animations.length ? this.group : void 0;
  }
  push(i) {
    return this.entries.push(i), this.invalidate();
  }
  /**
   * Schedule a rebuild. A nested timeline passes changes up, as it's
   * built as part of its parent.
   */
  invalidate() {
    return this.parent ? this.parent.invalidate() : this.isDirty || (this.isDirty = !0, queueMicrotask(() => this.flush())), this;
  }
  /**
   * Apply pending changes now, so reads straight after a change
   * reflect it.
   */
  flush() {
    this.isDirty && !this.parent && !this.isKilled && this.build();
  }
  adopt(i) {
    this.group && (xE(this.group), this.group = void 0), this.isDirty = !1, this.parent = i;
  }
  build() {
    const i = this.isWrapped ? this.group.iterationDuration : this.totalDuration;
    this.isDirty = !1, this.isWrapped = !1;
    const o = this.group;
    let a = 0;
    o && (this.isRebuilding = !0, this.scrollTimeline ? (this.detachScroll?.(), o.cancel()) : (a = o.animations.length ? o.time : 0, xE(o)), this.isRebuilding = !1);
    const { defaultTransition: l, onComplete: c, onUpdate: f, onRepeat: h, onReverseComplete: m, autoplay: p, scope: y, ...g } = this.options, b = {};
    y?.reduceMotion !== void 0 && (b.reduceMotion = y.reduceMotion), y?.skipAnimations !== void 0 && (b.skipAnimations = y.skipAnimations), Object.assign(b, g);
    const x = /* @__PURE__ */ new Map(), w = {}, T = Si.current;
    Si.current = this.motionScope;
    let E;
    try {
      E = yV(this.toSequence(x), { defaultTransition: l, ...b }, y, w);
    } finally {
      Si.current = T;
    }
    const O = w.labels;
    let N = b.duration ?? w.duration;
    const _ = w.duration ? N / w.duration : 1;
    if (O.forEach((k, W) => O.set(W, k * _)), this.markers = [], x.forEach((k, W) => {
      k.time = O.get(W), O.delete(W), N = Math.max(N, k.time), this.markers.push(k);
    }), this.markers.sort((k, W) => k.time - W.time), this.labels = O, this.totalDuration = N, this.clock = this.clockAnimation = void 0, this.markers.length || this.stopAt !== void 0 || f || h) {
      const k = this.clock = rn(0);
      k.on("change", (W) => k === this.clock && this.onClock(W)), E.unshift(this.clockAnimation = HA(k, [0, N], {
        ...b,
        duration: N,
        ease: "linear"
      }));
    }
    const V = this.group = new lx(E), { delay: A = 0, repeat: L = 0, repeatDelay: M = 0 } = this.options, [R, z] = Aa(this.options, i, a);
    a > A && (a = Aa(this.options, N, Math.min(z, N), R)[1]), this.isDone && a < A + (L + 1) * (N + M) - M && this.newFinished(), this.scrollTimeline ? this.detachScroll = V.attachTimeline(this.scrollTimeline) : (V.speed = this.playbackSpeed, this.isPaused && V.pause(), a && (V.time = a)), this.repeatIndex = this.currentRepeat(), this.prevTime = a || -1, this.watch();
  }
  toSequence(i) {
    return this.entries.map(({ item: o, at: a, marker: l }) => l ? (i.set(l.name, l), SE(l.name, a)) : o instanceof Fa ? { sequence: o.toSequence(i), at: a } : typeof o == "string" ? SE(o, a) : a === void 0 ? o : Array.isArray(o) ? vV(o, a) : { ...o, at: a });
  }
  resolve(i) {
    return this.flush(), typeof i == "number" ? i : lM(i, this.labels) ?? this.time;
  }
  /**
   * The repeat the clock is in, from its time across all repeats.
   */
  currentRepeat() {
    return Aa(this.options, this.totalDuration, this.clockAnimation?.time ?? 0)[0];
  }
  onClock(i) {
    let o = this.prevTime;
    if (this.prevTime = i, this.isRebuilding)
      return;
    const { onUpdate: a, onRepeat: l, repeatType: c = "loop" } = this.options;
    a?.(i);
    const f = this.currentRepeat(), h = f > this.repeatIndex ? 1 : -1;
    for (; f !== this.repeatIndex; ) {
      const m = this.speed > 0 == (c === "loop" || !(this.repeatIndex % 2)), p = m ? this.totalDuration : 0;
      if (this.cross(o, p))
        return;
      this.repeatIndex += h, l?.(), o = c === "loop" ? m ? -1 : 1 / 0 : p;
    }
    this.cross(o, i);
  }
  /**
   * Fire markers between two playhead times. Returns `true` if it
   * paused.
   */
  cross(i, o) {
    if (i === o)
      return;
    const a = o > i, l = (f) => a ? f > i && f <= o : f < i && f >= o;
    this.stopAt !== void 0 && l(this.stopAt) && (o = this.stopAt);
    const c = a ? this.markers : [...this.markers].reverse();
    for (const f of c)
      if (l(f.time) && (f.callback?.(a ? 1 : -1), f.pause))
        return this.pauseAt(f.time);
    if (this.stopAt !== void 0 && l(this.stopAt))
      return this.pauseAt(this.stopAt), this.stopAt = void 0, !0;
  }
  /**
   * Pause at a playhead position in the current repeat.
   */
  pauseAt(i) {
    return this.pause(), this.time = Aa(this.options, this.totalDuration, i, this.repeatIndex)[1], !0;
  }
  watch() {
    const i = this.group;
    i.finished.then(() => {
      if (i !== this.group || this.isDone)
        return;
      this.isDone = !0;
      const { onComplete: o, onReverseComplete: a } = this.options, l = this.speed < 0 && a || o, c = this.resolveFinished;
      l?.(), c();
    });
  }
  newFinished() {
    this.isDone = !1, this.finished = new Promise((a) => {
      this.resolveFinished = a;
    });
    const { scope: i } = this.options, o = this.motionScope?.add(() => {
      this.isKilled = !0, this.stop();
    });
    i?.animations.push(this), this.finished.then(() => {
      o?.(), i && Ya(i.animations, this);
    });
  }
}
function bV(e) {
  return Array.isArray(e) && e.some((i) => Array.isArray(i) || i?.sequence);
}
function SV(e = {}) {
  const { scope: i, reduceMotion: o, skipAnimations: a } = e;
  function l(c, f, h) {
    const m = Si.current?.transition, p = {};
    o !== void 0 && (p.reduceMotion = o), a !== void 0 && (p.skipAnimations = a);
    let y;
    if (bV(c)) {
      const g = {
        ...p,
        ...f,
        scope: i
      };
      m && (g.defaultTransition = {
        ...m,
        ...g.defaultTransition
      }), g.reduceMotion = f?.reduceMotion ?? g.defaultTransition?.reduceMotion ?? o, y = new Fa(c, g);
    } else {
      const { onComplete: g, ...b } = h || {}, x = {
        ...p,
        ...m,
        ...b
      }, { onUpdate: w } = b, T = typeof c == "number" || typeof c == "string" && (typeof f == "string" || Array.isArray(f)) ? [
        w || (() => {
        }),
        Array.isArray(f) ? f : [c, f],
        { ...x, onUpdate: void 0 }
      ] : [c, f, x];
      y = new Fa([T], { ...p, onComplete: g, scope: i }, uM(c, f, x, i));
    }
    return y;
  }
  return l;
}
const xV = /* @__PURE__ */ Object.assign(
  /* @__PURE__ */ SV(),
  {
    /**
     * Register an effect so `animate()` can animate the subjects it
     * claims, for instance `animate.addEffect(threeEffect)`. The most
     * recently added effect is tested first. DOM elements are always
     * animated directly.
     */
    addEffect: xL,
    removeEffect: nA
  }
);
function TV(e) {
  return e !== null && typeof e == "object" && KA in e;
}
function Gf(e, { root: i, margin: o, amount: a, once: l = !1, initial: c = !1 } = {}) {
  const [f, h] = S.useState(c), [m, p] = S.useState({});
  return S.useEffect(() => {
    const y = m.current = e.current;
    if (!y || l && f)
      return;
    let g = !1;
    const b = JA(y, {
      root: i && i.current || void 0,
      rootMargin: o,
      threshold: typeof a == "number" ? a : a === "all" ? 1 : 0
    }, (x) => {
      x.isIntersecting !== g && (g = x.isIntersecting, h(g), l && g && b());
    });
    return b;
  }, [i, e, o, l, a, m]), S.useEffect(() => {
    e.current !== m.current && (l || h(!1), p({}));
  }), f;
}
const lg = /* @__PURE__ */ new WeakMap(), Sc = () => zA().layout?.Lifecycle?.prototype;
class EV extends S.Component {
  componentDidMount() {
    lg.set(this.props.visualElement, this), this.attach(), this.release();
  }
  attach() {
    Sc()?.attach.call(this);
  }
  getSnapshotBeforeUpdate(i) {
    return Sc()?.getSnapshotBeforeUpdate.call(this, i) || null;
  }
  componentDidUpdate() {
    Sc()?.componentDidUpdate.call(this), this.release();
  }
  /**
   * Without a node there's no layout animation to hold an exit for. That's
   * so before the feature arrives, and for a component with only `drag`.
   * AnimatePresence notes which children are exiting after this commit,
   * so tell it once the commit is over.
   */
  release() {
    this.node || this.props.isPresent || queueMicrotask(() => this.safeToRemove());
  }
  /**
   * Forgotten, so a node made later isn't set up from the props of a
   * component that no longer has a layout to measure.
   */
  componentWillUnmount() {
    lg.delete(this.props.visualElement), Sc()?.componentWillUnmount.call(this);
  }
  safeToRemove() {
    this.props.safeToRemove?.();
  }
  render() {
    return null;
  }
}
function cM(e) {
  const [i, o] = Hy(), a = S.useContext(Wg);
  return D.jsx(EV, { ...e, layoutGroup: a, switchLayoutGroup: S.useContext(Fy), isPresent: i, safeToRemove: o });
}
const fM = /* @__PURE__ */ new WeakMap(), xf = /* @__PURE__ */ new Set();
function Ky(e, i, o) {
  const { projection: a } = e || {};
  if (!e || a && !a.isMeasureOnly)
    return;
  Ky(e.parent, i, o);
  const { current: l } = e;
  e.current = o ? null : l, i.create(e, e.props, fM.get(e)?.promotion), e.current = l, e.projection !== a && (o ? o.push(e) : dM(e));
}
const dM = (e) => {
  e.current && e.projection.mount(e.current), lg.get(e)?.attach();
}, Tf = (e, i) => {
  const { visualElement: o } = e.context, { layout: a, drag: l } = Vl(), c = a?.ProjectionNode || l?.ProjectionNode;
  o && fM.set(o, e), c && Ky(o, c, i);
}, hM = (e) => {
  const i = Vl(), o = [];
  for (const a of xf)
    Tf(a, o);
  o.forEach(dM);
  for (const { context: a } of xf) {
    const l = a.visualElement;
    l.current && e.some((c) => i[c]?.isEnabled(l.props)) && l.updateFeatures();
  }
}, CV = () => {
  const e = {
    mount: () => (xf.add(e), Tf(e), () => xf.delete(e))
  };
  return e;
}, wV = 5e3, AV = (e, i) => {
  const o = e[i];
  if (o.promise)
    return o.promise;
  const a = o.whileLoading?.();
  return o.promise = o.load().then((l) => {
    El(l), o.isLoaded = !0;
  }, (l) => {
    throw o.promise = void 0, o.failedAt = Date.now(), U2(!1, `${i} failed to load. A page reload may be needed: ${l}`), l;
  }), o.promise.then(() => hM(o.keys), De).finally(a), o.promise;
};
function MV(e, i, o) {
  const a = $i(CV), l = S.useContext(Bl);
  a.promotion = S.useContext(Fy), i.visualElement || (i.visualElement = a.context?.visualElement), a.context = i, i.project || (i.project = () => Tf(a)), zs(a.mount, []);
  const c = Vl();
  for (const h in o) {
    const m = o[h], p = c[m.keys[0]];
    if (p.Feature || p.ProjectionNode) {
      m.isLoaded || (m.isLoaded = !0, queueMicrotask(() => hM(m.keys)));
      continue;
    }
    m.promise || m.failedAt > Date.now() - wV || !m.keys.some((y) => c[y]?.isEnabled(e)) || AV(o, h).catch(De);
  }
  const f = c.layout?.ProjectionNode || c.drag?.ProjectionNode;
  return l.project ? l.project() : f && Ky(l.visualElement, f), Tf(a), cM;
}
const RV = {
  layout: {
    keys: ["layout"],
    load: () => Promise.resolve().then(() => T8).then((e) => e.layout)
  },
  drag: {
    keys: ["drag", "pan"],
    /**
     * A press made before the code arrives starts a drag once it does.
     */
    whileLoading: T5,
    load: () => Promise.resolve().then(() => U5).then((e) => e.dragMeasure)
  }
}, yn = /* @__PURE__ */ b5(
  /* @__PURE__ */ Object.assign({ animation: { Feature: QA }, layout: { MeasureLayout: cM } }, WA),
  ZA,
  (e, i) => MV(e, i, RV)
), ie = {
  out: [
    0.23,
    1,
    0.32,
    1
  ],
  soft: [
    0.215,
    0.61,
    0.355,
    1
  ],
  draw: [
    0,
    0,
    0.58,
    1
  ],
  inOut: [
    0.77,
    0,
    0.175,
    1
  ],
  away: [
    0.33,
    0.17,
    0.67,
    0.5
  ],
  in: [
    0.4,
    0,
    1,
    1
  ],
  drawer: [
    0.34,
    1.2,
    0.64,
    1
  ],
  arrive: [
    0.11,
    0,
    0.5,
    0
  ],
  color: [
    0.25,
    0.1,
    0.25,
    1
  ],
  leave: [
    0,
    0,
    0.58,
    1
  ],
  enter: [
    0.25,
    0.1,
    0.35,
    1
  ],
  resize: [
    0.4,
    0,
    0.1,
    1
  ],
  fill: [
    0.4,
    0,
    0.2,
    1
  ]
}, DV = {
  press: {
    type: "spring",
    stiffness: 550,
    damping: 30,
    restSpeed: 10
  },
  pop: {
    type: "spring",
    stiffness: 400,
    damping: 29
  },
  tooltip: {
    type: "spring",
    stiffness: 400,
    damping: 31
  },
  dialog: {
    type: "spring",
    stiffness: 150,
    damping: 25
  },
  toast: {
    type: "spring",
    stiffness: 280,
    damping: 24
  },
  selection: {
    type: "spring",
    stiffness: 300,
    damping: 30
  },
  highlight: {
    type: "spring",
    stiffness: 500,
    damping: 40
  },
  reflow: {
    type: "spring",
    stiffness: 500,
    damping: 40
  },
  handoff: {
    type: "spring",
    stiffness: 450,
    damping: 43
  },
  morph: {
    type: "spring",
    stiffness: 660,
    damping: 52
  },
  height: {
    type: "spring",
    stiffness: 300,
    damping: 30,
    bounce: 0,
    restDelta: 0.01
  },
  slide: {
    type: "spring",
    stiffness: 300,
    damping: 35,
    restDelta: 0.01
  },
  thumb: {
    type: "spring",
    stiffness: 300,
    damping: 25
  },
  slider: {
    type: "spring",
    stiffness: 400,
    damping: 32
  },
  bounce: {
    type: "spring",
    stiffness: 200,
    damping: 16
  },
  glyph: {
    type: "spring",
    stiffness: 500,
    damping: 45
  },
  checkPop: {
    type: "spring",
    stiffness: 500,
    damping: 24
  },
  entrance: {
    type: "spring",
    stiffness: 200,
    damping: 20
  },
  progress: {
    type: "spring",
    stiffness: 300,
    damping: 35,
    restDelta: 0.01,
    restSpeed: 0.1
  },
  number: {
    type: "spring",
    stiffness: 90,
    damping: 50
  }
}, OV = {
  menu: {
    duration: 0.22,
    ease: ie.soft
  },
  overlay: {
    duration: 0.4,
    ease: ie.soft
  },
  dialogFade: {
    duration: 0.4,
    ease: ie.soft
  },
  fade: {
    duration: 0.2,
    ease: ie.out
  },
  color: {
    duration: 0.2,
    ease: ie.color
  },
  reveal: {
    duration: 0.3,
    ease: ie.out
  },
  disclosure: {
    duration: 0.35,
    ease: ie.soft
  },
  panelOut: {
    duration: 0.15,
    ease: ie.leave
  },
  panelIn: {
    duration: 0.3,
    ease: ie.enter
  },
  tooltipIn: {
    duration: 0.34,
    ease: ie.enter
  },
  tooltipOut: {
    duration: 0.13,
    ease: ie.leave
  },
  panelHeight: {
    duration: 0.45,
    ease: ie.resize
  },
  check: {
    duration: 0.3,
    delay: 0.2,
    ease: ie.draw
  },
  uncheck: {
    duration: 0.3,
    ease: ie.draw
  },
  fill: {
    duration: 0.3,
    ease: ie.fill
  },
  popOut: {
    duration: 0.15,
    ease: ie.out
  },
  swap: {
    duration: 0.15,
    ease: ie.out
  },
  spin: {
    duration: 0.3,
    ease: ie.out
  },
  handoffOut: {
    duration: 0.22,
    ease: ie.soft
  },
  handoffIn: {
    duration: 0.26,
    ease: ie.arrive
  },
  dismiss: {
    duration: 0.2,
    ease: ie.away
  },
  shake: {
    duration: 0.4,
    ease: ie.inOut
  },
  drawerOut: {
    duration: 0.16,
    ease: ie.in
  },
  drawer: {
    duration: 0.4,
    ease: ie.drawer
  },
  sheet: {
    duration: 0.4,
    ease: ie.soft
  },
  collapse: {
    duration: 0.28,
    ease: ie.inOut
  },
  collapseLabel: {
    duration: 0.14,
    ease: ie.out
  },
  instant: { duration: 0 }
}, NV = {
  press: 0.97,
  choice: 0.985,
  tooltip: 0.7,
  popover: 0.8,
  menu: 0.9,
  dialog: 0.8,
  icon: 0.5,
  toast: 0.96,
  fill: 0.7,
  action: 0.9
}, _V = {
  icon: "blur(2px)",
  tooltip: "blur(6px)",
  disclosure: "blur(2px)",
  surface: "blur(4px)",
  panel: "blur(5px)"
}, LV = { icon: 90 }, jV = {
  handoff: 6,
  navigation: 24,
  tabs: 12,
  step: 24,
  tooltip: 40,
  shake: 3
}, TE = { stack: 0.03 };
function mM(e = 1) {
  const i = (o) => e === 1 ? o : Object.fromEntries(Object.entries(o).map(([a, l]) => [a, Zy(l, e)]));
  return {
    tempo: e,
    ease: ie,
    scale: NV,
    blur: _V,
    rotate: LV,
    shift: jV,
    stagger: e === 1 ? TE : Object.fromEntries(Object.entries(TE).map(([o, a]) => [o, a * e])),
    spring: i(DV),
    transition: i(OV)
  };
}
const Kt = mM(), ug = S.createContext(Kt), zV = [
  "duration",
  "visualDuration",
  "delay",
  "repeatDelay",
  "delayChildren"
];
function Zy(e, i) {
  if (!e || i === 1 || typeof e != "object") return e;
  const o = {};
  for (const [a, l] of Object.entries(e)) typeof l == "number" && zV.includes(a) ? o[a] = l * i : typeof l == "number" && a === "stiffness" ? o[a] = l / (i * i) : typeof l == "number" && a === "damping" ? o[a] = l / i : l && typeof l == "object" && !Array.isArray(l) ? o[a] = Zy(l, i) : o[a] = l;
  return o;
}
function Ze(e) {
  const { tempo: i } = S.use(ug);
  return Zy(e, i);
}
const EE = S.createContext("draw"), CE = {
  linear: "linear",
  easeIn: "cubic-bezier(0.42, 0, 1, 1)",
  easeOut: "cubic-bezier(0, 0, 0.58, 1)",
  easeInOut: "cubic-bezier(0.42, 0, 0.58, 1)",
  circIn: "cubic-bezier(0, 0.65, 0.55, 1)",
  circOut: "cubic-bezier(0.55, 0, 1, 0.45)",
  backIn: "cubic-bezier(0.31, 0.01, 0.66, -0.59)",
  backOut: "cubic-bezier(0.33, 1.53, 0.69, 0.99)"
}, VV = [
  "stiffness",
  "damping",
  "mass",
  "bounce",
  "visualDuration"
];
function BV(e) {
  return Array.isArray(e) && e.length === 4 && e.every(Number.isFinite) ? `cubic-bezier(${e.join(", ")})` : typeof e == "string" ? CE[e] ?? "ease" : CE.easeInOut;
}
function Yi(e) {
  const i = e;
  if (i.type === "spring" || VV.some((a) => a in i)) {
    const a = typeof i.duration == "number" ? {
      ...i,
      duration: i.duration * 1e3
    } : i, { duration: l, ease: c } = _l(a, 100, Ci), f = Math.round(l * 1e3);
    return {
      duration: f,
      easing: Mo(c, f)
    };
  }
  const o = typeof i.duration == "number" ? i.duration : 0.3;
  return {
    duration: Math.round(o * 1e3),
    easing: BV(i.ease)
  };
}
const cg = S.createContext("user");
function pM() {
  const e = S.use(cg), { reducedMotion: i } = S.use(Ps);
  return i === "always" ? "always" : e;
}
function js({ children: e, remount: i }) {
  const o = pM();
  return /* @__PURE__ */ D.jsx($z, {
    reducedMotion: o,
    children: i ? /* @__PURE__ */ D.jsx(UV, { children: e }) : e
  });
}
function UV({ children: e }) {
  const i = Ji();
  return /* @__PURE__ */ D.jsx(S.Fragment, { children: e }, i ? "reduce" : "full");
}
const gM = "(prefers-reduced-motion: reduce)";
function PV(e) {
  const i = window.matchMedia(gM);
  return i.addEventListener("change", e), () => i.removeEventListener("change", e);
}
function Ji() {
  const e = pM(), i = S.useSyncExternalStore(PV, () => window.matchMedia(gM).matches, () => !1);
  return e === "never" ? !1 : e === "always" || i;
}
function Qy({ tempo: e, checkAnimation: i, reducedMotion: o, children: a }) {
  const l = S.use(ug), c = S.use(EE), f = S.use(cg), h = e ?? l.tempo, m = S.useMemo(() => h === l.tempo ? l : mM(h), [h, l]);
  return /* @__PURE__ */ D.jsx(ug, {
    value: m,
    children: /* @__PURE__ */ D.jsx(EE, {
      value: i ?? c,
      children: /* @__PURE__ */ D.jsx(cg, {
        value: o ?? f,
        children: a
      })
    })
  });
}
function wE(e) {
  const i = e.replace(/[^\d]/g, "");
  return i ? Number.parseInt(i, 10) : 0;
}
function kV(e) {
  const o = Array.from(e.querySelectorAll("details.scard")).map((f) => {
    const h = f.querySelector("summary"), m = h?.getAttribute("id") || "";
    h && m && (h.setAttribute("data-orig-id", m), h.removeAttribute("id"));
    const p = h?.querySelector(".sname .l-en")?.textContent?.trim() || h?.querySelector(".sname")?.textContent?.trim() || "", y = h?.querySelector(".sname .l-es")?.textContent?.trim() || p, b = (h?.querySelector(".counts .l-en")?.textContent || h?.querySelector(".counts")?.textContent || "").split("·"), x = wE(b[0] || "0"), w = wE(b[1] || "0"), E = h?.querySelector(".sbar i")?.getAttribute("style")?.match(/width:\s*([\d.]+)%/i), O = E ? Number.parseFloat(E[1]) : 5, N = [], _ = f.querySelector(".sbody");
    if (_) {
      let A = null;
      for (const L of Array.from(_.children))
        if (L.classList.contains("city-h"))
          A = {
            name: L.textContent?.trim() || "",
            papers: []
          }, N.push(A);
        else if (L.classList.contains("dirlist") && A) {
          const M = Array.from(L.querySelectorAll("a"));
          for (const R of M) {
            const z = R.getAttribute("href") || "#", k = R.textContent?.trim() || "", W = z.replace(/^paper\//, "").replace(/\.html$/, ""), X = {
              title: k,
              slug: W,
              url: z,
              city: A.name,
              jurisdictionId: m,
              jurisdictionEn: p,
              jurisdictionEs: y
            };
            A.papers.push(X);
          }
        }
    }
    const V = N.flatMap((A) => A.papers).sort((A, L) => A.title.localeCompare(L.title));
    return {
      id: m,
      nameEn: p,
      nameEs: y,
      newspapersCount: x || V.length,
      articlesCount: w,
      barPct: O,
      citiesCount: N.length,
      cities: N,
      flatPapers: V
    };
  }), a = o.reduce((f, h) => f + h.articlesCount, 0), l = o.reduce(
    (f, h) => f + h.flatPapers.length,
    0
  ), c = o.map((f) => ({
    ...f,
    sharePct: a > 0 ? Number((f.articlesCount / a * 100).toFixed(2)) : 0
  }));
  return {
    jurisdictions: c,
    totals: {
      jurisdictions: c.length,
      newspaperEntries: l,
      articles: a
    }
  };
}
const HV = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), IV = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (i, o, a) => a ? a.toUpperCase() : o.toLowerCase()
), AE = (e) => {
  const i = IV(e);
  return i.charAt(0).toUpperCase() + i.slice(1);
}, yM = (...e) => e.filter((i, o, a) => !!i && i.trim() !== "" && a.indexOf(i) === o).join(" ").trim(), GV = (e) => {
  for (const i in e)
    if (i.startsWith("aria-") || i === "role" || i === "title")
      return !0;
};
var FV = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const qV = S.forwardRef(
  ({
    color: e = "currentColor",
    size: i = 24,
    strokeWidth: o = 2,
    absoluteStrokeWidth: a,
    className: l = "",
    children: c,
    iconNode: f,
    ...h
  }, m) => S.createElement(
    "svg",
    {
      ref: m,
      ...FV,
      width: i,
      height: i,
      stroke: e,
      strokeWidth: a ? Number(o) * 24 / Number(i) : o,
      className: yM("lucide", l),
      ...!c && !GV(h) && { "aria-hidden": "true" },
      ...h
    },
    [
      ...f.map(([p, y]) => S.createElement(p, y)),
      ...Array.isArray(c) ? c : [c]
    ]
  )
);
const Ro = (e, i) => {
  const o = S.forwardRef(
    ({ className: a, ...l }, c) => S.createElement(qV, {
      ref: c,
      iconNode: i,
      className: yM(
        `lucide-${HV(AE(e))}`,
        `lucide-${e}`,
        a
      ),
      ...l
    })
  );
  return o.displayName = AE(e), o;
};
const YV = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], fg = Ro("check", YV);
const XV = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], dg = Ro("copy", XV);
const KV = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
], ZV = Ro("external-link", KV);
const QV = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
], ME = Ro("search", QV);
const $V = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], hg = Ro("x", $V);
const JV = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
], WV = Ro("zoom-in", JV);
const t4 = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
], e4 = Ro("zoom-out", t4);
var RE = Object.defineProperty, $y = (e, i) => {
  let o = {};
  for (var a in e) RE(o, a, {
    get: e[a],
    enumerable: !0
  });
  return RE(o, Symbol.toStringTag, { value: "Module" }), o;
};
const n4 = Kt.transition.overlay, i4 = Kt.spring.dialog, s4 = Kt.transition.dismiss;
Kt.transition.drawerOut;
const o4 = Kt.transition.dialogFade;
Kt.spring.toast;
Kt.transition.drawer;
const a4 = Kt.transition.sheet;
function vM(e, i, o, a) {
  return {
    enter: Ze(e ?? o),
    exit: Ze(i ?? a ?? e ?? o)
  };
}
function r4(e, i) {
  return vM(e, i, n4);
}
function l4(e, i, o) {
  const { enter: a, exit: l } = vM(i, o, e ? a4 : i4, s4), c = Ze(o4);
  return {
    enter: e || i ? a : {
      ...a,
      opacity: c
    },
    exit: l
  };
}
const u4 = [
  "top",
  "right",
  "bottom",
  "left"
];
function c4(e) {
  return typeof e == "string" && u4.includes(e) ? e : void 0;
}
const f4 = {
  top: "translateY(-100%)",
  right: "translateX(100%)",
  bottom: "translateY(100%)",
  left: "translateX(-100%)"
};
function d4(e) {
  const i = e === "top" || e === "bottom" ? "rotateX" : "rotateY";
  return {
    tipped: `perspective(500px) ${i}(${e === "bottom" || e === "left" ? "20deg" : "-20deg"}) scale(${Kt.scale.dialog})`,
    upright: `perspective(500px) ${i}(0deg) scale(1)`
  };
}
function h4({ side: e, from: i = "top", reduce: o, enter: a, exit: l }) {
  if (e) {
    const m = e === "left" || e === "right" ? "translateX(0%)" : "translateY(0%)", p = {
      opacity: 0,
      transform: o ? m : f4[e]
    };
    return {
      initial: p,
      animate: {
        opacity: 1,
        transform: m,
        transition: a
      },
      exit: {
        ...p,
        transition: l
      }
    };
  }
  const { tipped: c, upright: f } = d4(i), h = {
    opacity: 0,
    filter: Kt.blur.surface,
    transform: o ? f : c
  };
  return {
    initial: h,
    animate: {
      opacity: 1,
      filter: "blur(0px)",
      transform: f,
      transition: a
    },
    exit: {
      ...h,
      transition: l
    }
  };
}
function m4() {
  const [e, i] = S.useState(!1);
  return S.useLayoutEffect(() => {
    const o = requestAnimationFrame(() => i(!0));
    return () => cancelAnimationFrame(o);
  }, []), e;
}
function p4(e, i, o) {
  return e.animate;
}
function DE(e, i) {
  const [o, a] = S.useState(!e);
  return e && o && a(!1), {
    hidden: i,
    onAnimationComplete: () => {
      e || a(!0);
    }
  };
}
const OE = {
  backgroundColor: "transparent",
  backdropFilter: "none",
  opacity: "0"
};
function NE(e) {
  const i = getComputedStyle(e);
  return {
    backgroundColor: i.backgroundColor,
    backdropFilter: i.backdropFilter,
    opacity: i.opacity,
    hasImage: i.backgroundImage !== "none"
  };
}
function g4(e, i, o) {
  const a = (l) => ({
    backgroundColor: l.backgroundColor,
    backdropFilter: l.backdropFilter,
    ...e.hasImage ? { opacity: l.opacity } : {}
  });
  return [a(i), a(o)];
}
function y4(e) {
  const { visible: i } = e, o = S.useRef(null), a = S.useRef(e);
  S.useLayoutEffect(() => {
    a.current = e;
  });
  const l = S.useRef(null), c = S.useRef(!1);
  return S.useLayoutEffect(() => {
    const { animated: f = !0, enter: h, exit: m, onFadedOut: p } = a.current, y = o.current, g = !c.current;
    if (c.current = !0, g && !i) return;
    if (!y || !f || typeof y.animate != "function") {
      i || p?.();
      return;
    }
    const b = l.current, x = b ? NE(y) : null;
    b?.cancel();
    const w = NE(y), { duration: T, easing: E } = Yi(i ? h : m), O = y.animate(g4(w, x ?? (i ? OE : w), i ? w : OE), {
      duration: T,
      easing: E,
      fill: i ? "backwards" : "forwards"
    });
    l.current = O, O.finished.then(() => {
      l.current === O && (i ? l.current = null : a.current.onFadedOut?.());
    }).catch(() => {
    });
  }, [i]), S.useCallback((f) => {
    o.current = f;
  }, []);
}
const _E = /* @__PURE__ */ new WeakMap();
function Jy(e) {
  if (typeof e == "string") return yn[e];
  let i = _E.get(e);
  return i || (i = yn.create(e), _E.set(e, i)), i;
}
function v4(...e) {
  return (i) => {
    for (const o of e) typeof o == "function" ? o(i) : o && (o.current = i);
  };
}
function mg(e, i) {
  const o = e.props;
  return S.createElement(Jy(e.type), {
    ...o,
    ...i,
    ref: v4(o.ref, i.ref),
    style: {
      ...o.style,
      ...i.style
    }
  });
}
function b4(e, i) {
  return typeof e == "function" ? ((o, a) => mg(e(o, a), i)) : e ? mg(e, i) : S.createElement(Jy("div"), i);
}
function S4(e, i) {
  const o = e && S.isValidElement(i) ? i : null;
  return {
    element: o,
    inner: o ? o.props.children : i
  };
}
function x4({ element: e, as: i = "div", children: o, ...a }) {
  return e ? mg(S.cloneElement(e, void 0, o), a) : S.createElement(Jy(i), a, o);
}
const T4 = Kt.spring.progress;
var wl = RC(), E4 = Object.defineProperty, Wy = (e, i) => E4(e, "name", { value: i, configurable: !0 });
function pg(e, i) {
  if (typeof e == "function")
    return e(i);
  e != null && (e.current = i);
}
Wy(pg, "setRef");
function bM(...e) {
  return (i) => {
    let o = !1;
    const a = e.map((l) => {
      const c = pg(l, i);
      return !o && typeof c == "function" && (o = !0), c;
    });
    if (o)
      return () => {
        for (let l = 0; l < a.length; l++) {
          const c = a[l];
          typeof c == "function" ? c() : pg(e[l], null);
        }
      };
  };
}
Wy(bM, "composeRefs");
function gn(...e) {
  return S.useCallback(bM(...e), e);
}
Wy(gn, "useComposedRefs");
var C4 = Object.defineProperty, SM = (e, i) => C4(e, "name", { value: i, configurable: !0 });
function w4(e) {
  return !(!e || {}.toString.call(e) !== "[object Function]");
}
SM(w4, "isFunction");
function xM(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
SM(xM, "isPromiseLike");
var A4 = Object.defineProperty, TM = (e, i) => A4(e, "name", { value: i, configurable: !0 }), LE = Qi[" use ".trim().toString()], M4 = /* @__PURE__ */ Symbol.for("react.lazy");
function tv(e) {
  return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === M4 && "_payload" in e && xM(e._payload);
}
TM(tv, "isLazyComponent");
function EM(e) {
  let i = e;
  for (; tv(i) && typeof LE == "function"; )
    i = LE(i._payload);
  return i;
}
TM(EM, "useUnwrappedLazy");
var R4 = Object.defineProperty, wi = (e, i) => R4(e, "name", { value: i, configurable: !0 }), jE = Qi[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Co(e) {
  const i = S.forwardRef((o, a) => {
    let { children: l, ...c } = o, f = null, h = !1;
    const m = [];
    l = EM(l), S.Children.forEach(l, (b) => {
      if (MM(b)) {
        h = !0;
        const x = b;
        let w = "child" in x.props ? x.props.child : x.props.children;
        for (; tv(w) && typeof jE == "function"; )
          w = jE(w._payload);
        f = O4(x, w), m.push(f?.props?.children);
      } else
        m.push(b);
    }), f ? f = S.cloneElement(f, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !h && S.Children.count(l) === 1 && S.isValidElement(l) && (f = l)
    );
    const p = f ? AM(f) : void 0, y = gn(a, p);
    if (!f) {
      if (l || l === 0)
        throw new Error(
          h ? _4(e) : N4(e)
        );
      return l;
    }
    const g = wM(c, f.props ?? {});
    return f.type !== S.Fragment && (g.ref = a ? y : p), S.cloneElement(f, g);
  });
  return i.displayName = `${e}.Slot`, i;
}
wi(Co, "createSlot");
var CM = /* @__PURE__ */ Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function D4(e) {
  const i = /* @__PURE__ */ wi((o) => "child" in o ? o.children(o.child) : o.children, "Slottable");
  return i.displayName = `${e}.Slottable`, i.__radixId = CM, i;
}
wi(D4, "createSlottable");
var O4 = /* @__PURE__ */ wi((e, i) => "child" in e.props ? S.isValidElement(i) ? S.cloneElement(i, void 0, e.props.children(i.props.children)) : null : S.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function wM(e, i) {
  const o = { ...i };
  for (const a in i) {
    const l = e[a], c = i[a];
    /^on[A-Z]/.test(a) ? l && c ? o[a] = (...h) => {
      const m = c(...h);
      return l(...h), m;
    } : l && (o[a] = l) : a === "style" ? o[a] = { ...l, ...c } : a === "className" ? o[a] = [l, c].filter(Boolean).join(" ") : a === "aria-describedby" && (o[a] = RM(c, l));
  }
  return { ...e, ...o };
}
wi(wM, "mergeProps");
function AM(e) {
  let i = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, o = i && "isReactWarning" in i && i.isReactWarning;
  return o ? e.ref : (i = Object.getOwnPropertyDescriptor(e, "ref")?.get, o = i && "isReactWarning" in i && i.isReactWarning, o ? e.props.ref : e.props.ref || e.ref);
}
wi(AM, "getElementRef");
function MM(e) {
  return S.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === CM;
}
wi(MM, "isSlottable");
function RM(...e) {
  const i = /* @__PURE__ */ new Set();
  for (const o of e)
    if (typeof o == "string")
      for (const a of String(o).trim().split(/\s+/))
        a && i.add(a);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
wi(RM, "concatAriaDescribedby");
var N4 = /* @__PURE__ */ wi((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), _4 = /* @__PURE__ */ wi((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), L4 = Object.defineProperty, j4 = (e, i) => L4(e, "name", { value: i, configurable: !0 }), z4 = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], tn = z4.reduce((e, i) => {
  const o = /* @__PURE__ */ Co(`Primitive.${i}`), a = S.forwardRef((l, c) => {
    const { asChild: f, ...h } = l, m = f ? o : i;
    return typeof window < "u" && (window[/* @__PURE__ */ Symbol.for("radix-ui")] = !0), /* @__PURE__ */ D.jsx(m, { ...h, ref: c });
  });
  return a.displayName = `Primitive.${i}`, { ...e, [i]: a };
}, {});
function DM(e, i) {
  e && wl.flushSync(() => e.dispatchEvent(i));
}
j4(DM, "dispatchDiscreteCustomEvent");
var V4 = Object.defineProperty, Fn = (e, i) => V4(e, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function B4(e, i) {
  const o = S.createContext(i);
  o.displayName = e + "Context";
  const a = /* @__PURE__ */ Fn((c) => {
    const { children: f, ...h } = c, m = S.useMemo(() => h, Object.values(h));
    return /* @__PURE__ */ D.jsx(o.Provider, { value: m, children: f });
  }, "Provider");
  a.displayName = e + "Provider";
  function l(c, f = {}) {
    const { optional: h = !1 } = f, m = S.useContext(o);
    if (m) return m;
    if (i !== void 0) return i;
    if (!h)
      throw new Error(`\`${c}\` must be used within \`${e}\``);
  }
  return Fn(l, "useContext"), [a, l];
}
Fn(B4, "createContext");
// @__NO_SIDE_EFFECTS__
function Do(e, i = []) {
  let o = [];
  function a(c, f) {
    const h = S.createContext(f);
    h.displayName = c + "Context";
    const m = o.length;
    o = [...o, f];
    const p = /* @__PURE__ */ Fn((g) => {
      const { scope: b, children: x, ...w } = g, T = b?.[e]?.[m] || h, E = S.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ D.jsx(T.Provider, { value: E, children: x });
    }, "Provider");
    p.displayName = c + "Provider";
    function y(g, b, x = {}) {
      const { optional: w = !1 } = x, T = b?.[e]?.[m] || h, E = S.useContext(T);
      if (E) return E;
      if (f !== void 0) return f;
      if (!w)
        throw new Error(`\`${g}\` must be used within \`${c}\``);
    }
    return Fn(y, "useContext"), [p, y];
  }
  Fn(a, "createContext");
  const l = /* @__PURE__ */ Fn(() => {
    const c = o.map((f) => S.createContext(f));
    return /* @__PURE__ */ Fn(function(h) {
      const m = h?.[e] || c;
      return S.useMemo(
        () => ({ [`__scope${e}`]: { ...h, [e]: m } }),
        [h, m]
      );
    }, "useScope");
  }, "createScope");
  return l.scopeName = e, [a, OM(l, ...i)];
}
Fn(Do, "createContextScope");
function OM(...e) {
  const i = e[0];
  if (e.length === 1) return i;
  const o = /* @__PURE__ */ Fn(() => {
    const a = e.map((l) => ({
      useScope: l(),
      scopeName: l.scopeName
    }));
    return /* @__PURE__ */ Fn(function(c) {
      const f = a.reduce((h, { useScope: m, scopeName: p }) => {
        const g = m(c)[`__scope${p}`];
        return { ...h, ...g };
      }, {});
      return S.useMemo(() => ({ [`__scope${i.scopeName}`]: f }), [f]);
    }, "useComposedScopes");
  }, "createScope");
  return o.scopeName = i.scopeName, o;
}
Fn(OM, "composeContextScopes");
var Ln = globalThis?.document ? S.useLayoutEffect : () => {
}, U4 = Object.defineProperty, _e = (e, i) => U4(e, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function NM(e) {
  const i = e + "CollectionProvider", [o, a] = /* @__PURE__ */ Do(i), [l, c] = o(
    i,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), f = /* @__PURE__ */ _e((T) => {
    const { scope: E, children: O } = T, N = S.useRef(null), _ = S.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ D.jsx(l, { scope: E, itemMap: _, collectionRef: N, children: O });
  }, "CollectionProvider");
  f.displayName = i;
  const h = e + "CollectionSlot", m = /* @__PURE__ */ Co(h), p = S.forwardRef(
    (T, E) => {
      const { scope: O, children: N } = T, _ = c(h, O), V = gn(E, _.collectionRef);
      return /* @__PURE__ */ D.jsx(m, { ref: V, children: N });
    }
  );
  p.displayName = h;
  const y = e + "CollectionItemSlot", g = "data-radix-collection-item", b = /* @__PURE__ */ Co(y), x = S.forwardRef(
    (T, E) => {
      const { scope: O, children: N, ..._ } = T, V = S.useRef(null), A = gn(E, V), L = c(y, O);
      return S.useEffect(() => (L.itemMap.set(V, { ref: V, ..._ }), () => {
        L.itemMap.delete(V);
      })), /* @__PURE__ */ D.jsx(b, { [g]: "", ref: A, children: N });
    }
  );
  x.displayName = y;
  function w(T) {
    const E = c(e + "CollectionConsumer", T);
    return S.useCallback(() => {
      const N = E.collectionRef.current;
      if (!N) return [];
      const _ = Array.from(N.querySelectorAll(`[${g}]`));
      return Array.from(E.itemMap.values()).sort(
        (L, M) => _.indexOf(L.ref.current) - _.indexOf(M.ref.current)
      );
    }, [E.collectionRef, E.itemMap]);
  }
  return _e(w, "useCollection"), [
    { Provider: f, Slot: p, ItemSlot: x },
    w,
    a
  ];
}
_e(NM, "createCollection");
var zE = /* @__PURE__ */ new WeakMap(), Ee, _n, xc = (_n = class extends Map {
  constructor(o) {
    super(o);
    QS(this, Ee);
    Mm(this, Ee, [...super.keys()]), zE.set(this, !0);
  }
  set(o, a) {
    return zE.get(this) && !this.has(o) && Xe(this, Ee).push(o), super.set(o, a), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(o, a, l) {
    const c = this.has(a), f = c ? this.size : this.size + 1, h = ev(o), m = h >= 0 ? Math.min(h, f - 1) : Math.max(f + h, 0);
    if (c ? Xe(this, Ee).indexOf(a) === m : m === this.size)
      return this.set(a, l), this;
    const p = Xe(this, Ee).filter((g) => g !== a);
    p.splice(m, 0, a);
    const y = p.map((g) => [
      g,
      g === a ? l : this.get(g)
    ]);
    this.clear();
    for (const [g, b] of y)
      this.set(g, b);
    return this;
  }
  with(o, a, l) {
    const c = new _n(this);
    return c.insert(o, a, l), c;
  }
  before(o) {
    const a = Xe(this, Ee).indexOf(o) - 1;
    if (!(a < 0))
      return this.entryAt(a);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(o, a, l) {
    const c = Xe(this, Ee).indexOf(o);
    if (c === -1)
      return this;
    const f = Xe(this, Ee).indexOf(a), h = f !== -1 && f < c ? c - 1 : c;
    return this.insert(h, a, l);
  }
  after(o) {
    let a = Xe(this, Ee).indexOf(o);
    if (a = a === -1 || a === this.size - 1 ? -1 : a + 1, a !== -1)
      return this.entryAt(a);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(o, a, l) {
    const c = Xe(this, Ee).indexOf(o);
    if (c === -1)
      return this;
    const f = Xe(this, Ee).indexOf(a), h = f !== -1 && f <= c ? c : c + 1;
    return this.insert(h, a, l);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return Mm(this, Ee, []), super.clear();
  }
  delete(o) {
    const a = super.delete(o);
    return a && Xe(this, Ee).splice(Xe(this, Ee).indexOf(o), 1), a;
  }
  deleteAt(o) {
    const a = this.keyAt(o);
    return a !== void 0 ? this.delete(a) : !1;
  }
  at(o) {
    const a = Xc(Xe(this, Ee), o);
    if (a !== void 0)
      return this.get(a);
  }
  entryAt(o) {
    const a = Xc(Xe(this, Ee), o);
    if (a !== void 0)
      return [a, this.get(a)];
  }
  indexOf(o) {
    return Xe(this, Ee).indexOf(o);
  }
  keyAt(o) {
    return Xc(Xe(this, Ee), o);
  }
  from(o, a) {
    const l = this.indexOf(o);
    if (l === -1)
      return;
    let c = l + a;
    return c < 0 && (c = 0), c >= this.size && (c = this.size - 1), this.at(c);
  }
  keyFrom(o, a) {
    const l = this.indexOf(o);
    if (l === -1)
      return;
    let c = l + a;
    return c < 0 && (c = 0), c >= this.size && (c = this.size - 1), this.keyAt(c);
  }
  find(o, a) {
    let l = 0;
    for (const c of this) {
      if (Reflect.apply(o, a, [c, l, this]))
        return c;
      l++;
    }
  }
  findIndex(o, a) {
    let l = 0;
    for (const c of this) {
      if (Reflect.apply(o, a, [c, l, this]))
        return l;
      l++;
    }
    return -1;
  }
  filter(o, a) {
    const l = [];
    let c = 0;
    for (const f of this)
      Reflect.apply(o, a, [f, c, this]) && l.push(f), c++;
    return new _n(l);
  }
  map(o, a) {
    const l = [];
    let c = 0;
    for (const f of this)
      l.push([f[0], Reflect.apply(o, a, [f, c, this])]), c++;
    return new _n(l);
  }
  reduce(...o) {
    const [a, l] = o, c = o.length > 1;
    if (!c && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let f = 0, h = l;
    for (const m of this)
      f === 0 && !c ? h = m : h = Reflect.apply(a, this, [h, m, f, this]), f++;
    return h;
  }
  reduceRight(...o) {
    const [a, l] = o, c = o.length > 1;
    if (!c && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let f = l;
    for (let h = this.size - 1; h >= 0; h--) {
      const m = this.entryAt(h);
      h === this.size - 1 && !c ? f = m : f = Reflect.apply(a, this, [f, m, h, this]);
    }
    return f;
  }
  /**
   * Sorts the dictionary in place. This method mutates the dictionary and
   * returns a reference to the same object
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  sort(o) {
    if (typeof o != "function")
      throw new TypeError("OrderedDict.sort requires a compare function");
    const a = [...this.entries()].sort(o);
    this.clear();
    for (const [l, c] of a)
      this.set(l, c);
    return this;
  }
  /**
   * Returns a copy of the dictionary with its elements sorted.
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  toSorted(o) {
    if (typeof o != "function")
      throw new TypeError("OrderedDict.toSorted requires a compare function");
    const a = [...this.entries()].sort(o);
    return new _n(a);
  }
  toReversed() {
    const o = new _n();
    for (let a = this.size - 1; a >= 0; a--) {
      const l = this.keyAt(a), c = this.get(l);
      o.set(l, c);
    }
    return o;
  }
  toSpliced(...o) {
    const a = [...this.entries()];
    return a.splice(...o), new _n(a);
  }
  slice(o, a) {
    const l = new _n();
    for (const c of Xe(this, Ee).slice(o, a))
      l.set(c, this.get(c));
    return l;
  }
  every(o, a) {
    let l = 0;
    for (const c of this) {
      if (!Reflect.apply(o, a, [c, l, this]))
        return !1;
      l++;
    }
    return !0;
  }
  some(o, a) {
    let l = 0;
    for (const c of this) {
      if (Reflect.apply(o, a, [c, l, this]))
        return !0;
      l++;
    }
    return !1;
  }
}, Ee = new WeakMap(), _e(_n, "OrderedDict"), _n);
function Xc(e, i) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(e, i);
  const o = _M(e, i);
  return o === -1 ? void 0 : e[o];
}
_e(Xc, "at");
function _M(e, i) {
  const o = e.length, a = ev(i), l = a >= 0 ? a : o + a;
  return l < 0 || l >= o ? -1 : l;
}
_e(_M, "toSafeIndex");
function ev(e) {
  return e !== e || e === 0 ? 0 : Math.trunc(e);
}
_e(ev, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function P4(e) {
  const i = e + "CollectionProvider", [o, a] = /* @__PURE__ */ Do(i), [l, c] = o(i);
  l.displayName = e + "CollectionStableContextProvider";
  const [f, h] = o(i);
  f.displayName = e + "CollectionStatefulContextProvider";
  const m = /* @__PURE__ */ _e(({ state: L, ...M }) => L ? /* @__PURE__ */ D.jsx(y, { ...M, state: L }) : /* @__PURE__ */ D.jsx(p, { ...M }), "CollectionProvider");
  m.displayName = i;
  const p = /* @__PURE__ */ _e((L) => {
    const M = N();
    return /* @__PURE__ */ D.jsx(y, { ...L, state: M });
  }, "CollectionInit");
  p.displayName = e + "CollectionInit";
  const y = /* @__PURE__ */ _e((L) => {
    const { scope: M, children: R, state: z } = L, k = S.useRef(null), [W, X] = S.useState(
      null
    ), G = gn(k, X), [$, rt] = z, J = S.useRef(
      new xc()
    ), et = S.useCallback(() => {
      const tt = J.current;
      return zM(tt) || tt.sort(Kc), tt;
    }, []);
    return S.useEffect(() => {
      if (!W)
        return;
      const tt = VM(() => {
        rt((ct) => {
          const Y = ct.toSorted(Kc);
          return Y.some(([Et], Rt) => ct.keyAt(Rt) !== Et) ? Y : ct;
        });
      });
      return tt.observe(W, {
        childList: !0,
        subtree: !0
      }), () => {
        tt.disconnect();
      };
    }, [W, rt]), /* @__PURE__ */ D.jsx(
      l,
      {
        scope: M,
        collectionElementRef: G,
        collectionElementRefObject: k,
        getCollection: et,
        setCollection: rt,
        registryRef: J,
        children: /* @__PURE__ */ D.jsx(
          f,
          {
            scope: M,
            collectionElement: W,
            collection: $,
            children: R
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  y.displayName = e + "CollectionProviderImpl";
  const g = e + "CollectionSlot", b = /* @__PURE__ */ Co(g), x = S.forwardRef(
    (L, M) => {
      const { scope: R, children: z } = L, k = c(g, R), W = gn(M, k.collectionElementRef);
      return /* @__PURE__ */ D.jsx(b, { ref: W, children: z });
    }
  );
  x.displayName = g;
  const w = e + "CollectionItemSlot", T = "data-radix-collection-item", E = /* @__PURE__ */ Co(w), O = S.forwardRef(
    (L, M) => {
      const { scope: R, children: z, ...k } = L, W = S.useRef(null), X = c(w, R), { setCollection: G, registryRef: $ } = X, rt = S.useRef(k);
      LM(rt.current, k) || (rt.current = k);
      const J = rt.current, et = S.useCallback(
        (Y) => {
          const ut = $.current;
          Y ? ut.set(Y, {
            ...rt.current,
            element: Y
          }) : W.current && ut.delete(W.current);
        },
        [$]
      ), tt = gn(M, et, W);
      Ln(() => {
        const Y = W.current, ut = $.current;
        Y && ut.has(Y) && ut.set(Y, { ...J, element: Y });
      }, [J, $]);
      const ct = S.useRef(null);
      return S.useEffect(() => {
        const Y = W.current, ut = ct.current;
        (ut?.element ?? null) === Y && (!Y || ut?.itemData === J) || (ct.current = Y ? { element: Y, itemData: J } : null, G((Et) => {
          const Rt = new xc(Et);
          return ut && ut.element !== Y && Rt.delete(ut.element), Y && Rt.set(Y, { ...J, element: Y }), Rt.sort(Kc);
        }));
      }), S.useEffect(() => () => {
        const Y = ct.current;
        ct.current = null, Y && G((ut) => {
          if (!ut.has(Y.element))
            return ut;
          const Et = new xc(ut);
          return Et.delete(Y.element), Et;
        });
      }, [G]), /* @__PURE__ */ D.jsx(E, { [T]: "", ref: tt, children: z });
    }
  );
  O.displayName = w;
  function N() {
    return S.useState(new xc());
  }
  _e(N, "useInitCollection");
  function _(L) {
    const { collection: M } = h(e + "CollectionConsumer", L);
    return M;
  }
  _e(_, "useCollection");
  function V(L) {
    const { getCollection: M } = c(e + "CollectionConsumer", L);
    return M;
  }
  return _e(V, "useGetCollection"), [
    { Provider: m, Slot: x, ItemSlot: O },
    {
      createCollectionScope: a,
      useCollection: _,
      useGetCollection: V,
      useInitCollection: N
    }
  ];
}
_e(P4, "createCollection");
function LM(e, i) {
  if (e === i) return !0;
  if (typeof e != "object" || typeof i != "object" || e == null || i == null) return !1;
  const o = Object.keys(e), a = Object.keys(i);
  if (o.length !== a.length) return !1;
  for (const l of o)
    if (!Object.prototype.hasOwnProperty.call(i, l) || e[l] !== i[l]) return !1;
  return !0;
}
_e(LM, "shallowEqual");
function jM(e, i) {
  return !!(i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
_e(jM, "isElementPreceding");
function zM(e) {
  let i;
  for (const o of e.keys()) {
    if (i) {
      const a = i.compareDocumentPosition(o);
      if (!(a & Node.DOCUMENT_POSITION_DISCONNECTED) && a & Node.DOCUMENT_POSITION_PRECEDING)
        return !1;
    }
    i = o;
  }
  return !0;
}
_e(zM, "isInDocumentOrder");
function Kc(e, i) {
  return !e[1].element || !i[1].element ? 0 : jM(e[1].element, i[1].element) ? -1 : 1;
}
_e(Kc, "sortByDocumentPosition");
function VM(e) {
  return new MutationObserver((o) => {
    for (const a of o)
      if (a.type === "childList") {
        e();
        return;
      }
  });
}
_e(VM, "getChildListObserver");
var BM = !!(typeof window < "u" && window.document && window.document.createElement), k4 = Object.defineProperty, tr = (e, i) => k4(e, "name", { value: i, configurable: !0 });
function Pe(e, i, { checkForDefaultPrevented: o = !0 } = {}) {
  return /* @__PURE__ */ tr(function(l) {
    if (e?.(l), o === !1 || !l || !l.defaultPrevented)
      return i?.(l);
  }, "handleEvent");
}
tr(Pe, "composeEventHandlers");
function H4(e) {
  if (!BM)
    throw new Error("Cannot access window outside of the DOM");
  return e?.ownerDocument?.defaultView ?? window;
}
tr(H4, "getOwnerWindow");
function gg(e) {
  if (!BM)
    throw new Error("Cannot access document outside of the DOM");
  return e?.ownerDocument ?? document;
}
tr(gg, "getOwnerDocument");
function UM(e, i = !1) {
  const { activeElement: o } = gg(e);
  if (!o?.nodeName)
    return null;
  if (PM(o) && o.contentDocument)
    return UM(o.contentDocument.body, i);
  if (i) {
    const a = o.getAttribute("aria-activedescendant");
    if (a) {
      const l = gg(o).getElementById(a);
      if (l)
        return l;
    }
  }
  return o;
}
tr(UM, "getActiveElement");
function PM(e) {
  return e.tagName === "IFRAME";
}
tr(PM, "isFrame");
var I4 = Object.defineProperty, G4 = (e, i) => I4(e, "name", { value: i, configurable: !0 }), VE = Qi[" useEffectEvent ".trim().toString()], BE = Qi[" useInsertionEffect ".trim().toString()];
function kM(e) {
  if (typeof VE == "function")
    return VE(e);
  const i = S.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof BE == "function" ? BE(() => {
    i.current = e;
  }) : Ln(() => {
    i.current = e;
  }), S.useMemo(() => ((...o) => i.current?.(...o)), []);
}
G4(kM, "useEffectEvent");
var F4 = Object.defineProperty, Ul = (e, i) => F4(e, "name", { value: i, configurable: !0 }), q4 = Qi[" useInsertionEffect ".trim().toString()] || Ln;
function Ff({
  prop: e,
  defaultProp: i,
  onChange: o = /* @__PURE__ */ Ul(() => {
  }, "onChange"),
  caller: a
}) {
  const [l, c, f] = HM({
    defaultProp: i,
    onChange: o
  }), h = e !== void 0, m = h ? e : l, p = S.useCallback(
    (y) => {
      if (h) {
        const g = IM(y) ? y(e) : y;
        g !== e && f.current?.(g);
      } else
        c(y);
    },
    [h, e, c, f]
  );
  return [m, p];
}
Ul(Ff, "useControllableState");
function HM({
  defaultProp: e,
  onChange: i
}) {
  const [o, a] = S.useState(e), l = S.useRef(o), c = S.useRef(i);
  return q4(() => {
    c.current = i;
  }, [i]), S.useEffect(() => {
    l.current !== o && (c.current?.(o), l.current = o);
  }, [o, l]), [o, a, c];
}
Ul(HM, "useUncontrolledState");
function IM(e) {
  return typeof e == "function";
}
Ul(IM, "isFunction");
var UE = /* @__PURE__ */ Symbol("RADIX:SYNC_STATE");
function Y4(e, i, o, a) {
  const { prop: l, defaultProp: c, onChange: f, caller: h } = i, m = l !== void 0, p = kM(f), y = [{ ...o, state: c }];
  a && y.push(a);
  const [g, b] = S.useReducer(
    (E, O) => {
      if (O.type === UE)
        return { ...E, state: O.state };
      const N = e(E, O);
      return m && !Object.is(N.state, E.state) && p(N.state), N;
    },
    ...y
  ), x = g.state, w = S.useRef(x);
  S.useEffect(() => {
    w.current !== x && (w.current = x, m || p(x));
  }, [x, w, m]);
  const T = S.useMemo(() => l !== void 0 ? { ...g, state: l } : g, [g, l]);
  return S.useEffect(() => {
    m && !Object.is(l, g.state) && b({ type: UE, state: l });
  }, [l, g.state, m]), [T, b];
}
Ul(Y4, "useControllableStateReducer");
var X4 = Object.defineProperty, Zi = (e, i) => X4(e, "name", { value: i, configurable: !0 });
function GM(e, i) {
  const [o, a] = S.useState(e), l = S.useRef(o), c = S.useCallback(
    (f) => {
      const m = i[l.current][f];
      m !== void 0 && (l.current = m, a(m));
    },
    [i]
  );
  return [o, c];
}
Zi(GM, "useStateMachine");
var qf = /* @__PURE__ */ Zi((e) => {
  const { present: i, children: o } = e, a = FM(i), l = typeof o == "function" ? o({ present: a.isPresent }) : S.Children.only(o), c = qM(a.ref, YM(l));
  return typeof o == "function" || a.isPresent ? S.cloneElement(l, { ref: c }) : null;
}, "Presence"), K4 = {
  mounted: {
    UNMOUNT: "unmounted",
    ANIMATION_OUT: "unmountSuspended"
  },
  unmountSuspended: {
    MOUNT: "mounted",
    ANIMATION_END: "unmounted"
  },
  unmounted: {
    MOUNT: "mounted"
  }
};
function FM(e) {
  const [i, o] = S.useState(), a = S.useRef(null), l = S.useRef(e), c = S.useRef("none"), f = S.useRef(void 0), h = e ? "mounted" : "unmounted", [m, p] = GM(h, K4);
  return S.useEffect(() => {
    m === "mounted" ? (c.current = f.current ?? _a(a.current), f.current = void 0) : c.current = "none";
  }, [m]), Ln(() => {
    const y = a.current, g = l.current;
    if (g !== e) {
      const x = c.current, w = _a(y);
      e ? (f.current = w, p("MOUNT")) : w === "none" || y?.display === "none" ? p("UNMOUNT") : p(g && x !== w ? "ANIMATION_OUT" : "UNMOUNT"), l.current = e;
    }
  }, [e, p]), Ln(() => {
    if (i) {
      let y;
      const g = i.ownerDocument.defaultView ?? window, b = /* @__PURE__ */ Zi((w) => {
        const E = _a(a.current).includes(CSS.escape(w.animationName));
        if (w.target === i && E && (p("ANIMATION_END"), !l.current)) {
          const O = i.style.animationFillMode;
          i.style.animationFillMode = "forwards", y = g.setTimeout(() => {
            i.style.animationFillMode === "forwards" && (i.style.animationFillMode = O);
          });
        }
      }, "handleAnimationEnd"), x = /* @__PURE__ */ Zi((w) => {
        w.target === i && (c.current = _a(a.current));
      }, "handleAnimationStart");
      return i.addEventListener("animationstart", x), i.addEventListener("animationcancel", b), i.addEventListener("animationend", b), () => {
        g.clearTimeout(y), i.removeEventListener("animationstart", x), i.removeEventListener("animationcancel", b), i.removeEventListener("animationend", b);
      };
    } else
      p("ANIMATION_END");
  }, [i, p]), {
    isPresent: ["mounted", "unmountSuspended"].includes(m),
    ref: S.useCallback((y) => {
      if (y) {
        const g = getComputedStyle(y);
        a.current = g, f.current = _a(g);
      } else
        a.current = null;
      o(y);
    }, [])
  };
}
Zi(FM, "usePresence");
function Zc(e, i) {
  if (typeof e == "function")
    return e(i);
  e != null && (e.current = i);
}
Zi(Zc, "setRef");
function qM(...e) {
  const i = S.useRef(e);
  i.current = e;
  const o = S.useRef([]);
  return S.useCallback((a) => {
    if (a === null) {
      const h = o.current;
      o.current = [];
      for (const m of h)
        Zc(m, null);
      return;
    }
    const l = i.current;
    o.current = l;
    let c = !1;
    const f = l.map((h) => {
      const m = Zc(h, a);
      return !c && typeof m == "function" && (c = !0), m;
    });
    if (c)
      return () => {
        o.current = [];
        for (let h = 0; h < f.length; h++) {
          const m = f[h];
          typeof m == "function" ? m() : Zc(l[h], null);
        }
      };
  }, []);
}
Zi(qM, "useStableComposedRefs");
function _a(e) {
  return e?.animationName || "none";
}
Zi(_a, "getAnimationName");
function YM(e) {
  let i = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, o = i && "isReactWarning" in i && i.isReactWarning;
  return o ? e.ref : (i = Object.getOwnPropertyDescriptor(e, "ref")?.get, o = i && "isReactWarning" in i && i.isReactWarning, o ? e.props.ref : e.props.ref || e.ref);
}
Zi(YM, "getElementRef");
var Z4 = Object.defineProperty, XM = (e, i) => Z4(e, "name", { value: i, configurable: !0 }), KM = Qi[" useId ".trim().toString()], Q4 = 0;
function ZM(e) {
  const i = KM();
  return e || `radix-${i}`;
}
XM(ZM, "useIdModern");
function QM(e) {
  const [i, o] = S.useState(void 0);
  return Ln(() => {
    e || o((a) => a ?? String(Q4++));
  }, [e]), e || (i ? `radix-${i}` : "");
}
XM(QM, "useIdLegacy");
var Al = typeof KM == "function" ? ZM : QM, $4 = Object.defineProperty, J4 = (e, i) => $4(e, "name", { value: i, configurable: !0 }), W4 = {
  LTR: "ltr"
}, tB = S.createContext(void 0);
function nv(e) {
  const i = S.useContext(tB);
  return e || i || W4.LTR;
}
J4(nv, "useDirection");
var eB = Object.defineProperty, nB = (e, i) => eB(e, "name", { value: i, configurable: !0 }), PE = Qi[" useInsertionEffect ".trim().toString()];
function wo(e) {
  const i = S.useRef(e);
  return typeof PE == "function" ? PE(() => {
    i.current = e;
  }) : Ln(() => {
    i.current = e;
  }), S.useMemo(() => ((...o) => i.current?.(...o)), []);
}
nB(wo, "useCallbackRef");
var iB = Object.defineProperty, he = (e, i) => iB(e, "name", { value: i, configurable: !0 }), yg = "dismissableLayer.update", sB = "dismissableLayer.pointerDownOutside", oB = "dismissableLayer.focusOutside", kE, $M = S.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set(),
  // The nearest ancestor layer of each layer in the React tree, used to keep
  // nested layers above their ancestors when they register first (eg. when
  // both mount in the same commit, since effects run from the inside out).
  //
  // See https://github.com/radix-ui/primitives/issues/4382
  parentLayerRefs: /* @__PURE__ */ new WeakMap()
}), HE = S.createContext(null), aB = /* @__PURE__ */ S.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ he(function(i, o) {
    const {
      disableOutsidePointerEvents: a = !1,
      deferPointerDownOutside: l = !1,
      onEscapeKeyDown: c,
      onPointerDownOutside: f,
      onFocusOutside: h,
      onInteractOutside: m,
      onDismiss: p,
      ...y
    } = i, g = S.useContext($M), b = S.useContext(HE), [x, w] = S.useState(null), T = S.useRef(null), E = x?.ownerDocument ?? globalThis?.document, [, O] = S.useState({}), N = gn(o, w, T), _ = Array.from(g.layers), V = Math.max(
      -1,
      ...Array.from(
        g.layersWithOutsidePointerEventsDisabled,
        ($) => _.indexOf($)
      )
    ), A = x ? _.indexOf(x) : -1, L = g.layersWithOutsidePointerEventsDisabled.size > 0 || a, M = A >= V, R = S.useRef(!1), z = nR(
      ($) => {
        f?.($), m?.($), $.defaultPrevented || p?.();
      },
      {
        ownerDocument: E,
        deferPointerDownOutside: l,
        isDeferredPointerDownOutsideRef: R,
        dismissableSurfaces: g.dismissableSurfaces,
        shouldHandlePointerDownOutside: S.useCallback(
          ($) => {
            if (!($ instanceof Node))
              return !1;
            const rt = [...g.branches].some(
              (J) => J.contains($)
            );
            return M && !rt;
          },
          [g.branches, M]
        )
      }
    ), k = S.useRef(!0);
    S.useEffect(() => {
      k.current = !0;
      const $ = window.setTimeout(() => {
        k.current = !1;
      }, 0);
      return () => window.clearTimeout($);
    }, []);
    const W = iR(($) => {
      if (l && R.current)
        return;
      const rt = $.target;
      [...g.branches].some((et) => et.contains(rt)) || k.current && WM(g.parentLayerRefs, b, rt) || (h?.($), m?.($), $.defaultPrevented || p?.());
    }, E), X = x ? A === _.length - 1 : !1, G = wo(($) => {
      $.key === "Escape" && ($.isComposing || $.keyCode === 229 || (c?.($), !$.defaultPrevented && p && ($.preventDefault(), p())));
    });
    return S.useEffect(() => {
      if (X)
        return E.addEventListener("keydown", G, { capture: !0 }), () => E.removeEventListener("keydown", G, { capture: !0 });
    }, [E, X, G]), S.useEffect(() => {
      if (x)
        return a && (g.layersWithOutsidePointerEventsDisabled.size === 0 && (kE = E.body.style.pointerEvents, E.body.style.pointerEvents = "none"), g.layersWithOutsidePointerEventsDisabled.add(x)), JM(g, x, b), vg(), () => {
          a && (g.layersWithOutsidePointerEventsDisabled.delete(x), g.layersWithOutsidePointerEventsDisabled.size === 0 && (E.body.style.pointerEvents = kE));
        };
    }, [x, E, a, g, b]), S.useEffect(() => () => {
      x && (g.layers.delete(x), g.layersWithOutsidePointerEventsDisabled.delete(x), g.parentLayerRefs.delete(x), vg());
    }, [x, g]), S.useEffect(() => {
      const $ = /* @__PURE__ */ he(() => O({}), "handleUpdate");
      return document.addEventListener(yg, $), () => document.removeEventListener(yg, $);
    }, []), /* @__PURE__ */ D.jsx(HE.Provider, { value: T, children: /* @__PURE__ */ D.jsx(
      tn.div,
      {
        ...y,
        ref: N,
        style: {
          pointerEvents: L ? M ? "auto" : "none" : void 0,
          ...i.style
        },
        onFocusCapture: Pe(i.onFocusCapture, W.onFocusCapture),
        onBlurCapture: Pe(i.onBlurCapture, W.onBlurCapture),
        onPointerDownCapture: Pe(
          i.onPointerDownCapture,
          z.onPointerDownCapture
        )
      }
    ) });
  }, "DismissableLayer")
);
function JM(e, i, o) {
  if (o && e.parentLayerRefs.set(i, o), e.layers.has(i))
    return;
  const a = [...e.layers], l = a.findIndex(
    (c) => tR(e.parentLayerRefs, c, i)
  );
  if (l === -1) {
    e.layers.add(i);
    return;
  }
  a.splice(l, 0, i), e.layers.clear();
  for (const c of a)
    e.layers.add(c);
}
he(JM, "addLayer");
function WM(e, i, o) {
  let a = i?.current;
  for (; a; ) {
    if (a.contains(o))
      return !0;
    a = e.get(a)?.current;
  }
  return !1;
}
he(WM, "isInsideAncestorLayer");
function tR(e, i, o) {
  let a = e.get(i)?.current;
  for (; a; ) {
    if (a === o)
      return !0;
    a = e.get(a)?.current;
  }
  return !1;
}
he(tR, "isNestedLayer");
var IE = /* @__PURE__ */ he(() => {
}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function eR() {
  const e = S.useContext($M), [i, o] = S.useState(null);
  return S.useEffect(() => {
    if (i)
      return e.dismissableSurfaces.add(i), i.addEventListener("click", IE), () => {
        e.dismissableSurfaces.delete(i), i.removeEventListener("click", IE);
      };
  }, [i, e.dismissableSurfaces]), o;
}
he(eR, "useDismissableLayerSurface");
var rB = /* @__PURE__ */ he(() => !0, "IS_TRUE");
function nR(e, i) {
  const {
    ownerDocument: o = globalThis?.document,
    deferPointerDownOutside: a = !1,
    isDeferredPointerDownOutsideRef: l,
    dismissableSurfaces: c,
    shouldHandlePointerDownOutside: f = rB
  } = i, h = wo(e), m = S.useRef(!1), p = S.useRef(!1), y = S.useRef(/* @__PURE__ */ new Map()), g = S.useRef((b) => {
  });
  return S.useEffect(() => {
    let b = !0;
    const x = /* @__PURE__ */ new Set();
    function w() {
      p.current = !1, l.current = !1, y.current.clear();
    }
    he(w, "resetOutsideInteraction");
    function T() {
      return Array.from(y.current.values()).some(Boolean);
    }
    he(T, "isOutsideInteractionIntercepted");
    function E(A) {
      if (!p.current)
        return;
      const L = A.target;
      if (L instanceof Node && [...c].some((R) => R.contains(L)) || y.current.set(A.type, !0), A.type === "click") {
        const R = window.setTimeout(() => {
          x.delete(R), p.current && g.current(A);
        }, 0);
        x.add(R);
      }
    }
    he(E, "handleInteractionCapture");
    function O(A) {
      p.current && y.current.set(A.type, !1);
    }
    he(O, "handleInteractionBubble");
    const N = /* @__PURE__ */ he((A) => {
      if (A.target && !m.current) {
        let L = function() {
          o.removeEventListener("click", g.current);
          const R = T();
          w(), R || iv(
            sB,
            h,
            M,
            { discrete: !0 }
          );
        };
        if (he(L, "handleAndDispatchPointerDownOutsideEvent"), !f(A.target)) {
          o.removeEventListener("click", g.current), w(), m.current = !1;
          return;
        }
        const M = { originalEvent: A };
        p.current = !0, l.current = a && A.button === 0, y.current.clear(), !a || A.button !== 0 ? L() : (o.removeEventListener("click", g.current), g.current = (R) => {
          if (R.isTrusted) {
            L();
            return;
          }
          queueMicrotask(() => {
            b && p.current && L();
          });
        }, o.addEventListener("click", g.current, { once: !0 }));
      } else
        o.removeEventListener("click", g.current), w();
      m.current = !1;
    }, "handlePointerDown"), _ = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const A of _)
      o.addEventListener(A, E, !0), o.addEventListener(A, O);
    const V = window.setTimeout(() => {
      x.delete(V), o.addEventListener("pointerdown", N);
    }, 0);
    return x.add(V), () => {
      b = !1, w();
      for (const A of x)
        window.clearTimeout(A);
      o.removeEventListener("pointerdown", N), o.removeEventListener("click", g.current);
      for (const A of _)
        o.removeEventListener(A, E, !0), o.removeEventListener(A, O);
    };
  }, [
    o,
    h,
    a,
    l,
    c,
    f
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ he(() => m.current = !0, "onPointerDownCapture")
  };
}
he(nR, "usePointerDownOutside");
function iR(e, i = globalThis?.document) {
  const o = wo(e), a = S.useRef(!1), l = S.useRef(null);
  return S.useEffect(() => {
    const c = i.defaultView;
    let f;
    const h = /* @__PURE__ */ he((y) => {
      y.target && !a.current && y.target !== l.current && iv(oB, o, { originalEvent: y }, {
        discrete: !1
      });
    }, "handleFocus");
    if (i.addEventListener("focusin", h), !c)
      return () => {
        i.removeEventListener("focusin", h), l.current = null;
      };
    const m = /* @__PURE__ */ he(() => {
      f !== void 0 && (c.clearTimeout(f), f = void 0), l.current = i.activeElement;
    }, "handleWindowBlur"), p = /* @__PURE__ */ he(() => {
      f !== void 0 && c.clearTimeout(f), f = c.setTimeout(() => {
        l.current = null, f = void 0;
      }, 0);
    }, "handleWindowFocus");
    return c.addEventListener("blur", m), c.addEventListener("focus", p), () => {
      i.removeEventListener("focusin", h), c.removeEventListener("blur", m), c.removeEventListener("focus", p), f !== void 0 && c.clearTimeout(f), l.current = null;
    };
  }, [i, o]), {
    onFocusCapture: /* @__PURE__ */ he(() => a.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ he(() => a.current = !1, "onBlurCapture")
  };
}
he(iR, "useFocusOutside");
function vg() {
  const e = new CustomEvent(yg);
  document.dispatchEvent(e);
}
he(vg, "dispatchUpdate");
function iv(e, i, o, { discrete: a }) {
  const l = o.originalEvent.target, c = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: o });
  i && l.addEventListener(e, i, { once: !0 }), a ? DM(l, c) : l.dispatchEvent(c);
}
he(iv, "handleAndDispatchCustomEvent");
var lB = Object.defineProperty, oe = (e, i) => lB(e, "name", { value: i, configurable: !0 }), rp = "focusScope.autoFocusOnMount", lp = "focusScope.autoFocusOnUnmount", GE = { bubbles: !1, cancelable: !0 }, bg = S.createContext(null);
bg.displayName = "ParentFocusScopeContext";
var uB = /* @__PURE__ */ S.forwardRef(
  /* @__PURE__ */ oe(function(i, o) {
    const {
      loop: a = !1,
      trapped: l = !1,
      branches: c,
      onMountAutoFocus: f,
      onUnmountAutoFocus: h,
      ...m
    } = i, [p, y] = S.useState(null), g = wo(f), b = wo(h), x = S.useRef(null), w = gn(o, y), T = S.useRef(c);
    S.useEffect(() => {
      T.current = c;
    });
    const E = S.useCallback(
      (A) => {
        if (!A)
          return !1;
        if (p?.contains(A))
          return !0;
        const L = T.current;
        return L ? L.some((M) => M.contains(A)) : !1;
      },
      [p]
    ), O = S.useRef({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    }).current, N = S.useContext(bg), _ = S.useRef({
      isMounted: !1,
      pendingNestedMounts: /* @__PURE__ */ new Set()
    }).current;
    S.useEffect(() => {
      if (!l)
        return;
      let A = !1;
      function L() {
        if (!A) {
          A = !0;
          try {
            _s(x.current, { select: !0 });
          } finally {
            A = !1;
          }
        }
      }
      oe(L, "restoreFocus");
      function M(W) {
        if (O.paused || !p)
          return;
        const X = W.target;
        E(X) ? x.current = X : L();
      }
      oe(M, "handleFocusIn");
      function R(W) {
        if (O.paused || !p)
          return;
        const X = W.relatedTarget;
        X !== null && (E(X) || L());
      }
      oe(R, "handleFocusOut");
      function z(W) {
        if (document.activeElement === document.body && !E(x.current)) {
          for (const G of W)
            if (G.removedNodes.length > 0) {
              _s(p);
              return;
            }
        }
      }
      oe(z, "handleMutations"), document.addEventListener("focusin", M), document.addEventListener("focusout", R);
      const k = new MutationObserver(z);
      return p && k.observe(p, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", M), document.removeEventListener("focusout", R), k.disconnect();
      };
    }, [l, p, O.paused, E]), S.useEffect(() => {
      let A;
      function L(R) {
        const z = R ? R.focusedElementBeforeMount : document.activeElement;
        p && (A = M(p, z, !!R)), _.isMounted = !0;
        for (const k of _.pendingNestedMounts)
          k({ focusedElementBeforeMount: z });
        _.pendingNestedMounts.clear();
      }
      oe(L, "mount");
      function M(R, z, k) {
        Tc.add(O);
        const W = document.activeElement, X = R.contains(z), G = R.contains(W) ? z : W;
        if (!X) {
          const J = new CustomEvent(rp, GE);
          R.addEventListener(rp, g), R.dispatchEvent(J), J.defaultPrevented || (rR(dR(sv(R)), { select: !0 }), document.activeElement === W && !R.contains(W) && _s(R));
        }
        const $ = R.ownerDocument;
        let rt;
        if (k && !E($.activeElement)) {
          Tc.remove(O), O.pause();
          const J = /* @__PURE__ */ oe(() => {
            rt?.(), O.resume(), Tc.add(O);
          }, "activate"), et = /* @__PURE__ */ oe((ct) => {
            E(ct.relatedTarget) && J();
          }, "handleFocusOut"), tt = /* @__PURE__ */ oe((ct) => {
            E(ct.target) && J();
          }, "handleFocusIn");
          $.addEventListener("focusout", et, { capture: !0 }), $.addEventListener("focusin", tt, { capture: !0 }), rt = /* @__PURE__ */ oe(() => {
            $.removeEventListener("focusout", et, { capture: !0 }), $.removeEventListener("focusin", tt, { capture: !0 }), rt = void 0;
          }, "stopWaitingForFocus");
        }
        return () => {
          rt?.(), R.removeEventListener(rp, g);
          const J = CustomEvent;
          setTimeout(() => {
            const et = new J(lp, GE);
            R.addEventListener(lp, b), R.dispatchEvent(et), et.defaultPrevented || _s(G ?? $.body, { select: !0 }), R.removeEventListener(lp, b), Tc.remove(O);
          }, 0);
        };
      }
      return oe(M, "mountFocusScope"), N && !N.isMounted ? N.pendingNestedMounts.add(L) : L(), () => {
        N?.pendingNestedMounts.delete(L), _.isMounted = !1, A?.();
      };
    }, [
      p,
      g,
      b,
      O,
      _,
      N,
      E
    ]);
    const V = S.useCallback(
      (A) => {
        if (!a && !l || O.paused || A.nativeEvent.isComposing || A.keyCode === 229)
          return;
        const L = A.key === "Tab" && !A.altKey && !A.ctrlKey && !A.metaKey, M = document.activeElement;
        if (L && M) {
          const R = A.currentTarget, [z, k] = lR(R);
          z && k ? !A.shiftKey && M === k ? (A.preventDefault(), a && _s(z, { select: !0 })) : A.shiftKey && M === z && (A.preventDefault(), a && _s(k, { select: !0 })) : M === R && A.preventDefault();
        }
      },
      [a, l, O.paused]
    );
    return /* @__PURE__ */ D.jsx(bg.Provider, { value: _, children: /* @__PURE__ */ D.jsx(tn.div, { tabIndex: -1, ...m, ref: w, onKeyDown: V }) });
  }, "FocusScope")
), sR = S.createContext(null);
function oR({ registry: e, children: i }) {
  return e ? /* @__PURE__ */ D.jsx(sR.Provider, { value: e, children: i }) : i;
}
oe(oR, "FocusScopeBranchProvider");
function aR() {
  const [e, i] = S.useState([]), o = S.useMemo(
    () => ({
      add: /* @__PURE__ */ oe((a) => i((l) => l.includes(a) ? l : [...l, a]), "add"),
      remove: /* @__PURE__ */ oe((a) => i((l) => l.filter((c) => c !== a)), "remove")
    }),
    []
  );
  return { nodes: e, registry: o };
}
oe(aR, "useFocusScopeBranchRegistry");
function cB(e) {
  const i = S.useContext(sR);
  S.useEffect(() => {
    if (!(!e || !i))
      return i.add(e), () => i.remove(e);
  }, [e, i]);
}
oe(cB, "useFocusScopeBranch");
function rR(e, { select: i = !1 } = {}) {
  const o = document.activeElement;
  for (const a of e)
    if (_s(a, { select: i }), document.activeElement !== o) return;
}
oe(rR, "focusFirst");
function lR(e) {
  const i = sv(e), o = Sg(i, e), a = Sg(i.reverse(), e);
  return [o, a];
}
oe(lR, "getTabbableEdges");
function sv(e) {
  const i = [], a = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ oe((l) => {
      const c = l.tagName === "INPUT" && l.type === "hidden";
      return l.disabled || l.hidden || c ? NodeFilter.FILTER_SKIP : l.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; a.nextNode(); )
    i.push(a.currentNode);
  return i;
}
oe(sv, "getTabbableCandidates");
function Sg(e, i) {
  const o = typeof i.checkVisibility == "function" && i.checkVisibility({ checkVisibilityCSS: !0 });
  for (const a of e)
    if (!(o ? !a.checkVisibility({ checkVisibilityCSS: !0 }) : uR(a, { upTo: i })))
      return a;
}
oe(Sg, "findVisible");
function uR(e, { upTo: i }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (i !== void 0 && e === i) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
oe(uR, "isHidden");
function cR(e) {
  return e.tagName === "INPUT" && typeof e.select == "function";
}
oe(cR, "isSelectableInput");
function _s(e, { select: i = !1 } = {}) {
  if (e && e.focus) {
    const a = (e.ownerDocument ?? document).activeElement;
    e.focus({ preventScroll: !0 }), e !== a && cR(e) && i && e.select();
  }
}
oe(_s, "focus");
var Tc = fR();
function fR() {
  let e = [];
  return {
    add(i) {
      const o = e[0];
      i !== o && o?.pause(), e = xg(e, i), e.unshift(i);
    },
    remove(i) {
      e = xg(e, i), e[0]?.resume();
    }
  };
}
oe(fR, "createFocusScopesStack");
function xg(e, i) {
  const o = [...e], a = o.indexOf(i);
  return a !== -1 && o.splice(a, 1), o;
}
oe(xg, "arrayRemove");
function dR(e) {
  return e.filter((i) => i.tagName !== "A");
}
oe(dR, "removeLinks");
var fB = Object.defineProperty, Oo = (e, i) => fB(e, "name", { value: i, configurable: !0 }), dB = S.createContext(null), hB = /* @__PURE__ */ S.forwardRef(
  /* @__PURE__ */ Oo(function(i, o) {
    const { container: a, ...l } = i, c = S.useContext(dB), f = S.useContext(ov), h = S.useRef(null), m = S.useCallback(
      (b) => {
        h.current?.(), h.current = b && f ? f.register(b) : null;
      },
      [f]
    ), p = gn(o, m);
    if (!mB())
      return null;
    const g = a || c || globalThis?.document?.body || null;
    return g ? wl.createPortal(/* @__PURE__ */ D.jsx(tn.div, { ...l, ref: p }), g) : null;
  }, "Portal")
), ov = S.createContext(null);
function hR({ registry: e, children: i }) {
  return /* @__PURE__ */ D.jsx(ov.Provider, { value: e, children: i });
}
Oo(hR, "PortalRegistryProvider");
function mR() {
  const e = S.useContext(ov), [i] = S.useState(() => {
    const o = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
    return {
      elements: o,
      register(l) {
        o.add(l);
        for (const f of a)
          Tg(f, l);
        const c = e?.register(l);
        return () => {
          o.delete(l);
          for (const { cleanups: f } of a)
            f.get(l)?.(), f.delete(l);
          c?.();
        };
      },
      subscribe(l) {
        const c = { listener: l, cleanups: /* @__PURE__ */ new Map() };
        a.add(c);
        for (const f of o)
          Tg(c, f);
        return () => {
          a.delete(c);
        };
      }
    };
  });
  return i;
}
Oo(mR, "usePortalRegistry");
function Tg(e, i) {
  const o = e.listener(i);
  o && e.cleanups.set(i, o);
}
Oo(Tg, "notifySubscription");
var pR = Qi[" useSyncExternalStore ".trim().toString()];
function gR() {
  return () => {
  };
}
Oo(gR, "subscribe");
function yR() {
  return pR(
    gR,
    () => !0,
    () => !1
  );
}
Oo(yR, "useIsHydratedModern");
function vR() {
  const [e, i] = S.useState(!1);
  return Ln(() => i(!0), []), e;
}
Oo(vR, "useIsHydratedLegacy");
var mB = typeof pR == "function" ? yR : vR, pB = Object.defineProperty, av = (e, i) => pB(e, "name", { value: i, configurable: !0 }), Ec = 0, Ma = null;
function gB(e) {
  return rv(), e.children;
}
av(gB, "FocusGuards");
function rv() {
  S.useEffect(() => {
    Ma || (Ma = { start: Eg(), end: Eg() });
    const { start: e, end: i } = Ma;
    return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== i && document.body.insertAdjacentElement("beforeend", i), Ec++, () => {
      Ec === 1 && (Ma?.start.remove(), Ma?.end.remove(), Ma = null), Ec = Math.max(0, Ec - 1);
    };
  }, []);
}
av(rv, "useFocusGuards");
function Eg() {
  const e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
av(Eg, "createFocusGuard");
var bi = function() {
  return bi = Object.assign || function(i) {
    for (var o, a = 1, l = arguments.length; a < l; a++) {
      o = arguments[a];
      for (var c in o) Object.prototype.hasOwnProperty.call(o, c) && (i[c] = o[c]);
    }
    return i;
  }, bi.apply(this, arguments);
};
function bR(e, i) {
  var o = {};
  for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && i.indexOf(a) < 0 && (o[a] = e[a]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var l = 0, a = Object.getOwnPropertySymbols(e); l < a.length; l++)
      i.indexOf(a[l]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[l]) && (o[a[l]] = e[a[l]]);
  return o;
}
function yB(e, i, o) {
  if (o || arguments.length === 2) for (var a = 0, l = i.length, c; a < l; a++)
    (c || !(a in i)) && (c || (c = Array.prototype.slice.call(i, 0, a)), c[a] = i[a]);
  return e.concat(c || Array.prototype.slice.call(i));
}
var Qc = "right-scroll-bar-position", $c = "width-before-scroll-bar", vB = "with-scroll-bars-hidden", bB = "--removed-body-scroll-bar-size";
function up(e, i) {
  return typeof e == "function" ? e(i) : e && (e.current = i), e;
}
function SB(e, i) {
  var o = S.useState(function() {
    return {
      // value
      value: e,
      // last callback
      callback: i,
      // "memoized" public interface
      facade: {
        get current() {
          return o.value;
        },
        set current(a) {
          var l = o.value;
          l !== a && (o.value = a, o.callback(a, l));
        }
      }
    };
  })[0];
  return o.callback = i, o.facade;
}
var xB = typeof window < "u" ? S.useLayoutEffect : S.useEffect, FE = /* @__PURE__ */ new WeakMap();
function TB(e, i) {
  var o = SB(null, function(a) {
    return e.forEach(function(l) {
      return up(l, a);
    });
  });
  return xB(function() {
    var a = FE.get(o);
    if (a) {
      var l = new Set(a), c = new Set(e), f = o.current;
      l.forEach(function(h) {
        c.has(h) || up(h, null);
      }), c.forEach(function(h) {
        l.has(h) || up(h, f);
      });
    }
    FE.set(o, e);
  }, [e]), o;
}
function EB(e) {
  return e;
}
function CB(e, i) {
  i === void 0 && (i = EB);
  var o = [], a = !1, l = {
    read: function() {
      if (a)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return o.length ? o[o.length - 1] : e;
    },
    useMedium: function(c) {
      var f = i(c, a);
      return o.push(f), function() {
        o = o.filter(function(h) {
          return h !== f;
        });
      };
    },
    assignSyncMedium: function(c) {
      for (a = !0; o.length; ) {
        var f = o;
        o = [], f.forEach(c);
      }
      o = {
        push: function(h) {
          return c(h);
        },
        filter: function() {
          return o;
        }
      };
    },
    assignMedium: function(c) {
      a = !0;
      var f = [];
      if (o.length) {
        var h = o;
        o = [], h.forEach(c), f = o;
      }
      var m = function() {
        var y = f;
        f = [], y.forEach(c);
      }, p = function() {
        return Promise.resolve().then(m);
      };
      p(), o = {
        push: function(y) {
          f.push(y), p();
        },
        filter: function(y) {
          return f = f.filter(y), o;
        }
      };
    }
  };
  return l;
}
function wB(e) {
  e === void 0 && (e = {});
  var i = CB(null);
  return i.options = bi({ async: !0, ssr: !1 }, e), i;
}
var SR = function(e) {
  var i = e.sideCar, o = bR(e, ["sideCar"]);
  if (!i)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var a = i.read();
  if (!a)
    throw new Error("Sidecar medium not found");
  return S.createElement(a, bi({}, o));
};
SR.isSideCarExport = !0;
function AB(e, i) {
  return e.useMedium(i), SR;
}
var xR = wB(), cp = function() {
}, Yf = S.forwardRef(function(e, i) {
  var o = S.useRef(null), a = S.useState({
    onScrollCapture: cp,
    onWheelCapture: cp,
    onTouchMoveCapture: cp
  }), l = a[0], c = a[1], f = e.forwardProps, h = e.children, m = e.className, p = e.removeScrollBar, y = e.enabled, g = e.shards, b = e.sideCar, x = e.noRelative, w = e.noIsolation, T = e.inert, E = e.allowPinchZoom, O = e.as, N = O === void 0 ? "div" : O, _ = e.gapMode, V = bR(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), A = b, L = TB([o, i]), M = bi(bi({}, V), l);
  return S.createElement(
    S.Fragment,
    null,
    y && S.createElement(A, { sideCar: xR, removeScrollBar: p, shards: g, noRelative: x, noIsolation: w, inert: T, setCallbacks: c, allowPinchZoom: !!E, lockRef: o, gapMode: _ }),
    f ? S.cloneElement(S.Children.only(h), bi(bi({}, M), { ref: L })) : S.createElement(N, bi({}, M, { className: m, ref: L }), h)
  );
});
Yf.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Yf.classNames = {
  fullWidth: $c,
  zeroRight: Qc
};
var MB = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function RB() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var i = MB();
  return i && e.setAttribute("nonce", i), e;
}
function DB(e, i) {
  e.styleSheet ? e.styleSheet.cssText = i : e.appendChild(document.createTextNode(i));
}
function OB(e) {
  var i = document.head || document.getElementsByTagName("head")[0];
  i.appendChild(e);
}
var NB = function() {
  var e = 0, i = null;
  return {
    add: function(o) {
      e == 0 && (i = RB()) && (DB(i, o), OB(i)), e++;
    },
    remove: function() {
      e--, !e && i && (i.parentNode && i.parentNode.removeChild(i), i = null);
    }
  };
}, _B = function() {
  var e = NB();
  return function(i, o) {
    S.useEffect(function() {
      return e.add(i), function() {
        e.remove();
      };
    }, [i && o]);
  };
}, TR = function() {
  var e = _B(), i = function(o) {
    var a = o.styles, l = o.dynamic;
    return e(a, l), null;
  };
  return i;
}, LB = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, fp = function(e) {
  return parseInt(e || "", 10) || 0;
}, jB = function(e) {
  var i = window.getComputedStyle(document.body), o = i[e === "padding" ? "paddingLeft" : "marginLeft"], a = i[e === "padding" ? "paddingTop" : "marginTop"], l = i[e === "padding" ? "paddingRight" : "marginRight"];
  return [fp(o), fp(a), fp(l)];
}, zB = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return LB;
  var i = jB(e), o = document.documentElement.clientWidth, a = window.innerWidth;
  return {
    left: i[0],
    top: i[1],
    right: i[2],
    gap: Math.max(0, a - o + i[2] - i[0])
  };
}, VB = TR(), qa = "data-scroll-locked", BB = function(e, i, o, a) {
  var l = e.left, c = e.top, f = e.right, h = e.gap;
  return o === void 0 && (o = "margin"), `
  .`.concat(vB, ` {
   overflow: hidden `).concat(a, `;
   padding-right: `).concat(h, "px ").concat(a, `;
  }
  body[`).concat(qa, `] {
    overflow: hidden `).concat(a, `;
    overscroll-behavior: contain;
    `).concat([
    i && "position: relative ".concat(a, ";"),
    o === "margin" && `
    padding-left: `.concat(l, `px;
    padding-top: `).concat(c, `px;
    padding-right: `).concat(f, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(h, "px ").concat(a, `;
    `),
    o === "padding" && "padding-right: ".concat(h, "px ").concat(a, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(Qc, ` {
    right: `).concat(h, "px ").concat(a, `;
  }
  
  .`).concat($c, ` {
    margin-right: `).concat(h, "px ").concat(a, `;
  }
  
  .`).concat(Qc, " .").concat(Qc, ` {
    right: 0 `).concat(a, `;
  }
  
  .`).concat($c, " .").concat($c, ` {
    margin-right: 0 `).concat(a, `;
  }
  
  body[`).concat(qa, `] {
    `).concat(bB, ": ").concat(h, `px;
  }
`);
}, qE = function() {
  var e = parseInt(document.body.getAttribute(qa) || "0", 10);
  return isFinite(e) ? e : 0;
}, UB = function() {
  S.useEffect(function() {
    return document.body.setAttribute(qa, (qE() + 1).toString()), function() {
      var e = qE() - 1;
      e <= 0 ? document.body.removeAttribute(qa) : document.body.setAttribute(qa, e.toString());
    };
  }, []);
}, PB = function(e) {
  var i = e.noRelative, o = e.noImportant, a = e.gapMode, l = a === void 0 ? "margin" : a;
  UB();
  var c = S.useMemo(function() {
    return zB(l);
  }, [l]);
  return S.createElement(VB, { styles: BB(c, !i, l, o ? "" : "!important") });
}, Cg = !1;
if (typeof window < "u")
  try {
    var Cc = Object.defineProperty({}, "passive", {
      get: function() {
        return Cg = !0, !0;
      }
    });
    window.addEventListener("test", Cc, Cc), window.removeEventListener("test", Cc, Cc);
  } catch {
    Cg = !1;
  }
var Ra = Cg ? { passive: !1 } : !1, kB = function(e) {
  return e.tagName === "TEXTAREA";
}, ER = function(e, i) {
  if (!(e instanceof Element))
    return !1;
  var o = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    o[i] !== "hidden" && // contains scroll inside self
    !(o.overflowY === o.overflowX && !kB(e) && o[i] === "visible")
  );
}, HB = function(e) {
  return ER(e, "overflowY");
}, IB = function(e) {
  return ER(e, "overflowX");
}, YE = function(e, i) {
  var o = i.ownerDocument, a = i;
  do {
    typeof ShadowRoot < "u" && a instanceof ShadowRoot && (a = a.host);
    var l = CR(e, a);
    if (l) {
      var c = wR(e, a), f = c[1], h = c[2];
      if (f > h)
        return !0;
    }
    a = a.parentNode;
  } while (a && a !== o.body);
  return !1;
}, GB = function(e) {
  var i = e.scrollTop, o = e.scrollHeight, a = e.clientHeight;
  return [
    i,
    o,
    a
  ];
}, FB = function(e) {
  var i = e.scrollLeft, o = e.scrollWidth, a = e.clientWidth;
  return [
    i,
    o,
    a
  ];
}, CR = function(e, i) {
  return e === "v" ? HB(i) : IB(i);
}, wR = function(e, i) {
  return e === "v" ? GB(i) : FB(i);
}, qB = function(e, i) {
  return e === "h" && i === "rtl" ? -1 : 1;
}, YB = function(e, i, o, a, l) {
  var c = qB(e, window.getComputedStyle(i).direction), f = c * a, h = o.target, m = i.contains(h), p = !1, y = f > 0, g = 0, b = 0;
  do {
    if (!h)
      break;
    var x = wR(e, h), w = x[0], T = x[1], E = x[2], O = T - E - c * w;
    (w || O) && CR(e, h) && (g += O, b += w);
    var N = h.parentNode;
    h = N && N.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? N.host : N;
  } while (
    // portaled content
    !m && h !== document.body || // self content
    m && (i.contains(h) || i === h)
  );
  return (y && Math.abs(g) < 1 || !y && Math.abs(b) < 1) && (p = !0), p;
}, wc = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, XE = function(e) {
  return [e.deltaX, e.deltaY];
}, KE = function(e) {
  return e && "current" in e ? e.current : e;
}, XB = function(e, i) {
  return e[0] === i[0] && e[1] === i[1];
}, KB = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, ZB = 0, Da = [];
function QB(e) {
  var i = S.useRef([]), o = S.useRef([0, 0]), a = S.useRef(), l = S.useState(ZB++)[0], c = S.useState(TR)[0], f = S.useRef(e);
  S.useEffect(function() {
    f.current = e;
  }, [e]), S.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(l));
      var T = yB([e.lockRef.current], (e.shards || []).map(KE), !0).filter(Boolean);
      return T.forEach(function(E) {
        return E.classList.add("allow-interactivity-".concat(l));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(l)), T.forEach(function(E) {
          return E.classList.remove("allow-interactivity-".concat(l));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var h = S.useCallback(function(T, E) {
    if ("touches" in T && T.touches.length === 2 || T.type === "wheel" && T.ctrlKey)
      return !f.current.allowPinchZoom;
    var O = wc(T), N = o.current, _ = "deltaX" in T ? T.deltaX : N[0] - O[0], V = "deltaY" in T ? T.deltaY : N[1] - O[1], A, L = T.target, M = Math.abs(_) > Math.abs(V) ? "h" : "v";
    if ("touches" in T && M === "h" && L.type === "range")
      return !1;
    var R = window.getSelection(), z = R && R.anchorNode, k = z ? z === L || z.contains(L) : !1;
    if (k)
      return !1;
    var W = YE(M, L);
    if (!W)
      return !0;
    if (W ? A = M : (A = M === "v" ? "h" : "v", W = YE(M, L)), !W)
      return !1;
    if (!a.current && "changedTouches" in T && (_ || V) && (a.current = A), !A)
      return !0;
    var X = a.current || A;
    return YB(X, E, T, X === "h" ? _ : V);
  }, []), m = S.useCallback(function(T) {
    var E = T;
    if (!(!Da.length || Da[Da.length - 1] !== c)) {
      var O = "deltaY" in E ? XE(E) : wc(E), N = i.current.filter(function(A) {
        return A.name === E.type && (A.target === E.target || E.target === A.shadowParent) && XB(A.delta, O);
      })[0];
      if (N && N.should) {
        E.cancelable && E.preventDefault();
        return;
      }
      if (!N) {
        var _ = (f.current.shards || []).map(KE).filter(Boolean).filter(function(A) {
          return A.contains(E.target);
        }), V = _.length > 0 ? h(E, _[0]) : !f.current.noIsolation;
        V && E.cancelable && E.preventDefault();
      }
    }
  }, []), p = S.useCallback(function(T, E, O, N) {
    var _ = { name: T, delta: E, target: O, should: N, shadowParent: $B(O) };
    i.current.push(_), setTimeout(function() {
      i.current = i.current.filter(function(V) {
        return V !== _;
      });
    }, 1);
  }, []), y = S.useCallback(function(T) {
    o.current = wc(T), a.current = void 0;
  }, []), g = S.useCallback(function(T) {
    p(T.type, XE(T), T.target, h(T, e.lockRef.current));
  }, []), b = S.useCallback(function(T) {
    p(T.type, wc(T), T.target, h(T, e.lockRef.current));
  }, []);
  S.useEffect(function() {
    return Da.push(c), e.setCallbacks({
      onScrollCapture: g,
      onWheelCapture: g,
      onTouchMoveCapture: b
    }), document.addEventListener("wheel", m, Ra), document.addEventListener("touchmove", m, Ra), document.addEventListener("touchstart", y, Ra), function() {
      Da = Da.filter(function(T) {
        return T !== c;
      }), document.removeEventListener("wheel", m, Ra), document.removeEventListener("touchmove", m, Ra), document.removeEventListener("touchstart", y, Ra);
    };
  }, []);
  var x = e.removeScrollBar, w = e.inert;
  return S.createElement(
    S.Fragment,
    null,
    w ? S.createElement(c, { styles: KB(l) }) : null,
    x ? S.createElement(PB, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function $B(e) {
  for (var i = null; e !== null; )
    e instanceof ShadowRoot && (i = e.host, e = e.host), e = e.parentNode;
  return i;
}
const JB = AB(xR, QB);
var AR = S.forwardRef(function(e, i) {
  return S.createElement(Yf, bi({}, e, { ref: i, sideCar: JB }));
});
AR.classNames = Yf.classNames;
var WB = Object.defineProperty, It = (e, i) => WB(e, "name", { value: i, configurable: !0 }), tl = /* @__PURE__ */ new WeakMap(), Ac = /* @__PURE__ */ new WeakMap(), dp = 0, hp = /* @__PURE__ */ new Map(), tU = /* @__PURE__ */ new Set([
  //
  "link",
  "meta",
  "noscript",
  "script",
  "style",
  "template"
]), ZE = "[aria-live], [data-radix-aria-hidden-exclude]", wg = "radix-aria-hidden-exclude-mount", Ag = "radix-aria-hidden-exclude-unmount";
function eU(e) {
  cv(
    e,
    new Event(wg, { bubbles: !0, composed: !0 })
  );
}
It(eU, "notifyExcludedElementMounted");
function nU(e) {
  cv(
    e,
    new Event(Ag, { bubbles: !0, composed: !0 })
  );
}
It(nU, "notifyExcludedElementUnmounting");
var QE;
function MR() {
  const e = /* @__PURE__ */ It((i, o) => Object.getOwnPropertyDescriptor(i, o).get, "getNativeGetter");
  return {
    nodeType: e(Node.prototype, "nodeType"),
    parentNode: e(Node.prototype, "parentNode"),
    parentElement: e(Node.prototype, "parentElement"),
    isConnected: e(Node.prototype, "isConnected"),
    contains: Node.prototype.contains,
    localName: e(Element.prototype, "localName"),
    firstElementChild: e(Element.prototype, "firstElementChild"),
    nextElementSibling: e(Element.prototype, "nextElementSibling"),
    getAttribute: Element.prototype.getAttribute,
    setAttribute: Element.prototype.setAttribute,
    removeAttribute: Element.prototype.removeAttribute,
    querySelectorAll: Element.prototype.querySelectorAll,
    getElementsByTagName: Element.prototype.getElementsByTagName,
    addEventListener: EventTarget.prototype.addEventListener,
    removeEventListener: EventTarget.prototype.removeEventListener,
    dispatchEvent: EventTarget.prototype.dispatchEvent
  };
}
It(MR, "getNativeDomMembers");
function je() {
  return QE ??= MR(), QE;
}
It(je, "getNativeDom");
function Xf(e) {
  return je().nodeType.call(e) === Node.ELEMENT_NODE;
}
It(Xf, "isElement");
function Ml(e) {
  return je().parentNode.call(e);
}
It(Ml, "getParentNode");
function RR(e) {
  return je().parentElement.call(e);
}
It(RR, "getParentElement");
function Jc(e) {
  return je().isConnected.call(e);
}
It(Jc, "isConnected");
function Gn(e, i) {
  return je().contains.call(e, i);
}
It(Gn, "contains");
function Ef(e) {
  return je().localName.call(e);
}
It(Ef, "getLocalName");
function lv(e) {
  return Xf(e) ? je().firstElementChild.call(e) : e.firstElementChild;
}
It(lv, "getFirstElementChild");
function uv(e) {
  return je().nextElementSibling.call(e);
}
It(uv, "getNextElementSibling");
function DR(e, i) {
  return je().getAttribute.call(e, i);
}
It(DR, "getAttribute");
function Mg(e, i, o) {
  je().setAttribute.call(e, i, o);
}
It(Mg, "setAttribute");
function Rg(e, i) {
  je().removeAttribute.call(e, i);
}
It(Rg, "removeAttribute");
function Dg(e, i) {
  return Xf(e) ? je().querySelectorAll.call(e, i) : e.querySelectorAll(i);
}
It(Dg, "querySelectorAll");
function Wc(e) {
  const i = [], o = /* @__PURE__ */ It((a) => {
    "assignedNodes" in a && typeof a.assignedNodes == "function" && a.assignedNodes().length > 0 && i.push(a);
  }, "addIfRendering");
  Xf(e) && Ef(e) === "slot" && o(e);
  for (let a = lv(e); a !== null; a = uv(a)) {
    Ef(a) === "slot" && o(a);
    for (const l of je().getElementsByTagName.call(a, "slot"))
      o(l);
  }
  return i;
}
It(Wc, "getRenderingSlots");
function Og(e, i, o) {
  je().addEventListener.call(e, i, o);
}
It(Og, "addEventListener");
function Ng(e, i, o) {
  je().removeEventListener.call(e, i, o);
}
It(Ng, "removeEventListener");
function cv(e, i) {
  je().dispatchEvent.call(e, i);
}
It(cv, "dispatchEvent");
function vo(e) {
  const i = Ml(e);
  return i ? je().nodeType.call(i) === Node.DOCUMENT_FRAGMENT_NODE ? i.host ? i : null : vo(i) : null;
}
It(vo, "getContainingShadowRoot");
function OR(e) {
  return vo(e)?.host ?? null;
}
It(OR, "unwrapHost");
function _g(e) {
  return e.composedPath()[0] ?? e.target;
}
It(_g, "getEventTarget");
function NR(e) {
  const i = Ml(e);
  return i && je().nodeType.call(i) === Node.DOCUMENT_FRAGMENT_NODE ? i.host ?? null : RR(e);
}
It(NR, "getComposedParentElement");
function fv(e, i) {
  if (Gn(e, i))
    return i;
  const o = OR(i);
  return o && Gn(e, o) ? o : null;
}
It(fv, "getCorrectedTarget");
function _R(e, i) {
  const o = /* @__PURE__ */ new Map();
  for (const a of i) {
    const l = fv(e, a);
    l && o.set(a, l);
  }
  return o;
}
It(_R, "correctTargets");
function dv(e, i, o, a) {
  const l = _R(i, e), c = hp.get(o) ?? /* @__PURE__ */ new WeakMap();
  hp.set(o, c);
  const f = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new WeakSet(), m = new Map(l);
  for (const G of Dg(i, ZE))
    m.set(G, G);
  const p = /* @__PURE__ */ new Set();
  for (const [G, $] of l) {
    if ($ === G)
      continue;
    h.add($);
    const rt = vo(G);
    rt && !N($) && (p.add(rt), T(rt));
  }
  let y = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), b = !1;
  w(i, m.values());
  for (const G of p)
    E(G);
  return dp++, Og(i, wg, L), Og(i, Ag, M), Object.assign(/* @__PURE__ */ It(() => {
    b = !0, Ng(i, wg, L), Ng(i, Ag, M);
    for (const G of f)
      V(G);
    dp--, dp || (tl = /* @__PURE__ */ new WeakMap(), Ac = /* @__PURE__ */ new WeakMap(), hp.clear());
  }, "undo"), {
    keep(G) {
      return b || R(G), () => z(G);
    }
  });
  function w(G, $) {
    y = /* @__PURE__ */ new Set(), g = new Set(m.keys());
    for (const rt of $)
      W(rt);
    X(G), y.clear(), g.clear();
  }
  function T(G) {
    h.add(G.host);
    for (const $ of Dg(G, ZE))
      m.has($) || m.set($, G.host);
  }
  function E(G) {
    const $ = Wc(G);
    for (const rt of m.keys())
      Gn(G, rt) && $.push(rt);
    w(G, $);
  }
  function O(G, $) {
    return G !== null && Gn(G, $) && Wc($).length > 0;
  }
  function N(G) {
    for (const $ of m.keys())
      if (Gn($, G))
        return !0;
    return !1;
  }
  function _(G) {
    const $ = DR(G, a), rt = a === "inert" ? $ !== null : $ !== null && $ !== "false", J = (tl.get(G) || 0) + 1, et = (c.get(G) || 0) + 1;
    tl.set(G, J), c.set(G, et), f.add(G), J === 1 && rt && Ac.set(G, !0), et === 1 && Mg(G, o, "true"), rt || Mg(G, a, "true");
  }
  function V(G) {
    const $ = tl.get(G) - 1, rt = c.get(G) - 1;
    tl.set(G, $), c.set(G, rt), f.delete(G), $ || (Ac.has(G) || Rg(G, a), Ac.delete(G)), rt || Rg(G, o);
  }
  function A(G) {
    for (const [$, rt] of m)
      if (Gn(G, $) || rt !== $ && Gn(G, rt))
        return !0;
    return !1;
  }
  function L(G) {
    R(_g(G));
  }
  function M(G) {
    z(_g(G));
  }
  function R(G) {
    if (m.has(G))
      return;
    const $ = fv(i, G);
    if (!$)
      return;
    let rt = null, J = !1, et = G;
    for (; et; ) {
      if (f.has(et)) {
        rt = et;
        break;
      }
      h.has(et) && (J = !0), et = k(et);
    }
    if (!rt && !J || (m.set(G, $), $ !== G && h.add($), !rt))
      return;
    if (V(rt), Gn(rt, G)) {
      const ct = vo(rt) !== null;
      w(rt, [
        G,
        ...ct ? Wc(rt) : []
      ]);
      return;
    }
    const tt = vo(G);
    tt && T(tt), w(rt, [$]), tt && E(tt);
  }
  function z(G) {
    const $ = m.get(G);
    if (!$)
      return;
    const rt = [];
    let J = k(G);
    for (; J; )
      rt.push(J), J = k(J);
    const et = $ === G ? null : vo(G);
    queueMicrotask(() => {
      if (b || Jc(G))
        return;
      m.delete(G);
      for (const [Y, ut] of m)
        ut !== Y && !Jc(Y) && m.delete(Y);
      let tt = null;
      for (const Y of rt)
        if (Jc(Y)) {
          if (A(Y) || N(Y))
            break;
          h.has(Y) && !O(et, Y) && (tt = Y);
        }
      if (!tt)
        return;
      const ct = et !== null && Gn(tt, $);
      for (const Y of f)
        (Gn(tt, Y) || ct && Gn(et, Y)) && V(Y);
      _(tt);
    });
  }
  function k(G) {
    return Ml(G) === i ? null : NR(G);
  }
  function W(G) {
    !G || y.has(G) || (y.add(G), W(Ml(G)));
  }
  function X(G) {
    if (!(!G || g.has(G))) {
      h.add(G);
      for (let $ = lv(G); $ !== null; $ = uv($))
        if (!tU.has(Ef($)))
          if (y.has($))
            X($);
          else
            try {
              _($);
            } catch {
            }
    }
  }
}
It(dv, "applyAttributeToOthers");
function hv(e, i, o = "data-aria-hidden") {
  return dv(e, i, o, "aria-hidden");
}
It(hv, "hideOthers");
function LR(e, i, o = "data-inert-ed") {
  return dv(e, i, o, "inert");
}
It(LR, "inertOthers");
function jR() {
  return typeof HTMLElement < "u" && HTMLElement.prototype.hasOwnProperty("inert");
}
It(jR, "supportsInert");
function iU(e, i, o = "data-suppressed") {
  return (jR() ? LR : hv)(e, i, o);
}
It(iU, "suppressOthers");
var sU = Object.defineProperty, en = (e, i) => sU(e, "name", { value: i, configurable: !0 }), mv = "Dialog", [zR, oU] = /* @__PURE__ */ Do(mv), [aU, si] = zR(mv), rU = /* @__PURE__ */ en((e) => {
  const {
    __scopeDialog: i,
    children: o,
    open: a,
    defaultOpen: l,
    onOpenChange: c,
    modal: f = !0
  } = e, h = S.useRef(null), m = S.useRef(null), { nodes: p, registry: y } = aR(), [g, b] = Ff({
    prop: a,
    defaultProp: l ?? !1,
    onChange: c,
    caller: mv
  }), x = Al(), w = Al(), [T, E] = S.useState(x), [O, N] = S.useState(w), [_, V] = S.useState(() => /* @__PURE__ */ new Set()), [A, L] = S.useState(0);
  return /* @__PURE__ */ D.jsx(
    aU,
    {
      scope: i,
      triggerRef: h,
      contentRef: m,
      contentId: O || w,
      setContentId: N,
      titleId: T || x,
      setTitleId: E,
      descriptionIds: _,
      setDescriptionIds: V,
      titlePresent: A > 0,
      descriptionPresent: _.size > 0,
      setTitleCount: L,
      open: g,
      onOpenChange: b,
      onOpenToggle: S.useCallback(() => b((M) => !M), [b]),
      modal: f,
      branchNodes: p,
      branchRegistry: y,
      children: o
    }
  );
}, "Dialog"), lU = "DialogTrigger", uU = /* @__PURE__ */ S.forwardRef(
  /* @__PURE__ */ en(function(i, o) {
    const { __scopeDialog: a, ...l } = i, c = si(lU, a), f = gn(o, c.triggerRef);
    return /* @__PURE__ */ D.jsx(
      tn.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": c.open,
        "aria-controls": c.open ? c.contentId : void 0,
        "data-state": Kf(c.open),
        ...l,
        ref: f,
        onClick: Pe(i.onClick, c.onOpenToggle)
      }
    );
  }, "DialogTrigger")
), VR = "DialogPortal", [cU, BR] = zR(VR, {
  forceMount: void 0
}), fU = /* @__PURE__ */ en((e) => {
  const { __scopeDialog: i, forceMount: o, children: a, container: l } = e, c = si(VR, i);
  return /* @__PURE__ */ D.jsx(cU, { scope: i, forceMount: o, children: S.Children.map(a, (f) => /* @__PURE__ */ D.jsx(qf, { present: o || c.open, children: /* @__PURE__ */ D.jsx(hB, { asChild: !0, container: l, children: f }) })) });
}, "DialogPortal"), Lg = "DialogOverlay", dU = /* @__PURE__ */ S.forwardRef(
  /* @__PURE__ */ en(function(i, o) {
    const a = BR(Lg, i.__scopeDialog), { forceMount: l = a.forceMount, ...c } = i, f = si(Lg, i.__scopeDialog);
    return f.modal ? /* @__PURE__ */ D.jsx(qf, { present: l || f.open, children: /* @__PURE__ */ D.jsx(mU, { ...c, ref: o }) }) : null;
  }, "DialogOverlay")
), hU = /* @__PURE__ */ Co("DialogOverlay.RemoveScroll"), mU = /* @__PURE__ */ S.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ en(function(i, o) {
    const { __scopeDialog: a, ...l } = i, c = si(Lg, a), f = eR(), h = gn(o, f);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ D.jsx(
        AR,
        {
          as: hU,
          allowPinchZoom: !0,
          shards: S.useMemo(
            () => [c.contentRef, ...c.branchNodes.map((m) => ({ current: m }))],
            [c.contentRef, c.branchNodes]
          ),
          children: /* @__PURE__ */ D.jsx(
            tn.div,
            {
              "data-state": Kf(c.open),
              ...l,
              ref: h,
              style: { pointerEvents: "auto", ...l.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), Rl = "DialogContent", pU = /* @__PURE__ */ S.forwardRef(
  /* @__PURE__ */ en(function(i, o) {
    const a = BR(Rl, i.__scopeDialog), { forceMount: l = a.forceMount, ...c } = i, f = si(Rl, i.__scopeDialog);
    return /* @__PURE__ */ D.jsx(qf, { present: l || f.open, children: f.modal ? /* @__PURE__ */ D.jsx(gU, { ...c, ref: o }) : /* @__PURE__ */ D.jsx(yU, { ...c, ref: o }) });
  }, "DialogContent")
), gU = /* @__PURE__ */ S.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ en(function(i, o) {
    const a = si(Rl, i.__scopeDialog), l = S.useRef(null), c = gn(o, a.contentRef, l), f = mR();
    return S.useEffect(() => {
      const h = l.current;
      if (h) {
        const m = h.ownerDocument, p = [...f.elements].filter(
          (b) => b.ownerDocument === m
        ), y = hv(
          /* @__PURE__ */ new Set([h, ...p]),
          m.body
        ), g = f.subscribe((b) => {
          if (b.ownerDocument === m)
            return y.keep(b);
        });
        return () => {
          g(), y();
        };
      }
    }, [f]), /* @__PURE__ */ D.jsx(hR, { registry: f, children: /* @__PURE__ */ D.jsx(
      UR,
      {
        ...i,
        ref: c,
        trapFocus: a.open,
        disableOutsidePointerEvents: a.open,
        onCloseAutoFocus: Pe(i.onCloseAutoFocus, (h) => {
          h.preventDefault(), a.triggerRef.current?.focus();
        }),
        onPointerDownOutside: Pe(i.onPointerDownOutside, (h) => {
          const m = h.detail.originalEvent, p = m.button === 0 && m.ctrlKey === !0;
          (m.button === 2 || p) && h.preventDefault();
        }),
        onFocusOutside: Pe(
          i.onFocusOutside,
          (h) => h.preventDefault()
        )
      }
    ) });
  }, "DialogContentModal")
), yU = /* @__PURE__ */ S.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ en(function(i, o) {
    const a = si(Rl, i.__scopeDialog), l = S.useRef(!1), c = S.useRef(!1);
    return /* @__PURE__ */ D.jsx(
      UR,
      {
        ...i,
        ref: o,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (f) => {
          i.onCloseAutoFocus?.(f), f.defaultPrevented || (l.current || a.triggerRef.current?.focus(), f.preventDefault()), l.current = !1, c.current = !1;
        },
        onInteractOutside: (f) => {
          i.onInteractOutside?.(f), f.defaultPrevented || (l.current = !0, f.detail.originalEvent.type === "pointerdown" && (c.current = !0));
          const h = f.target;
          a.triggerRef.current?.contains(h) && f.preventDefault(), f.detail.originalEvent.type === "focusin" && c.current && f.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), UR = /* @__PURE__ */ S.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ en(function(i, o) {
    const {
      __scopeDialog: a,
      trapFocus: l,
      onOpenAutoFocus: c,
      onCloseAutoFocus: f,
      "aria-describedby": h,
      children: m,
      id: p,
      ...y
    } = i, g = si(Rl, a);
    rv();
    const { setContentId: b } = g;
    return Ln(() => (b(Zf(p) || void 0), () => b(void 0)), [p, b]), /* @__PURE__ */ D.jsx(oR, { registry: g.branchRegistry, children: /* @__PURE__ */ D.jsx(
      uB,
      {
        asChild: !0,
        loop: !0,
        trapped: l,
        branches: g.branchNodes,
        onMountAutoFocus: c,
        onUnmountAutoFocus: f,
        children: /* @__PURE__ */ D.jsx(
          aB,
          {
            role: "dialog",
            id: g.contentId,
            "aria-labelledby": g.titlePresent ? g.titleId : void 0,
            "aria-describedby": g.descriptionPresent ? PR(h, ...g.descriptionIds) : h,
            "data-state": Kf(g.open),
            ...y,
            ref: o,
            deferPointerDownOutside: !0,
            onDismiss: () => g.onOpenChange(!1),
            children: m
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), vU = /* @__PURE__ */ S.forwardRef(
  /* @__PURE__ */ en(function(i, o) {
    const { __scopeDialog: a, id: l, ...c } = i, f = si("DialogTitle", a), { setTitleCount: h, setTitleId: m } = f;
    return Ln(() => (h((p) => p + 1), () => h((p) => p - 1)), [h]), Ln(() => (m(Zf(l) || void 0), () => m(void 0)), [l, m]), /* @__PURE__ */ D.jsx(tn.h2, { id: f.titleId, ...c, ref: o });
  }, "DialogTitle")
), bU = /* @__PURE__ */ S.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ en(function(i, o) {
    const { __scopeDialog: a, id: l, ...c } = i, f = si("DialogDescription", a), { setDescriptionIds: h } = f, m = Al(), p = Zf(l) || m;
    return Ln(() => (h((y) => {
      if (y.has(p))
        return y;
      const g = new Set(y);
      return g.add(p), g;
    }), () => {
      h((y) => {
        const g = new Set(y);
        return g.delete(p), g.size === y.size ? y : g;
      });
    }), [h, p]), /* @__PURE__ */ D.jsx(tn.p, { id: p, ...c, ref: o });
  }, "DialogDescription")
), SU = "DialogClose", xU = /* @__PURE__ */ S.forwardRef(
  /* @__PURE__ */ en(function(i, o) {
    const { __scopeDialog: a, ...l } = i, c = si(SU, a);
    return /* @__PURE__ */ D.jsx(
      tn.button,
      {
        type: "button",
        ...l,
        ref: o,
        onClick: Pe(i.onClick, () => c.onOpenChange(!1))
      }
    );
  }, "DialogClose")
), TU = /* @__PURE__ */ en((e) => e.children, "WarningProvider");
function PR(...e) {
  const i = /* @__PURE__ */ new Set();
  for (const o of e)
    if (typeof o == "string")
      for (const a of o.trim().split(/\s+/))
        a && i.add(a);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
en(PR, "concatAriaDescribedby");
function Kf(e) {
  return e ? "open" : "closed";
}
en(Kf, "getState");
function Zf(e) {
  return typeof e == "number" ? String(e) : e;
}
en(Zf, "toValidId");
var EU = Object.defineProperty, pv = (e, i) => EU(e, "name", { value: i, configurable: !0 }), mp = !1;
function kR() {
  const [e, i] = S.useState(mp);
  return S.useEffect(() => {
    mp || (mp = !0, i(!0));
  }, []), e;
}
pv(kR, "useIsHydrated");
var HR = Qi[" useSyncExternalStore ".trim().toString()];
function IR() {
  return () => {
  };
}
pv(IR, "subscribe");
function GR() {
  return HR(
    IR,
    () => !0,
    () => !1
  );
}
pv(GR, "useIsHydratedModern");
var CU = typeof HR == "function" ? GR : kR, wU = Object.defineProperty, No = (e, i) => wU(e, "name", { value: i, configurable: !0 }), pp = "rovingFocusGroup.onEntryFocus", AU = { bubbles: !1, cancelable: !0 }, Qf = "RovingFocusGroup", [jg, FR, MU] = /* @__PURE__ */ NM(Qf), [RU, qR] = /* @__PURE__ */ Do(
  Qf,
  [MU]
), $E = {
  Vertical: "vertical",
  Horizontal: "horizontal"
}, DU = {
  RTL: "rtl"
}, [OU, NU] = RU(Qf), _U = /* @__PURE__ */ S.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ No(function(i, o) {
    return /* @__PURE__ */ D.jsx(jg.Provider, { scope: i.__scopeRovingFocusGroup, children: /* @__PURE__ */ D.jsx(jg.Slot, { scope: i.__scopeRovingFocusGroup, children: /* @__PURE__ */ D.jsx(LU, { ...i, ref: o }) }) });
  }, "RovingFocusGroup")
), LU = /* @__PURE__ */ S.forwardRef(/* @__PURE__ */ No(function(i, o) {
  const {
    __scopeRovingFocusGroup: a,
    orientation: l,
    loop: c = !1,
    dir: f,
    currentTabStopId: h,
    defaultCurrentTabStopId: m,
    onCurrentTabStopIdChange: p,
    onEntryFocus: y,
    preventScrollOnEntryFocus: g = !1,
    ...b
  } = i, x = S.useRef(null), w = gn(o, x), T = nv(f), [E, O] = Ff({
    prop: h,
    defaultProp: m ?? null,
    onChange: p,
    caller: Qf
  }), [N, _] = S.useState(!1), V = wo(y), A = FR(a), L = S.useRef(!1), [M, R] = S.useState(0);
  return S.useEffect(() => {
    const z = x.current;
    if (z)
      return z.addEventListener(pp, V), () => z.removeEventListener(pp, V);
  }, [V]), /* @__PURE__ */ D.jsx(
    OU,
    {
      scope: a,
      orientation: l,
      dir: T,
      loop: c,
      currentTabStopId: E,
      onItemFocus: S.useCallback(
        (z) => O(z),
        [O]
      ),
      onItemShiftTab: S.useCallback(() => _(!0), []),
      onFocusableItemAdd: S.useCallback(
        () => R((z) => z + 1),
        []
      ),
      onFocusableItemRemove: S.useCallback(
        () => R((z) => z - 1),
        []
      ),
      children: /* @__PURE__ */ D.jsx(
        tn.div,
        {
          tabIndex: N || M === 0 ? -1 : 0,
          "data-orientation": l,
          ...b,
          ref: w,
          style: { outline: "none", ...i.style },
          onMouseDown: Pe(i.onMouseDown, () => {
            L.current = !0;
          }),
          onFocus: Pe(i.onFocus, (z) => {
            const k = !L.current;
            if (z.target === z.currentTarget && k && !N) {
              const W = new CustomEvent(pp, AU);
              if (z.currentTarget.dispatchEvent(W), !W.defaultPrevented) {
                const X = A().filter((et) => et.focusable), G = X.find((et) => et.active), $ = X.find((et) => et.id === E), J = [G, $, ...X].filter(
                  Boolean
                ).map((et) => et.ref.current);
                gv(J, g);
              }
            }
            L.current = !1;
          }),
          onBlur: Pe(i.onBlur, () => _(!1))
        }
      )
    }
  );
}, "RovingFocusGroupImpl")), jU = "RovingFocusGroupItem", zU = /* @__PURE__ */ S.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ No(function(i, o) {
    const {
      __scopeRovingFocusGroup: a,
      focusable: l = !0,
      active: c = !1,
      tabStopId: f,
      children: h,
      ...m
    } = i, p = Al(), y = f || p, g = NU(jU, a), b = g.currentTabStopId === y, x = FR(a), { onFocusableItemAdd: w, onFocusableItemRemove: T, currentTabStopId: E } = g, O = CU();
    return Ln(() => {
      if (!(!O || !l))
        return w(), () => T();
    }, [O, l, w, T]), S.useEffect(() => {
      if (!(O || !l))
        return w(), () => T();
    }, [O, l, w, T]), /* @__PURE__ */ D.jsx(
      jg.ItemSlot,
      {
        scope: a,
        id: y,
        focusable: l,
        active: c,
        children: /* @__PURE__ */ D.jsx(
          tn.span,
          {
            tabIndex: b ? 0 : -1,
            "data-orientation": g.orientation,
            ...m,
            ref: o,
            onMouseDown: Pe(i.onMouseDown, (N) => {
              l ? g.onItemFocus(y) : N.preventDefault();
            }),
            onFocus: Pe(i.onFocus, () => g.onItemFocus(y)),
            onKeyDown: Pe(i.onKeyDown, (N) => {
              if (N.key === "Tab" && N.shiftKey) {
                g.onItemShiftTab();
                return;
              }
              if (N.target !== N.currentTarget) return;
              const _ = XR(N, g.orientation, g.dir);
              if (_ !== void 0) {
                if (N.metaKey || N.ctrlKey || N.altKey || N.shiftKey) return;
                N.preventDefault();
                let A = x().filter((L) => L.focusable).map((L) => L.ref.current);
                if (_ === "last") A.reverse();
                else if (_ === "prev" || _ === "next") {
                  _ === "prev" && A.reverse();
                  const L = A.indexOf(N.currentTarget);
                  A = g.loop ? KR(A, L + 1) : A.slice(L + 1);
                }
                setTimeout(() => gv(A));
              }
            }),
            children: typeof h == "function" ? h({ isCurrentTabStop: b, hasTabStop: E != null }) : h
          }
        )
      }
    );
  }, "RovingFocusGroupItem")
), VU = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function YR(e, i) {
  return i !== DU.RTL ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
No(YR, "getDirectionAwareKey");
function XR(e, i, o) {
  const a = YR(e.key, o);
  if (!(i === $E.Vertical && ["ArrowLeft", "ArrowRight"].includes(a)) && !(i === $E.Horizontal && ["ArrowUp", "ArrowDown"].includes(a)))
    return VU[a];
}
No(XR, "getFocusIntent");
function gv(e, i = !1) {
  const o = document.activeElement;
  for (const a of e)
    if (a === o || (a.focus({ preventScroll: i }), document.activeElement !== o)) return;
}
No(gv, "focusFirst");
function KR(e, i) {
  return e.map((o, a) => e[(i + a) % e.length]);
}
No(KR, "wrapArray");
var BU = Object.defineProperty, Wi = (e, i) => BU(e, "name", { value: i, configurable: !0 }), ZR = "Progress", yv = 100, [UU, PU] = /* @__PURE__ */ Do(ZR), [kU, HU] = UU(ZR), IU = /* @__PURE__ */ S.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Wi(function(i, o) {
    const {
      __scopeProgress: a,
      value: l = null,
      max: c,
      getValueLabel: f = QR,
      ...h
    } = i;
    (c || c === 0) && !zg(c) && console.error($R(`${c}`, "Progress"));
    const m = zg(c) ? c : yv;
    l !== null && !Vg(l, m) && console.error(JR(`${l}`, "Progress"));
    const p = Vg(l, m) ? l : null, y = Dl(p) ? f(p, m) : void 0;
    return /* @__PURE__ */ D.jsx(kU, { scope: a, value: p, max: m, children: /* @__PURE__ */ D.jsx(
      tn.div,
      {
        "aria-valuemax": m,
        "aria-valuemin": 0,
        "aria-valuenow": Dl(p) ? p : void 0,
        "aria-valuetext": y,
        role: "progressbar",
        "data-state": vv(p, m),
        "data-value": p ?? void 0,
        "data-max": m,
        ...h,
        ref: o
      }
    ) });
  }, "Progress")
), GU = "ProgressIndicator", FU = /* @__PURE__ */ S.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Wi(function(i, o) {
    const { __scopeProgress: a, ...l } = i, c = HU(GU, a);
    return /* @__PURE__ */ D.jsx(
      tn.div,
      {
        "data-state": vv(c.value, c.max),
        "data-value": c.value ?? void 0,
        "data-max": c.max,
        ...l,
        ref: o
      }
    );
  }, "ProgressIndicator")
);
function QR(e, i) {
  return `${Math.round(e / i * 100)}%`;
}
Wi(QR, "defaultGetValueLabel");
function vv(e, i) {
  return e == null ? "indeterminate" : e === i ? "complete" : "loading";
}
Wi(vv, "getProgressState");
function Dl(e) {
  return typeof e == "number";
}
Wi(Dl, "isNumber");
function zg(e) {
  return Dl(e) && !isNaN(e) && e > 0;
}
Wi(zg, "isValidMaxNumber");
function Vg(e, i) {
  return Dl(e) && !isNaN(e) && e <= i && e >= 0;
}
Wi(Vg, "isValidValueNumber");
function $R(e, i) {
  return `Invalid prop \`max\` of value \`${e}\` supplied to \`${i}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${yv}\`.`;
}
Wi($R, "getInvalidMaxError");
function JR(e, i) {
  return `Invalid prop \`value\` of value \`${e}\` supplied to \`${i}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${yv} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`;
}
Wi(JR, "getInvalidValueError");
var qU = Object.defineProperty, er = (e, i) => qU(e, "name", { value: i, configurable: !0 }), WR = {
  Automatic: "automatic",
  Manual: "manual"
}, bv = "Tabs", [YU, XU] = /* @__PURE__ */ Do(bv, [
  qR
]), tD = qR(), [KU, Sv] = YU(bv), ZU = /* @__PURE__ */ S.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ er(function(i, o) {
    const {
      __scopeTabs: a,
      value: l,
      onValueChange: c,
      defaultValue: f,
      orientation: h = "horizontal",
      dir: m,
      activationMode: p = WR.Automatic,
      ...y
    } = i, g = nv(m), [b, x] = Ff({
      prop: l,
      onChange: c,
      defaultProp: f ?? "",
      caller: bv
    });
    return /* @__PURE__ */ D.jsx(
      KU,
      {
        scope: a,
        baseId: Al(),
        value: b,
        onValueChange: x,
        orientation: h,
        dir: g,
        activationMode: p,
        children: /* @__PURE__ */ D.jsx(
          tn.div,
          {
            dir: g,
            "data-orientation": h,
            ...y,
            ref: o
          }
        )
      }
    );
  }, "Tabs")
), QU = "TabsList", $U = /* @__PURE__ */ S.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ er(function(i, o) {
    const { __scopeTabs: a, loop: l = !0, ...c } = i, f = Sv(QU, a), h = tD(a);
    return /* @__PURE__ */ D.jsx(
      _U,
      {
        asChild: !0,
        ...h,
        orientation: f.orientation,
        dir: f.dir,
        loop: l,
        children: /* @__PURE__ */ D.jsx(
          tn.div,
          {
            role: "tablist",
            "aria-orientation": f.orientation,
            ...c,
            ref: o
          }
        )
      }
    );
  }, "TabsList")
), JU = "TabsTrigger", WU = /* @__PURE__ */ S.forwardRef(
  /* @__PURE__ */ er(function(i, o) {
    const { __scopeTabs: a, value: l, disabled: c = !1, ...f } = i, h = Sv(JU, a), m = tD(a), p = xv(h.baseId, l), y = Tv(h.baseId, l), g = l === h.value;
    return /* @__PURE__ */ D.jsx(
      zU,
      {
        asChild: !0,
        ...m,
        focusable: !c,
        active: g,
        children: /* @__PURE__ */ D.jsx(
          tn.button,
          {
            type: "button",
            role: "tab",
            "aria-selected": g,
            "aria-controls": y,
            "data-state": g ? "active" : "inactive",
            "data-disabled": c ? "" : void 0,
            disabled: c,
            id: p,
            ...f,
            ref: o,
            onMouseDown: Pe(i.onMouseDown, (b) => {
              !c && b.button === 0 && b.ctrlKey === !1 ? (b.currentTarget.focus(), h.onValueChange(l)) : b.preventDefault();
            }),
            onKeyDown: Pe(i.onKeyDown, (b) => {
              c || b.target !== b.currentTarget || [" ", "Enter"].includes(b.key) && h.onValueChange(l);
            }),
            onFocus: Pe(i.onFocus, () => {
              const b = h.activationMode !== WR.Manual;
              !g && !c && b && h.onValueChange(l);
            })
          }
        )
      }
    );
  }, "TabsTrigger")
), t6 = "TabsContent", e6 = /* @__PURE__ */ S.forwardRef(
  /* @__PURE__ */ er(function(i, o) {
    const { __scopeTabs: a, value: l, forceMount: c, children: f, ...h } = i, m = Sv(t6, a), p = xv(m.baseId, l), y = Tv(m.baseId, l), g = l === m.value, b = S.useRef(g);
    return S.useEffect(() => {
      const x = requestAnimationFrame(() => b.current = !1);
      return () => cancelAnimationFrame(x);
    }, []), /* @__PURE__ */ D.jsx(qf, { present: c || g, children: ({ present: x }) => /* @__PURE__ */ D.jsx(
      tn.div,
      {
        "data-state": g ? "active" : "inactive",
        "data-orientation": m.orientation,
        role: "tabpanel",
        "aria-labelledby": p,
        hidden: !x,
        id: y,
        tabIndex: 0,
        ...h,
        ref: o,
        style: {
          ...i.style,
          animationDuration: b.current ? "0s" : void 0
        },
        children: x && f
      }
    ) });
  }, "TabsContent")
);
function xv(e, i) {
  return `${e}-trigger-${i}`;
}
er(xv, "makeTriggerId");
function Tv(e, i) {
  return `${e}-content-${i}`;
}
er(Tv, "makeContentId");
var JE = /* @__PURE__ */ $y({
  Indicator: () => Bg,
  Progress: () => WE,
  ProgressIndicator: () => Bg,
  Root: () => WE,
  createProgressScope: () => i6
});
const WE = IU;
function Bg(e) {
  return /* @__PURE__ */ D.jsx(js, { children: /* @__PURE__ */ D.jsx(n6, { ...e }) });
}
function n6({ style: e, transition: i, asChild: o, children: a, ...l }) {
  const c = Ji(), f = Ze(i ?? T4), { transform: h, ...m } = e ?? {}, p = c ? { duration: 0 } : f, y = typeof h == "string" ? /^\s*translateX\((-?[\d.]+%)\)\s*$/.exec(h)?.[1] : void 0, g = y !== void 0 ? { x: y } : h ? { transform: h } : null, b = S4(o, a);
  return /* @__PURE__ */ D.jsx(FU, {
    ...l,
    asChild: !0,
    children: /* @__PURE__ */ D.jsx(x4, {
      element: b.element,
      style: m,
      initial: !1,
      animate: g ? {
        ...g,
        transition: p
      } : void 0,
      children: b.inner
    })
  });
}
const i6 = PU;
Bg.displayName = "ProgressIndicator";
function $f(e) {
  const i = S.createContext(void 0);
  return [({ value: l, children: c }) => /* @__PURE__ */ D.jsx(i.Provider, {
    value: l,
    children: c
  }), () => {
    const l = S.useContext(i);
    if (l === void 0) throw new Error(`useContext must be used within ${e ?? "a Provider"}`);
    return l;
  }];
}
function s6(e, i) {
  const [o, a] = $f(`${i}.Root`), l = S.createContext(!1);
  function c(b) {
    const x = b.open !== void 0, [w, T] = S.useState(b.defaultOpen ?? !1), E = x ? !!b.open : w, O = (N) => {
      x || T(N), b.onOpenChange?.(N);
    };
    return /* @__PURE__ */ D.jsx(o, {
      value: { open: E },
      children: /* @__PURE__ */ D.jsx(e.Root, {
        ...b,
        open: E,
        onOpenChange: O
      })
    });
  }
  function f({ forceMount: b, children: x, ...w }) {
    const { open: T } = a();
    return /* @__PURE__ */ D.jsx(qc, { children: T && /* @__PURE__ */ D.jsx(e.Portal, {
      ...w,
      forceMount: !0,
      children: /* @__PURE__ */ D.jsx(l, {
        value: !0,
        children: /* @__PURE__ */ D.jsx(js, { children: x })
      })
    }, "portal") });
  }
  function h() {
    const b = S.use(l), { open: x } = a();
    return {
      open: x,
      inPortal: b
    };
  }
  function m(b) {
    const { open: x, inPortal: w } = h(), T = /* @__PURE__ */ D.jsx(p, {
      ...b,
      open: x
    });
    return w ? T : /* @__PURE__ */ D.jsx(qc, { children: x && /* @__PURE__ */ D.jsx(js, { children: T }, "overlay") });
  }
  function p({ open: b, asChild: x, transition: w, exitTransition: T, children: E, style: O, ...N }) {
    const [_, V] = Hy(), { onAnimationComplete: A } = DE(b, !1), L = y4({
      visible: b && _,
      ...r4(w, T),
      onFadedOut: () => {
        A(), V?.();
      }
    });
    return /* @__PURE__ */ D.jsx(e.Overlay, {
      ...N,
      forceMount: !0,
      asChild: !0,
      children: tC(x, E, {
        ref: L,
        style: eC(O, b)
      })
    });
  }
  function y(b) {
    const { open: x, inPortal: w } = h(), T = /* @__PURE__ */ D.jsx(g, {
      ...b,
      open: x
    });
    return w ? T : /* @__PURE__ */ D.jsx(qc, { children: x && /* @__PURE__ */ D.jsx(js, { children: T }, "content") });
  }
  function g({ open: b, asChild: x, from: w, transition: T, exitTransition: E, children: O, style: N, ..._ }) {
    const V = Ji(), A = c4(_["data-side"]), { enter: L, exit: M } = l4(A, T, E), R = h4({
      side: A,
      from: w,
      reduce: V,
      enter: L,
      exit: M
    }), { onAnimationComplete: z } = DE(b, !1), k = m4(), W = S.useRef(/* @__PURE__ */ new WeakSet());
    return S.useEffect(() => {
      if (b) return;
      const X = W.current, G = ($) => X.add($);
      return document.addEventListener("pointerdown", G, !0), () => document.removeEventListener("pointerdown", G, !0);
    }, [b]), /* @__PURE__ */ D.jsx(e.Content, {
      ..._,
      onPointerDownOutside: (X) => {
        W.current.has(X.detail.originalEvent) && X.preventDefault(), _.onPointerDownOutside?.(X);
      },
      forceMount: !0,
      asChild: !0,
      children: tC(x, O, {
        initial: R.initial,
        animate: k ? p4(R) : R.initial,
        exit: R.exit,
        onAnimationComplete: z,
        style: eC(N, b)
      })
    });
  }
  return {
    Root: c,
    Portal: f,
    Overlay: m,
    Content: y
  };
}
function tC(e, i, o) {
  return e && S.isValidElement(i) ? b4(i, o) : /* @__PURE__ */ D.jsx(yn.div, {
    ...o,
    children: i
  });
}
function eC(e, i, o) {
  return i ? e : {
    ...e,
    pointerEvents: "none",
    visibility: void 0
  };
}
var pn = /* @__PURE__ */ $y({
  Close: () => rC,
  Content: () => Pg,
  Description: () => aC,
  Dialog: () => nC,
  DialogClose: () => rC,
  DialogContent: () => Pg,
  DialogDescription: () => aC,
  DialogOverlay: () => Ug,
  DialogPortal: () => iC,
  DialogTitle: () => oC,
  DialogTrigger: () => sC,
  Overlay: () => Ug,
  Portal: () => iC,
  Root: () => nC,
  Title: () => oC,
  Trigger: () => sC,
  WarningProvider: () => o6,
  createDialogScope: () => a6
});
const Jf = s6({
  Root: rU,
  Portal: fU,
  Overlay: dU,
  Content: pU
}, "Dialog"), nC = Jf.Root, iC = Jf.Portal, Ug = Jf.Overlay;
Ug.displayName = "DialogOverlay";
const Pg = Jf.Content;
Pg.displayName = "DialogContent";
const sC = uU, oC = vU, aC = bU, rC = xU, o6 = TU, a6 = oU, eD = {
  duration: 0,
  easing: "linear",
  at: () => 1,
  speed: () => 0,
  initial: 0
}, r6 = 2e-3, l6 = [
  "stiffness",
  "damping",
  "mass",
  "bounce",
  "visualDuration"
], u6 = (e) => e.type === "spring" || l6.some((i) => i in e);
function kg(e, i) {
  const o = e;
  if (!u6(o)) return null;
  const { ease: a, duration: l } = _l({
    ...o,
    ...typeof o.duration == "number" ? { duration: o.duration * 1e3 } : null,
    velocity: i * 1e5
  }, 100, Ci), c = Math.round(l * 1e3);
  let f = 1, h = 0;
  for (let m = 0; m <= c; m += 5) {
    const p = a(m / c);
    f = Math.max(f, p), h = Math.min(h, p);
  }
  return {
    ease: a,
    duration: c,
    peak: f,
    trough: h
  };
}
function c6(e, i = 0) {
  const o = kg(e, i);
  if (!o) {
    const { duration: f, easing: h } = Yi(e);
    return {
      duration: f,
      easing: h,
      at: (m) => m >= f ? 1 : Math.max(0, m / f),
      speed: () => 0,
      initial: 0
    };
  }
  const { ease: a, duration: l } = o;
  if (l === 0) return eD;
  const c = 0.5;
  return {
    duration: l,
    easing: Mo(a, l),
    at: (f) => f >= l ? 1 : a(Math.max(0, f) / l),
    speed(f) {
      if (!(f >= 0) || f >= l) return 0;
      if (f === 0) return i;
      if (a(f / l) === 1) return 0;
      const h = Math.max(0, f - c);
      let m = Math.min(l, f + c);
      return a(m / l) === 1 && (m = f), m > h ? (a(m / l) - a(h / l)) / (m - h) : i;
    },
    initial: i
  };
}
function f6(e, i) {
  const o = e.curve.speed(i);
  return e.offset.map((a) => -a * o);
}
function d6(e, i, o) {
  let a = 0, l = 0;
  i.forEach((y, g) => {
    a += y * y, l += y * (o[g] ?? 0);
  });
  const c = a < 0.25 ? 0 : -l / a, f = kg(e, 0);
  if (!f || c <= 0) return 0;
  const h = (y) => {
    const g = kg(e, c * y);
    return g.trough >= -2e-3 && g.peak <= Math.max(f.peak, 1) + r6;
  };
  if (h(1)) return c;
  let m = 0, p = 1;
  for (let y = 0; y < 8; y++) {
    const g = (m + p) / 2;
    h(g) ? m = g : p = g;
  }
  return c * m;
}
function nD(e, i, o) {
  return c6(e, d6(e, i, o));
}
const h6 = /^data-(slot|testid|animate-ui-.*|hovered|pressed|focused|focus-visible|highlighted|rac|react-aria-.*|key|radix-.*|composite-.*)$/, Os = (e) => !e || e === "none";
function Ev(e) {
  const i = getComputedStyle(e);
  let o = i.width.endsWith("px") ? parseFloat(i.width) : NaN, a = i.height.endsWith("px") ? parseFloat(i.height) : NaN;
  if (!Number.isFinite(o) || !Number.isFinite(a)) return {
    width: e.offsetWidth,
    height: e.offsetHeight
  };
  if (i.boxSizing !== "border-box") {
    const l = (c) => parseFloat(c) || 0;
    o += l(i.paddingLeft) + l(i.paddingRight) + l(i.borderLeftWidth) + l(i.borderRightWidth), a += l(i.paddingTop) + l(i.paddingBottom) + l(i.borderTopWidth) + l(i.borderBottomWidth);
  }
  return {
    width: o,
    height: a
  };
}
function m6(e, i) {
  const { width: o, height: a } = Ev(e);
  return {
    x: o && Math.abs(i.width - o) > 0.01 ? i.width / o : 1,
    y: a && Math.abs(i.height - a) > 0.01 ? i.height / a : 1
  };
}
function Mc(e, i) {
  return e.endsWith("%") ? parseFloat(e) / 100 * i : e.endsWith("px") || /^-?[\d.]+$/.test(e) ? parseFloat(e) : null;
}
function p6(e, i) {
  const o = getComputedStyle(e);
  if (Os(o.translate) && Os(o.scale) && Os(o.transform) || !Os(o.rotate)) return i;
  let [a, l, c, f] = [
    1,
    1,
    0,
    0
  ];
  if (!Os(o.transform)) {
    const L = o.transform.match(/^matrix\(([^)]+)\)$/);
    if (!L) return i;
    const [M = 1, R = 0, z = 0, k = 1, W = 0, X = 0] = L[1].split(",").map(Number);
    if (Math.abs(R) > 1e-6 || Math.abs(z) > 1e-6) return i;
    [a, l, c, f] = [
      M,
      k,
      W,
      X
    ];
  }
  const h = Os(o.scale) ? [] : o.scale.split(/\s+/).map(Number), m = h[0] ?? 1, p = h[1] ?? m, [y, g] = [m * a, p * l];
  if (!y || !g || ![y, g].every(Number.isFinite)) return i;
  const b = i.width / y, x = i.height / g, [w = "0px", T = "0px"] = Os(o.translate) ? [] : o.translate.split(/\s+(?![^(]*\))/), E = Mc(w, b), O = Mc(T, x), [N = "0px", _ = "0px"] = o.transformOrigin.split(/\s+/), V = Mc(N, b), A = Mc(_, x);
  return E === null || O === null || V === null || A === null ? i : {
    x: i.x - V - E - m * (c - a * V),
    y: i.y - A - O - p * (f - l * A),
    width: b,
    height: x
  };
}
function g6(e, i, o = !1) {
  const a = e.getBoundingClientRect(), l = i.getBoundingClientRect(), c = m6(e, a), f = {
    x: (l.left - a.left) / c.x - e.clientLeft + e.scrollLeft,
    y: (l.top - a.top) / c.y - e.clientTop + e.scrollTop,
    width: l.width / c.x,
    height: l.height / c.y
  };
  return o ? p6(i, f) : f;
}
function y6(e) {
  const i = e.getBoundingClientRect(), { width: o, height: a } = Ev(e);
  return Math.abs(i.width - o) > 0.01 || Math.abs(i.height - a) > 0.01;
}
const v6 = (e, i) => Math.abs(e.x - i.x) < 0.01 && Math.abs(e.y - i.y) < 0.01 && Math.abs(e.width - i.width) < 0.01 && Math.abs(e.height - i.height) < 0.01;
function b6(e, i, { copy: o, boxOf: a, config: l }) {
  const c = l.findActive(e);
  if (!c) return null;
  const f = g6(e, a?.(c, e) ?? c, l.untransformed), h = {};
  if (o)
    for (const { name: p, value: y } of c.attributes) p.startsWith("data-") && !h6.test(p) && (h[p] = y);
  const m = o ? c.getAttribute("class") ?? "" : "";
  return i && i.item === c && v6(i, f) && i.className === m && JSON.stringify(i.attributes) === JSON.stringify(h) ? i : {
    version: i && i.item !== c ? i.version + 1 : i?.version ?? 0,
    item: c,
    ...f,
    className: m,
    attributes: h
  };
}
const S6 = (e, i) => e instanceof Element && e.closest(`[data-slot="${i}"]`) !== null, Hg = (e) => e !== void 0 && e.playState !== "finished" && e.playState !== "idle", iD = (e) => Number(e?.currentTime) || 0;
function Ol(e) {
  return e.startTime = performance.now(), e;
}
function x6({ animations: e, run: i, to: o }) {
  const a = 1 - i.curve.at(iD(e[0])), [l = 0, c = 0, f = 0, h = 0] = i.offset;
  return {
    x: o.x + l * a,
    y: o.y + c * a,
    width: o.width + f * a,
    height: o.height + h * a
  };
}
function Ig(e) {
  const i = requestAnimationFrame(e);
  return () => cancelAnimationFrame(i);
}
const gp = "data-animate-ui-sliding", T6 = "data-animate-ui-leaving", E6 = (e, i, o = "none") => ({
  position: "absolute",
  left: e.x,
  top: e.y,
  right: "auto",
  bottom: "auto",
  width: e.width,
  height: e.height,
  margin: 0,
  boxSizing: "border-box",
  zIndex: i,
  pointerEvents: "none",
  transition: o
});
function yp(e) {
  for (const [i, o] of e.copies)
    o.cancel(), i.remove();
  e.copies.clear(), e.fadeIn?.cancel(), e.fadeIn = null;
}
const C6 = Kt.spring.selection;
function w6(e, i, { enabled: o = !0, transition: a, surface: l, boxOf: c } = {}) {
  const [f, h] = S.useState(null), m = !l, p = l?.slot ?? i.slot, y = S.useRef(c), g = S.useRef(i);
  S.useLayoutEffect(() => {
    y.current = c, g.current = i;
  }), S.useLayoutEffect(() => {
    if (!e || !o) return;
    getComputedStyle(e).position === "static" && (e.style.position = "relative"), e.style.isolation = "isolate";
    let X = 0, G = 0;
    const $ = () => {
      if (h((tt) => b6(e, tt, {
        copy: m,
        boxOf: y.current,
        config: g.current
      })), !y6(e)) {
        G = 0;
        return;
      }
      X || ++G > 90 || (X = requestAnimationFrame(() => {
        X = 0, $();
      }));
    }, rt = new ResizeObserver($), J = () => {
      rt.observe(e);
      for (const tt of e.querySelectorAll(g.current.items)) {
        rt.observe(tt);
        const ct = y.current?.(tt, e);
        ct && ct !== tt && rt.observe(ct);
      }
    }, et = new MutationObserver((tt) => {
      tt.every((ct) => S6(ct.target, p)) || (J(), $());
    });
    return et.observe(e, {
      subtree: !0,
      childList: !0,
      characterData: !0,
      attributes: !0,
      attributeFilter: g.current.attributes
    }), e.addEventListener("scroll", $, {
      capture: !0,
      passive: !0
    }), J(), $(), () => {
      et.disconnect(), rt.disconnect(), e.removeEventListener("scroll", $, { capture: !0 }), cancelAnimationFrame(X);
    };
  }, [
    e,
    o,
    m,
    p
  ]);
  const b = e && o ? f : null, x = Ze(a ?? C6), w = Yi(Ze(Kt.transition.fade)), T = Yi(Ze(Kt.transition.color)), E = Ji(), O = S.useRef({
    slideTransition: x,
    fade: w,
    reduce: E,
    copy: m,
    slot: p,
    surface: l
  });
  S.useLayoutEffect(() => {
    O.current = {
      slideTransition: x,
      fade: w,
      reduce: E,
      copy: m,
      slot: p,
      surface: l
    };
  });
  const N = S.useRef(null), _ = S.useRef(null), V = S.useRef({
    copies: /* @__PURE__ */ new Map(),
    fadeIn: null
  }), A = S.useRef(null), L = S.useRef(!1);
  S.useLayoutEffect(() => Ig(() => L.current = !0), []), S.useLayoutEffect(() => {
    const X = N.current, G = _.current, $ = () => {
      G?.animations.forEach((Tt) => Tt.cancel()), _.current = null, X?.removeAttribute(gp);
    };
    if (!X || !b) {
      $(), yp(V.current), A.current = null;
      return;
    }
    const rt = {
      x: b.x,
      y: b.y,
      width: b.width,
      height: b.height
    }, J = A.current;
    A.current = {
      version: b.version,
      box: rt,
      className: b.className,
      attributes: b.attributes
    };
    const et = G !== null && Hg(G.animations[0]);
    if (!J || !L.current || b.version === J.version && !et) {
      $();
      return;
    }
    const tt = et ? x6(G) : J.box, ct = et ? f6(G.run, iD(G.animations[0])) : [
      0,
      0,
      0,
      0
    ], Y = et && Math.max(Number(document.timeline.currentTime), Number(G.animations[0].startTime)) || performance.now();
    $();
    const ut = [
      tt.x - rt.x,
      tt.y - rt.y,
      tt.width - rt.width,
      tt.height - rt.height
    ];
    if (ut.every((Tt) => Math.abs(Tt) < 0.5) || typeof X.animate != "function") return;
    const { slideTransition: Et, fade: Rt, reduce: B, copy: Q, slot: Z, surface: nt } = O.current;
    if (B && g.current.reducedMotion === "fade") {
      const Tt = V.current;
      if (Rt.duration <= 0) {
        yp(Tt);
        return;
      }
      const Ot = Hg(Tt.fadeIn ?? void 0) ? Number(getComputedStyle(X).opacity) : 1;
      Tt.fadeIn?.cancel();
      const bt = document.createElement("span");
      bt.setAttribute("aria-hidden", "true");
      for (const [fe, Zt] of Object.entries(J.attributes)) bt.setAttribute(fe, Zt);
      bt.setAttribute("data-slot", Z), bt.setAttribute(T6, ""), Q ? bt.className = J.className : nt?.className && (bt.className = nt.className), Object.assign(bt.style, nt?.style), bt.style.cssText += `;position:absolute;left:${tt.x}px;top:${tt.y}px;right:auto;bottom:auto;width:${tt.width}px;height:${tt.height}px;margin:0;box-sizing:border-box;z-index:${g.current.zIndex ?? -1};pointer-events:none;transition:none`, X.before(bt);
      const ee = Ol(bt.animate([{ opacity: Ot }, { opacity: 0 }], {
        duration: Rt.duration * Ot,
        easing: Rt.easing,
        fill: "both"
      }));
      Tt.copies.set(bt, ee), ee.onfinish = () => {
        bt.remove(), Tt.copies.delete(bt);
      }, Tt.fadeIn = Ol(X.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: Rt.duration,
        easing: Rt.easing,
        fill: "backwards"
      }));
      return;
    }
    const lt = B ? eD : nD(Et, ut, ct);
    if (lt.duration <= 0) return;
    const at = {
      duration: lt.duration,
      easing: lt.easing,
      fill: "backwards"
    }, gt = getComputedStyle(X).translate, [ot = 0, dt = 0] = Os(gt) ? [] : gt.split(/\s+/).map((Tt) => Tt.endsWith("px") ? parseFloat(Tt) : NaN), Vt = Number.isFinite(ot) && Number.isFinite(dt), Dt = [X.animate(Vt ? [{ translate: `${ut[0] + ot}px ${ut[1] + dt}px` }, { translate: `${ot}px ${dt}px` }] : [{ translate: `${ut[0]}px ${ut[1]}px` }, { translate: "0px 0px" }], {
      ...at,
      composite: Vt ? "replace" : "add"
    })];
    (Math.abs(ut[2]) >= 0.5 || Math.abs(ut[3]) >= 0.5) && Dt.push(X.animate([{
      width: `${tt.width}px`,
      height: `${tt.height}px`
    }, {
      width: `${rt.width}px`,
      height: `${rt.height}px`
    }], at));
    for (const Tt of Dt) Tt.startTime = Y;
    const wt = {
      animations: Dt,
      run: {
        offset: ut,
        curve: lt
      },
      to: rt
    };
    _.current = wt, X.setAttribute(gp, ""), Dt[0].finished.then(() => {
      _.current === wt && X.removeAttribute(gp);
    }, () => {
    });
  }, [b]), S.useEffect(() => () => {
    _.current?.animations.forEach((X) => X.cancel()), yp(V.current);
  }, []);
  const M = !!(b && m), [R, z] = S.useState(!1), [k, W] = S.useState(M);
  return M !== k && (W(M), M || z(!1)), S.useLayoutEffect(() => {
    if (!(!M || R))
      return Ig(() => z(!0));
  }, [M, R]), {
    indicator: b ? /* @__PURE__ */ D.jsxs(D.Fragment, { children: [m && /* @__PURE__ */ D.jsx("style", {
      href: i.style.href,
      precedence: "animate-ui",
      children: i.style.css
    }), /* @__PURE__ */ D.jsx("span", {
      ref: N,
      "aria-hidden": !0,
      ...b.attributes,
      "data-slot": p,
      className: m ? b.className : l?.className,
      style: {
        ...l?.style,
        ...E6(b, i.zIndex ?? -1, i.fadeBackground ? `background-color ${T.duration}ms ${T.easing}` : "none")
      }
    })] }) : null,
    ready: M,
    settling: M && !R
  };
}
const Ls = "data-animate-ui-tab", nl = "data-animate-ui-indicator", sD = "data-animate-ui-indicator-settling", oD = "--animate-ui-tab-color-duration", aD = "--animate-ui-tab-color-easing", A6 = [
  `[${nl}] [${Ls}][aria-selected="true"]{background-color:transparent;background-image:none}`,
  `[${nl}] [${Ls}][aria-selected="true"]:not(:focus-visible){border-color:transparent;box-shadow:none}`,
  `[${nl}] [${Ls}][aria-selected="true"]::after{opacity:0}`,
  `[${nl}] [${Ls}]{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke;transition-duration:var(${oD},.2s);transition-timing-function:var(${aD},ease)}`,
  `[${sD}] [${Ls}][aria-selected="true"]{transition:none}`
].join("");
function M6(e) {
  for (const i of e.querySelectorAll(`[${Ls}]`)) if (i.getAttribute("aria-selected") === "true" && i.closest('[role="tablist"]') === e) return i;
  return null;
}
const R6 = {
  findActive: M6,
  items: `[${Ls}]`,
  attributes: [
    "aria-selected",
    "class",
    "data-state",
    "data-active",
    "data-selected",
    "data-orientation",
    "data-disabled"
  ],
  style: {
    href: "animate-ui-tabs-indicator",
    css: A6
  },
  slot: "tabs-indicator"
};
function D6(e, i = {}) {
  const { enabled: o = !0, surface: a } = i, l = !a, { indicator: c, ready: f, settling: h } = w6(e, R6, i), m = Yi(Ze(Kt.transition.color));
  return S.useLayoutEffect(() => {
    !e || !o || !l || (e.style.setProperty(oD, `${m.duration}ms`), e.style.setProperty(aD, m.easing));
  }, [
    e,
    o,
    l,
    m.duration,
    m.easing
  ]), {
    indicator: c,
    listProps: {
      [nl]: f ? "" : void 0,
      [sD]: h ? "" : void 0
    }
  };
}
const O6 = "--animate-ui-tab-leaving", lC = /* @__PURE__ */ new WeakMap();
function uC(e) {
  let i = lC.get(e);
  if (!i) {
    const o = {
      current: null,
      shown: !1,
      height: void 0,
      frame: null,
      last: null,
      panels: /* @__PURE__ */ new Map(),
      waiting: /* @__PURE__ */ new Set(),
      painted: !1
    };
    Ig(() => o.painted = !0), lC.set(e, o), i = o;
  }
  return i;
}
function cC(e, i) {
  if (e.current === i) {
    e.current = null;
    for (const o of [...e.waiting]) o();
  }
}
const fC = /^transparent$|[,/]\s*0(?:\.0*)?\s*\)$/, rD = [
  "Top",
  "Right",
  "Bottom",
  "Left"
];
function N6(e) {
  return rD.some((i) => parseFloat(e[`border${i}Width`]) > 0 && e[`border${i}Style`] !== "none" && !fC.test(e[`border${i}Color`])) || !fC.test(e.backgroundColor) || e.backgroundImage !== "none" || e.boxShadow !== "none";
}
const dC = (e) => Array.from(e.childNodes).some((i) => i.nodeType === Node.TEXT_NODE && i.textContent?.trim());
function Gg(e) {
  let i = e;
  for (; ; ) {
    if (!(i instanceof HTMLElement)) return null;
    if (N6(getComputedStyle(i))) return dC(i) ? null : i;
    const [o] = i.children;
    if (i.children.length !== 1 || !o || dC(i)) return null;
    i = o;
  }
}
const _6 = [
  ...rD.flatMap((e) => [
    `border-${e.toLowerCase()}-width`,
    `border-${e.toLowerCase()}-style`,
    `border-${e.toLowerCase()}-color`
  ]),
  "border-top-left-radius",
  "border-top-right-radius",
  "border-bottom-right-radius",
  "border-bottom-left-radius",
  "background-color",
  "background-image",
  "box-shadow"
];
function Cf(e) {
  const i = getComputedStyle(e);
  return _6.map((o) => i.getPropertyValue(o)).join("|");
}
const Ao = /* @__PURE__ */ new WeakMap();
function Wf(e) {
  let i = Ao.get(e);
  return i || (i = {
    fades: /* @__PURE__ */ new Map(),
    targets: [],
    frame: null,
    leaving: !1
  }, Ao.set(e, i)), i;
}
function vp(e) {
  const i = Ao.get(e);
  if (i) {
    for (const o of i.fades.values()) o.cancel();
    i.hold?.cancel(), i.height?.cancel(), i.follow?.disconnect(), Ao.delete(e);
  }
}
function hC(e, i, o) {
  if (!i?.isConnected || !o?.isConnected || i === o) return null;
  const a = i.compareDocumentPosition(o) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : -1;
  let l = null;
  for (let c = e; c && !l; ) [l, c] = [c.querySelector('[role="tablist"]'), c.parentElement];
  return l?.getAttribute("aria-orientation") === "vertical" || l?.getAttribute("data-orientation") === "vertical" ? [0, a] : [getComputedStyle(l ?? e).direction === "rtl" ? -a : a, 0];
}
function lD(e, i, o) {
  const a = getComputedStyle(e), l = { opacity: a.opacity };
  return i && (l.filter = a.filter === "none" ? "blur(0px)" : a.filter), o && (l.translate = a.translate === "none" ? "0px 0px" : a.translate), l;
}
function uD(e, i) {
  const o = { opacity: 0 };
  if (e && (o.filter = Kt.blur.panel), i) {
    const [a, l] = i.map((c) => c * Kt.shift.tabs);
    o.translate = `${a}px ${l}px`;
  }
  return o;
}
const mC = ["absolute", "fixed"];
function L6(e) {
  if (getComputedStyle(e).position !== "static") return !1;
  const i = [e];
  for (; i.length; ) {
    const o = i.pop();
    for (const a of ["::before", "::after"]) if (mC.includes(getComputedStyle(o, a).position)) return !0;
    for (const a of o.children) {
      const l = getComputedStyle(a).position;
      if (mC.includes(l)) return !0;
      l === "static" && i.push(a);
    }
  }
  return !1;
}
function cD(e, i) {
  const o = L6(e);
  return {
    blur: i.blur && !o,
    move: i.shift && !o
  };
}
const pC = (e, i) => i ? Array.from(i.children) : [e];
function fD(e, i, o, a, l, c) {
  const f = Wf(e), h = i.map(a);
  i.forEach((m, p) => {
    f.fades.get(m)?.cancel(), f.fades.set(m, Ol(m.animate(h[p], l)));
  }), f.targets = i, f.frame = o, f.leaving = c;
}
function gC(e, i, o, a, l) {
  const c = Wf(e);
  c.hold?.cancel(), c.hold = void 0, fD(e, i, o, (f) => {
    const { blur: h, move: m } = cD(f, a);
    return [{
      ...l ? uD(h, m ? l.way : null) : lD(f, h, m),
      offset: 0
    }];
  }, {
    duration: a.in.duration,
    easing: a.in.easing,
    fill: "backwards"
  }, !1);
}
function j6(e, i, o, a, l) {
  fD(e, i, o, (c) => {
    const { blur: f, move: h } = cD(c, a), m = h && l ? [-l[0], -l[1]] : null;
    return [lD(c, f, h), uD(f, m)];
  }, {
    duration: a.out.duration,
    easing: a.out.easing,
    fill: "both"
  }, !0);
}
const z6 = (e, i) => Math.max(e, i, 0) + Math.min(e, i, 0);
function V6(e) {
  const i = getComputedStyle(e), o = parseFloat(i.marginBottom) || 0;
  if (parseFloat(i.paddingBottom) > 0 || parseFloat(i.borderBottomWidth) > 0) return o;
  const a = e.getAttribute("style"), l = e.getBoundingClientRect().height;
  e.style.setProperty("transition", "none", "important"), e.style.setProperty("padding-bottom", "1px", "important");
  const c = e.getBoundingClientRect().height;
  e.style.setProperty("padding-bottom", "2px", "important");
  const f = e.getBoundingClientRect().height;
  return e.style.removeProperty("padding-bottom"), getComputedStyle(e).paddingBottom, a === null ? e.removeAttribute("style") : e.setAttribute("style", a), Math.abs(f - c - 1) > 0.25 ? o : z6(o, c - 1 - l);
}
function Fg(e) {
  const i = e.getBoundingClientRect().height, o = Ev(e).height;
  return Math.abs(i - o) < 0.01 ? i : o;
}
const hl = (e) => ({
  height: Fg(e),
  margin: V6(e)
});
function yC(e, i, o, a, l) {
  const c = Wf(e);
  c.height?.cancel(), c.height = void 0, c.follow?.disconnect(), c.follow = void 0;
  const f = hl(i);
  if (!(f.height > 0)) return;
  const h = a.delay ?? 0, m = getComputedStyle(i), p = parseFloat(m.marginBottom) || 0, y = m.boxSizing === "border-box" ? 0 : parseFloat(m.paddingTop) + parseFloat(m.paddingBottom) + parseFloat(m.borderTopWidth) + parseFloat(m.borderBottomWidth), g = m.overflowY === "visible" ? { overflowY: ["clip", "clip"] } : {}, b = (M, R, z) => {
    const k = [`${M.height - y}px`, `${R.height - y}px`], W = Math.abs(M.margin - p) > 0.5 || Math.abs(R.margin - p) > 0.5 ? { marginBottom: [`${M.margin}px`, `${R.margin}px`] } : {}, X = Ol(i.animate({
      minHeight: k,
      maxHeight: k,
      ...W,
      ...g
    }, {
      ...z,
      fill: "backwards"
    }));
    return c.height = X, X;
  }, x = (M, R) => Math.abs(M.height - R.height) <= 0.5 && Math.abs(M.margin - R.margin) <= 0.5;
  let w = f, T = x(o, f) ? null : b(o, f, a), E = h > 0 ? T : null, O = -1 / 0;
  const N = () => {
    if (c.height !== (T ?? void 0)) return L.disconnect();
    if (T && T === E && Number(T.currentTime ?? 0) < h) {
      const $ = T.startTime;
      T.cancel();
      const rt = hl(i);
      x(rt, w) || (w = rt), T = b(o, w, a), T.startTime = $, E = T;
      return;
    }
    let M = w, R = 0, z = 0;
    const k = !!T && T.playState !== "finished";
    if (T && k) {
      z = Number(T.currentTime ?? 0), M = {
        height: Fg(i),
        margin: parseFloat(getComputedStyle(i).marginBottom) || 0
      };
      const $ = Math.min(z, 8);
      T.currentTime = z - $, R = $ > 0 ? (M.height - Fg(i)) / $ : 0, T.cancel();
    }
    const W = hl(i);
    if (x(W, w)) {
      T && k && (T.play(), T.currentTime = z);
      return;
    }
    const X = performance.now();
    if (X - O < 50)
      return c.height = void 0, L.disconnect();
    k || (O = X), w = W;
    const G = nD(l, [M.height - W.height], [R]);
    T = b(M, W, {
      duration: G.duration,
      easing: G.easing
    });
  }, _ = new ResizeObserver(N), V = new MutationObserver((M) => {
    for (const R of M) if (R.target === i)
      for (const z of R.addedNodes) z instanceof Element && _.observe(z);
    N();
  });
  for (const M of i.children) _.observe(M);
  V.observe(i, {
    childList: !0,
    characterData: !0,
    subtree: !0
  });
  const A = setTimeout(() => L.disconnect(), h + a.duration + Yi(l).duration), L = { disconnect() {
    clearTimeout(A), _.disconnect(), V.disconnect();
  } };
  c.follow = L;
}
const B6 = (e, i) => [...e.panels].find(([o, a]) => o !== i && a.selected)?.[1].element ?? null;
function U6(e, i) {
  const o = Ao.get(e);
  if (o && !o.frame && [...o.fades.values()].some(Hg)) return null;
  const a = Gg(e);
  if (!a) return null;
  const l = i ? Gg(i) : null;
  return l && Cf(l) === Cf(a) ? a : null;
}
const P6 = (e) => e.getClientRects().length > 0;
function k6(e, { transition: i, exitTransition: o, heightTransition: a } = {}) {
  const l = S.useRef(null), [c] = S.useState(() => ({})), [f, h] = S.useState(e ? "open" : "closed"), [m, p] = S.useState(!1);
  e && f !== "open" && h("open"), !e && f === "open" && h(m ? "closed" : "leaving"), !e && m && p(!1);
  const y = Ji(), g = Ze(i ?? Kt.transition.panelIn), b = Ze(o ?? Kt.transition.panelOut), x = Ze(i?.height ?? a ?? i ?? Kt.transition.panelHeight), w = Ze(Kt.transition.fade), T = Ze(Kt.spring.morph), E = {
    in: Yi(y ? w : g),
    out: Yi(b),
    height: Yi(x),
    follow: T,
    blur: !0,
    glide: !y,
    shift: !y
  }, O = S.useRef(E);
  S.useLayoutEffect(() => {
    O.current = E;
  });
  const N = S.useRef(null);
  return S.useLayoutEffect(() => {
    const _ = l.current, V = _?.parentElement;
    if (!_ || !V) return;
    const A = uC(V);
    return A.panels.set(c, {
      element: _,
      selected: e
    }), () => {
      A.panels.delete(c);
    };
  }), S.useLayoutEffect(() => {
    const _ = l.current, V = _?.parentElement;
    if (!e || !_ || !V) return;
    const A = uC(V);
    if (N.current = A, m) {
      const X = () => p(!1);
      return A.current ? A.waiting.add(X) : X(), () => {
        A.waiting.delete(X);
      };
    }
    if (A.current && A.current !== c) {
      p(!0);
      return;
    }
    const L = O.current;
    if (A.current === c) {
      const X = Ao.get(_);
      X?.leaving && gC(_, X.targets, X.frame, L, null);
      return;
    }
    A.current = c;
    const M = hC(V, A.last, _);
    A.last = _;
    const R = A.shown && A.painted;
    A.shown = !0;
    const z = A.frame;
    if (A.frame = null, !R || typeof _.animate != "function") return;
    const k = z ? Gg(_) : null, W = z && k && Cf(k) === z.look ? k : null;
    gC(_, pC(_, W), W, L, { way: M }), L.glide && (W && z ? yC(_, W, z.extent, L.height, L.follow) : A.height !== void 0 && yC(_, _, A.height, L.height, L.follow));
  }, [
    e,
    m,
    c
  ]), S.useLayoutEffect(() => {
    const _ = l.current;
    if (f !== "leaving") return;
    const V = N.current;
    let A = !1;
    const L = () => {
      h("closed"), V && cC(V, c);
    };
    if (!_ || !V || V.current !== c || !V.painted || !P6(_) || typeof _.animate != "function") {
      _ && vp(_), V?.current === c && (V.height = void 0, V.frame = null), L();
      return;
    }
    const M = O.current, R = Wf(_);
    R.hold?.cancel();
    const z = Ol(_.animate({ [O6]: ["1", "1"] }, { duration: M.out.duration }));
    return R.hold = z, queueMicrotask(() => {
      if (A) return;
      const k = B6(V, c), W = U6(_, k), X = _.parentElement ? hC(_.parentElement, _, k) : null;
      j6(_, pC(_, W), W, M, X);
    }), z.finished.then(() => {
      if (A) return;
      const k = Ao.get(_)?.frame ?? null;
      V.height = hl(_), V.frame = k ? {
        look: Cf(k),
        extent: hl(k)
      } : null, wl.flushSync(L), vp(_);
    }, () => {
    }), () => {
      A = !0;
    };
  }, [f, c]), S.useLayoutEffect(() => () => {
    const _ = N.current;
    _ && cC(_, c), l.current && vp(l.current);
  }, [c]), {
    ref: l,
    waiting: e && m,
    leaving: f === "leaving"
  };
}
var bp = /* @__PURE__ */ $y({
  Content: () => Kg,
  List: () => Yg,
  Root: () => qg,
  Tabs: () => qg,
  TabsContent: () => Kg,
  TabsList: () => Yg,
  TabsTrigger: () => Xg,
  Trigger: () => Xg,
  createTabsScope: () => G6
});
const [H6, I6] = $f("Tabs.Root");
function qg({ value: e, defaultValue: i, onValueChange: o, ...a }) {
  const l = e !== void 0, [c, f] = S.useState(i), h = l ? e : c, m = (p) => {
    l || f(p), o?.(p);
  };
  return /* @__PURE__ */ D.jsx(H6, {
    value: { value: h },
    children: /* @__PURE__ */ D.jsx(js, { children: /* @__PURE__ */ D.jsx(ZU, {
      ...a,
      value: h ?? "",
      onValueChange: m
    }) })
  });
}
function Yg({ ref: e, transition: i, children: o, ...a }) {
  const [l, c] = S.useState(null), { indicator: f, listProps: h } = D6(l, {
    transition: i,
    enabled: !a.asChild
  });
  return /* @__PURE__ */ D.jsx($U, {
    ...a,
    ...h,
    ref: (m) => {
      if (c(m), typeof e == "function") return e(m);
      e && (e.current = m);
    },
    children: a.asChild ? o : /* @__PURE__ */ D.jsxs(D.Fragment, { children: [f, o] })
  });
}
function Xg(e) {
  return /* @__PURE__ */ D.jsx(WU, {
    [Ls]: "",
    ...e
  });
}
function Kg({ ref: e, forceMount: i, hidden: o, inert: a, transition: l, exitTransition: c, ...f }) {
  const { value: h } = I6(), m = h === f.value, { ref: p, waiting: y, leaving: g } = k6(m, {
    transition: l,
    exitTransition: c
  });
  return /* @__PURE__ */ D.jsx(e6, {
    ...f,
    ref: (b) => {
      if (p.current = b, typeof e == "function") return e(b);
      e && (e.current = b);
    },
    forceMount: i || g ? !0 : void 0,
    hidden: o || y || !m && !g || void 0,
    inert: a || g || void 0
  });
}
const G6 = XU;
qg.displayName = "Tabs";
Yg.displayName = "TabsList";
Xg.displayName = "TabsTrigger";
Kg.displayName = "TabsContent";
function F6(e, i = {}) {
  const { inView: o, inViewOnce: a = !1, inViewMargin: l = "0px" } = i, c = S.useRef(null);
  S.useImperativeHandle(e, () => c.current);
  const f = Gf(c, {
    once: a,
    margin: l
  });
  return {
    ref: c,
    isInView: !o || f
  };
}
const q6 = {
  position: "absolute",
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  borderWidth: 0
}, Y6 = {
  stiffness: 200,
  damping: 20,
  mass: 0.4
}, X6 = {
  ...Kt.spring.number,
  restDelta: 1e-3,
  restSpeed: 0.01
};
function vC(e, i) {
  return Math.floor(Math.abs(e) / i).toString().length;
}
function bC({ units: e, place: i, reduce: o, transition: a }) {
  const l = S.useCallback((m) => Math.floor(Math.abs(m) / i) % 10, [i]), [c] = S.useState(() => l(e.getPrevious() ?? e.get())), f = Yy(c, a), h = S.useCallback((m) => {
    const p = l(m);
    o ? f.jump(p) : f.set(p);
  }, [
    l,
    o,
    f
  ]);
  return ag(e, "change", h), S.useEffect(() => h(e.get()), [h, e]), /* @__PURE__ */ D.jsxs("span", {
    "aria-hidden": "true",
    "data-slot": "sliding-number-roller",
    style: {
      position: "relative",
      display: "inline-block",
      width: "1ch",
      overflowX: "visible",
      overflowY: "clip",
      lineHeight: 1,
      fontVariantNumeric: "tabular-nums"
    },
    children: [/* @__PURE__ */ D.jsx("span", {
      style: { visibility: "hidden" },
      children: "0"
    }), Array.from({ length: 10 }, (m, p) => /* @__PURE__ */ D.jsx(K6, {
      position: f,
      number: p
    }, p))]
  });
}
function K6({ position: e, number: i }) {
  const o = aM(e, (a) => {
    const l = (a % 10 + 10) % 10;
    let c = (10 + i - l) % 10;
    return c > 5 && (c -= 10), `translateY(${c * 100}%)`;
  });
  return /* @__PURE__ */ D.jsx(yn.span, {
    "data-slot": "sliding-number-display",
    style: {
      transform: o,
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    },
    children: i
  });
}
function SC(e) {
  return /* @__PURE__ */ D.jsx(js, {
    remount: !0,
    children: /* @__PURE__ */ D.jsx(Z6, { ...e })
  });
}
function Z6({ ref: e, number: i, fromNumber: o, onNumberChange: a, inView: l = !1, inViewMargin: c = "0px", inViewOnce: f = !0, padStart: h = !1, decimalSeparator: m = ".", decimalPlaces: p = 0, thousandSeparator: y, transition: g, delay: b = 0, initiallyStable: x = !1, style: w, ...T }) {
  const { ref: E, isInView: O } = F6(e, {
    inView: l,
    inViewOnce: f,
    inViewMargin: c
  }), N = Ji(), _ = Ze(Y6), V = g ?? _, A = Ze(X6), L = S.useRef(A);
  S.useEffect(() => {
    L.current = A;
  });
  const M = o !== void 0, R = p, z = Math.pow(10, R), k = (Y) => Math.round(Y * z), W = x ? i : o ?? 0, X = Cl(W), G = Cl(k(W)), [$, rt] = S.useState(() => ({
    intLength: vC(k(W), z),
    negative: k(W) < 0
  }));
  ag(X, "change", (Y) => G.set(k(Y))), ag(G, "change", (Y) => {
    const ut = {
      intLength: vC(Y, z),
      negative: Y < 0
    };
    rt((Et) => Et.intLength === ut.intLength && Et.negative === ut.negative ? Et : ut), a?.(Y / z);
  }), S.useEffect(() => {
    G.set(Math.round(X.get() * z));
  }, [
    z,
    G,
    X
  ]), S.useEffect(() => {
    if (!O) {
      !M && !x && X.jump(0);
      return;
    }
    const Y = setTimeout(() => {
      M && !N ? xV(X, i, L.current) : X.jump(i);
    }, N ? 0 : b);
    return () => clearTimeout(Y);
  }, [
    O,
    M,
    x,
    i,
    X,
    b,
    N
  ]), S.useEffect(() => () => X.stop(), [X]);
  const J = h ? Math.max(Math.floor(Math.abs(i)).toString().length, $.intLength) : $.intLength, et = Array.from({ length: J }, (Y, ut) => Math.pow(10, J - ut - 1) * z), tt = Array.from({ length: R }, (Y, ut) => Math.pow(10, R - ut - 1)), ct = {
    units: G,
    reduce: N,
    transition: V
  };
  return /* @__PURE__ */ D.jsxs(yn.span, {
    ref: E,
    "data-slot": "sliding-number",
    style: {
      display: "inline-flex",
      alignItems: "center",
      ...w
    },
    ...T,
    children: [
      /* @__PURE__ */ D.jsx("span", {
        className: "sr-only",
        style: q6,
        children: Q6(i, {
          decimals: R,
          decimalSeparator: m,
          thousandSeparator: y,
          padLength: h ? J : 0
        })
      }),
      $.negative && /* @__PURE__ */ D.jsx("span", {
        "aria-hidden": "true",
        style: { marginRight: "0.25rem" },
        children: "-"
      }),
      et.map((Y, ut) => {
        const Et = et.length - ut - 1, Rt = y !== void 0 && Et > 0 && Et % 3 === 0;
        return /* @__PURE__ */ D.jsxs(S.Fragment, { children: [/* @__PURE__ */ D.jsx(bC, {
          place: Y,
          ...ct
        }), Rt && /* @__PURE__ */ D.jsx("span", {
          "aria-hidden": "true",
          children: y
        })] }, `int-${Y}`);
      }),
      R > 0 && /* @__PURE__ */ D.jsxs(D.Fragment, { children: [/* @__PURE__ */ D.jsx("span", {
        "aria-hidden": "true",
        children: m
      }), tt.map((Y) => /* @__PURE__ */ D.jsx(bC, {
        place: Y,
        ...ct
      }, `dec-${Y}`))] })
    ]
  });
}
function Q6(e, { decimals: i, decimalSeparator: o, thousandSeparator: a, padLength: l }) {
  const c = Math.abs(e).toFixed(i), f = e < 0 && Number(c) !== 0 ? "-" : "", [h = "0", m] = c.split(".");
  let p = h.padStart(l, "0");
  return a !== void 0 && (p = p.replace(/\B(?=(\d{3})+(?!\d))/g, a)), m ? `${f}${p}${o}${m}` : `${f}${p}`;
}
function $6(e) {
  const { value: i, defaultValue: o, onChange: a } = e, l = i !== void 0, [c, f] = S.useState(o);
  return [l ? i : c, S.useCallback((h, ...m) => {
    l || f(h), a?.(h, ...m);
  }, [l, a])];
}
const J6 = Kt.transition.swap, Oa = {
  opacity: 0,
  scale: Kt.scale.icon,
  filter: Kt.blur.icon
}, Sp = {
  opacity: 1,
  scale: 1,
  filter: "blur(0px)"
};
function W6({ swapKey: e, children: i, instant: o = !1, rotate: a, transition: l, style: c, ...f }) {
  const h = Ji(), m = Ze(a ? Kt.transition.spin : J6), p = h || !a ? void 0 : a, y = h ? {
    opacity: 0,
    filter: Oa.filter
  } : p ? {
    ...Oa,
    rotate: -p
  } : Oa, g = h ? {
    opacity: 0,
    filter: Oa.filter
  } : p ? {
    ...Oa,
    rotate: p
  } : Oa, b = h ? {
    opacity: 1,
    filter: Sp.filter
  } : p ? {
    ...Sp,
    rotate: 0
  } : Sp;
  return /* @__PURE__ */ D.jsx("span", {
    style: {
      position: "relative",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      ...c
    },
    ...f,
    children: /* @__PURE__ */ D.jsx(qc, {
      mode: "popLayout",
      initial: !1,
      children: /* @__PURE__ */ D.jsx(yn.span, {
        "data-icon": e,
        "aria-hidden": "true",
        initial: o ? !1 : y,
        animate: b,
        exit: o ? void 0 : g,
        transition: l ?? m,
        style: { display: "inline-flex" },
        children: i
      }, e)
    })
  });
}
function tP(...e) {
  return (i) => {
    e.forEach((o) => {
      o && (typeof o == "function" ? o(i) : o.current = i);
    });
  };
}
function eP(e, i) {
  const o = {
    ...e,
    ...i
  };
  for (const a in i) {
    const l = i[a], c = e[a];
    /^on[A-Z]/.test(a) && typeof l == "function" && typeof c == "function" && (o[a] = (...f) => {
      c(...f), l(...f);
    });
  }
  return (e.className || i.className) && (o.className = [e.className, i.className].filter(Boolean).join(" ")), (e.style || i.style) && (o.style = {
    ...e.style,
    ...i.style
  }), o;
}
function dD({ children: e, ref: i, ...o }) {
  const a = S.isValidElement(e) ? e : null, l = a?.type, c = typeof l == "object" && l !== null && TV(l), f = S.useMemo(() => l === void 0 ? null : c ? l : yn.create(l), [c, l]);
  if (!a || !f) return null;
  const { ref: h, ...m } = a.props, p = eP(m, o);
  return /* @__PURE__ */ D.jsx(f, {
    ...p,
    ref: tP(h, i)
  });
}
const nP = Kt.spring.press, iP = Kt.scale.press;
function hD(e) {
  return /* @__PURE__ */ D.jsx(js, { children: /* @__PURE__ */ D.jsx(sP, { ...e }) });
}
function sP({ hoverScale: e = 1, tapScale: i = iP, asChild: o = !1, transition: a, ...l }) {
  const c = Ji(), f = Ze(nP), h = o ? dD : yn.button;
  return /* @__PURE__ */ D.jsx(h, {
    "data-slot": "button",
    initial: c ? void 0 : { transform: "scale(1)" },
    whileTap: c ? void 0 : { transform: `scale(${i})` },
    whileHover: c || e === 1 ? void 0 : { transform: `scale(${e})` },
    transition: a ?? f,
    ...l
  });
}
const [oP, aP] = $f("CopyButtonContext");
function Zg({ content: e, copied: i, defaultCopied: o = !1, onCopiedChange: a, delay: l = 3e3, onClick: c, ...f }) {
  const [h, m] = $6({
    value: i,
    defaultValue: o,
    onChange: a
  }), p = S.useRef(void 0);
  S.useEffect(() => () => clearTimeout(p.current), []);
  const y = S.useCallback((g) => {
    c?.(g), !(g.defaultPrevented || i || !e) && Promise.resolve().then(() => navigator.clipboard.writeText(e)).then(() => {
      m(!0, e), clearTimeout(p.current), p.current = setTimeout(() => m(!1), l);
    }).catch((b) => {
      console.error("Animate UI CopyButton: could not copy", b);
    });
  }, [
    c,
    i,
    e,
    m,
    l
  ]);
  return /* @__PURE__ */ D.jsx(oP, {
    value: { copied: h },
    children: /* @__PURE__ */ D.jsx(hD, {
      "data-slot": "copy-button",
      "data-copied": h ? "" : void 0,
      onClick: y,
      ...f
    })
  });
}
function Qg({ icon: e, copiedIcon: i, ...o }) {
  const { copied: a } = aP();
  return /* @__PURE__ */ D.jsx(W6, {
    "data-slot": "copy-button-icon",
    swapKey: a ? "copied" : "copy",
    ...o,
    children: a ? i : e
  });
}
function Rc(e, i) {
  return i === "es" ? e.nameEs : e.nameEn;
}
function xC(e, i, o) {
  const a = e.toLocaleString("en-US"), l = i.toLocaleString("en-US");
  return o === "es" ? `${a} ${e === 1 ? "periódico" : "periódicos"} · ${l} ${i === 1 ? "artículo" : "artículos"}` : `${a} ${e === 1 ? "newspaper" : "newspapers"} · ${l} ${i === 1 ? "article" : "articles"}`;
}
const rP = {
  en: {
    h1: "Newspapers",
    intro: "Every newspaper in the collection, gathered under the place it was published, state by state and city by city: follow any paper to everything it printed here.",
    kpiJurisdictions: "Jurisdictions",
    kpiNewspapers: "Newspapers",
    kpiArticles: "Articles",
    filterPlaceholder: "Filter states, cities, or titles...",
    sortLabel: "Sort",
    sortArticles: "Coverage",
    sortPapers: "Titles",
    sortAlpha: "A-Z",
    jurisdictionsUnit: (e) => e === 1 ? "jurisdiction" : "jurisdictions",
    papersUnit: (e) => e === 1 ? "newspaper" : "newspapers",
    articlesWord: (e) => e === 1 ? "article" : "articles",
    clearFilter: "Clear",
    noResultsTitle: "No matching jurisdictions or newspapers",
    noResultsBody: "Try another state, city, or title such as Evening Star, Frederick Douglass, or San Juan.",
    drawerByCity: "By city",
    drawerAlpha: "A-Z",
    drawerFilterPlaceholder: "Filter papers in this jurisdiction...",
    drawerCopyLink: "Copy link",
    matchingPapers: (e) => e === 1 ? "1 matching paper" : `${e} matching papers`,
    citiesCount: (e) => e === 1 ? "1 city" : `${e} cities`,
    shareOfArchive: (e) => e < 0.1 ? "<0.1% of archive" : `${e.toFixed(1)}% of archive`
  },
  es: {
    h1: "Periódicos",
    intro: "Cada periódico de la colección, reunido bajo el lugar donde se publicaba, estado por estado y ciudad por ciudad: siga cualquier periódico hasta todo lo que imprimió aquí.",
    kpiJurisdictions: "Jurisdicciones",
    kpiNewspapers: "Periódicos",
    kpiArticles: "Artículos",
    filterPlaceholder: "Filtrar estados, ciudades o títulos...",
    sortLabel: "Orden",
    sortArticles: "Cobertura",
    sortPapers: "Títulos",
    sortAlpha: "A-Z",
    jurisdictionsUnit: (e) => e === 1 ? "jurisdicción" : "jurisdicciones",
    papersUnit: (e) => e === 1 ? "periódico" : "periódicos",
    articlesWord: (e) => e === 1 ? "artículo" : "artículos",
    clearFilter: "Limpiar",
    noResultsTitle: "No hay jurisdicciones ni periódicos coincidentes",
    noResultsBody: "Pruebe con otro estado, ciudad o título como Evening Star, Diario Las Américas o San Juan.",
    drawerByCity: "Por ciudad",
    drawerAlpha: "A-Z",
    drawerFilterPlaceholder: "Filtrar periódicos en esta jurisdicción...",
    drawerCopyLink: "Copiar enlace",
    matchingPapers: (e) => e === 1 ? "1 periódico coincidente" : `${e} periódicos coincidentes`,
    citiesCount: (e) => e === 1 ? "1 ciudad" : `${e} ciudades`,
    shareOfArchive: (e) => e < 0.1 ? "<0.1% del archivo" : `${e.toFixed(1)}% del archivo`
  }
};
function mD(e) {
  var i, o, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var l = e.length;
    for (i = 0; i < l; i++) e[i] && (o = mD(e[i])) && (a && (a += " "), a += o);
  } else for (o in e) e[o] && (a && (a += " "), a += o);
  return a;
}
function lP() {
  for (var e, i, o = 0, a = "", l = arguments.length; o < l; o++) (e = arguments[o]) && (i = mD(e)) && (a && (a += " "), a += i);
  return a;
}
const uP = (e, i) => {
  const o = new Array(e.length + i.length);
  for (let a = 0; a < e.length; a++)
    o[a] = e[a];
  for (let a = 0; a < i.length; a++)
    o[e.length + a] = i[a];
  return o;
}, cP = (e, i) => ({
  classGroupId: e,
  validator: i
}), pD = (e = /* @__PURE__ */ new Map(), i = null, o) => ({
  nextPart: e,
  validators: i,
  classGroupId: o
}), wf = "-", TC = [], fP = "arbitrary..", dP = (e) => {
  const i = mP(e), {
    conflictingClassGroups: o,
    conflictingClassGroupModifiers: a
  } = e;
  return {
    getClassGroupId: (f) => {
      if (f.startsWith("[") && f.endsWith("]"))
        return hP(f);
      const h = f.split(wf), m = h[0] === "" && h.length > 1 ? 1 : 0;
      return gD(h, m, i);
    },
    getConflictingClassGroupIds: (f, h) => {
      if (h) {
        const m = a[f], p = o[f];
        return m ? p ? uP(p, m) : m : p || TC;
      }
      return o[f] || TC;
    }
  };
}, gD = (e, i, o) => {
  if (e.length - i === 0)
    return o.classGroupId;
  const l = e[i], c = o.nextPart.get(l);
  if (c) {
    const p = gD(e, i + 1, c);
    if (p) return p;
  }
  const f = o.validators;
  if (f === null)
    return;
  const h = i === 0 ? e.join(wf) : e.slice(i).join(wf), m = f.length;
  for (let p = 0; p < m; p++) {
    const y = f[p];
    if (y.validator(h))
      return y.classGroupId;
  }
}, hP = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const i = e.slice(1, -1), o = i.indexOf(":"), a = i.slice(0, o);
  return a ? fP + a : void 0;
})(), mP = (e) => {
  const {
    theme: i,
    classGroups: o
  } = e;
  return pP(o, i);
}, pP = (e, i) => {
  const o = pD();
  for (const a in e) {
    const l = e[a];
    Cv(l, o, a, i);
  }
  return o;
}, Cv = (e, i, o, a) => {
  const l = e.length;
  for (let c = 0; c < l; c++) {
    const f = e[c];
    gP(f, i, o, a);
  }
}, gP = (e, i, o, a) => {
  if (typeof e == "string") {
    yP(e, i, o);
    return;
  }
  if (typeof e == "function") {
    vP(e, i, o, a);
    return;
  }
  bP(e, i, o, a);
}, yP = (e, i, o) => {
  const a = e === "" ? i : yD(i, e);
  a.classGroupId = o;
}, vP = (e, i, o, a) => {
  if (SP(e)) {
    Cv(e(a), i, o, a);
    return;
  }
  i.validators === null && (i.validators = []), i.validators.push(cP(o, e));
}, bP = (e, i, o, a) => {
  const l = Object.entries(e), c = l.length;
  for (let f = 0; f < c; f++) {
    const [h, m] = l[f];
    Cv(m, yD(i, h), o, a);
  }
}, yD = (e, i) => {
  let o = e;
  const a = i.split(wf), l = a.length;
  for (let c = 0; c < l; c++) {
    const f = a[c];
    let h = o.nextPart.get(f);
    h || (h = pD(), o.nextPart.set(f, h)), o = h;
  }
  return o;
}, SP = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, xP = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let i = 0, o = /* @__PURE__ */ Object.create(null), a = /* @__PURE__ */ Object.create(null);
  const l = (c, f) => {
    o[c] = f, i++, i > e && (i = 0, a = o, o = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(c) {
      let f = o[c];
      if (f !== void 0)
        return f;
      if ((f = a[c]) !== void 0)
        return l(c, f), f;
    },
    set(c, f) {
      c in o ? o[c] = f : l(c, f);
    }
  };
}, il = "!", EC = ":", TP = [], CC = (e, i, o, a, l) => ({
  modifiers: e,
  hasImportantModifier: i,
  baseClassName: o,
  maybePostfixModifierPosition: a,
  isExternal: l
}), EP = (e) => {
  const {
    prefix: i,
    experimentalParseClassName: o
  } = e;
  let a = (l) => {
    const c = [];
    let f = 0, h = 0, m = 0, p;
    const y = l.length;
    for (let E = 0; E < y; E++) {
      const O = l[E];
      if (f === 0 && h === 0) {
        if (O === EC) {
          c.push(l.slice(m, E)), m = E + 1;
          continue;
        }
        if (O === "/") {
          p = E;
          continue;
        }
      }
      if (O === "[") f++;
      else if (O === "]") f--;
      else if (O === "(") h++;
      else if (O === ")") h--;
      else if (O === "\\") E++;
      else if (O === '"' || O === "'")
        for (; ++E < y; ) {
          const N = l[E];
          if (N === "\\") E++;
          else if (N === O) break;
        }
    }
    const g = c.length === 0 ? l : l.slice(m);
    let b = g, x = !1;
    g.endsWith(il) ? (b = g.slice(0, -1), x = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      g.startsWith(il) && (b = g.slice(1), x = !0)
    );
    const w = x && g.startsWith(il) ? il.length : 0, T = p && p > m ? p - m - w : void 0;
    return CC(c, x, b, T);
  };
  if (i) {
    const l = i + EC, c = a;
    a = (f) => f.startsWith(l) ? c(f.slice(l.length)) : CC(TP, !1, f, void 0, !0);
  }
  if (o) {
    const l = a;
    a = (c) => o({
      className: c,
      parseClassName: l
    });
  }
  return a;
}, CP = (e) => {
  const i = /* @__PURE__ */ new Map();
  return e.orderSensitiveModifiers.forEach((o, a) => {
    i.set(o, 1e6 + a);
  }), (o) => {
    const a = [];
    let l = [];
    for (let c = 0; c < o.length; c++) {
      const f = o[c], h = f[0] === "[", m = i.has(f);
      h || m ? (l.length > 0 && (l.sort(), a.push(...l), l = []), a.push(f)) : l.push(f);
    }
    return l.length > 0 && (l.sort(), a.push(...l)), a;
  };
}, wP = (e) => ({
  cache: xP(e.cacheSize),
  parseClassName: EP(e),
  sortModifiers: CP(e),
  postfixLookupClassGroupIds: AP(e),
  ...dP(e)
}), AP = (e) => {
  const i = /* @__PURE__ */ Object.create(null), o = e.postfixLookupClassGroups;
  if (o)
    for (let a = 0; a < o.length; a++)
      i[o[a]] = !0;
  return i;
}, MP = /\s+/, RP = (e, i) => {
  const {
    parseClassName: o,
    getClassGroupId: a,
    getConflictingClassGroupIds: l,
    sortModifiers: c,
    postfixLookupClassGroupIds: f
  } = i, h = [], m = e.trim().split(MP);
  let p = "";
  for (let y = m.length - 1; y >= 0; y -= 1) {
    const g = m[y], {
      isExternal: b,
      modifiers: x,
      hasImportantModifier: w,
      baseClassName: T,
      maybePostfixModifierPosition: E
    } = o(g);
    if (b) {
      p = g + (p.length > 0 ? " " + p : p);
      continue;
    }
    let O = !!E, N;
    if (O) {
      const M = T.substring(0, E);
      N = a(M);
      const R = N && f[N] ? a(T) : void 0;
      R && R !== N && (N = R, O = !1);
    } else
      N = a(T);
    if (!N) {
      if (!O) {
        p = g + (p.length > 0 ? " " + p : p);
        continue;
      }
      if (N = a(T), !N) {
        p = g + (p.length > 0 ? " " + p : p);
        continue;
      }
      O = !1;
    }
    const _ = x.length === 0 ? "" : x.length === 1 ? x[0] : c(x).join(":"), V = w ? _ + il : _, A = V + N;
    if (h.indexOf(A) > -1)
      continue;
    h.push(A);
    const L = l(N, O);
    for (let M = 0; M < L.length; ++M) {
      const R = L[M];
      h.push(V + R);
    }
    p = g + (p.length > 0 ? " " + p : p);
  }
  return p;
}, DP = (...e) => {
  let i = 0, o, a, l = "";
  for (; i < e.length; )
    (o = e[i++]) && (a = vD(o)) && (l && (l += " "), l += a);
  return l;
}, vD = (e) => {
  if (typeof e == "string")
    return e;
  let i, o = "";
  for (let a = 0; a < e.length; a++)
    e[a] && (i = vD(e[a])) && (o && (o += " "), o += i);
  return o;
}, OP = (e, ...i) => {
  let o, a, l, c;
  const f = (m) => {
    const p = i.reduce((y, g) => g(y), e());
    return o = wP(p), a = o.cache.get, l = o.cache.set, c = h, h(m);
  }, h = (m) => {
    const p = a(m);
    if (p)
      return p;
    const y = RP(m, o);
    return l(m, y), y;
  };
  return c = f, (...m) => c(DP(...m));
}, NP = [], Ne = (e) => {
  const i = (o) => o[e] || NP;
  return i.isThemeGetter = !0, i.themeKey = e, i;
}, bD = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, SD = /^\((?:(\w[\w-]*):)?(.+)\)$/i, _P = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, LP = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, jP = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, zP = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, xD = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, VP = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, BP = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, UP = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Ds = (e) => _P.test(e), jt = (e) => !!e && !Number.isNaN(Number(e)), gi = (e) => !!e && Number.isInteger(Number(e)), xp = (e) => e.endsWith("%") && jt(e.slice(0, -1)), Ii = (e) => LP.test(e), TD = () => !0, PP = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  (jP.test(e) || zP.test(e)) && !xD.test(e)
), kP = (e) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  VP.test(e) && !xD.test(e)
), wv = () => !1, HP = (e) => BP.test(e), IP = (e) => UP.test(e), GP = (e) => !ht(e) && !mt(e), FP = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), qP = (e) => ts(e, wD, wv), ht = (e) => bD.test(e), fo = (e) => ts(e, AD, PP), YP = (e) => ts(e, MD, kP), XP = (e) => ts(e, i8, jt), KP = (e) => ts(e, DD, TD), ZP = (e) => ts(e, RD, wv), QP = (e) => ts(e, ED, wv), $P = (e) => ts(e, CD, IP), Dc = (e) => ts(e, OD, HP), mt = (e) => SD.test(e), Na = (e) => Hs(e, AD), JP = (e) => Hs(e, MD, !0), WP = (e) => Hs(e, RD), wC = (e) => Hs(e, ED), t8 = (e) => Hs(e, wD), e8 = (e) => Hs(e, CD), Oc = (e) => Hs(e, OD, !0), n8 = (e) => Hs(e, DD, !0), ts = (e, i, o) => {
  const a = bD.exec(e);
  return a ? a[1] ? i(a[1]) : o(a[2]) : !1;
}, Hs = (e, i, o = !1) => {
  const a = SD.exec(e);
  return a ? a[1] ? i(a[1]) : o : !1;
}, ED = (e) => e === "position" || e === "percentage", CD = (e) => e === "image" || e === "url", wD = (e) => e === "length" || e === "size" || e === "bg-size", AD = (e) => e === "length", MD = (e) => e !== "color", i8 = (e) => e === "number", RD = (e) => e === "family-name", DD = (e) => e === "number" || e === "weight", OD = (e) => e === "shadow", s8 = () => {
  const e = Ne("color"), i = Ne("font"), o = Ne("text"), a = Ne("font-weight"), l = Ne("tracking"), c = Ne("leading"), f = Ne("breakpoint"), h = Ne("container"), m = Ne("spacing"), p = Ne("radius"), y = Ne("shadow"), g = Ne("inset-shadow"), b = Ne("text-shadow"), x = Ne("drop-shadow"), w = Ne("blur"), T = Ne("perspective"), E = Ne("aspect"), O = Ne("ease"), N = Ne("animate"), _ = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], V = () => [
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "top-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-top",
    "top-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-top",
    "bottom-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-bottom",
    "bottom-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-bottom"
  ], A = () => [...V(), mt, ht], L = () => ["auto", "hidden", "clip", "visible", "scroll"], M = () => ["auto", "contain", "none"], R = () => [mt, ht, m], z = () => [Ds, "full", "auto", ...R()], k = () => [gi, "none", "subgrid", mt, ht], W = () => ["auto", {
    span: ["full", gi, mt, ht]
  }, gi, mt, ht], X = () => [gi, "auto", mt, ht], G = () => ["auto", "min", "max", "fr", jt, mt, ht], $ = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], rt = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], J = () => ["auto", ...R()], et = () => [Ds, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...R()], tt = () => [h, Ds, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...R()], ct = () => [Ds, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...R()], Y = () => [e, mt, ht], ut = () => [...V(), wC, QP, {
    position: [mt, ht]
  }], Et = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], Rt = () => ["auto", "cover", "contain", t8, qP, {
    size: [mt, ht]
  }], B = () => [xp, Na, fo], Q = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    p,
    mt,
    ht
  ], Z = () => ["", jt, Na, fo], nt = () => ["solid", "dashed", "dotted", "double"], lt = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], at = () => [jt, xp, JP, YP], gt = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    w,
    mt,
    ht
  ], ot = () => ["none", jt, mt, ht], dt = () => ["none", jt, mt, ht], Vt = () => [jt, mt, ht], Dt = () => [Ds, "full", ...R()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [Ii],
      breakpoint: [Ii],
      color: [TD],
      container: [Ii],
      "drop-shadow": [Ii],
      ease: ["in", "out", "in-out"],
      font: [GP],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [Ii],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [Ii],
      shadow: [Ii],
      spacing: ["px", jt],
      text: [Ii],
      "text-shadow": [Ii],
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
    },
    classGroups: {
      // --------------
      // --- Layout ---
      // --------------
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", Ds, ht, mt, E]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Container Type
       * @see https://tailwindcss.com/docs/responsive-design#container-queries
       */
      "container-type": [{
        "@container": ["", "normal", "size", mt, ht]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [FP],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [jt, "auto", ht, mt, h]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": _()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": _()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      sr: ["sr-only"],
      /**
       * Not Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      "not-sr": ["not-sr-only"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Contain
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      contain: [{
        contain: ["none", "content", "strict", mt, ht]
      }],
      /**
       * Contain Size
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-size": [{
        contain: ["size", "inline-size"]
      }],
      /**
       * Contain Layout
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-layout": ["contain-layout"],
      /**
       * Contain Paint
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-paint": ["contain-paint"],
      /**
       * Contain Style
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-style": ["contain-style"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: A()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: L()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": L()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": L()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: M()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": M()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": M()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Inset
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: z()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": z()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": z()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": z(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: z()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": z(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: z()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": z()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": z()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: z()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: z()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: z()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: z()
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: [gi, "auto", mt, ht]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [Ds, "full", "auto", h, ...R()]
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["nowrap", "wrap", "wrap-reverse"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: [jt, Ds, "auto", "initial", "none", mt, ht]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", jt, mt, ht]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", jt, mt, ht]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [gi, "first", "last", "none", mt, ht]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": k()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: W()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": X()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": X()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": k()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: W()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": X()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": X()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": G()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": G()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: R()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": R()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": R()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...$(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...rt(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...rt()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...$()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...rt(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...rt(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": $()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...rt(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...rt()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: R()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: R()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: R()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: R()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: R()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: R()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: R()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: R()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: R()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: R()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: R()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: J()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: J()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: J()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: J()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: J()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: J()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: J()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: J()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: J()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: J()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: J()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": R()
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y": [{
        "space-y": R()
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y-reverse": ["space-y-reverse"],
      // --------------
      // --- Sizing ---
      // --------------
      /**
       * Size
       * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
       */
      size: [{
        size: et()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/inline-size
       */
      "inline-size": [{
        inline: ["auto", ...tt()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...tt()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...tt()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/block-size
       */
      "block-size": [{
        block: ["auto", ...ct()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-block-size
       */
      "min-block-size": [{
        "min-block": ["auto", ...ct()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-block-size
       */
      "max-block-size": [{
        "max-block": ["none", ...ct()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [h, "screen", ...et()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          h,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...et()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          h,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [f]
          },
          ...et()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...et()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...et()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...et()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", o, Na, fo]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: [a, n8, KP]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", xp, mt, ht]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [WP, ZP, i]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [mt, ht]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: [l, mt, ht]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [jt, "none", mt, ht]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          c,
          ...R()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", mt, ht]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["disc", "decimal", "none", mt, ht]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://v3.tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: Y()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: Y()
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...nt(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [jt, "from-font", "auto", Na, wC, fo]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: Y()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [jt, "auto", mt, ht]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["text-ellipsis", "text-clip"],
      /**
       * Truncate
       * @see https://tailwindcss.com/docs/text-overflow
       */
      truncate: ["truncate"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: R()
      }],
      /**
       * Tab Size
       * @see https://tailwindcss.com/docs/tab-size
       */
      "tab-size": [{
        tab: [gi, mt, ht]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", mt, ht]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Overflow Wrap
       * @see https://tailwindcss.com/docs/overflow-wrap
       */
      wrap: [{
        wrap: ["break-word", "anywhere", "normal"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", mt, ht]
      }],
      // -------------------
      // --- Backgrounds ---
      // -------------------
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: ut()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: Et()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: Rt()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, gi, mt, ht],
          radial: ["", mt, ht],
          conic: ["", gi, mt, ht]
        }, e8, $P]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: Y()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: B()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: B()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: B()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: Y()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: Y()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: Y()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: Q()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": Q()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": Q()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": Q()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": Q()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": Q()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": Q()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": Q()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": Q()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": Q()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": Q()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": Q()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": Q()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": Q()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": Q()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: Z()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": Z()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": Z()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": Z()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": Z()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": Z()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": Z()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": Z()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": Z()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": Z()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": Z()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": Z()
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y": [{
        "divide-y": Z()
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...nt(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...nt(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: Y()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": Y()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": Y()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": Y()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": Y()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": Y()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": Y()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": Y()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": Y()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": Y()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": Y()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: Y()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...nt(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [jt, mt, ht]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", jt, Na, fo]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: Y()
      }],
      // ---------------
      // --- Effects ---
      // ---------------
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          // Deprecated since Tailwind CSS v4.0.0
          "inner",
          "none",
          y,
          Oc,
          Dc
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: Y()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", g, Oc, Dc]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": Y()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: Z()
      }],
      /**
       * Ring Width Inset
       * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
       */
      "ring-color": [{
        ring: Y()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [jt, fo]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": Y()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": Z()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": Y()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", b, Oc, Dc]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": Y()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [jt, mt, ht]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...lt(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": lt()
      }],
      /**
       * Mask Clip
       * @see https://tailwindcss.com/docs/mask-clip
       */
      "mask-clip": [{
        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
      }, "mask-no-clip"],
      /**
       * Mask Composite
       * @see https://tailwindcss.com/docs/mask-composite
       */
      "mask-composite": [{
        mask: ["add", "subtract", "intersect", "exclude"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image-linear-pos": [{
        "mask-linear": [jt, mt, ht]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": at()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": at()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": Y()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": Y()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": at()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": at()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": Y()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": Y()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": at()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": at()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": Y()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": Y()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": at()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": at()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": Y()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": Y()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": at()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": at()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": Y()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": Y()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": at()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": at()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": Y()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": Y()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": at()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": at()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": Y()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": Y()
      }],
      "mask-image-radial": [{
        "mask-radial": [mt, ht]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": at()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": at()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": Y()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": Y()
      }],
      "mask-image-radial-shape": [{
        mask: ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": A()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [jt, mt, ht]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": at()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": at()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": Y()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": Y()
      }],
      /**
       * Mask Mode
       * @see https://tailwindcss.com/docs/mask-mode
       */
      "mask-mode": [{
        mask: ["alpha", "luminance", "match"]
      }],
      /**
       * Mask Origin
       * @see https://tailwindcss.com/docs/mask-origin
       */
      "mask-origin": [{
        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
      }],
      /**
       * Mask Position
       * @see https://tailwindcss.com/docs/mask-position
       */
      "mask-position": [{
        mask: ut()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: Et()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: Rt()
      }],
      /**
       * Mask Type
       * @see https://tailwindcss.com/docs/mask-type
       */
      "mask-type": [{
        "mask-type": ["alpha", "luminance"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image": [{
        mask: ["none", mt, ht]
      }],
      // ---------------
      // --- Filters ---
      // ---------------
      /**
       * Filter
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          mt,
          ht
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: gt()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [jt, mt, ht]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [jt, mt, ht]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          x,
          Oc,
          Dc
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": Y()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", jt, mt, ht]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [jt, mt, ht]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", jt, mt, ht]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [jt, mt, ht]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", jt, mt, ht]
      }],
      /**
       * Backdrop Filter
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          mt,
          ht
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": gt()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [jt, mt, ht]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [jt, mt, ht]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", jt, mt, ht]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [jt, mt, ht]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", jt, mt, ht]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [jt, mt, ht]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [jt, mt, ht]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", jt, mt, ht]
      }],
      // --------------
      // --- Tables ---
      // --------------
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": R()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": R()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": R()
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // ---------------------------------
      // --- Transitions and Animation ---
      // ---------------------------------
      /**
       * Transition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", mt, ht]
      }],
      /**
       * Transition Behavior
       * @see https://tailwindcss.com/docs/transition-behavior
       */
      "transition-behavior": [{
        transition: ["normal", "discrete"]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: [jt, "initial", mt, ht]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", O, mt, ht]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [jt, mt, ht]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", N, mt, ht]
      }],
      // ------------------
      // --- Transforms ---
      // ------------------
      /**
       * Backface Visibility
       * @see https://tailwindcss.com/docs/backface-visibility
       */
      backface: [{
        backface: ["hidden", "visible"]
      }],
      /**
       * Perspective
       * @see https://tailwindcss.com/docs/perspective
       */
      perspective: [{
        perspective: [T, mt, ht]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": A()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: ot()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": ot()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": ot()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": ot()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: dt()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": dt()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": dt()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": dt()
      }],
      /**
       * Scale 3D
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-3d": ["scale-3d"],
      /**
       * Skew
       * @see https://tailwindcss.com/docs/skew
       */
      skew: [{
        skew: Vt()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": Vt()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": Vt()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [mt, ht, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: A()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Transform Box
       * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
       */
      "transform-box": [{
        transform: ["content", "border", "fill", "stroke", "view"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: Dt()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": Dt()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": Dt()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": Dt()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      /**
       * Translate 3D
       * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
       */
      "translate-3d": ["translate-3d"],
      /**
       * Zoom
       * @see https://tailwindcss.com/docs/zoom
       */
      zoom: [{
        zoom: [gi, mt, ht]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: Y()
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: Y()
      }],
      /**
       * Color Scheme
       * @see https://tailwindcss.com/docs/color-scheme
       */
      "color-scheme": [{
        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", mt, ht]
      }],
      /**
       * Field Sizing
       * @see https://tailwindcss.com/docs/field-sizing
       */
      "field-sizing": [{
        "field-sizing": ["fixed", "content"]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["auto", "none"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "", "y", "x"]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scrollbar Thumb Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-thumb-color": [{
        "scrollbar-thumb": Y()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": Y()
      }],
      /**
       * Scrollbar Gutter
       * @see https://tailwindcss.com/docs/scrollbar-gutter
       */
      "scrollbar-gutter": [{
        "scrollbar-gutter": ["auto", "stable", "both"]
      }],
      /**
       * Scrollbar Width
       * @see https://tailwindcss.com/docs/scrollbar-width
       */
      "scrollbar-w": [{
        scrollbar: ["auto", "thin", "none"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": R()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": R()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": R()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": R()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": R()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": R()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": R()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": R()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": R()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": R()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": R()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": R()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": R()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": R()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": R()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": R()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": R()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": R()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": R()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": R()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": R()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": R()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", mt, ht]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...Y()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [jt, Na, fo, XP]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...Y()]
      }],
      // ---------------------
      // --- Accessibility ---
      // ---------------------
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      "container-named": ["container-type"],
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["start", "end", "right", "left"],
      "inset-y": ["inset-bs", "inset-be", "top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      "place-content": ["align-content", "justify-content"],
      "place-items": ["align-items", "justify-items"],
      "place-self": ["align-self", "justify-self"],
      p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
      px: ["ps", "pe", "pr", "pl"],
      py: ["pbs", "pbe", "pt", "pb"],
      m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
      mx: ["ms", "me", "mr", "ml"],
      my: ["mbs", "mbe", "mt", "mb"],
      size: ["w", "h"],
      // Kept for compatibility although Tailwind CSS v4 doesn't need it: font sizes without a line-height modifier don't override an earlier `leading-*` class (see `conflictingClassGroupModifiers` below). Removing it in v3.7.1 changed merge results that projects relied on, so it was restored and stays until the next major version. Overriding it with an empty array opts into the Tailwind CSS v4 behavior, see the configuration docs.
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      // Tailwind emits `truncate` before the `overflow`, `text-overflow` and `whitespace` utilities, so keeping an earlier `overflow-x-auto` or `whitespace-normal` undoes part of it. A later one is meant to override just its own property.
      truncate: ["text-overflow", "overflow", "overflow-x", "overflow-y", "whitespace"],
      // Tailwind emits these utilities after `sr-only`, so keeping an earlier `relative` or `p-4` undoes the hide. Removing them is safe because `not-sr-only` resets the same properties when the element is revealed.
      // Border width and min/max sizes stay independent because `not-sr-only` doesn't reset them, so they still apply once the element is revealed. While hidden they don't undo the hide: the element is absolutely positioned and clipped away.
      // `not-sr-only` only conflicts with `sr-only`: Tailwind emits these utilities after it too, so an earlier `relative` or `p-4` is meant to apply once the element is visible.
      sr: ["not-sr", "position", "size", "w", "h", "p", "px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl", "m", "mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml", "overflow", "overflow-x", "overflow-y", "whitespace"],
      "not-sr": ["sr"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"],
      "border-w-y": ["border-w-bs", "border-w-be", "border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-s", "border-color-e", "border-color-r", "border-color-l"],
      "border-color-y": ["border-color-bs", "border-color-be", "border-color-t", "border-color-b"],
      "mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
      "mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
      "mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
      "mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
      "mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
      "mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
      "mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
      "mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z", "translate-3d"],
      "translate-x": ["translate-none"],
      "translate-y": ["translate-none"],
      "translate-z": ["translate-none"],
      // `translate-3d` only switches the `translate` property to all three axis variables, so it composes with the axis utilities like `scale-3d` does with the scale ones. Only `translate-none` sets the property to something else.
      "translate-3d": ["translate-none"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"],
      contain: ["contain-size", "contain-layout", "contain-paint", "contain-style"],
      "contain-size": ["contain"],
      "contain-layout": ["contain"],
      "contain-paint": ["contain"],
      "contain-style": ["contain"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      // Only a font size with a line-height modifier like `text-lg/7` sets `line-height` directly. Without a modifier, font sizes don't conflict with `leading-*` in Tailwind CSS v4: arbitrary ones only set `font-size`, and the theme ones set `line-height: var(--tw-leading, …)`, so an earlier `leading-*` keeps applying. This entry is what's left when the `font-size` conflict in `conflictingClassGroups` is removed.
      "font-size": ["leading"]
    },
    postfixLookupClassGroups: ["container-type"],
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
}, o8 = /* @__PURE__ */ OP(s8);
function qi(...e) {
  return o8(lP(e));
}
const a8 = ({
  children: e,
  delay: i = 0,
  index: o,
  onMouseEnter: a,
  onClick: l
}) => {
  const c = S.useRef(null), f = Gf(c, { amount: 0.01, once: !0 });
  return /* @__PURE__ */ D.jsx(
    yn.div,
    {
      ref: c,
      "data-index": o,
      onMouseEnter: a,
      onClick: l,
      initial: { opacity: 0, y: 6 },
      animate: f ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 },
      transition: {
        duration: 0.19,
        delay: Math.min(i, 0.18),
        ease: [0.22, 1, 0.36, 1]
      },
      className: "relative",
      children: e
    }
  );
};
function r8({
  items: e,
  renderItem: i,
  getKey: o,
  onItemSelect: a,
  isItemSelectable: l,
  showGradients: c = !0,
  enableArrowNavigation: f = !0,
  className: h = "",
  listClassName: m = "",
  initialSelectedIndex: p = -1
}) {
  const y = S.useRef(null), [g, b] = S.useState(p), [x, w] = S.useState(!1), [T, E] = S.useState(0), [O, N] = S.useState(1), _ = S.useCallback(
    (L) => L < 0 || L >= e.length ? !1 : l ? l(e[L]) : !0,
    [e, l]
  ), V = S.useCallback(
    (L, M) => {
      let R = L + M;
      for (; R >= 0 && R < e.length; ) {
        if (_(R)) return R;
        R += M;
      }
      return L >= 0 && _(L) ? L : -1;
    },
    [e.length, _]
  ), A = S.useCallback((L) => {
    const { scrollTop: M, scrollHeight: R, clientHeight: z } = L.currentTarget;
    E(Math.min(M / 36, 1));
    const k = R - (M + z);
    N(
      R <= z ? 0 : Math.min(k / 36, 1)
    );
  }, []);
  return S.useEffect(() => {
    b(-1);
    const L = y.current;
    if (!L) return;
    L.scrollTop = 0;
    const { scrollHeight: M, clientHeight: R } = L;
    E(0), N(M <= R ? 0 : 1);
  }, [e]), S.useEffect(() => {
    if (!f || e.length === 0) return;
    const L = (M) => {
      const R = M.target;
      R && (R.tagName === "INPUT" || R.tagName === "TEXTAREA") || (M.key === "ArrowDown" ? (M.preventDefault(), w(!0), b((z) => V(z < 0 ? -1 : z, 1))) : M.key === "ArrowUp" ? (M.preventDefault(), w(!0), b(
        (z) => V(z < 0 ? e.length : z, -1)
      )) : M.key === "Enter" && _(g) && (M.preventDefault(), a?.(e[g], g)));
    };
    return window.addEventListener("keydown", L), () => window.removeEventListener("keydown", L);
  }, [e, g, a, f, V, _]), S.useEffect(() => {
    if (!x || g < 0 || !y.current) return;
    const L = y.current, M = L.querySelector(
      `[data-index="${g}"]`
    );
    if (M) {
      const z = L.scrollTop, k = L.clientHeight, W = M.offsetTop, X = W + M.offsetHeight;
      W < z + 48 ? L.scrollTo({
        top: Math.max(0, W - 48),
        behavior: "smooth"
      }) : X > z + k - 48 && L.scrollTo({
        top: X - k + 48,
        behavior: "smooth"
      });
    }
    w(!1);
  }, [g, x]), /* @__PURE__ */ D.jsxs("div", { className: qi("relative flex min-h-0 flex-1 flex-col w-full", h), children: [
    /* @__PURE__ */ D.jsx(
      "div",
      {
        ref: y,
        onScroll: A,
        className: qi("min-h-0 flex-1 overflow-y-auto archival-scroll", m),
        children: e.map((L, M) => {
          const R = _(M);
          return /* @__PURE__ */ D.jsx(
            a8,
            {
              delay: M * 0.015,
              index: M,
              onMouseEnter: R ? () => b(M) : void 0,
              onClick: R ? () => {
                b(M), a?.(L, M);
              } : void 0,
              children: i(L, M, R && g === M)
            },
            o(L, M)
          );
        })
      }
    ),
    c && /* @__PURE__ */ D.jsxs(D.Fragment, { children: [
      /* @__PURE__ */ D.jsx(
        "div",
        {
          "aria-hidden": "true",
          className: "pointer-events-none absolute top-0 left-0 right-0 h-8 transition-opacity duration-200",
          style: {
            opacity: T,
            background: "linear-gradient(to bottom, var(--surface) 0%, transparent 100%)"
          }
        }
      ),
      /* @__PURE__ */ D.jsx(
        "div",
        {
          "aria-hidden": "true",
          className: "pointer-events-none absolute bottom-0 left-0 right-0 h-10 transition-opacity duration-200",
          style: {
            opacity: O,
            background: "linear-gradient(to top, var(--surface) 0%, transparent 100%)"
          }
        }
      )
    ] })
  ] });
}
const tf = ({
  to: e,
  from: i,
  duration: o = 0.55,
  delay: a = 0,
  separator: l = ",",
  className: c = ""
}) => {
  const f = typeof window < "u" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches, h = i !== void 0 ? i : Math.max(0, Math.floor(e * 0.85)), m = f ? e : h, p = S.useRef(null), y = Cl(m), g = 20 + 40 * (1 / Math.max(o, 0.2)), b = 100 * (1 / Math.max(o, 0.2)), x = Yy(y, { damping: g, stiffness: b }), w = Gf(p, { once: !0, amount: 0.01 });
  return S.useEffect(() => {
    p.current && (p.current.textContent = Nc(f ? e : h, l)), y.set(f ? e : h);
  }, [e, h, l, f, y]), S.useEffect(() => {
    if (!w || f) {
      p.current && f && (p.current.textContent = Nc(e, l));
      return;
    }
    const T = window.setTimeout(() => {
      y.set(e);
    }, a * 1e3);
    return () => window.clearTimeout(T);
  }, [w, y, e, a, f, l]), S.useEffect(() => {
    if (f) return;
    const T = x.on("change", (E) => {
      if (p.current) {
        const O = Math.abs(E - e) < 0.5 ? e : Math.round(E);
        p.current.textContent = Nc(O, l);
      }
    });
    return () => T();
  }, [x, l, e, f]), /* @__PURE__ */ D.jsx("span", { ref: p, className: c, children: Nc(m, l) });
};
function Nc(e, i) {
  const o = new Intl.NumberFormat("en-US", {
    useGrouping: !!i,
    maximumFractionDigits: 0
  }).format(e);
  return i && i !== "," ? o.replace(/,/g, i) : o;
}
const l8 = ({
  children: e,
  blur: i = !1,
  duration: o = 0.38,
  delay: a = 0,
  yOffset: l = 10,
  className: c = ""
}) => {
  const f = S.useRef(null), h = Gf(f, { once: !0, amount: 0.1 });
  return /* @__PURE__ */ D.jsx(
    yn.div,
    {
      ref: f,
      initial: {
        opacity: 0,
        y: l,
        filter: i ? "blur(5px)" : "blur(0px)"
      },
      animate: h ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: l, filter: i ? "blur(5px)" : "blur(0px)" },
      transition: {
        duration: o,
        delay: a,
        ease: [0.22, 1, 0.36, 1]
      },
      className: qi(c),
      children: e
    }
  );
}, u8 = ({
  text: e,
  className: i = "",
  delay: o = 45,
  duration: a = 0.34,
  yOffset: l = 10
}) => {
  if (typeof window < "u" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
    return /* @__PURE__ */ D.jsx("span", { className: i, children: e });
  const f = e.split(" ").filter(Boolean);
  return /* @__PURE__ */ D.jsx("span", { className: qi("inline-flex flex-wrap justify-center", i), "aria-label": e, children: f.map((h, m) => /* @__PURE__ */ D.jsxs(
    yn.span,
    {
      "aria-hidden": "true",
      initial: { opacity: 0, y: l, filter: "blur(4px)" },
      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
      transition: {
        duration: a,
        delay: m * o / 1e3,
        ease: [0.22, 1, 0.36, 1]
      },
      className: "inline-block will-change-[transform,opacity,filter]",
      children: [
        h,
        m < f.length - 1 ? " " : ""
      ]
    },
    `${e}-${m}`
  )) });
}, c8 = ({
  children: e,
  className: i = "",
  onPointerMove: o,
  onPointerEnter: a,
  onPointerLeave: l,
  onFocus: c,
  onBlur: f,
  ...h
}) => {
  const m = S.useRef(null), p = (w) => {
    if (w.pointerType === "mouse" && m.current) {
      const T = m.current.getBoundingClientRect();
      m.current.style.setProperty("--spot-x", `${w.clientX - T.left}px`), m.current.style.setProperty("--spot-y", `${w.clientY - T.top}px`);
    }
    o?.(w);
  }, y = (w) => {
    w.pointerType === "mouse" && m.current && m.current.style.setProperty("--spot-opacity", "1"), a?.(w);
  }, g = (w) => {
    m.current && m.current.style.setProperty("--spot-opacity", "0"), l?.(w);
  }, b = (w) => {
    m.current?.style.setProperty("--spot-opacity", "0.55"), c?.(w);
  }, x = (w) => {
    m.current?.style.setProperty("--spot-opacity", "0"), f?.(w);
  };
  return /* @__PURE__ */ D.jsx(
    "div",
    {
      ref: m,
      onPointerMove: p,
      onPointerEnter: y,
      onPointerLeave: g,
      onFocus: b,
      onBlur: x,
      className: qi("spot-card", i),
      ...h,
      children: e
    }
  );
}, [f8, d8] = $f("ScrollProgressContext");
function h8(e) {
  return /* @__PURE__ */ D.jsx(js, { children: /* @__PURE__ */ D.jsx(m8, { ...e }) });
}
function m8({ global: e = !1, transition: i = {
  stiffness: 250,
  damping: 40,
  bounce: 0
}, direction: o = "vertical", ...a }) {
  const l = S.useRef(null), c = Ji(), { scrollYProgress: f, scrollXProgress: h } = eV(e ? void 0 : { container: l }), m = o === "vertical" ? f : h, p = Yy(m, i);
  return /* @__PURE__ */ D.jsx(f8, {
    value: {
      containerRef: l,
      progress: m,
      scale: c ? m : p,
      direction: o,
      global: e
    },
    ...a
  });
}
function p8({ style: e, mode: i = "width", asChild: o = !1, ...a }) {
  const { scale: l, direction: c, global: f } = d8(), h = aM(l, (p) => `${p * 100}%`), m = o ? dD : yn.div;
  return /* @__PURE__ */ D.jsx(m, {
    "data-slot": "scroll-progress",
    "data-direction": c,
    "data-mode": i,
    "data-global": f,
    style: {
      ...i === "width" || i === "height" ? { [i]: h } : { [i]: l },
      ...e
    },
    ...a
  });
}
const Av = ({
  children: e
}) => /* @__PURE__ */ D.jsxs(
  h8,
  {
    global: !0,
    transition: { stiffness: 280, damping: 32, bounce: 0 },
    children: [
      /* @__PURE__ */ D.jsx(
        "div",
        {
          className: "fixed top-0 left-0 right-0 z-[85] h-[3px] pointer-events-none",
          "aria-hidden": "true",
          children: /* @__PURE__ */ D.jsx(
            p8,
            {
              mode: "scaleX",
              className: "h-full w-full origin-left bg-[var(--accent)]"
            }
          )
        }
      ),
      e
    ]
  }
);
function AC() {
  return document.body.dataset.lang === "en" ? "en" : "es";
}
const g8 = ({
  jurisdictions: e,
  totals: i
}) => {
  const [o, a] = S.useState(AC), [l, c] = S.useState(""), [f, h] = S.useState("articles"), [m, p] = S.useState(null), [y, g] = S.useState("city"), [b, x] = S.useState(""), w = rP[o];
  S.useEffect(() => {
    const A = () => a(AC());
    A();
    const L = new MutationObserver(A);
    return L.observe(document.body, {
      attributes: !0,
      attributeFilter: ["data-lang"]
    }), () => L.disconnect();
  }, []), S.useEffect(() => {
    const A = () => {
      const L = window.location.hash.replace(/^#/, "");
      if (!L.startsWith("st-")) return;
      const M = e.find((R) => R.id === L);
      M && p(M);
    };
    return A(), window.addEventListener("hashchange", A), () => window.removeEventListener("hashchange", A);
  }, [e]), S.useEffect(() => (document.body.classList.toggle(
    "papers-sheet-open",
    !!m
  ), () => {
    document.body.classList.remove("papers-sheet-open");
  }), [m]), S.useEffect(() => {
    if (!m) return;
    const A = l.trim(), L = A.length > 0 && (m.nameEn.toLowerCase().includes(A.toLowerCase()) || m.nameEs.toLowerCase().includes(A.toLowerCase()));
    x(L ? "" : A), g("city");
  }, [m, l]);
  const T = S.useMemo(() => {
    const A = l.trim().toLowerCase(), M = [...A ? e.filter((R) => R.nameEn.toLowerCase().includes(A) || R.nameEs.toLowerCase().includes(A) ? !0 : R.cities.some(
      (z) => z.name.toLowerCase().includes(A) || z.papers.some((k) => k.title.toLowerCase().includes(A))
    )) : e];
    return f === "articles" ? M.sort((R, z) => z.articlesCount - R.articlesCount) : f === "papers" ? M.sort(
      (R, z) => z.newspapersCount - R.newspapersCount || z.articlesCount - R.articlesCount
    ) : M.sort(
      (R, z) => Rc(R, o).localeCompare(
        Rc(z, o),
        o
      )
    ), M;
  }, [e, l, f, o]), E = S.useMemo(() => {
    const A = l.trim().toLowerCase();
    return A ? T.reduce((L, M) => M.nameEn.toLowerCase().includes(A) || M.nameEs.toLowerCase().includes(A) ? L + M.newspapersCount : L + M.flatPapers.filter(
      (z) => z.title.toLowerCase().includes(A) || z.city.toLowerCase().includes(A)
    ).length, 0) : T.reduce((L, M) => L + M.newspapersCount, 0);
  }, [T, l]), O = S.useMemo(() => {
    if (!m) return [];
    const A = b.trim().toLowerCase();
    if (y === "alpha")
      return (A ? m.flatPapers.filter(
        (R) => R.title.toLowerCase().includes(A) || R.city.toLowerCase().includes(A)
      ) : m.flatPapers).map((R) => ({ kind: "paper", paper: R }));
    const L = [];
    for (const M of m.cities) {
      const R = A && M.name.toLowerCase().includes(A), z = !A || R ? M.papers : M.papers.filter((k) => k.title.toLowerCase().includes(A));
      if (z.length !== 0) {
        L.push({ kind: "city", cityName: M.name, count: z.length });
        for (const k of z)
          L.push({ kind: "paper", paper: k });
      }
    }
    return L;
  }, [m, b, y]), N = m ? `${window.location.origin}${window.location.pathname}#${m.id}` : `${window.location.origin}${window.location.pathname}`, _ = l.trim().length > 0, V = l.trim().toLowerCase();
  return /* @__PURE__ */ D.jsxs(Av, { children: [
    /* @__PURE__ */ D.jsxs("div", { className: "papers-island relative z-10", children: [
      /* @__PURE__ */ D.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ D.jsx("h1", { className: "font-display text-[32px] font-bold leading-tight tracking-[-0.02em] text-[var(--headline)] sm:text-[38px]", children: /* @__PURE__ */ D.jsx(u8, { text: w.h1 }, o) }),
        /* @__PURE__ */ D.jsx("div", { className: "editorial-rule my-5", "aria-hidden": "true", children: /* @__PURE__ */ D.jsx("span", { className: "editorial-diamond" }) }),
        /* @__PURE__ */ D.jsx("p", { className: "mx-auto max-w-[600px] text-[15px] leading-relaxed text-[var(--muted)] sm:text-[16px]", children: w.intro }),
        /* @__PURE__ */ D.jsxs("p", { className: "mx-auto mt-5 max-w-[680px] border-t border-b border-solid border-[var(--line)] py-2.5 text-[13.5px] text-[var(--muted)]", children: [
          /* @__PURE__ */ D.jsx(
            tf,
            {
              to: i.jurisdictions,
              className: "font-display font-bold tabular-nums text-[var(--headline)]"
            }
          ),
          " ",
          w.kpiJurisdictions.toLowerCase(),
          /* @__PURE__ */ D.jsx("span", { className: "mx-2 text-[var(--line-strong)]", children: "·" }),
          /* @__PURE__ */ D.jsx(
            tf,
            {
              to: i.newspaperEntries,
              className: "font-display font-bold tabular-nums text-[var(--headline)]"
            }
          ),
          " ",
          w.kpiNewspapers.toLowerCase(),
          /* @__PURE__ */ D.jsx("span", { className: "mx-2 text-[var(--line-strong)]", children: "·" }),
          /* @__PURE__ */ D.jsx(
            tf,
            {
              to: i.articles,
              className: "font-display font-bold tabular-nums text-[var(--headline)]"
            }
          ),
          " ",
          w.kpiArticles.toLowerCase()
        ] })
      ] }),
      /* @__PURE__ */ D.jsxs(
        "section",
        {
          "aria-label": "Directory controls",
          className: "mt-6 mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-solid border-[var(--line)] pb-4",
          children: [
            /* @__PURE__ */ D.jsxs("div", { className: "flex flex-1 flex-wrap items-center gap-3", children: [
              /* @__PURE__ */ D.jsxs("div", { className: "relative w-full sm:max-w-[290px]", children: [
                /* @__PURE__ */ D.jsx(ME, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" }),
                /* @__PURE__ */ D.jsx(
                  "input",
                  {
                    type: "text",
                    value: l,
                    onChange: (A) => c(A.target.value),
                    placeholder: w.filterPlaceholder,
                    "aria-label": w.filterPlaceholder,
                    className: "w-full rounded-[6px] border border-solid border-[var(--line-strong)] bg-[var(--bg)] py-1.5 pl-8 pr-14 text-[14px] text-[var(--ink)] placeholder:text-[var(--muted)]/80 transition-colors focus:border-[var(--accent-ink)] focus:outline-none"
                  }
                ),
                l && /* @__PURE__ */ D.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => c(""),
                    className: "absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer px-1 text-[11.5px] font-semibold text-[var(--accent-ink)] hover:underline",
                    children: w.clearFilter
                  }
                )
              ] }),
              _ && /* @__PURE__ */ D.jsxs("div", { className: "flex items-center gap-1.5 text-[12.5px] text-[var(--muted)]", children: [
                /* @__PURE__ */ D.jsx(
                  SC,
                  {
                    number: T.length,
                    className: "font-semibold tabular-nums text-[var(--headline)]"
                  }
                ),
                /* @__PURE__ */ D.jsxs("span", { children: [
                  w.jurisdictionsUnit(T.length),
                  " ·"
                ] }),
                /* @__PURE__ */ D.jsx(
                  SC,
                  {
                    number: E,
                    thousandSeparator: ",",
                    className: "font-semibold tabular-nums text-[var(--accent-ink)]"
                  }
                ),
                /* @__PURE__ */ D.jsx("span", { children: w.papersUnit(E) })
              ] })
            ] }),
            /* @__PURE__ */ D.jsxs("div", { className: "flex items-center gap-2.5 self-start sm:self-auto", children: [
              /* @__PURE__ */ D.jsx("span", { className: "text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--muted)]", children: w.sortLabel }),
              /* @__PURE__ */ D.jsx(
                "div",
                {
                  role: "group",
                  "aria-label": w.sortLabel,
                  className: "papers-sort-track relative inline-grid grid-cols-3 items-center rounded-[7px] border border-solid border-[var(--line-strong)] bg-[var(--panel)] p-[3px]",
                  children: [
                    ["articles", w.sortArticles],
                    ["papers", w.sortPapers],
                    ["alpha", w.sortAlpha]
                  ].map(([A, L]) => {
                    const M = f === A;
                    return /* @__PURE__ */ D.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => h(A),
                        "aria-pressed": M,
                        className: qi(
                          "relative z-10 cursor-pointer rounded-[4px] px-3 py-1.5 text-[12.5px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ink)]",
                          M ? "text-[var(--headline)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
                        ),
                        children: [
                          M && /* @__PURE__ */ D.jsx(
                            yn.span,
                            {
                              layoutId: "papers-sort-thumb",
                              "aria-hidden": "true",
                              transition: {
                                type: "spring",
                                stiffness: 460,
                                damping: 36
                              },
                              className: "papers-sort-thumb pointer-events-none absolute inset-0 -z-10 rounded-[4px] border border-solid border-[var(--line-strong)] bg-[var(--surface)]"
                            }
                          ),
                          L
                        ]
                      },
                      A
                    );
                  })
                }
              )
            ] })
          ]
        }
      ),
      T.length === 0 ? /* @__PURE__ */ D.jsxs("div", { className: "my-12 border-t border-b border-solid border-[var(--line)] px-6 py-10 text-center", children: [
        /* @__PURE__ */ D.jsx("p", { className: "font-display text-[17px] font-bold text-[var(--headline)]", children: w.noResultsTitle }),
        /* @__PURE__ */ D.jsx("p", { className: "mt-1.5 text-[14px] text-[var(--muted)]", children: w.noResultsBody }),
        /* @__PURE__ */ D.jsx(
          "button",
          {
            type: "button",
            onClick: () => c(""),
            className: "mt-4 cursor-pointer text-[13.5px] font-semibold text-[var(--accent-ink)] underline underline-offset-4",
            children: w.clearFilter
          }
        )
      ] }) : /* @__PURE__ */ D.jsx("div", { className: "grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3", children: T.map((A) => {
        const L = Rc(A, o), M = m?.id === A.id, R = V.length > 0 && (A.nameEn.toLowerCase().includes(V) || A.nameEs.toLowerCase().includes(V)), z = V.length > 0 && !R ? A.flatPapers.filter(
          (k) => k.title.toLowerCase().includes(V) || k.city.toLowerCase().includes(V)
        ).length : 0;
        return /* @__PURE__ */ D.jsx(
          c8,
          {
            className: qi(
              "group h-full rounded-[4px] border border-solid border-[var(--line)] border-t-2 border-t-[var(--ink)] bg-[var(--surface)] transition-colors duration-150 ease-out",
              "hover:border-[var(--line-strong)] hover:border-t-[var(--accent)]",
              M && "border-[var(--accent-ink)] border-t-[var(--accent-ink)]"
            ),
            children: /* @__PURE__ */ D.jsxs(
              "button",
              {
                type: "button",
                id: A.id,
                onClick: () => p(A),
                className: "relative z-10 flex h-full w-full cursor-pointer flex-col justify-between px-4.5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ink)]",
                children: [
                  /* @__PURE__ */ D.jsxs("div", { children: [
                    /* @__PURE__ */ D.jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [
                      /* @__PURE__ */ D.jsx("h2", { className: "font-display text-[19px] font-extrabold leading-snug tracking-[-0.015em] text-[var(--headline)] transition-colors group-hover:text-[var(--accent-ink)]", children: L }),
                      /* @__PURE__ */ D.jsx(
                        "span",
                        {
                          "aria-hidden": "true",
                          className: "text-[14px] text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent-ink)]",
                          children: "→"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ D.jsx("p", { className: "mt-1 text-[13px] text-[var(--muted)]", children: xC(A.newspapersCount, A.articlesCount, o) }),
                    z > 0 && /* @__PURE__ */ D.jsx("p", { className: "mt-1.5 text-[12px] italic text-[var(--accent-ink)]", children: w.matchingPapers(z) })
                  ] }),
                  /* @__PURE__ */ D.jsxs("div", { className: "mt-3.5 w-full", children: [
                    /* @__PURE__ */ D.jsx(
                      JE.Root,
                      {
                        value: A.barPct,
                        "aria-label": `${L} relative article volume`,
                        className: "relative h-[3px] w-full overflow-hidden bg-[var(--line)]",
                        children: /* @__PURE__ */ D.jsx(
                          JE.Indicator,
                          {
                            style: { transform: `translateX(-${100 - A.barPct}%)` },
                            className: "h-full w-full bg-[var(--accent)]"
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ D.jsxs("div", { className: "mt-1.5 flex items-center justify-between text-[11.5px] text-[var(--muted)]", children: [
                      /* @__PURE__ */ D.jsx("span", { children: w.citiesCount(A.citiesCount) }),
                      /* @__PURE__ */ D.jsx("span", { className: "tabular-nums", children: w.shareOfArchive(A.sharePct) })
                    ] })
                  ] })
                ]
              }
            )
          },
          A.id
        );
      }) }),
      /* @__PURE__ */ D.jsx("div", { className: "editorial-rule mt-8", "aria-hidden": "true", children: /* @__PURE__ */ D.jsx("span", { className: "editorial-diamond" }) })
    ] }),
    /* @__PURE__ */ D.jsx(
      pn.Root,
      {
        open: !!m,
        onOpenChange: (A) => {
          A || p(null);
        },
        children: /* @__PURE__ */ D.jsxs(pn.Portal, { children: [
          /* @__PURE__ */ D.jsx(pn.Overlay, { className: "fixed inset-0 z-[99990] bg-black/55 backdrop-blur-[2px]" }),
          /* @__PURE__ */ D.jsx(
            pn.Content,
            {
              from: "right",
              className: "papers-sheet focus:outline-none",
              children: m && /* @__PURE__ */ D.jsxs(D.Fragment, { children: [
                /* @__PURE__ */ D.jsxs("div", { className: "border-b border-solid border-[var(--line)] bg-[var(--panel)]/85 px-5 pt-5 pb-4", children: [
                  /* @__PURE__ */ D.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
                    /* @__PURE__ */ D.jsx(pn.Title, { className: "min-w-0 truncate font-display text-[22px] font-bold tracking-[-0.015em] text-[var(--headline)]", children: Rc(m, o) }),
                    /* @__PURE__ */ D.jsxs("div", { className: "flex shrink-0 items-center gap-1.5", children: [
                      /* @__PURE__ */ D.jsxs(
                        Zg,
                        {
                          content: N,
                          hoverScale: 1.03,
                          tapScale: 0.95,
                          "aria-label": w.drawerCopyLink,
                          title: w.drawerCopyLink,
                          className: "inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-[4px] border border-solid border-[var(--line-strong)] bg-[var(--surface)] px-2.5 text-[12px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent-ink)] hover:text-[var(--accent-ink)]",
                          children: [
                            /* @__PURE__ */ D.jsx(
                              Qg,
                              {
                                icon: /* @__PURE__ */ D.jsx(dg, { className: "h-3.5 w-3.5 shrink-0" }),
                                copiedIcon: /* @__PURE__ */ D.jsx(fg, { className: "h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" })
                              }
                            ),
                            /* @__PURE__ */ D.jsx("span", { className: "max-sm:hidden", children: w.drawerCopyLink })
                          ]
                        }
                      ),
                      /* @__PURE__ */ D.jsx(pn.Close, { asChild: !0, children: /* @__PURE__ */ D.jsx(
                        hD,
                        {
                          type: "button",
                          hoverScale: 1.04,
                          tapScale: 0.94,
                          "aria-label": o === "es" ? "Cerrar" : "Close",
                          className: "flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-solid border-[var(--line-strong)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--accent-ink)] hover:text-[var(--headline)]",
                          children: /* @__PURE__ */ D.jsx(hg, { className: "h-4 w-4" })
                        }
                      ) })
                    ] })
                  ] }),
                  /* @__PURE__ */ D.jsxs(pn.Description, { className: "mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[12.5px] text-[var(--muted)]", children: [
                    /* @__PURE__ */ D.jsx("span", { children: xC(
                      m.newspapersCount,
                      m.articlesCount,
                      o
                    ) }),
                    /* @__PURE__ */ D.jsx("span", { className: "text-[var(--line-strong)]", children: "·" }),
                    /* @__PURE__ */ D.jsx("span", { children: w.citiesCount(m.citiesCount) }),
                    /* @__PURE__ */ D.jsx("span", { className: "text-[var(--line-strong)]", children: "·" }),
                    /* @__PURE__ */ D.jsx("span", { className: "tabular-nums", children: w.shareOfArchive(m.sharePct) })
                  ] }),
                  /* @__PURE__ */ D.jsxs("div", { className: "mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-end", children: [
                    /* @__PURE__ */ D.jsxs("div", { className: "relative flex-1", children: [
                      /* @__PURE__ */ D.jsx(ME, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" }),
                      /* @__PURE__ */ D.jsx(
                        "input",
                        {
                          type: "text",
                          value: b,
                          onChange: (A) => x(A.target.value),
                          placeholder: w.drawerFilterPlaceholder,
                          "aria-label": w.drawerFilterPlaceholder,
                          className: "w-full rounded-[4px] border border-solid border-[var(--line-strong)] bg-[var(--bg)] py-1.5 pl-8 pr-8 text-[13px] text-[var(--ink)] placeholder:text-[var(--muted)]/80 focus:border-[var(--accent-ink)] focus:outline-none"
                        }
                      ),
                      b && /* @__PURE__ */ D.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => x(""),
                          "aria-label": w.clearFilter,
                          className: "absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--muted)] hover:text-[var(--ink)]",
                          children: /* @__PURE__ */ D.jsx(hg, { className: "h-3.5 w-3.5" })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ D.jsx(
                      bp.Root,
                      {
                        value: y,
                        onValueChange: (A) => g(A),
                        children: /* @__PURE__ */ D.jsx(bp.List, { className: "relative flex items-center gap-4 border-b border-solid border-[var(--line)]", children: [
                          ["city", w.drawerByCity],
                          ["alpha", w.drawerAlpha]
                        ].map(([A, L]) => {
                          const M = y === A;
                          return /* @__PURE__ */ D.jsxs(
                            bp.Trigger,
                            {
                              value: A,
                              className: qi(
                                "relative cursor-pointer pb-2 text-[12.5px] font-semibold whitespace-nowrap transition-colors",
                                M ? "text-[var(--headline)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
                              ),
                              children: [
                                L,
                                M && /* @__PURE__ */ D.jsx(
                                  yn.span,
                                  {
                                    layoutId: "sheet-tab-underline",
                                    "aria-hidden": "true",
                                    transition: {
                                      type: "spring",
                                      stiffness: 460,
                                      damping: 36
                                    },
                                    className: "pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] bg-[var(--accent)]"
                                  }
                                )
                              ]
                            },
                            A
                          );
                        }) })
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ D.jsx("div", { className: "flex min-h-0 flex-1 flex-col", children: O.length === 0 ? /* @__PURE__ */ D.jsxs(l8, { className: "flex h-full flex-col items-center justify-center px-6 text-center", children: [
                  /* @__PURE__ */ D.jsx("p", { className: "font-display text-[15px] font-semibold text-[var(--headline)]", children: w.noResultsTitle }),
                  /* @__PURE__ */ D.jsx("p", { className: "mt-1 text-[13px] text-[var(--muted)]", children: w.noResultsBody })
                ] }) : /* @__PURE__ */ D.jsx(
                  r8,
                  {
                    items: O,
                    showGradients: !0,
                    enableArrowNavigation: !0,
                    isItemSelectable: (A) => A.kind === "paper",
                    getKey: (A, L) => A.kind === "city" ? `city-${A.cityName}` : `paper-${A.paper.slug}-${A.paper.city}-${L}`,
                    onItemSelect: (A) => {
                      A.kind === "paper" && (window.location.href = A.paper.url);
                    },
                    listClassName: "px-5 py-3",
                    renderItem: (A, L, M) => {
                      if (A.kind === "city")
                        return /* @__PURE__ */ D.jsxs("div", { className: "mt-4 mb-1 flex items-baseline justify-between border-b border-solid border-[var(--line)] pb-1 first:mt-1", children: [
                          /* @__PURE__ */ D.jsx("span", { className: "font-display text-[11.5px] font-extrabold tracking-[.12em] text-[var(--accent-ink)] uppercase", children: A.cityName }),
                          /* @__PURE__ */ D.jsx("span", { className: "text-[11.5px] tabular-nums text-[var(--muted)]", children: A.count })
                        ] });
                      const R = new URL(
                        A.paper.url,
                        window.location.href
                      ).toString();
                      return /* @__PURE__ */ D.jsxs(
                        "div",
                        {
                          className: qi(
                            "group/row flex items-center justify-between gap-2 border-b border-solid border-[var(--line)]/50 border-l-2 py-2 pr-1 pl-2.5 transition-colors",
                            M ? "border-l-[var(--accent)] bg-[var(--surface-hover)]" : "border-l-transparent hover:bg-[var(--surface-hover)]"
                          ),
                          children: [
                            /* @__PURE__ */ D.jsxs(
                              "a",
                              {
                                href: A.paper.url,
                                onClick: (z) => z.stopPropagation(),
                                className: "min-w-0 flex-1",
                                children: [
                                  /* @__PURE__ */ D.jsx("div", { className: "text-[14px] font-semibold leading-snug text-[var(--ink)] group-hover/row:text-[var(--accent-ink)]", children: A.paper.title }),
                                  y === "alpha" && /* @__PURE__ */ D.jsx("div", { className: "mt-0.5 text-[11.5px] text-[var(--muted)]", children: A.paper.city })
                                ]
                              }
                            ),
                            /* @__PURE__ */ D.jsx("div", { onClick: (z) => z.stopPropagation(), children: /* @__PURE__ */ D.jsx(
                              Zg,
                              {
                                content: R,
                                "aria-label": o === "es" ? `Copiar enlace de ${A.paper.title}` : `Copy link to ${A.paper.title}`,
                                title: o === "es" ? `Copiar enlace de ${A.paper.title}` : `Copy link to ${A.paper.title}`,
                                className: "flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[4px] text-[var(--muted)] transition-colors hover:bg-[var(--bg)] hover:text-[var(--ink)]",
                                children: /* @__PURE__ */ D.jsx(
                                  Qg,
                                  {
                                    icon: /* @__PURE__ */ D.jsx(dg, { className: "h-3.5 w-3.5" }),
                                    copiedIcon: /* @__PURE__ */ D.jsx(fg, { className: "h-3.5 w-3.5 text-[var(--accent-ink)]" })
                                  }
                                )
                              }
                            ) })
                          ]
                        }
                      );
                    }
                  }
                ) })
              ] })
            }
          )
        ] })
      }
    )
  ] });
};
function Tp() {
  return document.body.dataset.lang === "en" ? "en" : "es";
}
const y8 = () => {
  const [e, i] = S.useState(Tp), [o, a] = S.useState(null), [l, c] = S.useState(!1), [f, h] = S.useState(null), [m, p] = S.useState([]);
  S.useEffect(() => {
    const g = () => i(Tp());
    g();
    const b = new MutationObserver(g);
    return b.observe(document.body, {
      attributes: !0,
      attributeFilter: ["data-lang"]
    }), () => b.disconnect();
  }, []), S.useEffect(() => {
    const g = document.querySelector("[data-copy-slot]");
    g && h(g);
    const b = Array.from(
      document.querySelectorAll("[data-countup]")
    ), x = [];
    for (const w of b) {
      const T = Number(w.dataset.countup);
      Number.isFinite(T) && (w.textContent = "", x.push({ el: w, target: T }));
    }
    x.length > 0 && p(x);
  }, []), S.useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll(
      "h1.nf-title .l-en, h1.nf-title .l-es, article.page.index > h1 .l-en, article.page.index > h1 .l-es"
    ).forEach((b) => {
      if (b.dataset.splitDone) return;
      const x = b.textContent?.trim();
      if (!x || x.length > 90) return;
      b.dataset.splitDone = "1";
      const w = x.split(/\s+/);
      if (w.length > 14) return;
      const T = document.createDocumentFragment();
      w.forEach((E, O) => {
        const N = document.createElement("span");
        N.className = "rb-split-word", N.style.setProperty("--rb-i", String(O)), N.textContent = E, T.appendChild(N), O < w.length - 1 && T.appendChild(document.createTextNode(" "));
      }), b.textContent = "", b.appendChild(T);
    });
  }, []), S.useEffect(() => {
    const g = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches, b = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!g || b) return;
    let x = null;
    const w = (O) => {
      O && (O.style.setProperty("--plate-rx", "0deg"), O.style.setProperty("--plate-ry", "0deg"), O.style.setProperty("--glare-opacity", "0"));
    }, T = (O) => {
      const _ = O.target?.closest("figure.plate");
      if (_ !== x && (w(x), x = _), !_) return;
      const V = _.getBoundingClientRect();
      if (V.width === 0 || V.height === 0) return;
      const A = Math.min(1, Math.max(0, (O.clientX - V.left) / V.width)), L = Math.min(1, Math.max(0, (O.clientY - V.top) / V.height)), M = ((0.5 - L) * 3.4).toFixed(2), R = ((A - 0.5) * 3.4).toFixed(2);
      _.style.setProperty("--plate-rx", `${Math.max(-1.8, Math.min(1.8, Number(M)))}deg`), _.style.setProperty("--plate-ry", `${Math.max(-1.8, Math.min(1.8, Number(R)))}deg`), _.style.setProperty("--glare-x", `${(A * 100).toFixed(1)}%`), _.style.setProperty("--glare-y", `${(L * 100).toFixed(1)}%`), _.style.setProperty("--glare-opacity", "1");
    }, E = () => {
      w(x), x = null;
    };
    return document.addEventListener("pointermove", T, { passive: !0 }), document.addEventListener("pointerleave", E), () => {
      w(x), document.removeEventListener("pointermove", T), document.removeEventListener("pointerleave", E);
    };
  }, []), S.useEffect(() => {
    const g = (b) => {
      const w = b.target?.closest("[data-plate-full]");
      if (!w) return;
      b.preventDefault();
      const T = Tp() === "en", E = w.getAttribute("data-plate-full") || "";
      if (!E) return;
      const O = (T ? w.getAttribute("data-plate-title-en") : w.getAttribute("data-plate-title-es")) || w.getAttribute("data-plate-title-en") || "", N = (T ? w.getAttribute("data-plate-cap-en") : w.getAttribute("data-plate-cap-es")) || w.getAttribute("data-plate-cap-en") || "", _ = w.getAttribute("data-plate-article") || "", V = w.getAttribute("data-plate-loc") || "";
      c(!1), a({ fullSrc: E, title: O, caption: N, articleHref: _, locHref: V });
    };
    return document.addEventListener("click", g), () => document.removeEventListener("click", g);
  }, []);
  const y = e === "en";
  return /* @__PURE__ */ D.jsxs(Av, { children: [
    m.map(
      (g, b) => wl.createPortal(
        /* @__PURE__ */ D.jsx(tf, { to: g.target }, `cu-${b}-${g.target}`),
        g.el
      )
    ),
    f && wl.createPortal(
      /* @__PURE__ */ D.jsxs(
        Zg,
        {
          content: window.location.href,
          hoverScale: 1.02,
          tapScale: 0.97,
          "aria-label": y ? "Copy link to this narrative" : "Copiar enlace de esta narrativa",
          title: y ? "Copy link" : "Copiar enlace",
          className: "inline-flex cursor-pointer items-center gap-1.5 bg-transparent px-0 py-0 text-[13px] font-semibold text-[var(--accent-ink)] transition-colors hover:underline hover:underline-offset-4",
          children: [
            /* @__PURE__ */ D.jsx(
              Qg,
              {
                icon: /* @__PURE__ */ D.jsx(dg, { className: "h-3.5 w-3.5 shrink-0" }),
                copiedIcon: /* @__PURE__ */ D.jsx(fg, { className: "h-3.5 w-3.5 shrink-0" })
              }
            ),
            /* @__PURE__ */ D.jsx("span", { children: y ? "Copy link" : "Copiar enlace" })
          ]
        }
      ),
      f
    ),
    /* @__PURE__ */ D.jsx(
      pn.Root,
      {
        open: !!o,
        onOpenChange: (g) => {
          g || (a(null), c(!1));
        },
        children: /* @__PURE__ */ D.jsxs(pn.Portal, { children: [
          /* @__PURE__ */ D.jsx(pn.Overlay, { className: "fixed inset-0 z-[99990] bg-black/88 backdrop-blur-[2px]" }),
          /* @__PURE__ */ D.jsx(pn.Content, { className: "plate-dialog focus:outline-none", children: o && /* @__PURE__ */ D.jsxs("div", { className: "flex h-full flex-col", children: [
            /* @__PURE__ */ D.jsxs("div", { className: "flex flex-none items-center justify-between gap-3 border-b border-solid border-[#D9C9A8]/25 bg-[#180D06]/95 px-4 py-2.5 text-[#F7F1E3] sm:px-6", children: [
              /* @__PURE__ */ D.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ D.jsx(pn.Title, { className: "truncate font-display text-[15px] font-bold text-[#F7F1E3]", children: o.title || (y ? "Archival plate" : "Lámina de archivo") }),
                o.caption && /* @__PURE__ */ D.jsx(pn.Description, { className: "truncate text-[12px] text-[#CBB28A]", children: o.caption })
              ] }),
              /* @__PURE__ */ D.jsxs("div", { className: "flex shrink-0 items-center gap-2", children: [
                /* @__PURE__ */ D.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => c((g) => !g),
                    className: "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[4px] border border-solid border-[#D9C9A8]/40 bg-transparent px-2.5 text-[12px] font-semibold text-[#F7F1E3] hover:border-[#E59A63] hover:bg-[#C9713F]/20",
                    children: l ? /* @__PURE__ */ D.jsxs(D.Fragment, { children: [
                      /* @__PURE__ */ D.jsx(e4, { className: "h-3.5 w-3.5" }),
                      /* @__PURE__ */ D.jsx("span", { className: "max-sm:hidden", children: y ? "Fit" : "Ajustar" })
                    ] }) : /* @__PURE__ */ D.jsxs(D.Fragment, { children: [
                      /* @__PURE__ */ D.jsx(WV, { className: "h-3.5 w-3.5" }),
                      /* @__PURE__ */ D.jsx("span", { className: "max-sm:hidden", children: "Zoom 2x" })
                    ] })
                  }
                ),
                o.articleHref && /* @__PURE__ */ D.jsx(
                  "a",
                  {
                    href: o.articleHref,
                    className: "inline-flex h-8 items-center gap-1 rounded-[4px] border border-solid border-[#D9C9A8]/40 px-2.5 text-[12px] font-semibold text-[#F7F1E3] no-underline hover:border-[#E59A63] hover:bg-[#C9713F]/20 max-sm:hidden",
                    children: y ? "Open article" : "Ver artículo"
                  }
                ),
                o.locHref && /* @__PURE__ */ D.jsxs(
                  "a",
                  {
                    href: o.locHref,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "inline-flex h-8 items-center gap-1 rounded-[4px] border border-solid border-[#D9C9A8]/40 px-2.5 text-[12px] font-semibold text-[#F7F1E3] no-underline hover:border-[#E59A63] hover:bg-[#C9713F]/20 max-md:hidden",
                    children: [
                      /* @__PURE__ */ D.jsx("span", { children: y ? "Library of Congress" : "Original" }),
                      /* @__PURE__ */ D.jsx(ZV, { className: "h-3 w-3" })
                    ]
                  }
                ),
                /* @__PURE__ */ D.jsx(pn.Close, { asChild: !0, children: /* @__PURE__ */ D.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": y ? "Close plate viewer" : "Cerrar visor de lámina",
                    className: "inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-solid border-[#D9C9A8]/40 bg-transparent text-[#F7F1E3] hover:border-[#E59A63] hover:bg-[#C9713F]/20",
                    children: /* @__PURE__ */ D.jsx(hg, { className: "h-4 w-4" })
                  }
                ) })
              ] })
            ] }),
            /* @__PURE__ */ D.jsx(
              "div",
              {
                className: l ? "flex-1 cursor-zoom-out overflow-auto p-5 text-center" : "flex-1 cursor-zoom-in overflow-auto p-5 flex items-start justify-center",
                onClick: (g) => {
                  g.target.tagName === "IMG" ? c((b) => !b) : (a(null), c(!1));
                },
                children: /* @__PURE__ */ D.jsx(
                  "img",
                  {
                    src: o.fullSrc,
                    alt: o.caption || o.title,
                    className: l ? "inline-block h-auto max-w-none w-[190%] bg-white shadow-2xl" : "block h-auto max-w-[min(1120px,100%)] bg-white shadow-2xl"
                  }
                )
              }
            )
          ] }) })
        ] })
      }
    )
  ] });
};
function v8() {
  const e = document.querySelector("main article.page.index"), i = e?.querySelector(".wall");
  if (!e || !i) return;
  const o = kV(i);
  if (o.jurisdictions.length === 0) return;
  let a = e.querySelector("#papers-island-root");
  a || (a = document.createElement("div"), a.id = "papers-island-root", e.appendChild(a)), document.body.classList.add("papers-v3", "papers-v3-ready", "has-animate-progress"), Jg.createRoot(a).render(
    /* @__PURE__ */ D.jsx(S.StrictMode, { children: /* @__PURE__ */ D.jsx(Iy, { features: qy, children: /* @__PURE__ */ D.jsx(Qy, { reducedMotion: "user", children: /* @__PURE__ */ D.jsx(
      g8,
      {
        jurisdictions: o.jurisdictions,
        totals: o.totals
      }
    ) }) }) })
  );
}
function b8() {
  const e = document.createElement("div");
  e.id = "narrative-enhancer-root", document.body.appendChild(e), document.body.classList.add("has-animate-progress"), Jg.createRoot(e).render(
    /* @__PURE__ */ D.jsx(S.StrictMode, { children: /* @__PURE__ */ D.jsx(Iy, { features: qy, children: /* @__PURE__ */ D.jsx(Qy, { reducedMotion: "user", children: /* @__PURE__ */ D.jsx(y8, {}) }) }) })
  );
}
function S8() {
  const e = document.createElement("div");
  e.id = "scroll-hairline-root", document.body.appendChild(e), document.body.classList.add("has-animate-progress"), Jg.createRoot(e).render(
    /* @__PURE__ */ D.jsx(S.StrictMode, { children: /* @__PURE__ */ D.jsx(Iy, { features: qy, children: /* @__PURE__ */ D.jsx(Qy, { reducedMotion: "user", children: /* @__PURE__ */ D.jsx(Av, {}) }) }) })
  );
}
function MC() {
  const e = document.body.dataset.island;
  e === "papers" ? v8() : e === "narratives" || e === "narrative-feature" ? b8() : e === "scroll-progress" && S8();
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", MC, { once: !0 }) : MC();
const x8 = {
  layout: {
    ProjectionNode: Fj,
    Lifecycle: z5
  }
}, T8 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  layout: x8
}, Symbol.toStringTag, { value: "Module" }));
