import "./modulepreload-polyfill-B5Qt9EMX.js";
import { g as U } from "./gsap-SFc2wnMY.js";
import {
  l as Br,
  O as xs,
  d as Xo,
  F as ao,
  t as zt,
  U as vr,
  V as it,
  W as ur,
  H as hr,
  n as Ts,
  f as Ms,
  g as yr,
  u as Ft,
  a as Fr,
  m as Cs,
  R as Es,
  h as As,
  r as Ps,
  k as ks,
  q as Rs,
  e as Ls,
  A as $o,
  b as Ds,
  N as Ns,
  j as lo,
  B as Is,
  L as co,
  G as Os,
  v as Bs,
  S as ji,
  s as Fs,
  P as zs,
  c as Hs,
  p as uo,
  T as Us,
  o as Ws,
  i as Ys,
  M as qs,
  I as Xs,
  D as $s,
  C as Gs,
} from "./three-DDMYqeg8.js";
function Vs(o, e) {
  for (var r = 0; r < e.length; r++) {
    var i = e[r];
    (i.enumerable = i.enumerable || !1),
      (i.configurable = !0),
      "value" in i && (i.writable = !0),
      Object.defineProperty(o, i.key, i);
  }
}
function Qs(o, e, r) {
  return e && Vs(o.prototype, e), o;
}
/*!
 * Observer 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
 */ var Me,
  fr,
  Je,
  Ht,
  Ut,
  mi,
  Go,
  Qt,
  _i,
  Vo,
  At,
  ft,
  Qo,
  jo = function () {
    return (
      Me ||
      (typeof window < "u" && (Me = window.gsap) && Me.registerPlugin && Me)
    );
  },
  Ko = 1,
  gi = [],
  F = [],
  yt = [],
  Oi = Date.now,
  zr = function (e, r) {
    return r;
  },
  js = function () {
    var e = _i.core,
      r = e.bridge || {},
      i = e._scrollers,
      t = e._proxies;
    i.push.apply(i, F),
      t.push.apply(t, yt),
      (F = i),
      (yt = t),
      (zr = function (n, a) {
        return r[n](a);
      });
  },
  Wt = function (e, r) {
    return ~yt.indexOf(e) && yt[yt.indexOf(e) + 1][r];
  },
  Bi = function (e) {
    return !!~Vo.indexOf(e);
  },
  ze = function (e, r, i, t, s) {
    return e.addEventListener(r, i, { passive: t !== !1, capture: !!s });
  },
  Fe = function (e, r, i, t) {
    return e.removeEventListener(r, i, !!t);
  },
  Ki = "scrollLeft",
  Zi = "scrollTop",
  Hr = function () {
    return (At && At.isPressed) || F.cache++;
  },
  wr = function (e, r) {
    var i = function t(s) {
      if (s || s === 0) {
        Ko && (Je.history.scrollRestoration = "manual");
        var n = At && At.isPressed;
        (s = t.v = Math.round(s) || (At && At.iOS ? 1 : 0)),
          e(s),
          (t.cacheID = F.cache),
          n && zr("ss", s);
      } else
        (r || F.cache !== t.cacheID || zr("ref")) &&
          ((t.cacheID = F.cache), (t.v = e()));
      return t.v + t.offset;
    };
    return (i.offset = 0), e && i;
  },
  Ye = {
    s: Ki,
    p: "left",
    p2: "Left",
    os: "right",
    os2: "Right",
    d: "width",
    d2: "Width",
    a: "x",
    sc: wr(function (o) {
      return arguments.length
        ? Je.scrollTo(o, _e.sc())
        : Je.pageXOffset || Ht[Ki] || Ut[Ki] || mi[Ki] || 0;
    }),
  },
  _e = {
    s: Zi,
    p: "top",
    p2: "Top",
    os: "bottom",
    os2: "Bottom",
    d: "height",
    d2: "Height",
    a: "y",
    op: Ye,
    sc: wr(function (o) {
      return arguments.length
        ? Je.scrollTo(Ye.sc(), o)
        : Je.pageYOffset || Ht[Zi] || Ut[Zi] || mi[Zi] || 0;
    }),
  },
  Xe = function (e, r) {
    return (
      ((r && r._ctx && r._ctx.selector) || Me.utils.toArray)(e)[0] ||
      (typeof e == "string" && Me.config().nullTargetWarn !== !1
        ? console.warn("Element not found:", e)
        : null)
    );
  },
  Ks = function (e, r) {
    for (var i = r.length; i--; ) if (r[i] === e || r[i].contains(e)) return !0;
    return !1;
  },
  Yt = function (e, r) {
    var i = r.s,
      t = r.sc;
    Bi(e) && (e = Ht.scrollingElement || Ut);
    var s = F.indexOf(e),
      n = t === _e.sc ? 1 : 2;
    !~s && (s = F.push(e) - 1), F[s + n] || ze(e, "scroll", Hr);
    var a = F[s + n],
      c =
        a ||
        (F[s + n] =
          wr(Wt(e, i), !0) ||
          (Bi(e)
            ? t
            : wr(function (m) {
                return arguments.length ? (e[i] = m) : e[i];
              })));
    return (
      (c.target = e),
      a || (c.smooth = Me.getProperty(e, "scrollBehavior") === "smooth"),
      c
    );
  },
  Ur = function (e, r, i) {
    var t = e,
      s = e,
      n = Oi(),
      a = n,
      c = r || 50,
      m = Math.max(500, c * 3),
      d = function (g, L) {
        var E = Oi();
        L || E - n > c
          ? ((s = t), (t = g), (a = n), (n = E))
          : i
          ? (t += g)
          : (t = s + ((g - s) / (E - a)) * (n - a));
      },
      p = function () {
        (s = t = i ? 0 : t), (a = n = 0);
      },
      f = function (g) {
        var L = a,
          E = s,
          C = Oi();
        return (
          (g || g === 0) && g !== t && d(g),
          n === a || C - a > m
            ? 0
            : ((t + (i ? E : -E)) / ((i ? C : n) - L)) * 1e3
        );
      };
    return { update: d, reset: p, getVelocity: f };
  },
  Ei = function (e, r) {
    return (
      r && !e._gsapAllow && e.cancelable !== !1 && e.preventDefault(),
      e.changedTouches ? e.changedTouches[0] : e
    );
  },
  ho = function (e) {
    var r = Math.max.apply(Math, e),
      i = Math.min.apply(Math, e);
    return Math.abs(r) >= Math.abs(i) ? r : i;
  },
  Zo = function () {
    (_i = Me.core.globals().ScrollTrigger), _i && _i.core && js();
  },
  Jo = function (e) {
    return (
      (Me = e || jo()),
      !fr &&
        Me &&
        typeof document < "u" &&
        document.body &&
        ((Je = window),
        (Ht = document),
        (Ut = Ht.documentElement),
        (mi = Ht.body),
        (Vo = [Je, Ht, Ut, mi]),
        Me.utils.clamp,
        (Qo = Me.core.context || function () {}),
        (Qt = "onpointerenter" in mi ? "pointer" : "mouse"),
        (Go = le.isTouch =
          Je.matchMedia &&
          Je.matchMedia("(hover: none), (pointer: coarse)").matches
            ? 1
            : "ontouchstart" in Je ||
              navigator.maxTouchPoints > 0 ||
              navigator.msMaxTouchPoints > 0
            ? 2
            : 0),
        (ft = le.eventTypes =
          (
            "ontouchstart" in Ut
              ? "touchstart,touchmove,touchcancel,touchend"
              : "onpointerdown" in Ut
              ? "pointerdown,pointermove,pointercancel,pointerup"
              : "mousedown,mousemove,mouseup,mouseup"
          ).split(",")),
        setTimeout(function () {
          return (Ko = 0);
        }, 500),
        (fr = 1)),
      _i || Zo(),
      fr
    );
  };
Ye.op = _e;
F.cache = 0;
var le = (function () {
  function o(r) {
    this.init(r);
  }
  var e = o.prototype;
  return (
    (e.init = function (i) {
      fr || Jo(Me) || console.warn("Please gsap.registerPlugin(Observer)"),
        _i || Zo();
      var t = i.tolerance,
        s = i.dragMinimum,
        n = i.type,
        a = i.target,
        c = i.lineHeight,
        m = i.debounce,
        d = i.preventDefault,
        p = i.onStop,
        f = i.onStopDelay,
        h = i.ignore,
        g = i.wheelSpeed,
        L = i.event,
        E = i.onDragStart,
        C = i.onDragEnd,
        w = i.onDrag,
        D = i.onPress,
        y = i.onRelease,
        K = i.onRight,
        N = i.onLeft,
        x = i.onUp,
        ce = i.onDown,
        de = i.onChangeX,
        b = i.onChangeY,
        oe = i.onChange,
        T = i.onToggleX,
        nt = i.onToggleY,
        te = i.onHover,
        pe = i.onHoverEnd,
        ve = i.onMove,
        X = i.ignoreCheck,
        Z = i.isNormalizer,
        J = i.onGestureStart,
        l = i.onGestureEnd,
        O = i.onWheel,
        Ce = i.onEnable,
        $e = i.onDisable,
        et = i.onClick,
        wt = i.scrollSpeed,
        Ee = i.capture,
        ue = i.allowClicks,
        Ie = i.lockAxis,
        Ae = i.onLockAxis;
      (this.target = a = Xe(a) || Ut),
        (this.vars = i),
        h && (h = Me.utils.toArray(h)),
        (t = t || 1e-9),
        (s = s || 0),
        (g = g || 1),
        (wt = wt || 1),
        (n = n || "wheel,touch,pointer"),
        (m = m !== !1),
        c || (c = parseFloat(Je.getComputedStyle(mi).lineHeight) || 22);
      var kt,
        Oe,
        Be,
        W,
        se,
        qe,
        Ge,
        u = this,
        Ve = 0,
        bt = 0,
        Rt = i.passive || (!d && i.passive !== !1),
        ie = Yt(a, Ye),
        St = Yt(a, _e),
        Lt = ie(),
        qt = St(),
        ye =
          ~n.indexOf("touch") &&
          !~n.indexOf("pointer") &&
          ft[0] === "pointerdown",
        Dt = Bi(a),
        ne = a.ownerDocument || Ht,
        at = [0, 0, 0],
        tt = [0, 0, 0],
        xt = 0,
        xi = function () {
          return (xt = Oi());
        },
        he = function (M, Y) {
          return (
            ((u.event = M) && h && Ks(M.target, h)) ||
            (Y && ye && M.pointerType !== "touch") ||
            (X && X(M, Y))
          );
        },
        Gi = function () {
          u._vx.reset(), u._vy.reset(), Oe.pause(), p && p(u);
        },
        Tt = function () {
          var M = (u.deltaX = ho(at)),
            Y = (u.deltaY = ho(tt)),
            _ = Math.abs(M) >= t,
            P = Math.abs(Y) >= t;
          oe && (_ || P) && oe(u, M, Y, at, tt),
            _ &&
              (K && u.deltaX > 0 && K(u),
              N && u.deltaX < 0 && N(u),
              de && de(u),
              T && u.deltaX < 0 != Ve < 0 && T(u),
              (Ve = u.deltaX),
              (at[0] = at[1] = at[2] = 0)),
            P &&
              (ce && u.deltaY > 0 && ce(u),
              x && u.deltaY < 0 && x(u),
              b && b(u),
              nt && u.deltaY < 0 != bt < 0 && nt(u),
              (bt = u.deltaY),
              (tt[0] = tt[1] = tt[2] = 0)),
            (W || Be) &&
              (ve && ve(u),
              Be && (E && Be === 1 && E(u), w && w(u), (Be = 0)),
              (W = !1)),
            qe && !(qe = !1) && Ae && Ae(u),
            se && (O(u), (se = !1)),
            (kt = 0);
        },
        si = function (M, Y, _) {
          (at[_] += M),
            (tt[_] += Y),
            u._vx.update(M),
            u._vy.update(Y),
            m ? kt || (kt = requestAnimationFrame(Tt)) : Tt();
        },
        ni = function (M, Y) {
          Ie &&
            !Ge &&
            ((u.axis = Ge = Math.abs(M) > Math.abs(Y) ? "x" : "y"), (qe = !0)),
            Ge !== "y" && ((at[2] += M), u._vx.update(M, !0)),
            Ge !== "x" && ((tt[2] += Y), u._vy.update(Y, !0)),
            m ? kt || (kt = requestAnimationFrame(Tt)) : Tt();
        },
        Nt = function (M) {
          if (!he(M, 1)) {
            M = Ei(M, d);
            var Y = M.clientX,
              _ = M.clientY,
              P = Y - u.x,
              S = _ - u.y,
              k = u.isDragging;
            (u.x = Y),
              (u.y = _),
              (k ||
                ((P || S) &&
                  (Math.abs(u.startX - Y) >= s ||
                    Math.abs(u.startY - _) >= s))) &&
                (Be || (Be = k ? 2 : 1), k || (u.isDragging = !0), ni(P, S));
          }
        },
        Xt = (u.onPress = function (R) {
          he(R, 1) ||
            (R && R.button) ||
            ((u.axis = Ge = null),
            Oe.pause(),
            (u.isPressed = !0),
            (R = Ei(R)),
            (Ve = bt = 0),
            (u.startX = u.x = R.clientX),
            (u.startY = u.y = R.clientY),
            u._vx.reset(),
            u._vy.reset(),
            ze(Z ? a : ne, ft[1], Nt, Rt, !0),
            (u.deltaX = u.deltaY = 0),
            D && D(u));
        }),
        z = (u.onRelease = function (R) {
          if (!he(R, 1)) {
            Fe(Z ? a : ne, ft[1], Nt, !0);
            var M = !isNaN(u.y - u.startY),
              Y = u.isDragging,
              _ =
                Y &&
                (Math.abs(u.x - u.startX) > 3 || Math.abs(u.y - u.startY) > 3),
              P = Ei(R);
            !_ &&
              M &&
              (u._vx.reset(),
              u._vy.reset(),
              d &&
                ue &&
                Me.delayedCall(0.08, function () {
                  if (Oi() - xt > 300 && !R.defaultPrevented) {
                    if (R.target.click) R.target.click();
                    else if (ne.createEvent) {
                      var S = ne.createEvent("MouseEvents");
                      S.initMouseEvent(
                        "click",
                        !0,
                        !0,
                        Je,
                        1,
                        P.screenX,
                        P.screenY,
                        P.clientX,
                        P.clientY,
                        !1,
                        !1,
                        !1,
                        !1,
                        0,
                        null
                      ),
                        R.target.dispatchEvent(S);
                    }
                  }
                })),
              (u.isDragging = u.isGesturing = u.isPressed = !1),
              p && Y && !Z && Oe.restart(!0),
              Be && Tt(),
              C && Y && C(u),
              y && y(u, _);
          }
        }),
        $t = function (M) {
          return (
            M.touches &&
            M.touches.length > 1 &&
            (u.isGesturing = !0) &&
            J(M, u.isDragging)
          );
        },
        lt = function () {
          return (u.isGesturing = !1) || l(u);
        },
        ct = function (M) {
          if (!he(M)) {
            var Y = ie(),
              _ = St();
            si((Y - Lt) * wt, (_ - qt) * wt, 1),
              (Lt = Y),
              (qt = _),
              p && Oe.restart(!0);
          }
        },
        ut = function (M) {
          if (!he(M)) {
            (M = Ei(M, d)), O && (se = !0);
            var Y =
              (M.deltaMode === 1 ? c : M.deltaMode === 2 ? Je.innerHeight : 1) *
              g;
            si(M.deltaX * Y, M.deltaY * Y, 0), p && !Z && Oe.restart(!0);
          }
        },
        Gt = function (M) {
          if (!he(M)) {
            var Y = M.clientX,
              _ = M.clientY,
              P = Y - u.x,
              S = _ - u.y;
            (u.x = Y),
              (u.y = _),
              (W = !0),
              p && Oe.restart(!0),
              (P || S) && ni(P, S);
          }
        },
        ai = function (M) {
          (u.event = M), te(u);
        },
        Mt = function (M) {
          (u.event = M), pe(u);
        },
        Ti = function (M) {
          return he(M) || (Ei(M, d) && et(u));
        };
      (Oe = u._dc = Me.delayedCall(f || 0.25, Gi).pause()),
        (u.deltaX = u.deltaY = 0),
        (u._vx = Ur(0, 50, !0)),
        (u._vy = Ur(0, 50, !0)),
        (u.scrollX = ie),
        (u.scrollY = St),
        (u.isDragging = u.isGesturing = u.isPressed = !1),
        Qo(this),
        (u.enable = function (R) {
          return (
            u.isEnabled ||
              (ze(Dt ? ne : a, "scroll", Hr),
              n.indexOf("scroll") >= 0 && ze(Dt ? ne : a, "scroll", ct, Rt, Ee),
              n.indexOf("wheel") >= 0 && ze(a, "wheel", ut, Rt, Ee),
              ((n.indexOf("touch") >= 0 && Go) || n.indexOf("pointer") >= 0) &&
                (ze(a, ft[0], Xt, Rt, Ee),
                ze(ne, ft[2], z),
                ze(ne, ft[3], z),
                ue && ze(a, "click", xi, !0, !0),
                et && ze(a, "click", Ti),
                J && ze(ne, "gesturestart", $t),
                l && ze(ne, "gestureend", lt),
                te && ze(a, Qt + "enter", ai),
                pe && ze(a, Qt + "leave", Mt),
                ve && ze(a, Qt + "move", Gt)),
              (u.isEnabled = !0),
              (u.isDragging = u.isGesturing = u.isPressed = W = Be = !1),
              u._vx.reset(),
              u._vy.reset(),
              (Lt = ie()),
              (qt = St()),
              R && R.type && Xt(R),
              Ce && Ce(u)),
            u
          );
        }),
        (u.disable = function () {
          u.isEnabled &&
            (gi.filter(function (R) {
              return R !== u && Bi(R.target);
            }).length || Fe(Dt ? ne : a, "scroll", Hr),
            u.isPressed &&
              (u._vx.reset(), u._vy.reset(), Fe(Z ? a : ne, ft[1], Nt, !0)),
            Fe(Dt ? ne : a, "scroll", ct, Ee),
            Fe(a, "wheel", ut, Ee),
            Fe(a, ft[0], Xt, Ee),
            Fe(ne, ft[2], z),
            Fe(ne, ft[3], z),
            Fe(a, "click", xi, !0),
            Fe(a, "click", Ti),
            Fe(ne, "gesturestart", $t),
            Fe(ne, "gestureend", lt),
            Fe(a, Qt + "enter", ai),
            Fe(a, Qt + "leave", Mt),
            Fe(a, Qt + "move", Gt),
            (u.isEnabled = u.isPressed = u.isDragging = !1),
            $e && $e(u));
        }),
        (u.kill = u.revert =
          function () {
            u.disable();
            var R = gi.indexOf(u);
            R >= 0 && gi.splice(R, 1), At === u && (At = 0);
          }),
        gi.push(u),
        Z && Bi(a) && (At = u),
        u.enable(L);
    }),
    Qs(o, [
      {
        key: "velocityX",
        get: function () {
          return this._vx.getVelocity();
        },
      },
      {
        key: "velocityY",
        get: function () {
          return this._vy.getVelocity();
        },
      },
    ]),
    o
  );
})();
le.version = "3.15.0";
le.create = function (o) {
  return new le(o);
};
le.register = Jo;
le.getAll = function () {
  return gi.slice();
};
le.getById = function (o) {
  return gi.filter(function (e) {
    return e.vars.id === o;
  })[0];
};
jo() && Me.registerPlugin(le);
/*!
 * ScrollTrigger 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
 */ var v,
  fi,
  B,
  $,
  Ze,
  q,
  Kr,
  br,
  Xi,
  Fi,
  Pi,
  Ji,
  Le,
  Mr,
  Wr,
  Ue,
  fo,
  po,
  di,
  es,
  Er,
  ts,
  He,
  Yr,
  is,
  rs,
  Bt,
  qr,
  Zr,
  vi,
  Jr,
  zi,
  Xr,
  Ar,
  er = 1,
  De = Date.now,
  Pr = De(),
  st = 0,
  ki = 0,
  go = function (e, r, i) {
    var t = Ke(e) && (e.substr(0, 6) === "clamp(" || e.indexOf("max") > -1);
    return (i["_" + r + "Clamp"] = t), t ? e.substr(6, e.length - 7) : e;
  },
  mo = function (e, r) {
    return r && (!Ke(e) || e.substr(0, 6) !== "clamp(")
      ? "clamp(" + e + ")"
      : e;
  },
  Zs = function o() {
    return ki && requestAnimationFrame(o);
  },
  _o = function () {
    return (Mr = 1);
  },
  vo = function () {
    return (Mr = 0);
  },
  _t = function (e) {
    return e;
  },
  Ri = function (e) {
    return Math.round(e * 1e5) / 1e5 || 0;
  },
  os = function () {
    return typeof window < "u";
  },
  ss = function () {
    return v || (os() && (v = window.gsap) && v.registerPlugin && v);
  },
  ii = function (e) {
    return !!~Kr.indexOf(e);
  },
  ns = function (e) {
    return (
      (e === "Height" ? Jr : B["inner" + e]) ||
      Ze["client" + e] ||
      q["client" + e]
    );
  },
  as = function (e) {
    return (
      Wt(e, "getBoundingClientRect") ||
      (ii(e)
        ? function () {
            return (_r.width = B.innerWidth), (_r.height = Jr), _r;
          }
        : function () {
            return Et(e);
          })
    );
  },
  Js = function (e, r, i) {
    var t = i.d,
      s = i.d2,
      n = i.a;
    return (n = Wt(e, "getBoundingClientRect"))
      ? function () {
          return n()[t];
        }
      : function () {
          return (r ? ns(s) : e["client" + s]) || 0;
        };
  },
  en = function (e, r) {
    return !r || ~yt.indexOf(e)
      ? as(e)
      : function () {
          return _r;
        };
  },
  vt = function (e, r) {
    var i = r.s,
      t = r.d2,
      s = r.d,
      n = r.a;
    return Math.max(
      0,
      (i = "scroll" + t) && (n = Wt(e, i))
        ? n() - as(e)()[s]
        : ii(e)
        ? (Ze[i] || q[i]) - ns(t)
        : e[i] - e["offset" + t]
    );
  },
  tr = function (e, r) {
    for (var i = 0; i < di.length; i += 3)
      (!r || ~r.indexOf(di[i + 1])) && e(di[i], di[i + 1], di[i + 2]);
  },
  Ke = function (e) {
    return typeof e == "string";
  },
  Ne = function (e) {
    return typeof e == "function";
  },
  Li = function (e) {
    return typeof e == "number";
  },
  jt = function (e) {
    return typeof e == "object";
  },
  Ai = function (e, r, i) {
    return e && e.progress(r ? 0 : 1) && i && e.pause();
  },
  li = function (e, r, i) {
    if (e.enabled) {
      var t = e._ctx
        ? e._ctx.add(function () {
            return r(e, i);
          })
        : r(e, i);
      t && t.totalTime && (e.callbackAnimation = t);
    }
  },
  ci = Math.abs,
  ls = "left",
  cs = "top",
  eo = "right",
  to = "bottom",
  Jt = "width",
  ei = "height",
  Hi = "Right",
  Ui = "Left",
  Wi = "Top",
  Yi = "Bottom",
  fe = "padding",
  rt = "margin",
  wi = "Width",
  io = "Height",
  me = "px",
  ot = function (e) {
    return B.getComputedStyle(
      e.nodeType === Node.DOCUMENT_NODE ? e.scrollingElement : e
    );
  },
  tn = function (e) {
    var r = ot(e).position;
    e.style.position = r === "absolute" || r === "fixed" ? r : "relative";
  },
  yo = function (e, r) {
    for (var i in r) i in e || (e[i] = r[i]);
    return e;
  },
  Et = function (e, r) {
    var i =
        r &&
        ot(e)[Wr] !== "matrix(1, 0, 0, 1, 0, 0)" &&
        v
          .to(e, {
            x: 0,
            y: 0,
            xPercent: 0,
            yPercent: 0,
            rotation: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            skewX: 0,
            skewY: 0,
          })
          .progress(1),
      t = e.getBoundingClientRect
        ? e.getBoundingClientRect()
        : e.scrollingElement.getBoundingClientRect();
    return i && i.progress(0).kill(), t;
  },
  Sr = function (e, r) {
    var i = r.d2;
    return e["offset" + i] || e["client" + i] || 0;
  },
  us = function (e) {
    var r = [],
      i = e.labels,
      t = e.duration(),
      s;
    for (s in i) r.push(i[s] / t);
    return r;
  },
  rn = function (e) {
    return function (r) {
      return v.utils.snap(us(e), r);
    };
  },
  ro = function (e) {
    var r = v.utils.snap(e),
      i =
        Array.isArray(e) &&
        e.slice(0).sort(function (t, s) {
          return t - s;
        });
    return i
      ? function (t, s, n) {
          n === void 0 && (n = 0.001);
          var a;
          if (!s) return r(t);
          if (s > 0) {
            for (t -= n, a = 0; a < i.length; a++) if (i[a] >= t) return i[a];
            return i[a - 1];
          } else for (a = i.length, t += n; a--; ) if (i[a] <= t) return i[a];
          return i[0];
        }
      : function (t, s, n) {
          n === void 0 && (n = 0.001);
          var a = r(t);
          return !s || Math.abs(a - t) < n || a - t < 0 == s < 0
            ? a
            : r(s < 0 ? t - e : t + e);
        };
  },
  on = function (e) {
    return function (r, i) {
      return ro(us(e))(r, i.direction);
    };
  },
  ir = function (e, r, i, t) {
    return i.split(",").forEach(function (s) {
      return e(r, s, t);
    });
  },
  Se = function (e, r, i, t, s) {
    return e.addEventListener(r, i, { passive: !t, capture: !!s });
  },
  be = function (e, r, i, t) {
    return e.removeEventListener(r, i, !!t);
  },
  rr = function (e, r, i) {
    (i = i && i.wheelHandler), i && (e(r, "wheel", i), e(r, "touchmove", i));
  },
  wo = {
    startColor: "green",
    endColor: "red",
    indent: 0,
    fontSize: "16px",
    fontWeight: "normal",
  },
  or = { toggleActions: "play", anticipatePin: 0 },
  xr = { top: 0, left: 0, center: 0.5, bottom: 1, right: 1 },
  dr = function (e, r) {
    if (Ke(e)) {
      var i = e.indexOf("="),
        t = ~i ? +(e.charAt(i - 1) + 1) * parseFloat(e.substr(i + 1)) : 0;
      ~i && (e.indexOf("%") > i && (t *= r / 100), (e = e.substr(0, i - 1))),
        (e =
          t +
          (e in xr
            ? xr[e] * r
            : ~e.indexOf("%")
            ? (parseFloat(e) * r) / 100
            : parseFloat(e) || 0));
    }
    return e;
  },
  sr = function (e, r, i, t, s, n, a, c) {
    var m = s.startColor,
      d = s.endColor,
      p = s.fontSize,
      f = s.indent,
      h = s.fontWeight,
      g = $.createElement("div"),
      L = ii(i) || Wt(i, "pinType") === "fixed",
      E = e.indexOf("scroller") !== -1,
      C = L ? q : i.tagName === "IFRAME" ? i.contentDocument.body : i,
      w = e.indexOf("start") !== -1,
      D = w ? m : d,
      y =
        "border-color:" +
        D +
        ";font-size:" +
        p +
        ";color:" +
        D +
        ";font-weight:" +
        h +
        ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
    return (
      (y += "position:" + ((E || c) && L ? "fixed;" : "absolute;")),
      (E || c || !L) &&
        (y += (t === _e ? eo : to) + ":" + (n + parseFloat(f)) + "px;"),
      a &&
        (y +=
          "box-sizing:border-box;text-align:left;width:" +
          a.offsetWidth +
          "px;"),
      (g._isStart = w),
      g.setAttribute("class", "gsap-marker-" + e + (r ? " marker-" + r : "")),
      (g.style.cssText = y),
      (g.innerText = r || r === 0 ? e + "-" + r : e),
      C.children[0] ? C.insertBefore(g, C.children[0]) : C.appendChild(g),
      (g._offset = g["offset" + t.op.d2]),
      pr(g, 0, t, w),
      g
    );
  },
  pr = function (e, r, i, t) {
    var s = { display: "block" },
      n = i[t ? "os2" : "p2"],
      a = i[t ? "p2" : "os2"];
    (e._isFlipped = t),
      (s[i.a + "Percent"] = t ? -100 : 0),
      (s[i.a] = t ? "1px" : 0),
      (s["border" + n + wi] = 1),
      (s["border" + a + wi] = 0),
      (s[i.p] = r + "px"),
      v.set(e, s);
  },
  I = [],
  $r = {},
  $i,
  bo = function () {
    return De() - st > 34 && ($i || ($i = requestAnimationFrame(Pt)));
  },
  ui = function () {
    (!He || !He.isPressed || He.startX > q.clientWidth) &&
      (F.cache++,
      He ? $i || ($i = requestAnimationFrame(Pt)) : Pt(),
      st || oi("scrollStart"),
      (st = De()));
  },
  kr = function () {
    (rs = B.innerWidth), (is = B.innerHeight);
  },
  Di = function (e) {
    F.cache++,
      (e === !0 ||
        (!Le &&
          !ts &&
          !$.fullscreenElement &&
          !$.webkitFullscreenElement &&
          (!Yr ||
            rs !== B.innerWidth ||
            Math.abs(B.innerHeight - is) > B.innerHeight * 0.25))) &&
        br.restart(!0);
  },
  ri = {},
  sn = [],
  hs = function o() {
    return be(A, "scrollEnd", o) || Kt(!0);
  },
  oi = function (e) {
    return (
      (ri[e] &&
        ri[e].map(function (r) {
          return r();
        })) ||
      sn
    );
  },
  je = [],
  fs = function (e) {
    for (var r = 0; r < je.length; r += 5)
      (!e || (je[r + 4] && je[r + 4].query === e)) &&
        ((je[r].style.cssText = je[r + 1]),
        je[r].getBBox && je[r].setAttribute("transform", je[r + 2] || ""),
        (je[r + 3].uncache = 1));
  },
  ds = function () {
    return F.forEach(function (e) {
      return Ne(e) && ++e.cacheID && (e.rec = e());
    });
  },
  oo = function (e, r) {
    var i;
    for (Ue = 0; Ue < I.length; Ue++)
      (i = I[Ue]),
        i && (!r || i._ctx === r) && (e ? i.kill(1) : i.revert(!0, !0));
    (zi = !0), r && fs(r), r || oi("revert");
  },
  ps = function (e, r) {
    F.cache++,
      (r || !We) &&
        F.forEach(function (i) {
          return Ne(i) && i.cacheID++ && (i.rec = 0);
        }),
      Ke(e) && (B.history.scrollRestoration = Zr = e);
  },
  We,
  ti = 0,
  So,
  nn = function () {
    if (So !== ti) {
      var e = (So = ti);
      requestAnimationFrame(function () {
        return e === ti && Kt(!0);
      });
    }
  },
  gs = function () {
    q.appendChild(vi),
      (Jr = (!He && vi.offsetHeight) || B.innerHeight),
      q.removeChild(vi);
  },
  xo = function (e) {
    return Xi(
      ".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end"
    ).forEach(function (r) {
      return (r.style.display = e ? "none" : "block");
    });
  },
  Kt = function (e, r) {
    if (
      ((Ze = $.documentElement),
      (q = $.body),
      (Kr = [B, $, Ze, q]),
      st && !e && !zi)
    ) {
      Se(A, "scrollEnd", hs);
      return;
    }
    gs(), (We = A.isRefreshing = !0), zi || ds();
    var i = oi("refreshInit");
    es && A.sort(),
      r || oo(),
      F.forEach(function (t) {
        Ne(t) && (t.smooth && (t.target.style.scrollBehavior = "auto"), t(0));
      }),
      I.slice(0).forEach(function (t) {
        return t.refresh();
      }),
      (zi = !1),
      I.forEach(function (t) {
        if (t._subPinOffset && t.pin) {
          var s = t.vars.horizontal ? "offsetWidth" : "offsetHeight",
            n = t.pin[s];
          t.revert(!0, 1), t.adjustPinSpacing(t.pin[s] - n), t.refresh();
        }
      }),
      (Xr = 1),
      xo(!0),
      I.forEach(function (t) {
        var s = vt(t.scroller, t._dir),
          n = t.vars.end === "max" || (t._endClamp && t.end > s),
          a = t._startClamp && t.start >= s;
        (n || a) &&
          t.setPositions(
            a ? s - 1 : t.start,
            n ? Math.max(a ? s : t.start + 1, s) : t.end,
            !0
          );
      }),
      xo(!1),
      (Xr = 0),
      i.forEach(function (t) {
        return t && t.render && t.render(-1);
      }),
      F.forEach(function (t) {
        Ne(t) &&
          (t.smooth &&
            requestAnimationFrame(function () {
              return (t.target.style.scrollBehavior = "smooth");
            }),
          t.rec && t(t.rec));
      }),
      ps(Zr, 1),
      br.pause(),
      ti++,
      (We = 2),
      Pt(2),
      I.forEach(function (t) {
        return Ne(t.vars.onRefresh) && t.vars.onRefresh(t);
      }),
      (We = A.isRefreshing = !1),
      oi("refresh");
  },
  Gr = 0,
  gr = 1,
  qi,
  Pt = function (e) {
    if (e === 2 || (!We && !zi)) {
      (A.isUpdating = !0), qi && qi.update(0);
      var r = I.length,
        i = De(),
        t = i - Pr >= 50,
        s = r && I[0].scroll();
      if (
        ((gr = Gr > s ? -1 : 1),
        We || (Gr = s),
        t &&
          (st && !Mr && i - st > 200 && ((st = 0), oi("scrollEnd")),
          (Pi = Pr),
          (Pr = i)),
        gr < 0)
      ) {
        for (Ue = r; Ue-- > 0; ) I[Ue] && I[Ue].update(0, t);
        gr = 1;
      } else for (Ue = 0; Ue < r; Ue++) I[Ue] && I[Ue].update(0, t);
      A.isUpdating = !1;
    }
    $i = 0;
  },
  Vr = [
    ls,
    cs,
    to,
    eo,
    rt + Yi,
    rt + Hi,
    rt + Wi,
    rt + Ui,
    "display",
    "flexShrink",
    "float",
    "zIndex",
    "gridColumnStart",
    "gridColumnEnd",
    "gridRowStart",
    "gridRowEnd",
    "gridArea",
    "justifySelf",
    "alignSelf",
    "placeSelf",
    "order",
  ],
  mr = Vr.concat([
    Jt,
    ei,
    "boxSizing",
    "max" + wi,
    "max" + io,
    "position",
    rt,
    fe,
    fe + Wi,
    fe + Hi,
    fe + Yi,
    fe + Ui,
  ]),
  an = function (e, r, i) {
    yi(i);
    var t = e._gsap;
    if (t.spacerIsNative) yi(t.spacerState);
    else if (e._gsap.swappedIn) {
      var s = r.parentNode;
      s && (s.insertBefore(e, r), s.removeChild(r));
    }
    e._gsap.swappedIn = !1;
  },
  Rr = function (e, r, i, t) {
    if (!e._gsap.swappedIn) {
      for (var s = Vr.length, n = r.style, a = e.style, c; s--; )
        (c = Vr[s]), (n[c] = i[c]);
      (n.position = i.position === "absolute" ? "absolute" : "relative"),
        i.display === "inline" && (n.display = "inline-block"),
        (a[to] = a[eo] = "auto"),
        (n.flexBasis = i.flexBasis || "auto"),
        (n.overflow = "visible"),
        (n.boxSizing = "border-box"),
        (n[Jt] = Sr(e, Ye) + me),
        (n[ei] = Sr(e, _e) + me),
        (n[fe] = a[rt] = a[cs] = a[ls] = "0"),
        yi(t),
        (a[Jt] = a["max" + wi] = i[Jt]),
        (a[ei] = a["max" + io] = i[ei]),
        (a[fe] = i[fe]),
        e.parentNode !== r &&
          (e.parentNode.insertBefore(r, e), r.appendChild(e)),
        (e._gsap.swappedIn = !0);
    }
  },
  ln = /([A-Z])/g,
  yi = function (e) {
    if (e) {
      var r = e.t.style,
        i = e.length,
        t = 0,
        s,
        n;
      for ((e.t._gsap || v.core.getCache(e.t)).uncache = 1; t < i; t += 2)
        (n = e[t + 1]),
          (s = e[t]),
          n
            ? (r[s] = n)
            : r[s] && r.removeProperty(s.replace(ln, "-$1").toLowerCase());
    }
  },
  nr = function (e) {
    for (var r = mr.length, i = e.style, t = [], s = 0; s < r; s++)
      t.push(mr[s], i[mr[s]]);
    return (t.t = e), t;
  },
  cn = function (e, r, i) {
    for (var t = [], s = e.length, n = i ? 8 : 0, a; n < s; n += 2)
      (a = e[n]), t.push(a, a in r ? r[a] : e[n + 1]);
    return (t.t = e.t), t;
  },
  _r = { left: 0, top: 0 },
  To = function (e, r, i, t, s, n, a, c, m, d, p, f, h, g) {
    Ne(e) && (e = e(c)),
      Ke(e) &&
        e.substr(0, 3) === "max" &&
        (e = f + (e.charAt(4) === "=" ? dr("0" + e.substr(3), i) : 0));
    var L = h ? h.time() : 0,
      E,
      C,
      w;
    if ((h && h.seek(0), isNaN(e) || (e = +e), Li(e)))
      h &&
        (e = v.utils.mapRange(
          h.scrollTrigger.start,
          h.scrollTrigger.end,
          0,
          f,
          e
        )),
        a && pr(a, i, t, !0);
    else {
      Ne(r) && (r = r(c));
      var D = (e || "0").split(" "),
        y,
        K,
        N,
        x;
      (w = Xe(r, c) || q),
        (y = Et(w) || {}),
        (!y || (!y.left && !y.top)) &&
          ot(w).display === "none" &&
          ((x = w.style.display),
          (w.style.display = "block"),
          (y = Et(w)),
          x ? (w.style.display = x) : w.style.removeProperty("display")),
        (K = dr(D[0], y[t.d])),
        (N = dr(D[1] || "0", i)),
        (e = y[t.p] - m[t.p] - d + K + s - N),
        a && pr(a, N, t, i - N < 20 || (a._isStart && N > 20)),
        (i -= i - N);
    }
    if ((g && ((c[g] = e || -0.001), e < 0 && (e = 0)), n)) {
      var ce = e + i,
        de = n._isStart;
      (E = "scroll" + t.d2),
        pr(
          n,
          ce,
          t,
          (de && ce > 20) ||
            (!de && (p ? Math.max(q[E], Ze[E]) : n.parentNode[E]) <= ce + 1)
        ),
        p &&
          ((m = Et(a)),
          p && (n.style[t.op.p] = m[t.op.p] - t.op.m - n._offset + me));
    }
    return (
      h &&
        w &&
        ((E = Et(w)),
        h.seek(f),
        (C = Et(w)),
        (h._caScrollDist = E[t.p] - C[t.p]),
        (e = (e / h._caScrollDist) * f)),
      h && h.seek(L),
      h ? e : Math.round(e)
    );
  },
  un = /(webkit|moz|length|cssText|inset)/i,
  Mo = function (e, r, i, t) {
    if (e.parentNode !== r) {
      var s = e.style,
        n,
        a;
      if (r === q) {
        (e._stOrig = s.cssText), (a = ot(e));
        for (n in a)
          !+n &&
            !un.test(n) &&
            a[n] &&
            typeof s[n] == "string" &&
            n !== "0" &&
            (s[n] = a[n]);
        (s.top = i), (s.left = t);
      } else s.cssText = e._stOrig;
      (v.core.getCache(e).uncache = 1), r.appendChild(e);
    }
  },
  ms = function (e, r, i) {
    var t = r,
      s = t;
    return function (n) {
      var a = Math.round(e());
      return (
        a !== t &&
          a !== s &&
          Math.abs(a - t) > 3 &&
          Math.abs(a - s) > 3 &&
          ((n = a), i && i()),
        (s = t),
        (t = Math.round(n)),
        t
      );
    };
  },
  ar = function (e, r, i) {
    var t = {};
    (t[r.p] = "+=" + i), v.set(e, t);
  },
  Co = function (e, r) {
    var i = Yt(e, r),
      t = "_scroll" + r.p2,
      s = function n(a, c, m, d, p) {
        var f = n.tween,
          h = c.onComplete,
          g = {};
        m = m || i();
        var L = ms(i, m, function () {
          f.kill(), (n.tween = 0);
        });
        return (
          (p = (d && p) || 0),
          (d = d || a - m),
          f && f.kill(),
          (c[t] = a),
          (c.inherit = !1),
          (c.modifiers = g),
          (g[t] = function () {
            return L(m + d * f.ratio + p * f.ratio * f.ratio);
          }),
          (c.onUpdate = function () {
            F.cache++, n.tween && Pt();
          }),
          (c.onComplete = function () {
            (n.tween = 0), h && h.call(f);
          }),
          (f = n.tween = v.to(e, c)),
          f
        );
      };
    return (
      (e[t] = i),
      (i.wheelHandler = function () {
        return s.tween && s.tween.kill() && (s.tween = 0);
      }),
      Se(e, "wheel", i.wheelHandler),
      A.isTouch && Se(e, "touchmove", i.wheelHandler),
      s
    );
  },
  A = (function () {
    function o(r, i) {
      fi ||
        o.register(v) ||
        console.warn("Please gsap.registerPlugin(ScrollTrigger)"),
        qr(this),
        this.init(r, i);
    }
    var e = o.prototype;
    return (
      (e.init = function (i, t) {
        if (
          ((this.progress = this.start = 0),
          this.vars && this.kill(!0, !0),
          !ki)
        ) {
          this.update = this.refresh = this.kill = _t;
          return;
        }
        i = yo(Ke(i) || Li(i) || i.nodeType ? { trigger: i } : i, or);
        var s = i,
          n = s.onUpdate,
          a = s.toggleClass,
          c = s.id,
          m = s.onToggle,
          d = s.onRefresh,
          p = s.scrub,
          f = s.trigger,
          h = s.pin,
          g = s.pinSpacing,
          L = s.invalidateOnRefresh,
          E = s.anticipatePin,
          C = s.onScrubComplete,
          w = s.onSnapComplete,
          D = s.once,
          y = s.snap,
          K = s.pinReparent,
          N = s.pinSpacer,
          x = s.containerAnimation,
          ce = s.fastScrollEnd,
          de = s.preventOverlaps,
          b =
            i.horizontal || (i.containerAnimation && i.horizontal !== !1)
              ? Ye
              : _e,
          oe = !p && p !== 0,
          T = Xe(i.scroller || B),
          nt = v.core.getCache(T),
          te = ii(T),
          pe =
            ("pinType" in i
              ? i.pinType
              : Wt(T, "pinType") || (te && "fixed")) === "fixed",
          ve = [i.onEnter, i.onLeave, i.onEnterBack, i.onLeaveBack],
          X = oe && i.toggleActions.split(" "),
          Z = "markers" in i ? i.markers : or.markers,
          J = te ? 0 : parseFloat(ot(T)["border" + b.p2 + wi]) || 0,
          l = this,
          O =
            i.onRefreshInit &&
            function () {
              return i.onRefreshInit(l);
            },
          Ce = Js(T, te, b),
          $e = en(T, te),
          et = 0,
          wt = 0,
          Ee = 0,
          ue = Yt(T, b),
          Ie,
          Ae,
          kt,
          Oe,
          Be,
          W,
          se,
          qe,
          Ge,
          u,
          Ve,
          bt,
          Rt,
          ie,
          St,
          Lt,
          qt,
          ye,
          Dt,
          ne,
          at,
          tt,
          xt,
          xi,
          he,
          Gi,
          Tt,
          si,
          ni,
          Nt,
          Xt,
          z,
          $t,
          lt,
          ct,
          ut,
          Gt,
          ai,
          Mt;
        if (
          ((l._startClamp = l._endClamp = !1),
          (l._dir = b),
          (E *= 45),
          (l.scroller = T),
          (l.scroll = x ? x.time.bind(x) : ue),
          (Oe = ue()),
          (l.vars = i),
          (t = t || i.animation),
          "refreshPriority" in i &&
            ((es = 1), i.refreshPriority === -9999 && (qi = l)),
          (nt.tweenScroll = nt.tweenScroll || {
            top: Co(T, _e),
            left: Co(T, Ye),
          }),
          (l.tweenTo = Ie = nt.tweenScroll[b.p]),
          (l.scrubDuration = function (_) {
            ($t = Li(_) && _),
              $t
                ? z
                  ? z.duration(_)
                  : (z = v.to(t, {
                      ease: "expo",
                      totalProgress: "+=0",
                      inherit: !1,
                      duration: $t,
                      paused: !0,
                      onComplete: function () {
                        return C && C(l);
                      },
                    }))
                : (z && z.progress(1).kill(), (z = 0));
          }),
          t &&
            ((t.vars.lazy = !1),
            (t._initted && !l.isReverted) ||
              (t.vars.immediateRender !== !1 &&
                i.immediateRender !== !1 &&
                t.duration() &&
                t.render(0, !0, !0)),
            (l.animation = t.pause()),
            (t.scrollTrigger = l),
            l.scrubDuration(p),
            (Nt = 0),
            c || (c = t.vars.id)),
          y &&
            ((!jt(y) || y.push) && (y = { snapTo: y }),
            "scrollBehavior" in q.style &&
              v.set(te ? [q, Ze] : T, { scrollBehavior: "auto" }),
            F.forEach(function (_) {
              return (
                Ne(_) &&
                _.target === (te ? $.scrollingElement || Ze : T) &&
                (_.smooth = !1)
              );
            }),
            (kt = Ne(y.snapTo)
              ? y.snapTo
              : y.snapTo === "labels"
              ? rn(t)
              : y.snapTo === "labelsDirectional"
              ? on(t)
              : y.directional !== !1
              ? function (_, P) {
                  return ro(y.snapTo)(_, De() - wt < 500 ? 0 : P.direction);
                }
              : v.utils.snap(y.snapTo)),
            (lt = y.duration || { min: 0.1, max: 2 }),
            (lt = jt(lt) ? Fi(lt.min, lt.max) : Fi(lt, lt)),
            (ct = v
              .delayedCall(y.delay || $t / 2 || 0.1, function () {
                var _ = ue(),
                  P = De() - wt < 500,
                  S = Ie.tween;
                if (
                  (P || Math.abs(l.getVelocity()) < 10) &&
                  !S &&
                  !Mr &&
                  et !== _
                ) {
                  var k = (_ - W) / ie,
                    we = t && !oe ? t.totalProgress() : k,
                    H = P ? 0 : ((we - Xt) / (De() - Pi)) * 1e3 || 0,
                    ae = v.utils.clamp(-k, 1 - k, (ci(H / 2) * H) / 0.185),
                    Pe = k + (y.inertia === !1 ? 0 : ae),
                    re,
                    j,
                    V = y,
                    ht = V.onStart,
                    ee = V.onInterrupt,
                    Qe = V.onComplete;
                  if (
                    ((re = kt(Pe, l)),
                    Li(re) || (re = Pe),
                    (j = Math.max(0, Math.round(W + re * ie))),
                    _ <= se && _ >= W && j !== _)
                  ) {
                    if (S && !S._initted && S.data <= ci(j - _)) return;
                    y.inertia === !1 && (ae = re - k),
                      Ie(
                        j,
                        {
                          duration: lt(
                            ci(
                              (Math.max(ci(Pe - we), ci(re - we)) * 0.185) /
                                H /
                                0.05 || 0
                            )
                          ),
                          ease: y.ease || "power3",
                          data: ci(j - _),
                          onInterrupt: function () {
                            return ct.restart(!0) && ee && li(l, ee);
                          },
                          onComplete: function () {
                            l.update(),
                              (et = ue()),
                              t &&
                                !oe &&
                                (z
                                  ? z.resetTo(
                                      "totalProgress",
                                      re,
                                      t._tTime / t._tDur
                                    )
                                  : t.progress(re)),
                              (Nt = Xt =
                                t && !oe ? t.totalProgress() : l.progress),
                              w && w(l),
                              Qe && li(l, Qe);
                          },
                        },
                        _,
                        ae * ie,
                        j - _ - ae * ie
                      ),
                      ht && li(l, ht, Ie.tween);
                  }
                } else l.isActive && et !== _ && ct.restart(!0);
              })
              .pause())),
          c && ($r[c] = l),
          (f = l.trigger = Xe(f || (h !== !0 && h))),
          (Mt = f && f._gsap && f._gsap.stRevert),
          Mt && (Mt = Mt(l)),
          (h = h === !0 ? f : Xe(h)),
          Ke(a) && (a = { targets: f, className: a }),
          h &&
            (g === !1 ||
              g === rt ||
              (g =
                !g &&
                h.parentNode &&
                h.parentNode.style &&
                ot(h.parentNode).display === "flex"
                  ? !1
                  : fe),
            (l.pin = h),
            (Ae = v.core.getCache(h)),
            Ae.spacer
              ? (St = Ae.pinState)
              : (N &&
                  ((N = Xe(N)),
                  N && !N.nodeType && (N = N.current || N.nativeElement),
                  (Ae.spacerIsNative = !!N),
                  N && (Ae.spacerState = nr(N))),
                (Ae.spacer = ye = N || $.createElement("div")),
                ye.classList.add("pin-spacer"),
                c && ye.classList.add("pin-spacer-" + c),
                (Ae.pinState = St = nr(h))),
            i.force3D !== !1 && v.set(h, { force3D: !0 }),
            (l.spacer = ye = Ae.spacer),
            (ni = ot(h)),
            (xi = ni[g + b.os2]),
            (ne = v.getProperty(h)),
            (at = v.quickSetter(h, b.a, me)),
            Rr(h, ye, ni),
            (qt = nr(h))),
          Z)
        ) {
          (bt = jt(Z) ? yo(Z, wo) : wo),
            (u = sr("scroller-start", c, T, b, bt, 0)),
            (Ve = sr("scroller-end", c, T, b, bt, 0, u)),
            (Dt = u["offset" + b.op.d2]);
          var Ti = Xe(Wt(T, "content") || T);
          (qe = this.markerStart = sr("start", c, Ti, b, bt, Dt, 0, x)),
            (Ge = this.markerEnd = sr("end", c, Ti, b, bt, Dt, 0, x)),
            x && (ai = v.quickSetter([qe, Ge], b.a, me)),
            !pe &&
              !(yt.length && Wt(T, "fixedMarkers") === !0) &&
              (tn(te ? q : T),
              v.set([u, Ve], { force3D: !0 }),
              (Gi = v.quickSetter(u, b.a, me)),
              (si = v.quickSetter(Ve, b.a, me)));
        }
        if (x) {
          var R = x.vars.onUpdate,
            M = x.vars.onUpdateParams;
          x.eventCallback("onUpdate", function () {
            l.update(0, 0, 1), R && R.apply(x, M || []);
          });
        }
        if (
          ((l.previous = function () {
            return I[I.indexOf(l) - 1];
          }),
          (l.next = function () {
            return I[I.indexOf(l) + 1];
          }),
          (l.revert = function (_, P) {
            if (!P) return l.kill(!0);
            var S = _ !== !1 || !l.enabled,
              k = Le;
            S !== l.isReverted &&
              (S &&
                ((ut = Math.max(ue(), l.scroll.rec || 0)),
                (Ee = l.progress),
                (Gt = t && t.progress())),
              qe &&
                [qe, Ge, u, Ve].forEach(function (we) {
                  return (we.style.display = S ? "none" : "block");
                }),
              S && ((Le = l), l.update(S)),
              h &&
                (!K || !l.isActive) &&
                (S ? an(h, ye, St) : Rr(h, ye, ot(h), he)),
              S || l.update(S),
              (Le = k),
              (l.isReverted = S));
          }),
          (l.refresh = function (_, P, S, k) {
            if (!((Le || !l.enabled) && !P)) {
              if (h && _ && st) {
                Se(o, "scrollEnd", hs);
                return;
              }
              !We && O && O(l),
                (Le = l),
                Ie.tween && !S && (Ie.tween.kill(), (Ie.tween = 0)),
                z && z.pause(),
                L &&
                  t &&
                  (t.revert({ kill: !1 }).invalidate(),
                  t.getChildren
                    ? t.getChildren(!0, !0, !1).forEach(function (It) {
                        return It.vars.immediateRender && It.render(0, !0, !0);
                      })
                    : t.vars.immediateRender && t.render(0, !0, !0)),
                l.isReverted || l.revert(!0, !0),
                (l._subPinOffset = !1);
              var we = Ce(),
                H = $e(),
                ae = x ? x.duration() : vt(T, b),
                Pe = ie <= 0.01 || !ie,
                re = 0,
                j = k || 0,
                V = jt(S) ? S.end : i.end,
                ht = i.endTrigger || f,
                ee = jt(S)
                  ? S.start
                  : i.start || (i.start === 0 || !f ? 0 : h ? "0 0" : "0 100%"),
                Qe = (l.pinnedContainer =
                  i.pinnedContainer && Xe(i.pinnedContainer, l)),
                pt = (f && Math.max(0, I.indexOf(l))) || 0,
                xe = pt,
                Te,
                ke,
                Vt,
                Vi,
                Re,
                ge,
                gt,
                Cr,
                no,
                Mi,
                mt,
                Ci,
                Qi;
              for (
                Z &&
                jt(S) &&
                ((Ci = v.getProperty(u, b.p)), (Qi = v.getProperty(Ve, b.p)));
                xe-- > 0;

              )
                (ge = I[xe]),
                  ge.end || ge.refresh(0, 1) || (Le = l),
                  (gt = ge.pin),
                  gt &&
                    (gt === f || gt === h || gt === Qe) &&
                    !ge.isReverted &&
                    (Mi || (Mi = []), Mi.unshift(ge), ge.revert(!0, !0)),
                  ge !== I[xe] && (pt--, xe--);
              for (
                Ne(ee) && (ee = ee(l)),
                  ee = go(ee, "start", l),
                  W =
                    To(
                      ee,
                      f,
                      we,
                      b,
                      ue(),
                      qe,
                      u,
                      l,
                      H,
                      J,
                      pe,
                      ae,
                      x,
                      l._startClamp && "_startClamp"
                    ) || (h ? -0.001 : 0),
                  Ne(V) && (V = V(l)),
                  Ke(V) &&
                    !V.indexOf("+=") &&
                    (~V.indexOf(" ")
                      ? (V = (Ke(ee) ? ee.split(" ")[0] : "") + V)
                      : ((re = dr(V.substr(2), we)),
                        (V = Ke(ee)
                          ? ee
                          : (x
                              ? v.utils.mapRange(
                                  0,
                                  x.duration(),
                                  x.scrollTrigger.start,
                                  x.scrollTrigger.end,
                                  W
                                )
                              : W) + re),
                        (ht = f))),
                  V = go(V, "end", l),
                  se =
                    Math.max(
                      W,
                      To(
                        V || (ht ? "100% 0" : ae),
                        ht,
                        we,
                        b,
                        ue() + re,
                        Ge,
                        Ve,
                        l,
                        H,
                        J,
                        pe,
                        ae,
                        x,
                        l._endClamp && "_endClamp"
                      )
                    ) || -0.001,
                  re = 0,
                  xe = pt;
                xe--;

              )
                (ge = I[xe] || {}),
                  (gt = ge.pin),
                  gt &&
                    ge.start - ge._pinPush <= W &&
                    !x &&
                    ge.end > 0 &&
                    ((Te =
                      ge.end -
                      (l._startClamp ? Math.max(0, ge.start) : ge.start)),
                    ((gt === f && ge.start - ge._pinPush < W) || gt === Qe) &&
                      isNaN(ee) &&
                      (re += Te * (1 - ge.progress)),
                    gt === h && (j += Te));
              if (
                ((W += re),
                (se += re),
                l._startClamp && (l._startClamp += re),
                l._endClamp &&
                  !We &&
                  ((l._endClamp = se || -0.001), (se = Math.min(se, vt(T, b)))),
                (ie = se - W || ((W -= 0.01) && 0.001)),
                Pe && (Ee = v.utils.clamp(0, 1, v.utils.normalize(W, se, ut))),
                (l._pinPush = j),
                qe &&
                  re &&
                  ((Te = {}),
                  (Te[b.a] = "+=" + re),
                  Qe && (Te[b.p] = "-=" + ue()),
                  v.set([qe, Ge], Te)),
                h && !(Xr && l.end >= vt(T, b)))
              )
                (Te = ot(h)),
                  (Vi = b === _e),
                  (Vt = ue()),
                  (tt = parseFloat(ne(b.a)) + j),
                  !ae &&
                    se > 1 &&
                    ((mt = (te ? $.scrollingElement || Ze : T).style),
                    (mt = {
                      style: mt,
                      value: mt["overflow" + b.a.toUpperCase()],
                    }),
                    te &&
                      ot(q)["overflow" + b.a.toUpperCase()] !== "scroll" &&
                      (mt.style["overflow" + b.a.toUpperCase()] = "scroll")),
                  Rr(h, ye, Te),
                  (qt = nr(h)),
                  (ke = Et(h, !0)),
                  (Cr = pe && Yt(T, Vi ? Ye : _e)()),
                  g
                    ? ((he = [g + b.os2, ie + j + me]),
                      (he.t = ye),
                      (xe = g === fe ? Sr(h, b) + ie + j : 0),
                      xe &&
                        (he.push(b.d, xe + me),
                        ye.style.flexBasis !== "auto" &&
                          (ye.style.flexBasis = xe + me)),
                      yi(he),
                      Qe &&
                        I.forEach(function (It) {
                          It.pin === Qe &&
                            It.vars.pinSpacing !== !1 &&
                            (It._subPinOffset = !0);
                        }),
                      pe && ue(ut))
                    : ((xe = Sr(h, b)),
                      xe &&
                        ye.style.flexBasis !== "auto" &&
                        (ye.style.flexBasis = xe + me)),
                  pe &&
                    ((Re = {
                      top: ke.top + (Vi ? Vt - W : Cr) + me,
                      left: ke.left + (Vi ? Cr : Vt - W) + me,
                      boxSizing: "border-box",
                      position: "fixed",
                    }),
                    (Re[Jt] = Re["max" + wi] = Math.ceil(ke.width) + me),
                    (Re[ei] = Re["max" + io] = Math.ceil(ke.height) + me),
                    (Re[rt] =
                      Re[rt + Wi] =
                      Re[rt + Hi] =
                      Re[rt + Yi] =
                      Re[rt + Ui] =
                        "0"),
                    (Re[fe] = Te[fe]),
                    (Re[fe + Wi] = Te[fe + Wi]),
                    (Re[fe + Hi] = Te[fe + Hi]),
                    (Re[fe + Yi] = Te[fe + Yi]),
                    (Re[fe + Ui] = Te[fe + Ui]),
                    (Lt = cn(St, Re, K)),
                    We && ue(0)),
                  t
                    ? ((no = t._initted),
                      Er(1),
                      t.render(t.duration(), !0, !0),
                      (xt = ne(b.a) - tt + ie + j),
                      (Tt = Math.abs(ie - xt) > 1),
                      pe && Tt && Lt.splice(Lt.length - 2, 2),
                      t.render(0, !0, !0),
                      no || t.invalidate(!0),
                      t.parent || t.totalTime(t.totalTime()),
                      Er(0))
                    : (xt = ie),
                  mt &&
                    (mt.value
                      ? (mt.style["overflow" + b.a.toUpperCase()] = mt.value)
                      : mt.style.removeProperty("overflow-" + b.a));
              else if (f && ue() && !x)
                for (ke = f.parentNode; ke && ke !== q; )
                  ke._pinOffset &&
                    ((W -= ke._pinOffset), (se -= ke._pinOffset)),
                    (ke = ke.parentNode);
              Mi &&
                Mi.forEach(function (It) {
                  return It.revert(!1, !0);
                }),
                (l.start = W),
                (l.end = se),
                (Oe = Be = We ? ut : ue()),
                !x && !We && (Oe < ut && ue(ut), (l.scroll.rec = 0)),
                l.revert(!1, !0),
                (wt = De()),
                ct && ((et = -1), ct.restart(!0)),
                (Le = 0),
                t &&
                  oe &&
                  (t._initted || Gt) &&
                  t.progress() !== Gt &&
                  t.progress(Gt || 0, !0).render(t.time(), !0, !0),
                (Pe || Ee !== l.progress || x || L || (t && !t._initted)) &&
                  (t &&
                    !oe &&
                    (t._initted || Ee || t.vars.immediateRender !== !1) &&
                    t.totalProgress(
                      x && W < -0.001 && !Ee ? v.utils.normalize(W, se, 0) : Ee,
                      !0
                    ),
                  (l.progress = Pe || (Oe - W) / ie === Ee ? 0 : Ee)),
                h && g && (ye._pinOffset = Math.round(l.progress * xt)),
                z && z.invalidate(),
                isNaN(Ci) ||
                  ((Ci -= v.getProperty(u, b.p)),
                  (Qi -= v.getProperty(Ve, b.p)),
                  ar(u, b, Ci),
                  ar(qe, b, Ci - (k || 0)),
                  ar(Ve, b, Qi),
                  ar(Ge, b, Qi - (k || 0))),
                Pe && !We && l.update(),
                d && !We && !Rt && ((Rt = !0), d(l), (Rt = !1));
            }
          }),
          (l.getVelocity = function () {
            return ((ue() - Be) / (De() - Pi)) * 1e3 || 0;
          }),
          (l.endAnimation = function () {
            Ai(l.callbackAnimation),
              t &&
                (z
                  ? z.progress(1)
                  : t.paused()
                  ? oe || Ai(t, l.direction < 0, 1)
                  : Ai(t, t.reversed()));
          }),
          (l.labelToScroll = function (_) {
            return (
              (t &&
                t.labels &&
                (W || l.refresh() || W) + (t.labels[_] / t.duration()) * ie) ||
              0
            );
          }),
          (l.getTrailing = function (_) {
            var P = I.indexOf(l),
              S = l.direction > 0 ? I.slice(0, P).reverse() : I.slice(P + 1);
            return (
              Ke(_)
                ? S.filter(function (k) {
                    return k.vars.preventOverlaps === _;
                  })
                : S
            ).filter(function (k) {
              return l.direction > 0 ? k.end <= W : k.start >= se;
            });
          }),
          (l.update = function (_, P, S) {
            if (!(x && !S && !_)) {
              var k = We === !0 ? ut : l.scroll(),
                we = _ ? 0 : (k - W) / ie,
                H = we < 0 ? 0 : we > 1 ? 1 : we || 0,
                ae = l.progress,
                Pe,
                re,
                j,
                V,
                ht,
                ee,
                Qe,
                pt;
              if (
                (P &&
                  ((Be = Oe),
                  (Oe = x ? ue() : k),
                  y && ((Xt = Nt), (Nt = t && !oe ? t.totalProgress() : H))),
                E &&
                  h &&
                  !Le &&
                  !er &&
                  st &&
                  (!H && W < k + ((k - Be) / (De() - Pi)) * E
                    ? (H = 1e-4)
                    : H === 1 &&
                      se > k + ((k - Be) / (De() - Pi)) * E &&
                      (H = 0.9999)),
                H !== ae && l.enabled)
              ) {
                if (
                  ((Pe = l.isActive = !!H && H < 1),
                  (re = !!ae && ae < 1),
                  (ee = Pe !== re),
                  (ht = ee || !!H != !!ae),
                  (l.direction = H > ae ? 1 : -1),
                  (l.progress = H),
                  ht &&
                    !Le &&
                    ((j = H && !ae ? 0 : H === 1 ? 1 : ae === 1 ? 2 : 3),
                    oe &&
                      ((V = (!ee && X[j + 1] !== "none" && X[j + 1]) || X[j]),
                      (pt =
                        t && (V === "complete" || V === "reset" || V in t)))),
                  de &&
                    (ee || pt) &&
                    (pt || p || !t) &&
                    (Ne(de)
                      ? de(l)
                      : l.getTrailing(de).forEach(function (Vt) {
                          return Vt.endAnimation();
                        })),
                  oe ||
                    (z && !Le && !er
                      ? (z._dp._time - z._start !== z._time &&
                          z.render(z._dp._time - z._start),
                        z.resetTo
                          ? z.resetTo("totalProgress", H, t._tTime / t._tDur)
                          : ((z.vars.totalProgress = H),
                            z.invalidate().restart()))
                      : t && t.totalProgress(H, !!(Le && (wt || _)))),
                  h)
                ) {
                  if ((_ && g && (ye.style[g + b.os2] = xi), !pe))
                    at(Ri(tt + xt * H));
                  else if (ht) {
                    if (
                      ((Qe = !_ && H > ae && se + 1 > k && k + 1 >= vt(T, b)),
                      K)
                    )
                      if (!_ && (Pe || Qe)) {
                        var xe = Et(h, !0),
                          Te = k - W;
                        Mo(
                          h,
                          q,
                          xe.top + (b === _e ? Te : 0) + me,
                          xe.left + (b === _e ? 0 : Te) + me
                        );
                      } else Mo(h, ye);
                    yi(Pe || Qe ? Lt : qt),
                      (Tt && H < 1 && Pe) || at(tt + (H === 1 && !Qe ? xt : 0));
                  }
                }
                y && !Ie.tween && !Le && !er && ct.restart(!0),
                  a &&
                    (ee || (D && H && (H < 1 || !Ar))) &&
                    Xi(a.targets).forEach(function (Vt) {
                      return Vt.classList[Pe || D ? "add" : "remove"](
                        a.className
                      );
                    }),
                  n && !oe && !_ && n(l),
                  ht && !Le
                    ? (oe &&
                        (pt &&
                          (V === "complete"
                            ? t.pause().totalProgress(1)
                            : V === "reset"
                            ? t.restart(!0).pause()
                            : V === "restart"
                            ? t.restart(!0)
                            : t[V]()),
                        n && n(l)),
                      (ee || !Ar) &&
                        (m && ee && li(l, m),
                        ve[j] && li(l, ve[j]),
                        D && (H === 1 ? l.kill(!1, 1) : (ve[j] = 0)),
                        ee || ((j = H === 1 ? 1 : 3), ve[j] && li(l, ve[j]))),
                      ce &&
                        !Pe &&
                        Math.abs(l.getVelocity()) > (Li(ce) ? ce : 2500) &&
                        (Ai(l.callbackAnimation),
                        z ? z.progress(1) : Ai(t, V === "reverse" ? 1 : !H, 1)))
                    : oe && n && !Le && n(l);
              }
              if (si) {
                var ke = x ? (k / x.duration()) * (x._caScrollDist || 0) : k;
                Gi(ke + (u._isFlipped ? 1 : 0)), si(ke);
              }
              ai && ai((-k / x.duration()) * (x._caScrollDist || 0));
            }
          }),
          (l.enable = function (_, P) {
            l.enabled ||
              ((l.enabled = !0),
              Se(T, "resize", Di),
              te || Se(T, "scroll", ui),
              O && Se(o, "refreshInit", O),
              _ !== !1 && ((l.progress = Ee = 0), (Oe = Be = et = ue())),
              P !== !1 && l.refresh());
          }),
          (l.getTween = function (_) {
            return _ && Ie ? Ie.tween : z;
          }),
          (l.setPositions = function (_, P, S, k) {
            if (x) {
              var we = x.scrollTrigger,
                H = x.duration(),
                ae = we.end - we.start;
              (_ = we.start + (ae * _) / H), (P = we.start + (ae * P) / H);
            }
            l.refresh(
              !1,
              !1,
              {
                start: mo(_, S && !!l._startClamp),
                end: mo(P, S && !!l._endClamp),
              },
              k
            ),
              l.update();
          }),
          (l.adjustPinSpacing = function (_) {
            if (he && _) {
              var P = he.indexOf(b.d) + 1;
              (he[P] = parseFloat(he[P]) + _ + me),
                (he[1] = parseFloat(he[1]) + _ + me),
                yi(he);
            }
          }),
          (l.disable = function (_, P) {
            if (
              (_ !== !1 && l.revert(!0, !0),
              l.enabled &&
                ((l.enabled = l.isActive = !1),
                P || (z && z.pause()),
                (ut = 0),
                Ae && (Ae.uncache = 1),
                O && be(o, "refreshInit", O),
                ct &&
                  (ct.pause(), Ie.tween && Ie.tween.kill() && (Ie.tween = 0)),
                !te))
            ) {
              for (var S = I.length; S--; )
                if (I[S].scroller === T && I[S] !== l) return;
              be(T, "resize", Di), te || be(T, "scroll", ui);
            }
          }),
          (l.kill = function (_, P) {
            l.disable(_, P), z && !P && z.kill(), c && delete $r[c];
            var S = I.indexOf(l);
            S >= 0 && I.splice(S, 1),
              S === Ue && gr > 0 && Ue--,
              (S = 0),
              I.forEach(function (k) {
                return k.scroller === l.scroller && (S = 1);
              }),
              S || We || (l.scroll.rec = 0),
              t &&
                ((t.scrollTrigger = null),
                _ && t.revert({ kill: !1 }),
                P || t.kill()),
              qe &&
                [qe, Ge, u, Ve].forEach(function (k) {
                  return k.parentNode && k.parentNode.removeChild(k);
                }),
              qi === l && (qi = 0),
              h &&
                (Ae && (Ae.uncache = 1),
                (S = 0),
                I.forEach(function (k) {
                  return k.pin === h && S++;
                }),
                S || (Ae.spacer = 0)),
              i.onKill && i.onKill(l);
          }),
          I.push(l),
          l.enable(!1, !1),
          Mt && Mt(l),
          t && t.add && !ie)
        ) {
          var Y = l.update;
          (l.update = function () {
            (l.update = Y), F.cache++, W || se || l.refresh();
          }),
            v.delayedCall(0.01, l.update),
            (ie = 0.01),
            (W = se = 0);
        } else l.refresh();
        h && nn();
      }),
      (o.register = function (i) {
        return (
          fi ||
            ((v = i || ss()), os() && window.document && o.enable(), (fi = ki)),
          fi
        );
      }),
      (o.defaults = function (i) {
        if (i) for (var t in i) or[t] = i[t];
        return or;
      }),
      (o.disable = function (i, t) {
        (ki = 0),
          I.forEach(function (n) {
            return n[t ? "kill" : "disable"](i);
          }),
          be(B, "wheel", ui),
          be($, "scroll", ui),
          clearInterval(Ji),
          be($, "touchcancel", _t),
          be(q, "touchstart", _t),
          ir(be, $, "pointerdown,touchstart,mousedown", _o),
          ir(be, $, "pointerup,touchend,mouseup", vo),
          br.kill(),
          tr(be);
        for (var s = 0; s < F.length; s += 3)
          rr(be, F[s], F[s + 1]), rr(be, F[s], F[s + 2]);
      }),
      (o.enable = function () {
        if (
          ((B = window),
          ($ = document),
          (Ze = $.documentElement),
          (q = $.body),
          v)
        ) {
          if (
            ((Xi = v.utils.toArray),
            (Fi = v.utils.clamp),
            (qr = v.core.context || _t),
            (Er = v.core.suppressOverwrites || _t),
            (Zr = B.history.scrollRestoration || "auto"),
            (Gr = B.pageYOffset || 0),
            v.core.globals("ScrollTrigger", o),
            q)
          ) {
            (ki = 1),
              (vi = document.createElement("div")),
              (vi.style.height = "100vh"),
              (vi.style.position = "absolute"),
              gs(),
              Zs(),
              le.register(v),
              (o.isTouch = le.isTouch),
              (Bt =
                le.isTouch &&
                /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent)),
              (Yr = le.isTouch === 1),
              Se(B, "wheel", ui),
              (Kr = [B, $, Ze, q]),
              v.matchMedia
                ? ((o.matchMedia = function (d) {
                    var p = v.matchMedia(),
                      f;
                    for (f in d) p.add(f, d[f]);
                    return p;
                  }),
                  v.addEventListener("matchMediaInit", function () {
                    ds(), oo();
                  }),
                  v.addEventListener("matchMediaRevert", function () {
                    return fs();
                  }),
                  v.addEventListener("matchMedia", function () {
                    Kt(0, 1), oi("matchMedia");
                  }),
                  v.matchMedia().add("(orientation: portrait)", function () {
                    return kr(), kr;
                  }))
                : console.warn("Requires GSAP 3.11.0 or later"),
              kr(),
              Se($, "scroll", ui);
            var i = q.hasAttribute("style"),
              t = q.style,
              s = t.borderTopStyle,
              n = v.core.Animation.prototype,
              a,
              c;
            for (
              n.revert ||
                Object.defineProperty(n, "revert", {
                  value: function () {
                    return this.time(-0.01, !0);
                  },
                }),
                t.borderTopStyle = "solid",
                a = Et(q),
                _e.m = Math.round(a.top + _e.sc()) || 0,
                Ye.m = Math.round(a.left + Ye.sc()) || 0,
                s
                  ? (t.borderTopStyle = s)
                  : t.removeProperty("border-top-style"),
                i || (q.setAttribute("style", ""), q.removeAttribute("style")),
                Ji = setInterval(bo, 250),
                v.delayedCall(0.5, function () {
                  return (er = 0);
                }),
                Se($, "touchcancel", _t),
                Se(q, "touchstart", _t),
                ir(Se, $, "pointerdown,touchstart,mousedown", _o),
                ir(Se, $, "pointerup,touchend,mouseup", vo),
                Wr = v.utils.checkPrefix("transform"),
                mr.push(Wr),
                fi = De(),
                br = v.delayedCall(0.2, Kt).pause(),
                di = [
                  $,
                  "visibilitychange",
                  function () {
                    var d = B.innerWidth,
                      p = B.innerHeight;
                    $.hidden
                      ? ((fo = d), (po = p))
                      : (fo !== d || po !== p) && Di();
                  },
                  $,
                  "DOMContentLoaded",
                  Kt,
                  B,
                  "load",
                  Kt,
                  B,
                  "resize",
                  Di,
                ],
                tr(Se),
                I.forEach(function (d) {
                  return d.enable(0, 1);
                }),
                c = 0;
              c < F.length;
              c += 3
            )
              rr(be, F[c], F[c + 1]), rr(be, F[c], F[c + 2]);
          } else if ($) {
            var m = function d() {
              o.enable(), $.removeEventListener("DOMContentLoaded", d);
            };
            $.addEventListener("DOMContentLoaded", m);
          }
        }
      }),
      (o.config = function (i) {
        "limitCallbacks" in i && (Ar = !!i.limitCallbacks);
        var t = i.syncInterval;
        (t && clearInterval(Ji)) || ((Ji = t) && setInterval(bo, t)),
          "ignoreMobileResize" in i &&
            (Yr = o.isTouch === 1 && i.ignoreMobileResize),
          "autoRefreshEvents" in i &&
            (tr(be) || tr(Se, i.autoRefreshEvents || "none"),
            (ts = (i.autoRefreshEvents + "").indexOf("resize") === -1));
      }),
      (o.scrollerProxy = function (i, t) {
        var s = Xe(i),
          n = F.indexOf(s),
          a = ii(s);
        ~n && F.splice(n, a ? 6 : 2),
          t && (a ? yt.unshift(B, t, q, t, Ze, t) : yt.unshift(s, t));
      }),
      (o.clearMatchMedia = function (i) {
        I.forEach(function (t) {
          return t._ctx && t._ctx.query === i && t._ctx.kill(!0, !0);
        });
      }),
      (o.isInViewport = function (i, t, s) {
        var n = (Ke(i) ? Xe(i) : i).getBoundingClientRect(),
          a = n[s ? Jt : ei] * t || 0;
        return s
          ? n.right - a > 0 && n.left + a < B.innerWidth
          : n.bottom - a > 0 && n.top + a < B.innerHeight;
      }),
      (o.positionInViewport = function (i, t, s) {
        Ke(i) && (i = Xe(i));
        var n = i.getBoundingClientRect(),
          a = n[s ? Jt : ei],
          c =
            t == null
              ? a / 2
              : t in xr
              ? xr[t] * a
              : ~t.indexOf("%")
              ? (parseFloat(t) * a) / 100
              : parseFloat(t) || 0;
        return s ? (n.left + c) / B.innerWidth : (n.top + c) / B.innerHeight;
      }),
      (o.killAll = function (i) {
        if (
          (I.slice(0).forEach(function (s) {
            return s.vars.id !== "ScrollSmoother" && s.kill();
          }),
          i !== !0)
        ) {
          var t = ri.killAll || [];
          (ri = {}),
            t.forEach(function (s) {
              return s();
            });
        }
      }),
      o
    );
  })();
A.version = "3.15.0";
A.saveStyles = function (o) {
  return o
    ? Xi(o).forEach(function (e) {
        if (e && e.style) {
          var r = je.indexOf(e);
          r >= 0 && je.splice(r, 5),
            je.push(
              e,
              e.style.cssText,
              e.getBBox && e.getAttribute("transform"),
              v.core.getCache(e),
              qr()
            );
        }
      })
    : je;
};
A.revert = function (o, e) {
  return oo(!o, e);
};
A.create = function (o, e) {
  return new A(o, e);
};
A.refresh = function (o) {
  return o ? Di(!0) : (fi || A.register()) && Kt(!0);
};
A.update = function (o) {
  return ++F.cache && Pt(o === !0 ? 2 : 0);
};
A.clearScrollMemory = ps;
A.maxScroll = function (o, e) {
  return vt(o, e ? Ye : _e);
};
A.getScrollFunc = function (o, e) {
  return Yt(Xe(o), e ? Ye : _e);
};
A.getById = function (o) {
  return $r[o];
};
A.getAll = function () {
  return I.filter(function (o) {
    return o.vars.id !== "ScrollSmoother";
  });
};
A.isScrolling = function () {
  return !!st;
};
A.snapDirectional = ro;
A.addEventListener = function (o, e) {
  var r = ri[o] || (ri[o] = []);
  ~r.indexOf(e) || r.push(e);
};
A.removeEventListener = function (o, e) {
  var r = ri[o],
    i = r && r.indexOf(e);
  i >= 0 && r.splice(i, 1);
};
A.batch = function (o, e) {
  var r = [],
    i = {},
    t = e.interval || 0.016,
    s = e.batchMax || 1e9,
    n = function (m, d) {
      var p = [],
        f = [],
        h = v
          .delayedCall(t, function () {
            d(p, f), (p = []), (f = []);
          })
          .pause();
      return function (g) {
        p.length || h.restart(!0),
          p.push(g.trigger),
          f.push(g),
          s <= p.length && h.progress(1);
      };
    },
    a;
  for (a in e)
    i[a] =
      a.substr(0, 2) === "on" && Ne(e[a]) && a !== "onRefreshInit"
        ? n(a, e[a])
        : e[a];
  return (
    Ne(s) &&
      ((s = s()),
      Se(A, "refresh", function () {
        return (s = e.batchMax());
      })),
    Xi(o).forEach(function (c) {
      var m = {};
      for (a in i) m[a] = i[a];
      (m.trigger = c), r.push(A.create(m));
    }),
    r
  );
};
var Eo = function (e, r, i, t) {
    return (
      r > t ? e(t) : r < 0 && e(0),
      i > t ? (t - r) / (i - r) : i < 0 ? r / (r - i) : 1
    );
  },
  Lr = function o(e, r) {
    r === !0
      ? e.style.removeProperty("touch-action")
      : (e.style.touchAction =
          r === !0
            ? "auto"
            : r
            ? "pan-" + r + (le.isTouch ? " pinch-zoom" : "")
            : "none"),
      e === Ze && o(q, r);
  },
  lr = { auto: 1, scroll: 1 },
  hn = function (e) {
    var r = e.event,
      i = e.target,
      t = e.axis,
      s = (r.changedTouches ? r.changedTouches[0] : r).target,
      n = s._gsap || v.core.getCache(s),
      a = De(),
      c;
    if (!n._isScrollT || a - n._isScrollT > 2e3) {
      for (
        ;
        s &&
        s !== q &&
        ((s.scrollHeight <= s.clientHeight && s.scrollWidth <= s.clientWidth) ||
          !(lr[(c = ot(s)).overflowY] || lr[c.overflowX]));

      )
        s = s.parentNode;
      (n._isScroll =
        s &&
        s !== i &&
        !ii(s) &&
        (lr[(c = ot(s)).overflowY] || lr[c.overflowX])),
        (n._isScrollT = a);
    }
    (n._isScroll || t === "x") && (r.stopPropagation(), (r._gsapAllow = !0));
  },
  _s = function (e, r, i, t) {
    return le.create({
      target: e,
      capture: !0,
      debounce: !1,
      lockAxis: !0,
      type: r,
      onWheel: (t = t && hn),
      onPress: t,
      onDrag: t,
      onScroll: t,
      onEnable: function () {
        return i && Se($, le.eventTypes[0], Po, !1, !0);
      },
      onDisable: function () {
        return be($, le.eventTypes[0], Po, !0);
      },
    });
  },
  fn = /(input|label|select|textarea)/i,
  Ao,
  Po = function (e) {
    var r = fn.test(e.target.tagName);
    (r || Ao) && ((e._gsapAllow = !0), (Ao = r));
  },
  dn = function (e) {
    jt(e) || (e = {}),
      (e.preventDefault = e.isNormalizer = e.allowClicks = !0),
      e.type || (e.type = "wheel,touch"),
      (e.debounce = !!e.debounce),
      (e.id = e.id || "normalizer");
    var r = e,
      i = r.normalizeScrollX,
      t = r.momentum,
      s = r.allowNestedScroll,
      n = r.onRelease,
      a,
      c,
      m = Xe(e.target) || Ze,
      d = v.core.globals().ScrollSmoother,
      p = d && d.get(),
      f =
        Bt &&
        ((e.content && Xe(e.content)) ||
          (p && e.content !== !1 && !p.smooth() && p.content())),
      h = Yt(m, _e),
      g = Yt(m, Ye),
      L = 1,
      E =
        (le.isTouch && B.visualViewport
          ? B.visualViewport.scale * B.visualViewport.width
          : B.outerWidth) / B.innerWidth,
      C = 0,
      w = Ne(t)
        ? function () {
            return t(a);
          }
        : function () {
            return t || 2.8;
          },
      D,
      y,
      K = _s(m, e.type, !0, s),
      N = function () {
        return (y = !1);
      },
      x = _t,
      ce = _t,
      de = function () {
        (c = vt(m, _e)),
          (ce = Fi(Bt ? 1 : 0, c)),
          i && (x = Fi(0, vt(m, Ye))),
          (D = ti);
      },
      b = function () {
        (f._gsap.y = Ri(parseFloat(f._gsap.y) + h.offset) + "px"),
          (f.style.transform =
            "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " +
            parseFloat(f._gsap.y) +
            ", 0, 1)"),
          (h.offset = h.cacheID = 0);
      },
      oe = function () {
        if (y) {
          requestAnimationFrame(N);
          var Z = Ri(a.deltaY / 2),
            J = ce(h.v - Z);
          if (f && J !== h.v + h.offset) {
            h.offset = J - h.v;
            var l = Ri((parseFloat(f && f._gsap.y) || 0) - h.offset);
            (f.style.transform =
              "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " +
              l +
              ", 0, 1)"),
              (f._gsap.y = l + "px"),
              (h.cacheID = F.cache),
              Pt();
          }
          return !0;
        }
        h.offset && b(), (y = !0);
      },
      T,
      nt,
      te,
      pe,
      ve = function () {
        de(),
          T.isActive() &&
            T.vars.scrollY > c &&
            (h() > c ? T.progress(1) && h(c) : T.resetTo("scrollY", c));
      };
    return (
      f && v.set(f, { y: "+=0" }),
      (e.ignoreCheck = function (X) {
        return (
          (Bt && X.type === "touchmove" && oe()) ||
          (L > 1.05 && X.type !== "touchstart") ||
          a.isGesturing ||
          (X.touches && X.touches.length > 1)
        );
      }),
      (e.onPress = function () {
        y = !1;
        var X = L;
        (L = Ri(((B.visualViewport && B.visualViewport.scale) || 1) / E)),
          T.pause(),
          X !== L && Lr(m, L > 1.01 ? !0 : i ? !1 : "x"),
          (nt = g()),
          (te = h()),
          de(),
          (D = ti);
      }),
      (e.onRelease = e.onGestureStart =
        function (X, Z) {
          if ((h.offset && b(), !Z)) pe.restart(!0);
          else {
            F.cache++;
            var J = w(),
              l,
              O;
            i &&
              ((l = g()),
              (O = l + (J * 0.05 * -X.velocityX) / 0.227),
              (J *= Eo(g, l, O, vt(m, Ye))),
              (T.vars.scrollX = x(O))),
              (l = h()),
              (O = l + (J * 0.05 * -X.velocityY) / 0.227),
              (J *= Eo(h, l, O, vt(m, _e))),
              (T.vars.scrollY = ce(O)),
              T.invalidate().duration(J).play(0.01),
              ((Bt && T.vars.scrollY >= c) || l >= c - 1) &&
                v.to({}, { onUpdate: ve, duration: J });
          }
          n && n(X);
        }),
      (e.onWheel = function () {
        T._ts && T.pause(), De() - C > 1e3 && ((D = 0), (C = De()));
      }),
      (e.onChange = function (X, Z, J, l, O) {
        if (
          (ti !== D && de(),
          Z && i && g(x(l[2] === Z ? nt + (X.startX - X.x) : g() + Z - l[1])),
          J)
        ) {
          h.offset && b();
          var Ce = O[2] === J,
            $e = Ce ? te + X.startY - X.y : h() + J - O[1],
            et = ce($e);
          Ce && $e !== et && (te += et - $e), h(et);
        }
        (J || Z) && Pt();
      }),
      (e.onEnable = function () {
        Lr(m, i ? !1 : "x"),
          A.addEventListener("refresh", ve),
          Se(B, "resize", ve),
          h.smooth &&
            ((h.target.style.scrollBehavior = "auto"),
            (h.smooth = g.smooth = !1)),
          K.enable();
      }),
      (e.onDisable = function () {
        Lr(m, !0),
          be(B, "resize", ve),
          A.removeEventListener("refresh", ve),
          K.kill();
      }),
      (e.lockAxis = e.lockAxis !== !1),
      (a = new le(e)),
      (a.iOS = Bt),
      Bt && !h() && h(1),
      Bt && v.ticker.add(_t),
      (pe = a._dc),
      (T = v.to(a, {
        ease: "power4",
        paused: !0,
        inherit: !1,
        scrollX: i ? "+=0.1" : "+=0",
        scrollY: "+=0.1",
        modifiers: {
          scrollY: ms(h, h(), function () {
            return T.pause();
          }),
        },
        onUpdate: Pt,
        onComplete: pe.vars.onComplete,
      })),
      a
    );
  };
A.sort = function (o) {
  if (Ne(o)) return I.sort(o);
  var e = B.pageYOffset || 0;
  return (
    A.getAll().forEach(function (r) {
      return (r._sortY = r.trigger
        ? e + r.trigger.getBoundingClientRect().top
        : r.start + B.innerHeight);
    }),
    I.sort(
      o ||
        function (r, i) {
          return (
            (r.vars.refreshPriority || 0) * -1e6 +
            (r.vars.containerAnimation ? 1e6 : r._sortY) -
            ((i.vars.containerAnimation ? 1e6 : i._sortY) +
              (i.vars.refreshPriority || 0) * -1e6)
          );
        }
    )
  );
};
A.observe = function (o) {
  return new le(o);
};
A.normalizeScroll = function (o) {
  if (typeof o > "u") return He;
  if (o === !0 && He) return He.enable();
  if (o === !1) {
    He && He.kill(), (He = o);
    return;
  }
  var e = o instanceof le ? o : dn(o);
  return He && He.target === e.target && He.kill(), ii(e.target) && (He = e), e;
};
A.core = {
  _getVelocityProp: Ur,
  _inputObserver: _s,
  _scrollers: F,
  _proxies: yt,
  bridge: {
    ss: function () {
      st || oi("scrollStart"), (st = De());
    },
    ref: function () {
      return Le;
    },
  },
};
ss() && v.registerPlugin(A);
const ko = "/\\|_-+=*&%$#@()[]{}<>1780※",
  Ro = () =>
    window.innerWidth < 900 || !window.matchMedia("(hover: hover)").matches,
  Lo = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  pn = [
    "/images/hero-1.webp",
    "/images/hero-1.jpg",
    "/images/hero-1-mobile.webp",
    "/images/logo.webp",
    "/images/mid-page.webp",
  ];
function gn() {
  try {
    const o = document.createElement("canvas");
    return (
      (o.width = o.height = 1),
      o.toDataURL("image/webp").startsWith("data:image/webp")
    );
  } catch {
    return !1;
  }
}
const hi = (o) => new Promise((e) => setTimeout(e, o));
class mn {
  constructor({ onComplete: e, onAwaken: r }) {
    (this._onComplete = e),
      (this._onAwaken = r),
      (this._startTime = 0),
      (this._rafId = null),
      (this._p = 0),
      (this._revealDone = !1),
      (this._loaded = !1),
      (this._armed = !1),
      (this._loadingShown = !1),
      (this._bursting = !1),
      (this._done = !1),
      (this._glitchTimer = null),
      this._buildDOM();
  }
  _buildDOM() {
    const e = document.createElement("div");
    (e.className = "preloader"),
      (e.innerHTML = `
      <div class="preloader-stage">
        <img class="preloader-image" alt="" />
        <div class="preloader-mask"></div>
        <div class="preloader-scan"></div>
        <div class="preloader-glitch"></div>
      </div>
      <div class="preloader-flash" aria-hidden="true"></div>
      <div class="preloader-shock" aria-hidden="true"></div>
      <div class="preloader-hud-top">$SAIYAN // SYS_INIT_v1.0</div>
      <div class="preloader-hud-bottom">
        LOADING [<span class="preloader-bar"></span>]&nbsp;<span class="preloader-pct">0%</span>&nbsp;&mdash;&nbsp;POWER LEVEL RISING
      </div>
      <div class="preloader-prompt" aria-live="polite"></div>
    `),
      document.body.insertAdjacentElement("afterbegin", e),
      (this._el = e),
      (this._stage = e.querySelector(".preloader-stage")),
      (this._image = e.querySelector(".preloader-image")),
      (this._mask = e.querySelector(".preloader-mask")),
      (this._scan = e.querySelector(".preloader-scan")),
      (this._glitch = e.querySelector(".preloader-glitch")),
      (this._bar = e.querySelector(".preloader-bar")),
      (this._pctEl = e.querySelector(".preloader-pct")),
      (this._hudTop = e.querySelector(".preloader-hud-top")),
      (this._hudBot = e.querySelector(".preloader-hud-bottom")),
      (this._prompt = e.querySelector(".preloader-prompt")),
      (this._image.src = gn()
        ? "/images/pre-loader.webp"
        : "/images/pre-loader.png");
  }
  start() {
    if (((this._startTime = performance.now()), this._trackReady(), Lo())) {
      this._reducedMotionReveal();
      return;
    }
    (this._rafId = requestAnimationFrame((e) => this._tick(e))),
      this._scheduleGlitch();
  }
  _trackReady() {
    const e = pn.map(
        (t) =>
          new Promise((s) => {
            const n = new Image();
            (n.onload = n.onerror = () => s()), (n.src = t);
          })
      ),
      r = Promise.race([Promise.all([document.fonts.ready, ...e]), hi(6e3)]),
      i = hi(500);
    Promise.all([r, i]).then(() => {
      (this._loaded = !0), this._maybeShowPrompt();
    });
  }
  _tick(e) {
    const r = e - this._startTime,
      i = Ro() ? 1800 : 2400,
      t = Math.min(r / i, 1),
      s = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    (this._p = s),
      this._applyReveal(s),
      t < 1
        ? (this._rafId = requestAnimationFrame((n) => this._tick(n)))
        : ((this._revealDone = !0),
          this._stopGlitch(),
          this._maybeShowPrompt());
  }
  _applyReveal(e) {
    (this._mask.style.clipPath = `inset(0 0 ${e * 100}% 0)`),
      (this._scan.style.bottom = `${e * 100}%`),
      (this._scan.style.opacity = e > 0.01 && e < 0.99 ? "1" : "0");
    const r = Math.round(e * 100);
    this._bar?.style.setProperty("--fill", r + "%"),
      this._pctEl && (this._pctEl.textContent = r + "%");
  }
  _spawnGlitchChars(e) {
    if (!this._glitch || !this._stage) return;
    const i = Ro()
        ? 4 + Math.floor(Math.random() * 4)
        : 8 + Math.floor(Math.random() * 8),
      t = this._stage.offsetHeight,
      s = this._stage.offsetWidth,
      n = e * t,
      a = t * 0.15;
    for (let c = 0; c < i; c++) {
      const m = ko[Math.floor(Math.random() * ko.length)],
        d = document.createElement("span");
      Object.assign(d.style, {
        position: "absolute",
        left: `${(Math.random() * Math.max(s - 12, 0)).toFixed(0)}px`,
        bottom: `${(n + Math.random() * a).toFixed(0)}px`,
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: `${10 + Math.floor(Math.random() * 4)}px`,
        color: Math.random() > 0.5 ? "#FFD230" : "#E8E8E8",
        opacity: "1",
        pointerEvents: "none",
        lineHeight: "1",
        transition: "opacity 250ms ease-out",
      }),
        (d.textContent = m),
        this._glitch.appendChild(d),
        requestAnimationFrame(() => {
          (d.style.opacity = "0"), setTimeout(() => d.remove(), 260);
        });
    }
  }
  _scheduleGlitch() {
    this._glitchTimer = setInterval(() => {
      this._revealDone || this._spawnGlitchChars(this._p);
    }, 60);
  }
  _stopGlitch() {
    clearInterval(this._glitchTimer),
      (this._glitchTimer = null),
      this._glitch && (this._glitch.innerHTML = "");
  }
  _maybeShowPrompt() {
    this._armed ||
      this._bursting ||
      this._done ||
      (this._revealDone &&
        (this._loaded
          ? ((this._armed = !0),
            (this._prompt.textContent = "TAP TO AWAKEN"),
            this._prompt.classList.remove("is-loading"),
            this._prompt.classList.add("is-ready"),
            (this._hudBot.style.transition = "opacity 0.4s ease"),
            (this._hudBot.style.opacity = "0"),
            this._el.classList.add("is-ready"),
            (this._tapHandler = () => this._onTap()),
            this._el.addEventListener("click", this._tapHandler),
            (this._keyHandler = (e) => {
              (e.key === "Enter" || e.key === " ") &&
                (e.preventDefault(), this._onTap());
            }),
            window.addEventListener("keydown", this._keyHandler))
          : this._loadingShown ||
            ((this._loadingShown = !0),
            (this._prompt.textContent = "POWERING UP"),
            this._prompt.classList.add("is-loading"))));
  }
  _onTap() {
    this._bursting ||
      this._done ||
      ((this._bursting = !0),
      this._onAwaken?.(),
      this._el.removeEventListener("click", this._tapHandler),
      window.removeEventListener("keydown", this._keyHandler),
      this._el.classList.remove("is-ready"),
      this._burst());
  }
  async _burst() {
    if (
      (this._prompt.classList.remove("is-ready"),
      (this._prompt.style.opacity = "0"),
      (this._hudTop.style.transition = "opacity 0.2s ease"),
      (this._hudTop.style.opacity = "0"),
      Lo())
    ) {
      (this._el.style.transition = "opacity 0.3s ease"),
        (this._el.style.opacity = "0"),
        await hi(320),
        this._finish();
      return;
    }
    this._stage.classList.add("preloader-stage--flare"),
      await hi(250),
      this._el.classList.add("preloader--burst"),
      await hi(260),
      (this._el.style.transition = "opacity 0.4s ease, transform 0.4s ease"),
      (this._el.style.opacity = "0"),
      (this._el.style.transform = "scale(1.06)"),
      await hi(420),
      this._finish();
  }
  _finish() {
    this._done || ((this._done = !0), this._el.remove(), this._onComplete());
  }
  _reducedMotionReveal() {
    (this._mask.style.display = "none"),
      (this._scan.style.display = "none"),
      (this._glitch.style.display = "none"),
      this._bar?.style.setProperty("--fill", "100%"),
      this._pctEl && (this._pctEl.textContent = "100%"),
      (this._image.style.opacity = "0"),
      (this._image.style.transition = "opacity 600ms ease"),
      requestAnimationFrame(() => {
        this._image.style.opacity = "1";
      }),
      setTimeout(() => {
        (this._revealDone = !0), this._maybeShowPrompt();
      }, 700);
  }
}
var Do = "1.3.23";
function vs(o, e, r) {
  return Math.max(o, Math.min(e, r));
}
function _n(o, e, r) {
  return (1 - r) * o + r * e;
}
function vn(o, e, r, i) {
  return _n(o, e, 1 - Math.exp(-r * i));
}
function yn(o, e) {
  return ((o % e) + e) % e;
}
var wn = class {
  isRunning = !1;
  value = 0;
  from = 0;
  to = 0;
  currentTime = 0;
  lerp;
  duration;
  easing;
  onUpdate;
  advance(o) {
    if (!this.isRunning) return;
    let e = !1;
    if (this.duration && this.easing) {
      this.currentTime += o;
      const r = vs(0, this.currentTime / this.duration, 1);
      e = r >= 1;
      const i = e ? 1 : this.easing(r);
      this.value = this.from + (this.to - this.from) * i;
    } else
      this.lerp
        ? ((this.value = vn(this.value, this.to, this.lerp * 60, o)),
          Math.round(this.value) === Math.round(this.to) &&
            ((this.value = this.to), (e = !0)))
        : ((this.value = this.to), (e = !0));
    e && this.stop(), this.onUpdate?.(this.value, e);
  }
  stop() {
    this.isRunning = !1;
  }
  fromTo(o, e, { lerp: r, duration: i, easing: t, onStart: s, onUpdate: n }) {
    (this.from = this.value = o),
      (this.to = e),
      (this.lerp = r),
      (this.duration = i),
      (this.easing = t),
      (this.currentTime = 0),
      (this.isRunning = !0),
      s?.(),
      (this.onUpdate = n);
  }
};
function bn(o, e) {
  let r;
  return function (...i) {
    clearTimeout(r),
      (r = setTimeout(() => {
        (r = void 0), o.apply(this, i);
      }, e));
  };
}
var Sn = class {
    width = 0;
    height = 0;
    scrollHeight = 0;
    scrollWidth = 0;
    debouncedResize;
    wrapperResizeObserver;
    contentResizeObserver;
    constructor(o, e, { autoResize: r = !0, debounce: i = 250 } = {}) {
      (this.wrapper = o),
        (this.content = e),
        r &&
          ((this.debouncedResize = bn(this.resize, i)),
          this.wrapper instanceof Window
            ? window.addEventListener("resize", this.debouncedResize)
            : ((this.wrapperResizeObserver = new ResizeObserver(
                this.debouncedResize
              )),
              this.wrapperResizeObserver.observe(this.wrapper)),
          (this.contentResizeObserver = new ResizeObserver(
            this.debouncedResize
          )),
          this.contentResizeObserver.observe(this.content)),
        this.resize();
    }
    destroy() {
      this.wrapperResizeObserver?.disconnect(),
        this.contentResizeObserver?.disconnect(),
        this.wrapper === window &&
          this.debouncedResize &&
          window.removeEventListener("resize", this.debouncedResize);
    }
    resize = () => {
      this.onWrapperResize(), this.onContentResize();
    };
    onWrapperResize = () => {
      this.wrapper instanceof Window
        ? ((this.width = window.innerWidth), (this.height = window.innerHeight))
        : ((this.width = this.wrapper.clientWidth),
          (this.height = this.wrapper.clientHeight));
    };
    onContentResize = () => {
      this.wrapper instanceof Window
        ? ((this.scrollHeight = this.content.scrollHeight),
          (this.scrollWidth = this.content.scrollWidth))
        : ((this.scrollHeight = this.wrapper.scrollHeight),
          (this.scrollWidth = this.wrapper.scrollWidth));
    };
    get limit() {
      return {
        x: this.scrollWidth - this.width,
        y: this.scrollHeight - this.height,
      };
    }
  },
  ys = class {
    events = {};
    emit(o, ...e) {
      const r = this.events[o] || [];
      for (let i = 0, t = r.length; i < t; i++) r[i]?.(...e);
    }
    on(o, e) {
      return (
        this.events[o] ? this.events[o].push(e) : (this.events[o] = [e]),
        () => {
          this.events[o] = this.events[o]?.filter((r) => e !== r);
        }
      );
    }
    off(o, e) {
      this.events[o] = this.events[o]?.filter((r) => e !== r);
    }
    destroy() {
      this.events = {};
    }
  };
const xn = 100 / 6,
  Ot = { passive: !1 };
function No(o, e) {
  return o === 1 ? xn : o === 2 ? e : 1;
}
var Tn = class {
  touchStart = { x: 0, y: 0 };
  lastDelta = { x: 0, y: 0 };
  window = { width: 0, height: 0 };
  emitter = new ys();
  constructor(o, e = { wheelMultiplier: 1, touchMultiplier: 1 }) {
    (this.element = o),
      (this.options = e),
      window.addEventListener("resize", this.onWindowResize),
      this.onWindowResize(),
      this.element.addEventListener("wheel", this.onWheel, Ot),
      this.element.addEventListener("touchstart", this.onTouchStart, Ot),
      this.element.addEventListener("touchmove", this.onTouchMove, Ot),
      this.element.addEventListener("touchend", this.onTouchEnd, Ot);
  }
  on(o, e) {
    return this.emitter.on(o, e);
  }
  destroy() {
    this.emitter.destroy(),
      window.removeEventListener("resize", this.onWindowResize),
      this.element.removeEventListener("wheel", this.onWheel, Ot),
      this.element.removeEventListener("touchstart", this.onTouchStart, Ot),
      this.element.removeEventListener("touchmove", this.onTouchMove, Ot),
      this.element.removeEventListener("touchend", this.onTouchEnd, Ot);
  }
  onTouchStart = (o) => {
    const { clientX: e, clientY: r } = o.targetTouches ? o.targetTouches[0] : o;
    (this.touchStart.x = e),
      (this.touchStart.y = r),
      (this.lastDelta = { x: 0, y: 0 }),
      this.emitter.emit("scroll", { deltaX: 0, deltaY: 0, event: o });
  };
  onTouchMove = (o) => {
    const { clientX: e, clientY: r } = o.targetTouches ? o.targetTouches[0] : o,
      i = -(e - this.touchStart.x) * this.options.touchMultiplier,
      t = -(r - this.touchStart.y) * this.options.touchMultiplier;
    (this.touchStart.x = e),
      (this.touchStart.y = r),
      (this.lastDelta = { x: i, y: t }),
      this.emitter.emit("scroll", { deltaX: i, deltaY: t, event: o });
  };
  onTouchEnd = (o) => {
    this.emitter.emit("scroll", {
      deltaX: this.lastDelta.x,
      deltaY: this.lastDelta.y,
      event: o,
    });
  };
  onWheel = (o) => {
    let { deltaX: e, deltaY: r, deltaMode: i } = o;
    const t = No(i, this.window.width),
      s = No(i, this.window.height);
    (e *= t),
      (r *= s),
      (e *= this.options.wheelMultiplier),
      (r *= this.options.wheelMultiplier),
      this.emitter.emit("scroll", { deltaX: e, deltaY: r, event: o });
  };
  onWindowResize = () => {
    this.window = { width: window.innerWidth, height: window.innerHeight };
  };
};
const Io = (o) => Math.min(1, 1.001 - 2 ** (-10 * o));
var Mn = class {
  _isScrolling = !1;
  _isStopped = !1;
  _isLocked = !1;
  _preventNextNativeScrollEvent = !1;
  _resetVelocityTimeout = null;
  _rafId = null;
  isTouching;
  time = 0;
  userData = {};
  lastVelocity = 0;
  velocity = 0;
  direction = 0;
  options;
  targetScroll;
  animatedScroll;
  animate = new wn();
  emitter = new ys();
  dimensions;
  virtualScroll;
  constructor({
    wrapper: o = window,
    content: e = document.documentElement,
    eventsTarget: r = o,
    smoothWheel: i = !0,
    syncTouch: t = !1,
    syncTouchLerp: s = 0.075,
    touchInertiaExponent: n = 1.7,
    duration: a,
    easing: c,
    lerp: m = 0.1,
    infinite: d = !1,
    orientation: p = "vertical",
    gestureOrientation: f = p === "horizontal" ? "both" : "vertical",
    touchMultiplier: h = 1,
    wheelMultiplier: g = 1,
    autoResize: L = !0,
    prevent: E,
    virtualScroll: C,
    overscroll: w = !0,
    autoRaf: D = !1,
    anchors: y = !1,
    autoToggle: K = !1,
    allowNestedScroll: N = !1,
    __experimental__naiveDimensions: x = !1,
    naiveDimensions: ce = x,
    stopInertiaOnNavigate: de = !1,
  } = {}) {
    (window.lenisVersion = Do),
      window.lenis || (window.lenis = {}),
      (window.lenis.version = Do),
      p === "horizontal" && (window.lenis.horizontal = !0),
      t === !0 && (window.lenis.touch = !0),
      (!o || o === document.documentElement) && (o = window),
      typeof a == "number" && typeof c != "function"
        ? (c = Io)
        : typeof c == "function" && typeof a != "number" && (a = 1),
      (this.options = {
        wrapper: o,
        content: e,
        eventsTarget: r,
        smoothWheel: i,
        syncTouch: t,
        syncTouchLerp: s,
        touchInertiaExponent: n,
        duration: a,
        easing: c,
        lerp: m,
        infinite: d,
        gestureOrientation: f,
        orientation: p,
        touchMultiplier: h,
        wheelMultiplier: g,
        autoResize: L,
        prevent: E,
        virtualScroll: C,
        overscroll: w,
        autoRaf: D,
        anchors: y,
        autoToggle: K,
        allowNestedScroll: N,
        naiveDimensions: ce,
        stopInertiaOnNavigate: de,
      }),
      (this.dimensions = new Sn(o, e, { autoResize: L })),
      this.updateClassName(),
      (this.targetScroll = this.animatedScroll = this.actualScroll),
      this.options.wrapper.addEventListener("scroll", this.onNativeScroll),
      this.options.wrapper.addEventListener("scrollend", this.onScrollEnd, {
        capture: !0,
      }),
      (this.options.anchors || this.options.stopInertiaOnNavigate) &&
        this.options.wrapper.addEventListener("click", this.onClick),
      this.options.wrapper.addEventListener("pointerdown", this.onPointerDown),
      (this.virtualScroll = new Tn(r, {
        touchMultiplier: h,
        wheelMultiplier: g,
      })),
      this.virtualScroll.on("scroll", this.onVirtualScroll),
      this.options.autoToggle &&
        (this.checkOverflow(),
        this.rootElement.addEventListener(
          "transitionend",
          this.onTransitionEnd
        )),
      this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf));
  }
  destroy() {
    this.emitter.destroy(),
      this.options.wrapper.removeEventListener("scroll", this.onNativeScroll),
      this.options.wrapper.removeEventListener("scrollend", this.onScrollEnd, {
        capture: !0,
      }),
      this.options.wrapper.removeEventListener(
        "pointerdown",
        this.onPointerDown
      ),
      (this.options.anchors || this.options.stopInertiaOnNavigate) &&
        this.options.wrapper.removeEventListener("click", this.onClick),
      this.virtualScroll.destroy(),
      this.dimensions.destroy(),
      this.cleanUpClassName(),
      this._rafId && cancelAnimationFrame(this._rafId);
  }
  on(o, e) {
    return this.emitter.on(o, e);
  }
  off(o, e) {
    return this.emitter.off(o, e);
  }
  onScrollEnd = (o) => {
    o instanceof CustomEvent ||
      ((this.isScrolling === "smooth" || this.isScrolling === !1) &&
        o.stopPropagation());
  };
  dispatchScrollendEvent = () => {
    this.options.wrapper.dispatchEvent(
      new CustomEvent("scrollend", {
        bubbles: this.options.wrapper === window,
        detail: { lenisScrollEnd: !0 },
      })
    );
  };
  get overflow() {
    const o = this.isHorizontal ? "overflow-x" : "overflow-y";
    return getComputedStyle(this.rootElement)[o];
  }
  checkOverflow() {
    ["hidden", "clip"].includes(this.overflow)
      ? this.internalStop()
      : this.internalStart();
  }
  onTransitionEnd = (o) => {
    o.propertyName?.includes("overflow") &&
      o.target === this.rootElement &&
      this.checkOverflow();
  };
  setScroll(o) {
    this.isHorizontal
      ? this.options.wrapper.scrollTo({ left: o, behavior: "instant" })
      : this.options.wrapper.scrollTo({ top: o, behavior: "instant" });
  }
  onClick = (o) => {
    const e = o
        .composedPath()
        .filter((i) => i instanceof HTMLAnchorElement && i.href)
        .map((i) => new URL(i.href)),
      r = new URL(window.location.href);
    if (this.options.anchors) {
      const i = e.find(
        (t) => r.host === t.host && r.pathname === t.pathname && t.hash
      );
      if (i) {
        const t =
            typeof this.options.anchors == "object" && this.options.anchors
              ? this.options.anchors
              : void 0,
          s = `#${i.hash.split("#")[1]}`;
        this.scrollTo(s, t);
        return;
      }
    }
    if (
      this.options.stopInertiaOnNavigate &&
      e.some((i) => r.host === i.host && r.pathname !== i.pathname)
    ) {
      this.reset();
      return;
    }
  };
  onPointerDown = (o) => {
    o.button === 1 && this.reset();
  };
  onVirtualScroll = (o) => {
    if (
      typeof this.options.virtualScroll == "function" &&
      this.options.virtualScroll(o) === !1
    )
      return;
    const { deltaX: e, deltaY: r, event: i } = o;
    if (
      (this.emitter.emit("virtual-scroll", { deltaX: e, deltaY: r, event: i }),
      i.ctrlKey || i.lenisStopPropagation)
    )
      return;
    const t = i.type.includes("touch"),
      s = i.type.includes("wheel");
    this.isTouching = i.type === "touchstart" || i.type === "touchmove";
    const n = e === 0 && r === 0;
    if (
      this.options.syncTouch &&
      t &&
      i.type === "touchstart" &&
      n &&
      !this.isStopped &&
      !this.isLocked
    ) {
      this.reset();
      return;
    }
    const a =
      (this.options.gestureOrientation === "vertical" && r === 0) ||
      (this.options.gestureOrientation === "horizontal" && e === 0);
    if (n || a) return;
    let c = i.composedPath();
    c = c.slice(0, c.indexOf(this.rootElement));
    const m = this.options.prevent,
      d = Math.abs(e) >= Math.abs(r) ? "horizontal" : "vertical";
    if (
      c.find(
        (g) =>
          g instanceof HTMLElement &&
          ((typeof m == "function" && m?.(g)) ||
            g.hasAttribute?.("data-lenis-prevent") ||
            (d === "vertical" &&
              g.hasAttribute?.("data-lenis-prevent-vertical")) ||
            (d === "horizontal" &&
              g.hasAttribute?.("data-lenis-prevent-horizontal")) ||
            (t && g.hasAttribute?.("data-lenis-prevent-touch")) ||
            (s && g.hasAttribute?.("data-lenis-prevent-wheel")) ||
            (this.options.allowNestedScroll &&
              this.hasNestedScroll(g, { deltaX: e, deltaY: r })))
      )
    )
      return;
    if (this.isStopped || this.isLocked) {
      i.cancelable && i.preventDefault();
      return;
    }
    if (!((this.options.syncTouch && t) || (this.options.smoothWheel && s))) {
      (this.isScrolling = "native"),
        this.animate.stop(),
        (i.lenisStopPropagation = !0);
      return;
    }
    let p = r;
    this.options.gestureOrientation === "both"
      ? (p = Math.abs(r) > Math.abs(e) ? r : e)
      : this.options.gestureOrientation === "horizontal" && (p = e),
      (!this.options.overscroll ||
        this.options.infinite ||
        (this.options.wrapper !== window &&
          this.limit > 0 &&
          ((this.animatedScroll > 0 && this.animatedScroll < this.limit) ||
            (this.animatedScroll === 0 && r > 0) ||
            (this.animatedScroll === this.limit && r < 0)))) &&
        (i.lenisStopPropagation = !0),
      i.cancelable && i.preventDefault();
    const f = t && this.options.syncTouch,
      h = t && i.type === "touchend";
    h &&
      (p =
        Math.sign(p) *
        Math.abs(this.velocity) ** this.options.touchInertiaExponent),
      this.scrollTo(this.targetScroll + p, {
        programmatic: !1,
        ...(f
          ? { lerp: h ? this.options.syncTouchLerp : 1 }
          : {
              lerp: this.options.lerp,
              duration: this.options.duration,
              easing: this.options.easing,
            }),
      });
  };
  resize() {
    this.dimensions.resize(),
      (this.animatedScroll = this.targetScroll = this.actualScroll),
      this.emit();
  }
  emit() {
    this.emitter.emit("scroll", this);
  }
  onNativeScroll = () => {
    if (
      (this._resetVelocityTimeout !== null &&
        (clearTimeout(this._resetVelocityTimeout),
        (this._resetVelocityTimeout = null)),
      this._preventNextNativeScrollEvent)
    ) {
      this._preventNextNativeScrollEvent = !1;
      return;
    }
    if (this.isScrolling === !1 || this.isScrolling === "native") {
      const o = this.animatedScroll;
      (this.animatedScroll = this.targetScroll = this.actualScroll),
        (this.lastVelocity = this.velocity),
        (this.velocity = this.animatedScroll - o),
        (this.direction = Math.sign(this.animatedScroll - o)),
        this.isStopped || (this.isScrolling = "native"),
        this.emit(),
        this.velocity !== 0 &&
          (this._resetVelocityTimeout = setTimeout(() => {
            (this.lastVelocity = this.velocity),
              (this.velocity = 0),
              (this.isScrolling = !1),
              this.emit();
          }, 400));
    }
  };
  reset() {
    (this.isLocked = !1),
      (this.isScrolling = !1),
      (this.animatedScroll = this.targetScroll = this.actualScroll),
      (this.lastVelocity = this.velocity = 0),
      this.animate.stop();
  }
  start() {
    if (this.isStopped) {
      if (this.options.autoToggle) {
        this.rootElement.style.removeProperty("overflow");
        return;
      }
      this.internalStart();
    }
  }
  internalStart() {
    this.isStopped && (this.reset(), (this.isStopped = !1), this.emit());
  }
  stop() {
    if (!this.isStopped) {
      if (this.options.autoToggle) {
        this.rootElement.style.setProperty("overflow", "clip");
        return;
      }
      this.internalStop();
    }
  }
  internalStop() {
    this.isStopped || (this.reset(), (this.isStopped = !0), this.emit());
  }
  raf = (o) => {
    const e = o - (this.time || o);
    (this.time = o),
      this.animate.advance(e * 0.001),
      this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf));
  };
  scrollTo(
    o,
    {
      offset: e = 0,
      immediate: r = !1,
      lock: i = !1,
      programmatic: t = !0,
      lerp: s = t ? this.options.lerp : void 0,
      duration: n = t ? this.options.duration : void 0,
      easing: a = t ? this.options.easing : void 0,
      onStart: c,
      onComplete: m,
      force: d = !1,
      userData: p,
    } = {}
  ) {
    if ((this.isStopped || this.isLocked) && !d) return;
    let f = o,
      h = e;
    if (typeof f == "string" && ["top", "left", "start", "#"].includes(f))
      f = 0;
    else if (typeof f == "string" && ["bottom", "right", "end"].includes(f))
      f = this.limit;
    else {
      let g = null;
      if (
        (typeof f == "string"
          ? ((g = document.querySelector(f)),
            g ||
              (f === "#top"
                ? (f = 0)
                : console.warn("Lenis: Target not found", f)))
          : f instanceof HTMLElement && f?.nodeType && (g = f),
        g)
      ) {
        if (this.options.wrapper !== window) {
          const y = this.rootElement.getBoundingClientRect();
          h -= this.isHorizontal ? y.left : y.top;
        }
        const L = g.getBoundingClientRect(),
          E = getComputedStyle(g),
          C = this.isHorizontal
            ? Number.parseFloat(E.scrollMarginLeft)
            : Number.parseFloat(E.scrollMarginTop),
          w = getComputedStyle(this.rootElement),
          D = this.isHorizontal
            ? Number.parseFloat(w.scrollPaddingLeft)
            : Number.parseFloat(w.scrollPaddingTop);
        f =
          (this.isHorizontal ? L.left : L.top) +
          this.animatedScroll -
          (Number.isNaN(C) ? 0 : C) -
          (Number.isNaN(D) ? 0 : D);
      }
    }
    if (typeof f == "number") {
      if (((f += h), this.options.infinite)) {
        if (t) {
          this.targetScroll = this.animatedScroll = this.scroll;
          const g = f - this.animatedScroll;
          g > this.limit / 2
            ? (f -= this.limit)
            : g < -this.limit / 2 && (f += this.limit);
        }
      } else f = vs(0, f, this.limit);
      if (f === this.targetScroll) {
        c?.(this), m?.(this);
        return;
      }
      if (((this.userData = p ?? {}), r)) {
        (this.animatedScroll = this.targetScroll = f),
          this.setScroll(this.scroll),
          this.reset(),
          this.preventNextNativeScrollEvent(),
          this.emit(),
          m?.(this),
          (this.userData = {}),
          requestAnimationFrame(() => {
            this.dispatchScrollendEvent();
          });
        return;
      }
      t || (this.targetScroll = f),
        typeof n == "number" && typeof a != "function"
          ? (a = Io)
          : typeof a == "function" && typeof n != "number" && (n = 1),
        this.animate.fromTo(this.animatedScroll, f, {
          duration: n,
          easing: a,
          lerp: s,
          onStart: () => {
            i && (this.isLocked = !0), (this.isScrolling = "smooth"), c?.(this);
          },
          onUpdate: (g, L) => {
            (this.isScrolling = "smooth"),
              (this.lastVelocity = this.velocity),
              (this.velocity = g - this.animatedScroll),
              (this.direction = Math.sign(this.velocity)),
              (this.animatedScroll = g),
              this.setScroll(this.scroll),
              t && (this.targetScroll = g),
              L || this.emit(),
              L &&
                (this.reset(),
                this.emit(),
                m?.(this),
                (this.userData = {}),
                requestAnimationFrame(() => {
                  this.dispatchScrollendEvent();
                }),
                this.preventNextNativeScrollEvent());
          },
        });
    }
  }
  preventNextNativeScrollEvent() {
    (this._preventNextNativeScrollEvent = !0),
      requestAnimationFrame(() => {
        this._preventNextNativeScrollEvent = !1;
      });
  }
  hasNestedScroll(o, { deltaX: e, deltaY: r }) {
    const i = Date.now();
    o._lenis || (o._lenis = {});
    const t = o._lenis;
    let s, n, a, c, m, d, p, f, h, g;
    if (i - (t.time ?? 0) > 2e3) {
      t.time = Date.now();
      const N = window.getComputedStyle(o);
      if (
        ((t.computedStyle = N),
        (s = ["auto", "overlay", "scroll"].includes(N.overflowX)),
        (n = ["auto", "overlay", "scroll"].includes(N.overflowY)),
        (m = ["auto"].includes(N.overscrollBehaviorX)),
        (d = ["auto"].includes(N.overscrollBehaviorY)),
        (t.hasOverflowX = s),
        (t.hasOverflowY = n),
        !(s || n))
      )
        return !1;
      (p = o.scrollWidth),
        (f = o.scrollHeight),
        (h = o.clientWidth),
        (g = o.clientHeight),
        (a = p > h),
        (c = f > g),
        (t.isScrollableX = a),
        (t.isScrollableY = c),
        (t.scrollWidth = p),
        (t.scrollHeight = f),
        (t.clientWidth = h),
        (t.clientHeight = g),
        (t.hasOverscrollBehaviorX = m),
        (t.hasOverscrollBehaviorY = d);
    } else
      (a = t.isScrollableX),
        (c = t.isScrollableY),
        (s = t.hasOverflowX),
        (n = t.hasOverflowY),
        (p = t.scrollWidth),
        (f = t.scrollHeight),
        (h = t.clientWidth),
        (g = t.clientHeight),
        (m = t.hasOverscrollBehaviorX),
        (d = t.hasOverscrollBehaviorY);
    if (!((s && a) || (n && c))) return !1;
    const L = Math.abs(e) >= Math.abs(r) ? "horizontal" : "vertical";
    let E, C, w, D, y, K;
    if (L === "horizontal")
      (E = Math.round(o.scrollLeft)),
        (C = p - h),
        (w = e),
        (D = s),
        (y = a),
        (K = m);
    else if (L === "vertical")
      (E = Math.round(o.scrollTop)),
        (C = f - g),
        (w = r),
        (D = n),
        (y = c),
        (K = d);
    else return !1;
    return !K && (E >= C || E <= 0) ? !0 : (w > 0 ? E < C : E > 0) && D && y;
  }
  get rootElement() {
    return this.options.wrapper === window
      ? document.documentElement
      : this.options.wrapper;
  }
  get limit() {
    return this.options.naiveDimensions
      ? this.isHorizontal
        ? this.rootElement.scrollWidth - this.rootElement.clientWidth
        : this.rootElement.scrollHeight - this.rootElement.clientHeight
      : this.dimensions.limit[this.isHorizontal ? "x" : "y"];
  }
  get isHorizontal() {
    return this.options.orientation === "horizontal";
  }
  get actualScroll() {
    const o = this.options.wrapper;
    return this.isHorizontal
      ? o.scrollX ?? o.scrollLeft
      : o.scrollY ?? o.scrollTop;
  }
  get scroll() {
    return this.options.infinite
      ? yn(this.animatedScroll, this.limit)
      : this.animatedScroll;
  }
  get progress() {
    return this.limit === 0 ? 1 : this.scroll / this.limit;
  }
  get isScrolling() {
    return this._isScrolling;
  }
  set isScrolling(o) {
    this._isScrolling !== o &&
      ((this._isScrolling = o), this.updateClassName());
  }
  get isStopped() {
    return this._isStopped;
  }
  set isStopped(o) {
    this._isStopped !== o && ((this._isStopped = o), this.updateClassName());
  }
  get isLocked() {
    return this._isLocked;
  }
  set isLocked(o) {
    this._isLocked !== o && ((this._isLocked = o), this.updateClassName());
  }
  get isSmooth() {
    return this.isScrolling === "smooth";
  }
  get className() {
    let o = "lenis";
    return (
      this.options.autoToggle && (o += " lenis-autoToggle"),
      this.isStopped && (o += " lenis-stopped"),
      this.isLocked && (o += " lenis-locked"),
      this.isScrolling && (o += " lenis-scrolling"),
      this.isScrolling === "smooth" && (o += " lenis-smooth"),
      o
    );
  }
  updateClassName() {
    this.cleanUpClassName(),
      this.className.split(" ").forEach((o) => {
        this.rootElement.classList.add(o);
      });
  }
  cleanUpClassName() {
    for (const o of Array.from(this.rootElement.classList))
      (o === "lenis" || o.startsWith("lenis-")) &&
        this.rootElement.classList.remove(o);
  }
};
function Cn() {
  const o = new Mn({
    duration: 1.2,
    easing: (e) => Math.min(1, 1.001 - Math.pow(2, -10 * e)),
    touchMultiplier: 1.8,
    infinite: !1,
  });
  return (
    U.ticker.add((e) => {
      o.raf(e * 1e3);
    }),
    U.ticker.lagSmoothing(0),
    o
  );
}
const ws = {
  name: "CopyShader",
  uniforms: { tDiffuse: { value: null }, opacity: { value: 1 } },
  vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`,
};
class Si {
  constructor() {
    (this.isPass = !0),
      (this.enabled = !0),
      (this.needsSwap = !0),
      (this.clear = !1),
      (this.renderToScreen = !1);
  }
  setSize() {}
  render() {
    console.error("THREE.Pass: .render() must be implemented in derived pass.");
  }
  dispose() {}
}
const En = new xs(-1, 1, 1, -1, 0, 1);
class An extends Xo {
  constructor() {
    super(),
      this.setAttribute("position", new ao([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)),
      this.setAttribute("uv", new ao([0, 2, 0, 0, 2, 0], 2));
  }
}
const Pn = new An();
class so {
  constructor(e) {
    this._mesh = new Br(Pn, e);
  }
  dispose() {
    this._mesh.geometry.dispose();
  }
  render(e) {
    e.render(this._mesh, En);
  }
  get material() {
    return this._mesh.material;
  }
  set material(e) {
    this._mesh.material = e;
  }
}
class kn extends Si {
  constructor(e, r) {
    super(),
      (this.textureID = r !== void 0 ? r : "tDiffuse"),
      e instanceof zt
        ? ((this.uniforms = e.uniforms), (this.material = e))
        : e &&
          ((this.uniforms = vr.clone(e.uniforms)),
          (this.material = new zt({
            name: e.name !== void 0 ? e.name : "unspecified",
            defines: Object.assign({}, e.defines),
            uniforms: this.uniforms,
            vertexShader: e.vertexShader,
            fragmentShader: e.fragmentShader,
          }))),
      (this.fsQuad = new so(this.material));
  }
  render(e, r, i) {
    this.uniforms[this.textureID] &&
      (this.uniforms[this.textureID].value = i.texture),
      (this.fsQuad.material = this.material),
      this.renderToScreen
        ? (e.setRenderTarget(null), this.fsQuad.render(e))
        : (e.setRenderTarget(r),
          this.clear &&
            e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil),
          this.fsQuad.render(e));
  }
  dispose() {
    this.material.dispose(), this.fsQuad.dispose();
  }
}
class Oo extends Si {
  constructor(e, r) {
    super(),
      (this.scene = e),
      (this.camera = r),
      (this.clear = !0),
      (this.needsSwap = !1),
      (this.inverse = !1);
  }
  render(e, r, i) {
    const t = e.getContext(),
      s = e.state;
    s.buffers.color.setMask(!1),
      s.buffers.depth.setMask(!1),
      s.buffers.color.setLocked(!0),
      s.buffers.depth.setLocked(!0);
    let n, a;
    this.inverse ? ((n = 0), (a = 1)) : ((n = 1), (a = 0)),
      s.buffers.stencil.setTest(!0),
      s.buffers.stencil.setOp(t.REPLACE, t.REPLACE, t.REPLACE),
      s.buffers.stencil.setFunc(t.ALWAYS, n, 4294967295),
      s.buffers.stencil.setClear(a),
      s.buffers.stencil.setLocked(!0),
      e.setRenderTarget(i),
      this.clear && e.clear(),
      e.render(this.scene, this.camera),
      e.setRenderTarget(r),
      this.clear && e.clear(),
      e.render(this.scene, this.camera),
      s.buffers.color.setLocked(!1),
      s.buffers.depth.setLocked(!1),
      s.buffers.color.setMask(!0),
      s.buffers.depth.setMask(!0),
      s.buffers.stencil.setLocked(!1),
      s.buffers.stencil.setFunc(t.EQUAL, 1, 4294967295),
      s.buffers.stencil.setOp(t.KEEP, t.KEEP, t.KEEP),
      s.buffers.stencil.setLocked(!0);
  }
}
class Rn extends Si {
  constructor() {
    super(), (this.needsSwap = !1);
  }
  render(e) {
    e.state.buffers.stencil.setLocked(!1), e.state.buffers.stencil.setTest(!1);
  }
}
class Ln {
  constructor(e, r) {
    if (
      ((this.renderer = e),
      (this._pixelRatio = e.getPixelRatio()),
      r === void 0)
    ) {
      const i = e.getSize(new it());
      (this._width = i.width),
        (this._height = i.height),
        (r = new ur(
          this._width * this._pixelRatio,
          this._height * this._pixelRatio,
          { type: hr }
        )),
        (r.texture.name = "EffectComposer.rt1");
    } else (this._width = r.width), (this._height = r.height);
    (this.renderTarget1 = r),
      (this.renderTarget2 = r.clone()),
      (this.renderTarget2.texture.name = "EffectComposer.rt2"),
      (this.writeBuffer = this.renderTarget1),
      (this.readBuffer = this.renderTarget2),
      (this.renderToScreen = !0),
      (this.passes = []),
      (this.copyPass = new kn(ws)),
      (this.copyPass.material.blending = Ts),
      (this.clock = new Ms());
  }
  swapBuffers() {
    const e = this.readBuffer;
    (this.readBuffer = this.writeBuffer), (this.writeBuffer = e);
  }
  addPass(e) {
    this.passes.push(e),
      e.setSize(
        this._width * this._pixelRatio,
        this._height * this._pixelRatio
      );
  }
  insertPass(e, r) {
    this.passes.splice(r, 0, e),
      e.setSize(
        this._width * this._pixelRatio,
        this._height * this._pixelRatio
      );
  }
  removePass(e) {
    const r = this.passes.indexOf(e);
    r !== -1 && this.passes.splice(r, 1);
  }
  isLastEnabledPass(e) {
    for (let r = e + 1; r < this.passes.length; r++)
      if (this.passes[r].enabled) return !1;
    return !0;
  }
  render(e) {
    e === void 0 && (e = this.clock.getDelta());
    const r = this.renderer.getRenderTarget();
    let i = !1;
    for (let t = 0, s = this.passes.length; t < s; t++) {
      const n = this.passes[t];
      if (n.enabled !== !1) {
        if (
          ((n.renderToScreen =
            this.renderToScreen && this.isLastEnabledPass(t)),
          n.render(this.renderer, this.writeBuffer, this.readBuffer, e, i),
          n.needsSwap)
        ) {
          if (i) {
            const a = this.renderer.getContext(),
              c = this.renderer.state.buffers.stencil;
            c.setFunc(a.NOTEQUAL, 1, 4294967295),
              this.copyPass.render(
                this.renderer,
                this.writeBuffer,
                this.readBuffer,
                e
              ),
              c.setFunc(a.EQUAL, 1, 4294967295);
          }
          this.swapBuffers();
        }
        Oo !== void 0 &&
          (n instanceof Oo ? (i = !0) : n instanceof Rn && (i = !1));
      }
    }
    this.renderer.setRenderTarget(r);
  }
  reset(e) {
    if (e === void 0) {
      const r = this.renderer.getSize(new it());
      (this._pixelRatio = this.renderer.getPixelRatio()),
        (this._width = r.width),
        (this._height = r.height),
        (e = this.renderTarget1.clone()),
        e.setSize(
          this._width * this._pixelRatio,
          this._height * this._pixelRatio
        );
    }
    this.renderTarget1.dispose(),
      this.renderTarget2.dispose(),
      (this.renderTarget1 = e),
      (this.renderTarget2 = e.clone()),
      (this.writeBuffer = this.renderTarget1),
      (this.readBuffer = this.renderTarget2);
  }
  setSize(e, r) {
    (this._width = e), (this._height = r);
    const i = this._width * this._pixelRatio,
      t = this._height * this._pixelRatio;
    this.renderTarget1.setSize(i, t), this.renderTarget2.setSize(i, t);
    for (let s = 0; s < this.passes.length; s++) this.passes[s].setSize(i, t);
  }
  setPixelRatio(e) {
    (this._pixelRatio = e), this.setSize(this._width, this._height);
  }
  dispose() {
    this.renderTarget1.dispose(),
      this.renderTarget2.dispose(),
      this.copyPass.dispose();
  }
}
class Dn extends Si {
  constructor(e, r, i = null, t = null, s = null) {
    super(),
      (this.scene = e),
      (this.camera = r),
      (this.overrideMaterial = i),
      (this.clearColor = t),
      (this.clearAlpha = s),
      (this.clear = !0),
      (this.clearDepth = !1),
      (this.needsSwap = !1),
      (this._oldClearColor = new yr());
  }
  render(e, r, i) {
    const t = e.autoClear;
    e.autoClear = !1;
    let s, n;
    this.overrideMaterial !== null &&
      ((n = this.scene.overrideMaterial),
      (this.scene.overrideMaterial = this.overrideMaterial)),
      this.clearColor !== null &&
        (e.getClearColor(this._oldClearColor),
        e.setClearColor(this.clearColor, e.getClearAlpha())),
      this.clearAlpha !== null &&
        ((s = e.getClearAlpha()), e.setClearAlpha(this.clearAlpha)),
      this.clearDepth == !0 && e.clearDepth(),
      e.setRenderTarget(this.renderToScreen ? null : i),
      this.clear === !0 &&
        e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil),
      e.render(this.scene, this.camera),
      this.clearColor !== null && e.setClearColor(this._oldClearColor),
      this.clearAlpha !== null && e.setClearAlpha(s),
      this.overrideMaterial !== null && (this.scene.overrideMaterial = n),
      (e.autoClear = t);
  }
}
const Nn = {
  uniforms: {
    tDiffuse: { value: null },
    luminosityThreshold: { value: 1 },
    smoothWidth: { value: 1 },
    defaultColor: { value: new yr(0) },
    defaultOpacity: { value: 0 },
  },
  vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`,
};
class bi extends Si {
  constructor(e, r, i, t) {
    super(),
      (this.strength = r !== void 0 ? r : 1),
      (this.radius = i),
      (this.threshold = t),
      (this.resolution = e !== void 0 ? new it(e.x, e.y) : new it(256, 256)),
      (this.clearColor = new yr(0, 0, 0)),
      (this.renderTargetsHorizontal = []),
      (this.renderTargetsVertical = []),
      (this.nMips = 5);
    let s = Math.round(this.resolution.x / 2),
      n = Math.round(this.resolution.y / 2);
    (this.renderTargetBright = new ur(s, n, { type: hr })),
      (this.renderTargetBright.texture.name = "UnrealBloomPass.bright"),
      (this.renderTargetBright.texture.generateMipmaps = !1);
    for (let p = 0; p < this.nMips; p++) {
      const f = new ur(s, n, { type: hr });
      (f.texture.name = "UnrealBloomPass.h" + p),
        (f.texture.generateMipmaps = !1),
        this.renderTargetsHorizontal.push(f);
      const h = new ur(s, n, { type: hr });
      (h.texture.name = "UnrealBloomPass.v" + p),
        (h.texture.generateMipmaps = !1),
        this.renderTargetsVertical.push(h),
        (s = Math.round(s / 2)),
        (n = Math.round(n / 2));
    }
    const a = Nn;
    (this.highPassUniforms = vr.clone(a.uniforms)),
      (this.highPassUniforms.luminosityThreshold.value = t),
      (this.highPassUniforms.smoothWidth.value = 0.01),
      (this.materialHighPassFilter = new zt({
        uniforms: this.highPassUniforms,
        vertexShader: a.vertexShader,
        fragmentShader: a.fragmentShader,
      })),
      (this.separableBlurMaterials = []);
    const c = [3, 5, 7, 9, 11];
    (s = Math.round(this.resolution.x / 2)),
      (n = Math.round(this.resolution.y / 2));
    for (let p = 0; p < this.nMips; p++)
      this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[p])),
        (this.separableBlurMaterials[p].uniforms.invSize.value = new it(
          1 / s,
          1 / n
        )),
        (s = Math.round(s / 2)),
        (n = Math.round(n / 2));
    (this.compositeMaterial = this.getCompositeMaterial(this.nMips)),
      (this.compositeMaterial.uniforms.blurTexture1.value =
        this.renderTargetsVertical[0].texture),
      (this.compositeMaterial.uniforms.blurTexture2.value =
        this.renderTargetsVertical[1].texture),
      (this.compositeMaterial.uniforms.blurTexture3.value =
        this.renderTargetsVertical[2].texture),
      (this.compositeMaterial.uniforms.blurTexture4.value =
        this.renderTargetsVertical[3].texture),
      (this.compositeMaterial.uniforms.blurTexture5.value =
        this.renderTargetsVertical[4].texture),
      (this.compositeMaterial.uniforms.bloomStrength.value = r),
      (this.compositeMaterial.uniforms.bloomRadius.value = 0.1);
    const m = [1, 0.8, 0.6, 0.4, 0.2];
    (this.compositeMaterial.uniforms.bloomFactors.value = m),
      (this.bloomTintColors = [
        new Ft(1, 1, 1),
        new Ft(1, 1, 1),
        new Ft(1, 1, 1),
        new Ft(1, 1, 1),
        new Ft(1, 1, 1),
      ]),
      (this.compositeMaterial.uniforms.bloomTintColors.value =
        this.bloomTintColors);
    const d = ws;
    (this.copyUniforms = vr.clone(d.uniforms)),
      (this.blendMaterial = new zt({
        uniforms: this.copyUniforms,
        vertexShader: d.vertexShader,
        fragmentShader: d.fragmentShader,
        blending: Fr,
        depthTest: !1,
        depthWrite: !1,
        transparent: !0,
      })),
      (this.enabled = !0),
      (this.needsSwap = !1),
      (this._oldClearColor = new yr()),
      (this.oldClearAlpha = 1),
      (this.basic = new Cs()),
      (this.fsQuad = new so(null));
  }
  dispose() {
    for (let e = 0; e < this.renderTargetsHorizontal.length; e++)
      this.renderTargetsHorizontal[e].dispose();
    for (let e = 0; e < this.renderTargetsVertical.length; e++)
      this.renderTargetsVertical[e].dispose();
    this.renderTargetBright.dispose();
    for (let e = 0; e < this.separableBlurMaterials.length; e++)
      this.separableBlurMaterials[e].dispose();
    this.compositeMaterial.dispose(),
      this.blendMaterial.dispose(),
      this.basic.dispose(),
      this.fsQuad.dispose();
  }
  setSize(e, r) {
    let i = Math.round(e / 2),
      t = Math.round(r / 2);
    this.renderTargetBright.setSize(i, t);
    for (let s = 0; s < this.nMips; s++)
      this.renderTargetsHorizontal[s].setSize(i, t),
        this.renderTargetsVertical[s].setSize(i, t),
        (this.separableBlurMaterials[s].uniforms.invSize.value = new it(
          1 / i,
          1 / t
        )),
        (i = Math.round(i / 2)),
        (t = Math.round(t / 2));
  }
  render(e, r, i, t, s) {
    e.getClearColor(this._oldClearColor),
      (this.oldClearAlpha = e.getClearAlpha());
    const n = e.autoClear;
    (e.autoClear = !1),
      e.setClearColor(this.clearColor, 0),
      s && e.state.buffers.stencil.setTest(!1),
      this.renderToScreen &&
        ((this.fsQuad.material = this.basic),
        (this.basic.map = i.texture),
        e.setRenderTarget(null),
        e.clear(),
        this.fsQuad.render(e)),
      (this.highPassUniforms.tDiffuse.value = i.texture),
      (this.highPassUniforms.luminosityThreshold.value = this.threshold),
      (this.fsQuad.material = this.materialHighPassFilter),
      e.setRenderTarget(this.renderTargetBright),
      e.clear(),
      this.fsQuad.render(e);
    let a = this.renderTargetBright;
    for (let c = 0; c < this.nMips; c++)
      (this.fsQuad.material = this.separableBlurMaterials[c]),
        (this.separableBlurMaterials[c].uniforms.colorTexture.value =
          a.texture),
        (this.separableBlurMaterials[c].uniforms.direction.value =
          bi.BlurDirectionX),
        e.setRenderTarget(this.renderTargetsHorizontal[c]),
        e.clear(),
        this.fsQuad.render(e),
        (this.separableBlurMaterials[c].uniforms.colorTexture.value =
          this.renderTargetsHorizontal[c].texture),
        (this.separableBlurMaterials[c].uniforms.direction.value =
          bi.BlurDirectionY),
        e.setRenderTarget(this.renderTargetsVertical[c]),
        e.clear(),
        this.fsQuad.render(e),
        (a = this.renderTargetsVertical[c]);
    (this.fsQuad.material = this.compositeMaterial),
      (this.compositeMaterial.uniforms.bloomStrength.value = this.strength),
      (this.compositeMaterial.uniforms.bloomRadius.value = this.radius),
      (this.compositeMaterial.uniforms.bloomTintColors.value =
        this.bloomTintColors),
      e.setRenderTarget(this.renderTargetsHorizontal[0]),
      e.clear(),
      this.fsQuad.render(e),
      (this.fsQuad.material = this.blendMaterial),
      (this.copyUniforms.tDiffuse.value =
        this.renderTargetsHorizontal[0].texture),
      s && e.state.buffers.stencil.setTest(!0),
      this.renderToScreen
        ? (e.setRenderTarget(null), this.fsQuad.render(e))
        : (e.setRenderTarget(i), this.fsQuad.render(e)),
      e.setClearColor(this._oldClearColor, this.oldClearAlpha),
      (e.autoClear = n);
  }
  getSeperableBlurMaterial(e) {
    const r = [];
    for (let i = 0; i < e; i++)
      r.push((0.39894 * Math.exp((-0.5 * i * i) / (e * e))) / e);
    return new zt({
      defines: { KERNEL_RADIUS: e },
      uniforms: {
        colorTexture: { value: null },
        invSize: { value: new it(0.5, 0.5) },
        direction: { value: new it(0.5, 0.5) },
        gaussianCoefficients: { value: r },
      },
      vertexShader: `varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,
      fragmentShader: `#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`,
    });
  }
  getCompositeMaterial(e) {
    return new zt({
      defines: { NUM_MIPS: e },
      uniforms: {
        blurTexture1: { value: null },
        blurTexture2: { value: null },
        blurTexture3: { value: null },
        blurTexture4: { value: null },
        blurTexture5: { value: null },
        bloomStrength: { value: 1 },
        bloomFactors: { value: null },
        bloomTintColors: { value: null },
        bloomRadius: { value: 0 },
      },
      vertexShader: `varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,
      fragmentShader: `varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`,
    });
  }
}
bi.BlurDirectionX = new it(1, 0);
bi.BlurDirectionY = new it(0, 1);
const In = {
  name: "OutputShader",
  uniforms: { tDiffuse: { value: null }, toneMappingExposure: { value: 1 } },
  vertexShader: `
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`,
};
class On extends Si {
  constructor() {
    super();
    const e = In;
    (this.uniforms = vr.clone(e.uniforms)),
      (this.material = new Es({
        name: e.name,
        uniforms: this.uniforms,
        vertexShader: e.vertexShader,
        fragmentShader: e.fragmentShader,
      })),
      (this.fsQuad = new so(this.material)),
      (this._outputColorSpace = null),
      (this._toneMapping = null);
  }
  render(e, r, i) {
    (this.uniforms.tDiffuse.value = i.texture),
      (this.uniforms.toneMappingExposure.value = e.toneMappingExposure),
      (this._outputColorSpace !== e.outputColorSpace ||
        this._toneMapping !== e.toneMapping) &&
        ((this._outputColorSpace = e.outputColorSpace),
        (this._toneMapping = e.toneMapping),
        (this.material.defines = {}),
        As.getTransfer(this._outputColorSpace) === Ps &&
          (this.material.defines.SRGB_TRANSFER = ""),
        this._toneMapping === ks
          ? (this.material.defines.LINEAR_TONE_MAPPING = "")
          : this._toneMapping === Rs
          ? (this.material.defines.REINHARD_TONE_MAPPING = "")
          : this._toneMapping === Ls
          ? (this.material.defines.CINEON_TONE_MAPPING = "")
          : this._toneMapping === $o
          ? (this.material.defines.ACES_FILMIC_TONE_MAPPING = "")
          : this._toneMapping === Ds
          ? (this.material.defines.AGX_TONE_MAPPING = "")
          : this._toneMapping === Ns &&
            (this.material.defines.NEUTRAL_TONE_MAPPING = ""),
        (this.material.needsUpdate = !0)),
      this.renderToScreen === !0
        ? (e.setRenderTarget(null), this.fsQuad.render(e))
        : (e.setRenderTarget(r),
          this.clear &&
            e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil),
          this.fsQuad.render(e));
  }
  dispose() {
    this.material.dispose(), this.fsQuad.dispose();
  }
}
const Bn = `uniform float uTime;
uniform float uMotionStrength;
uniform float uMobileAmbient;

varying vec2 vUv;
varying float vBob;

void main() {
  vUv = uv;

  vec3 pos = position;
  float bob = sin(uTime * 1.2) * 0.025 * uMotionStrength;
  float mobileDrift = sin(uTime * 0.52) * 0.018 * uMobileAmbient * uMotionStrength;
  float mobileFloat = sin(uTime * 0.78 + 0.8) * 0.014 * uMobileAmbient * uMotionStrength;
  pos.x += mobileDrift;
  pos.y += bob;
  pos.y += mobileFloat;
  vBob = bob;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`,
  Fn = `uniform sampler2D uTexture;
uniform float uTime;
uniform float uMouseDist;
uniform float uAuraStrength;
uniform vec2 uResolution;

varying vec2 vUv;

// Value noise
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.0;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;

  // Noise-based edge breathing, displaces UV at semi-transparent boundary
  float n = fbm(uv * 3.0 + vec2(uTime * 0.18, uTime * 0.12));
  float edgeNoise = (n - 0.5) * 0.018;
  vec2 displaceduv = uv + vec2(edgeNoise, edgeNoise * 0.7);

  vec4 tex = texture2D(uTexture, displaceduv);

  if (tex.a < 0.04) discard;

  // Gold rim glow at alpha edges
  float edgeFactor = smoothstep(0.04, 0.35, tex.a) * (1.0 - smoothstep(0.5, 1.0, tex.a));

  // Animated intensity, base rim plus mouse proximity boost, scaled by aura strength
  float rimBase = 0.6 + 0.4 * sin(uTime * 1.8 + uv.y * 3.0);
  float rimIntensity = rimBase * (0.4 + uMouseDist * 1.4) * uAuraStrength;
  rimIntensity = clamp(rimIntensity, 0.0, 2.5);

  vec3 goldColor    = vec3(1.0,   0.82, 0.19);  // --gold
  vec3 goldHotColor = vec3(1.0,   0.66, 0.0);   // --gold-hot
  vec3 goldWhite    = vec3(1.0,   0.96, 0.76);  // --gold-white
  vec3 electricBlue = vec3(0.29,  0.85, 1.0);   // --electric, subtle hints

  vec3 rimColor = mix(goldHotColor, goldWhite, edgeFactor * rimIntensity);
  rimColor = mix(rimColor, electricBlue, 0.04 * sin(uTime * 3.0));

  vec3 finalColor = tex.rgb + rimColor * edgeFactor * rimIntensity * 0.9;

  // Subtle brightness pulse on the full character
  float pulse = 1.0 + 0.04 * sin(uTime * 2.2);
  finalColor *= pulse;

  gl_FragColor = vec4(finalColor, tex.a);
}
`,
  zn = `varying vec3 vNormal;
varying vec3 vWorldPosition;
varying vec2 vUv;

void main() {
  vNormal = normalize(normalMatrix * normal);
  vUv = uv;
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPosition = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`,
  Hn = `uniform float uTime;
uniform vec3 uCameraPos;

varying vec3 vNormal;
varying vec3 vWorldPosition;
varying vec2 vUv;

void main() {
  vec3 viewDir = normalize(uCameraPos - vWorldPosition);
  vec3 normal  = normalize(vNormal);

  // Fresnel rim
  float fresnel = pow(1.0 - clamp(dot(viewDir, normal), 0.0, 1.0), 3.0);

  // Internal refraction tint, gold + electric blue
  vec3 goldCore  = vec3(1.0, 0.82, 0.19);
  vec3 blueEdge  = vec3(0.29, 0.85, 1.0);
  vec3 baseColor = mix(goldCore, blueEdge, fresnel);

  // Rotation-driven shimmer
  float shimmer  = 0.5 + 0.5 * sin(uTime * 2.5 + vUv.x * 6.0 + vUv.y * 4.0);
  baseColor += vec3(0.3, 0.2, 0.0) * shimmer * 0.4;

  // Strong rim for bloom to pick up
  baseColor += blueEdge * fresnel * 1.2;
  baseColor += goldCore * (1.0 - fresnel) * 0.3;

  float alpha = mix(0.35, 0.9, fresnel);
  gl_FragColor = vec4(baseColor, alpha);
}
`,
  Un = 2,
  Wn = 200,
  Yn = 5;
function Qr(o, e, r) {
  if (r === 0) return [o.clone(), e.clone()];
  const i = o.clone().lerp(e, 0.5),
    t = o.distanceTo(e);
  return (
    (i.x += (Math.random() - 0.5) * t * 0.45),
    (i.y += (Math.random() - 0.5) * t * 0.45),
    (i.z += (Math.random() - 0.5) * t * 0.15),
    [...Qr(o, i, r - 1), ...Qr(i, e, r - 1)]
  );
}
class qn {
  constructor(e) {
    (this._scene = e),
      (this._timers = []),
      (this._matCore = new lo({
        color: 16777215,
        blending: Fr,
        depthWrite: !1,
        transparent: !0,
        opacity: 0.9,
      })),
      (this._matGlow = new lo({
        color: 4905215,
        blending: Fr,
        depthWrite: !1,
        transparent: !0,
        opacity: 0.5,
      }));
    for (let r = 0; r < Un; r++) this._spawnBolt(r);
  }
  _randomArcPoint(e = 1.2) {
    const r = (Math.random() - 0.5) * (Math.PI * 0.67),
      i = e * (0.6 + Math.random() * 0.6);
    return new Ft(
      Math.abs(Math.cos(r)) * i,
      (Math.random() - 0.3) * i * 1.4,
      (Math.random() - 0.5) * 0.3
    );
  }
  _spawnBolt(e) {
    const r = this._randomArcPoint(0.5),
      i = this._randomArcPoint(1.4),
      t = Qr(r, i, Yn),
      s = new Float32Array(t.length * 3);
    t.forEach((d, p) => {
      (s[p * 3] = d.x), (s[p * 3 + 1] = d.y), (s[p * 3 + 2] = d.z);
    });
    const n = new Xo();
    n.setAttribute("position", new Is(s, 3));
    const a = new co(n, this._matCore),
      c = new co(n, this._matGlow);
    c.scale.setScalar(1.02);
    const m = new Os();
    m.add(a, c),
      this._scene.add(m),
      clearTimeout(this._timers[e]),
      (this._timers[e] = setTimeout(() => {
        this._scene.remove(m), n.dispose(), this._spawnBolt(e);
      }, Wn + Math.random() * 300));
  }
}
const Bo = await new Promise((o) => {
    const e = new Image();
    (e.onload = () => o(e.width === 1)),
      (e.onerror = () => o(!1)),
      (e.src =
        "data:image/webp;base64,UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoBAAEAAQAcJZQCdAEO/gHOAAA=");
  }),
  Ct = () =>
    window.innerWidth < 900 || !window.matchMedia("(hover: hover)").matches,
  Fo = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  Dr = 4;
class Xn {
  constructor(e) {
    (this._canvas = e),
      (this._mouseNorm = { x: 0, y: 0 }),
      (this._cameraTarget = new Ft()),
      (this._imageAspect = null),
      (this._plane = null),
      (this._auraMat = null),
      (this._crystal = null),
      (this._crystalMat = null),
      this._initRenderer(),
      this._initScene(),
      this._initCamera(),
      this._initLights(),
      this._initPostprocessing(),
      this._bindEvents();
  }
  _initRenderer() {
    (this._renderer = new Bs({
      canvas: this._canvas,
      antialias: !Ct(),
      alpha: !1,
      powerPreference: "high-performance",
    })),
      this._renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)),
      this._renderer.setSize(window.innerWidth, window.innerHeight),
      (this._renderer.toneMapping = $o),
      (this._renderer.toneMappingExposure = 1),
      (this._renderer.outputColorSpace = ji),
      this._renderer.setClearColor(328454, 1);
  }
  _initScene() {
    this._scene = new Fs();
  }
  _initCamera() {
    (this._camera = new zs(
      50,
      window.innerWidth / window.innerHeight,
      0.01,
      100
    )),
      this._camera.position.set(0, 0, Dr * 1.2),
      (this._cameraBase = new Ft(0, 0, Dr));
  }
  _initLights() {
    this._scene.add(new Hs(16774594, 0.4));
    const e = new uo(16765488, 3, 8);
    e.position.set(-2, 2, 3), this._scene.add(e);
    const r = new uo(4905215, 1.5, 10);
    r.position.set(2, -1, 2), this._scene.add(r);
  }
  _initPostprocessing() {
    (this._composer = new Ln(this._renderer)),
      this._composer.addPass(new Dn(this._scene, this._camera)),
      Ct() ||
        ((this._bloom = new bi(
          new it(window.innerWidth, window.innerHeight),
          0.4,
          0.4,
          0.95
        )),
        this._composer.addPass(this._bloom)),
      this._composer.addPass(new On());
  }
  _texUrl(e) {
    return e
      ? Bo
        ? "/images/hero-1-mobile.webp"
        : "/images/hero-1.jpg"
      : Bo
      ? "/images/hero-1.webp"
      : "/images/hero-1.jpg";
  }
  async load() {
    (this._loader = new Us()), (this._isMobileTex = Ct());
    const e = this._texUrl(this._isMobileTex);
    let r;
    try {
      (r = await this._loader.loadAsync(e)), (r.colorSpace = ji);
    } catch (i) {
      console.warn("[HeroScene] texture load failed, using placeholder:", i),
        (r = this._makePlaceholderTexture());
    }
    this._buildCharacterPlane(r),
      Ct() || this._buildCrystal(),
      new qn(this._scene);
  }
  _buildCharacterPlane(e) {
    const r = e.image?.naturalWidth || e.image?.width || 512,
      i = e.image?.naturalHeight || e.image?.height || 900;
    this._imageAspect = r / i;
    const t = new Ws(1, 1, 1, 1),
      s = new zt({
        uniforms: {
          uTexture: { value: e },
          uTime: { value: 0 },
          uMouseDist: { value: 0 },
          uAuraStrength: { value: 0.4 },
          uResolution: { value: new it(window.innerWidth, window.innerHeight) },
          uMotionStrength: { value: Fo() ? 0 : 1 },
          uMobileAmbient: { value: Ct() ? 1 : 0 },
        },
        vertexShader: Bn,
        fragmentShader: Fn,
        transparent: !0,
        depthWrite: !1,
        side: Ys,
      });
    (this._plane = new Br(t, s)),
      (this._auraMat = s),
      this._scene.add(this._plane),
      this._updatePlaneSizing();
  }
  _updatePlaneSizing() {
    if (!this._plane || !this._imageAspect) return;
    const e = qs.degToRad(this._camera.fov),
      r = 2 * Math.tan(e / 2) * Dr,
      i = window.innerWidth / window.innerHeight,
      t = r * i;
    if (Ct()) {
      const n = Math.max(t / (r * this._imageAspect), 1),
        a = r * 1.04 * n * 0.9,
        c = a * this._imageAspect;
      this._plane.scale.set(c, a, 1),
        (this._plane.position.x = c * 0.03),
        (this._plane.position.y = -r * 0.07);
    } else {
      const n = r * 1.04,
        a = n * this._imageAspect;
      this._plane.scale.set(a, n, 1);
      const c = t * 0.015;
      (this._plane.position.x = (t - a) / 2 - c), (this._plane.position.y = 0);
    }
    this._auraMat &&
      (this._auraMat.uniforms.uResolution.value.set(
        window.innerWidth,
        window.innerHeight
      ),
      (this._auraMat.uniforms.uMobileAmbient.value = Ct() ? 1 : 0),
      (this._auraMat.uniforms.uMotionStrength.value = Fo() ? 0 : 1));
  }
  _buildCrystal() {
    const e = new Xs(0.38, 0),
      r = new zt({
        uniforms: {
          uTime: { value: 0 },
          uCameraPos: { value: this._camera.position },
        },
        vertexShader: zn,
        fragmentShader: Hn,
        transparent: !0,
        depthWrite: !1,
        side: $s,
      });
    (this._crystal = new Br(e, r)),
      this._crystal.position.set(-2, 1.2, -0.5),
      this._scene.add(this._crystal),
      (this._crystalMat = r);
  }
  _makePlaceholderTexture() {
    const e = document.createElement("canvas");
    (e.width = 512), (e.height = 900);
    const r = e.getContext("2d"),
      i = r.createRadialGradient(256, 450, 60, 256, 450, 300);
    i.addColorStop(0, "rgba(255,210,48,0.9)"),
      i.addColorStop(0.5, "rgba(255,168,0,0.5)"),
      i.addColorStop(1, "rgba(5,3,6,0)"),
      (r.fillStyle = i),
      r.fillRect(0, 0, 512, 900);
    const t = new Gs(e);
    return (t.colorSpace = ji), t;
  }
  _bindEvents() {
    new ResizeObserver(() => this._onResize()).observe(
      document.documentElement
    ),
      window.addEventListener(
        "mousemove",
        (r) => {
          (this._mouseNorm.x = r.clientX / window.innerWidth - 0.5),
            (this._mouseNorm.y = r.clientY / window.innerHeight - 0.5);
        },
        { passive: !0 }
      ),
      Ct() &&
        window.addEventListener(
          "deviceorientation",
          (r) => {
            (this._mouseNorm.x = (r.gamma || 0) / 30),
              (this._mouseNorm.y = -(r.beta || 0) / 30);
          },
          { passive: !0 }
        );
  }
  _onResize() {
    const e = window.innerWidth,
      r = window.innerHeight;
    (this._camera.aspect = e / r),
      this._camera.updateProjectionMatrix(),
      this._renderer.setSize(e, r),
      this._renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)),
      this._composer.setSize(e, r);
    const i = Ct();
    this._isMobileTex !== void 0 &&
      i !== this._isMobileTex &&
      ((this._isMobileTex = i), this._swapTexture(i)),
      this._updatePlaneSizing();
  }
  async _swapTexture(e) {
    if (!(!this._loader || !this._auraMat))
      try {
        const r = await this._loader.loadAsync(this._texUrl(e));
        r.colorSpace = ji;
        const i = this._auraMat.uniforms.uTexture.value;
        this._auraMat.uniforms.uTexture.value = r;
        const t = r.image?.naturalWidth || r.image?.width || 512,
          s = r.image?.naturalHeight || r.image?.height || 900;
        (this._imageAspect = t / s), i?.dispose?.(), this._updatePlaneSizing();
      } catch (r) {
        console.warn("[HeroScene] texture swap failed:", r);
      }
  }
  getCamera() {
    return this._camera;
  }
  update(e) {
    const r =
        1 -
        Math.min(
          Math.sqrt(this._mouseNorm.x ** 2 + this._mouseNorm.y ** 2) * 1.6,
          1
        ),
      i = this._cameraBase.x + this._mouseNorm.x * 0.25,
      t = this._cameraBase.y + this._mouseNorm.y * 0.15;
    (this._camera.position.x += (i - this._camera.position.x) * 0.05),
      (this._camera.position.y += (t - this._camera.position.y) * 0.05),
      this._camera.lookAt(this._cameraTarget),
      this._auraMat &&
        ((this._auraMat.uniforms.uTime.value = e),
        (this._auraMat.uniforms.uMouseDist.value = r)),
      this._crystal &&
        ((this._crystal.rotation.y += 0.004),
        (this._crystal.rotation.x += 0.002),
        this._crystalMat &&
          ((this._crystalMat.uniforms.uTime.value = e),
          (this._crystalMat.uniforms.uCameraPos.value =
            this._camera.position))),
      this._composer.render();
  }
}
U.registerPlugin(A);
function $n(o) {
  const e = window.innerWidth <= 900,
    r = "play reverse play reverse",
    i = (C) => {
      const w = document.querySelector(C);
      w &&
        A.create({
          trigger: w,
          start: "top 72%",
          end: "bottom 18%",
          onEnter: () => w.classList.add("is-live"),
          onEnterBack: () => w.classList.add("is-live"),
          onLeave: () => w.classList.remove("is-live"),
          onLeaveBack: () => w.classList.remove("is-live"),
        });
    };
  o.on("scroll", A.update),
    A.scrollerProxy(document.body, {
      scrollTop(C) {
        return arguments.length && o.scrollTo(C, { immediate: !0 }), o.scroll;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
      pinType: document.body.style.transform ? "transform" : "fixed",
    }),
    document
      .querySelectorAll('.nav__links a[href^="#"], .nav__brand[href^="#"]')
      .forEach((C) => {
        C.addEventListener("click", (w) => {
          const D = C.getAttribute("href"),
            y = document.querySelector(D);
          if (!y) return;
          w.preventDefault();
          const K = D === "#about" && !e ? window.innerHeight * 0.24 : 0;
          o.scrollTo(y.offsetTop + K);
        });
      }),
    U.to("#hero-canvas", {
      opacity: 0,
      scrollTrigger: {
        trigger: "#about",
        start: "top 60%",
        end: "top 0%",
        scrub: 1,
      },
    });
  const t = document.getElementById("scroll-hint"),
    s = document.getElementById("footer");
  t &&
    s &&
    (new IntersectionObserver(
      ([w]) => {
        t.classList.toggle("is-hidden", w.isIntersecting);
      },
      { threshold: 0 }
    ).observe(s),
    t.addEventListener("click", () => {
      const w = document.getElementById("about");
      if (!w) return;
      const D = e ? 0 : window.innerHeight * 0.24;
      o.scrollTo(w.offsetTop + D);
    }));
  const n = document.querySelector(".inflection__title");
  n &&
    !n.dataset.split &&
    ((n.innerHTML = n.textContent
      .trim()
      .split(/\s+/)
      .map((C) => `<span class="inflection__word">${C}</span>`)
      .join(" ")),
    (n.dataset.split = "1"));
  const a = document.querySelector(".inflection__flash"),
    c = document.getElementById("inflection");
  let m;
  const d = () => {
      a &&
        (m?.kill(),
        (m = U.timeline()
          .set(a, { opacity: 0 })
          .to(a, { opacity: 0.95, duration: 0.06, ease: "none" })
          .to(a, { opacity: 0.1, duration: 0.07, ease: "none" })
          .to(a, { opacity: 0.7, duration: 0.05, ease: "none" })
          .to(a, { opacity: 0, duration: 0.55, ease: "power2.out" })));
    },
    p = () => {
      c?.classList.add("is-live"), d();
    },
    f = () => {
      c?.classList.remove("is-live"), m?.kill(), a && U.set(a, { opacity: 0 });
    },
    h = U.timeline({
      scrollTrigger: {
        trigger: "#inflection",
        start: e ? "top 56%" : "top 52%",
        end: "bottom 18%",
        toggleActions: r,
        onEnter: p,
        onEnterBack: p,
        onLeave: f,
        onLeaveBack: f,
      },
    });
  h.fromTo(
    ".inflection__word",
    {
      opacity: 0,
      yPercent: 70,
      scale: 0.94,
      filter: "blur(14px) brightness(2.6)",
      textShadow:
        "0 0 28px rgba(74,216,255,0.85), 0 0 44px rgba(255,210,48,0.35)",
    },
    {
      opacity: 1,
      yPercent: 0,
      scale: 1,
      filter: "blur(0px) brightness(1)",
      textShadow:
        "0 0 18px rgba(255,210,48,0.34), 0 0 18px rgba(74,216,255,0.12)",
      duration: e ? 0.48 : 0.56,
      stagger: { each: e ? 0.045 : 0.055, from: "center" },
      ease: "power3.out",
    },
    0.04
  ),
    h.fromTo(
      ".inflection__attribution",
      { opacity: 0, y: 18, filter: "blur(8px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.65,
        ease: "power2.out",
      },
      ">-0.15"
    ),
    U.fromTo(
      ".tokenomics__title",
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#tokenomics",
          start: "top 75%",
          end: "bottom 20%",
          toggleActions: r,
        },
      }
    ),
    document.querySelectorAll(".token-card").forEach((C, w) => {
      const D = C.querySelector(".token-card__shockwave"),
        y = () => {
          U.fromTo(
            D,
            { scale: 0.5, opacity: 1 },
            {
              scale: 2.5,
              opacity: 0,
              duration: 0.9,
              ease: "power2.out",
              delay: w * 0.12,
            }
          );
        };
      U.to(C, {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        ease: "back.out(1.4)",
        delay: w * 0.12,
        scrollTrigger: {
          trigger: "#tokenomics",
          start: "top 65%",
          end: "bottom 20%",
          toggleActions: r,
          onEnter: y,
          onEnterBack: y,
        },
      });
    }),
    U.to(".htb__section-title", {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#howtobuy",
        start: e ? "top 86%" : "top 75%",
        end: "bottom 18%",
        toggleActions: r,
      },
    }),
    U.fromTo(
      ".htb__step",
      { opacity: 0, y: 64, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: e ? 0.14 : 0.18,
        duration: e ? 0.8 : 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".htb__steps",
          start: e ? "top 92%" : "top 85%",
          end: "bottom 20%",
          toggleActions: r,
        },
      }
    ),
    e &&
      U.fromTo(
        ".htb__step-icon",
        { opacity: 0, y: 12, scale: 0.92 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.12,
          duration: 0.55,
          ease: "back.out(1.35)",
          scrollTrigger: {
            trigger: "#howtobuy",
            start: "top 74%",
            end: "bottom 18%",
            toggleActions: r,
          },
        }
      ),
    i("#howtobuy"),
    U.to("#htb-line", {
      strokeDashoffset: 0,
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#howtobuy",
        start: "top 60%",
        end: "center 40%",
        scrub: 1,
      },
    }),
    U.to(".htb__ca-repeat", {
      opacity: 1,
      duration: 0.6,
      scrollTrigger: {
        trigger: "#howtobuy",
        start: "bottom 80%",
        end: "bottom 10%",
        toggleActions: r,
      },
    });
  const L = U.timeline({
    scrollTrigger: {
      trigger: "#game",
      start: "top 72%",
      end: "bottom 16%",
      toggleActions: r,
    },
  });
  L.fromTo(
    ".game-invite__copy",
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }
  ),
    L.fromTo(
      ".game-invite__visual",
      { opacity: 0, y: 70, scale: 0.94 },
      { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power3.out" },
      0.15
    ),
    i("#game");
  const E = U.timeline({
    scrollTrigger: {
      trigger: "#creator",
      start: e ? "top 78%" : "top 70%",
      end: "bottom 14%",
      toggleActions: r,
    },
  });
  E.fromTo(
    ".creator__intro",
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 0.85, ease: "power3.out" }
  ),
    E.fromTo(
      ".creator__forge",
      { opacity: 0, y: 70, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power3.out" },
      0.16
    ),
    i("#creator"),
    U.to(".footer__cta", {
      opacity: 1,
      scale: 1,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#footer",
        start: "top 70%",
        end: "bottom 10%",
        toggleActions: r,
      },
    }),
    U.to(".footer__buy-btn", {
      opacity: 1,
      duration: 0.8,
      ease: "power2.out",
      delay: 0.3,
      scrollTrigger: {
        trigger: "#footer",
        start: "top 70%",
        end: "bottom 10%",
        toggleActions: r,
      },
    }),
    U.to(
      [
        ".footer__ca",
        ".footer__socials",
        ".footer__disclaimer",
        ".footer__rights",
      ],
      {
        opacity: 1,
        stagger: 0.15,
        duration: 0.6,
        scrollTrigger: {
          trigger: "#footer",
          start: "top 50%",
          end: "bottom 10%",
          toggleActions: r,
        },
      }
    ),
    U.fromTo(
      ".music__head",
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#music",
          start: "top 75%",
          end: "bottom 12%",
          toggleActions: r,
        },
      }
    ),
    U.fromTo(
      ".music__track",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#music",
          start: "top 72%",
          end: "bottom 12%",
          toggleActions: r,
        },
      }
    ),
    A.refresh();
}
const zo = "0x1f7566299f6111a0d492f473bdbe4a1ebd9cef56",
  Gn = () => window.innerWidth < 900;
function Vn() {
  const o = document.getElementById("hero-ca-bar"),
    e = document.getElementById("ca-trigger"),
    r = document.getElementById("ca-panel"),
    i = document.getElementById("ca-copy"),
    t = document.getElementById("ca-address"),
    s = i?.querySelector(".hero__ca-copy-label");
  t && (t.textContent = zo),
    e?.addEventListener("click", () => {
      if (!o) return;
      const n = !o.classList.contains("is-open");
      o.classList.toggle("is-open", n),
        e.setAttribute("aria-expanded", String(n)),
        r?.setAttribute("aria-hidden", String(!n));
    }),
    i?.addEventListener("click", () => {
      navigator.clipboard.writeText(zo).then(() => {
        s && (s.textContent = "COPIED"),
          setTimeout(() => {
            s && (s.textContent = "COPY");
          }, 1400);
      });
    });
}
function Qn(o) {
  return new Promise((e) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      U.set(["#hero-line-1", "#hero-line-2"], { y: 0 }),
        U.set(["#hero-ca-bar", "#hero-anthem-wrap"], { opacity: 1, y: 0 }),
        document.getElementById("scroll-hint")?.classList.add("is-visible"),
        e();
      return;
    }
    const i = o?.getCamera(),
      t = U.timeline({ onComplete: e });
    t.from(
      ".nav",
      { opacity: 0, y: -14, duration: 0.6, ease: "power2.out" },
      0
    ),
      t.from(
        ".nav__brand, .nav__links a, .nav__socials a",
        { opacity: 0, stagger: 0.05, duration: 0.5, ease: "power2.out" },
        0.05
      );
    const s = Gn(),
      n = s ? 0.45 : 1.4;
    i &&
      t.to(i.position, { z: 4, duration: s ? 1.35 : 2, ease: "power3.out" }, 0),
      t.to(
        "#hero-anthem-wrap",
        { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
        0.12
      ),
      t.to("#hero-line-1", { y: 0, duration: 0.9, ease: "power4.out" }, n),
      t.to(
        "#hero-line-2",
        { y: 0, duration: 0.9, ease: "power4.out" },
        "+=0.2"
      ),
      t.to(
        "#hero-ca-bar",
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
        "+=0.4"
      ),
      t.call(
        () => {
          document.getElementById("scroll-hint")?.classList.add("is-visible");
        },
        null,
        "<"
      );
  });
}
U.registerPlugin(A);
const jn = () => window.innerWidth <= 900;
function Kn() {
  const o = document.getElementById("about"),
    e = document.getElementById("about-text"),
    r = document.querySelector(".about__eyebrow"),
    i = document.querySelector(".about__image-col");
  if (!o || !e) return;
  const t = Array.from(e.querySelectorAll("p")),
    s = jn();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    Ho();
    return;
  }
  U.set(r, { opacity: 0, y: 18 }),
    U.set(t, { opacity: 0, y: 24 }),
    U.set(i, { opacity: 0, x: s ? 0 : "14%", y: s ? 26 : 0 });
  const n = U.timeline({
    scrollTrigger: {
      trigger: o,
      start: "top 68%",
      end: "bottom 18%",
      toggleActions: "play reverse play reverse",
    },
  });
  n.to(i, { opacity: 1, x: "0%", y: 0, duration: 0.8, ease: "power3.out" }, 0),
    n.to(r, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.1),
    n.to(
      t,
      { opacity: 1, y: 0, duration: 0.55, stagger: 0.12, ease: "power2.out" },
      0.18
    ),
    Ho();
}
function Ho() {
  const o = document.getElementById("about-particles");
  if (!o) return;
  const e = o.getContext("2d");
  let r, i, t, s;
  function n() {
    (r = o.width = o.offsetWidth), (i = o.height = o.offsetHeight);
  }
  function a() {
    t = Array.from({ length: 30 }, () => ({
      x: Math.random() * (r * 0.5),
      y: Math.random() * i,
      r: 0.8 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      a: 0.1 + Math.random() * 0.45,
      da: (Math.random() - 0.5) * 0.004,
    }));
  }
  function c() {
    e.clearRect(0, 0, r, i),
      t.forEach((d) => {
        (d.x += d.vx),
          (d.y += d.vy),
          (d.a += d.da),
          (d.a < 0.05 || d.a > 0.55) && (d.da *= -1),
          d.x < 0 && (d.x = r * 0.5 - 1),
          d.x > r * 0.5 && (d.x = 0),
          d.y < 0 && (d.y = i),
          d.y > i && (d.y = 0),
          e.beginPath(),
          e.arc(d.x, d.y, d.r, 0, Math.PI * 2),
          (e.fillStyle = `rgba(255, 210, 48, ${d.a})`),
          e.fill();
      }),
      (s = requestAnimationFrame(c));
  }
  new IntersectionObserver(
    (d) => {
      d.forEach((p) => {
        p.isIntersecting
          ? (n(), t || a(), s || c())
          : (cancelAnimationFrame(s), (s = null));
      });
    },
    { rootMargin: "200px" }
  ).observe(o),
    window.addEventListener(
      "resize",
      () => {
        n(), a();
      },
      { passive: !0 }
    );
}
function Zn() {
  document.querySelectorAll(".token-card").forEach((o) => {
    o.tagName !== "A" &&
      (o.setAttribute("tabindex", "0"),
      o.setAttribute("role", "button"),
      o.setAttribute(
        "aria-label",
        `${o.textContent.trim().replace(/\s+/g, " ")} energy orb`
      ));
  }),
    la(),
    ca(),
    aa();
}
const bs = "0x1f7566299f6111a0d492f473bdbe4a1ebd9cef56",
  Jn = `https://api.dexscreener.com/latest/dex/tokens/${bs}`,
  Uo = 620,
  ea = [
    "https://ethereum-rpc.publicnode.com",
    "https://eth.drpc.org",
    "https://rpc.mevblocker.io",
    "https://eth.merkle.io",
  ],
  Wo = [
    "0x000000000000000000000000000000000000dead",
    "0x0000000000000000000000000000000000000000",
  ],
  ta = "0x313ce567",
  ia = "0x18160ddd",
  ra = 6e4,
  oa = (o) =>
    "0x70a08231" + o.replace(/^0x/, "").toLowerCase().padStart(64, "0"),
  Nr = (o) => (o && o !== "0x" ? BigInt(o) : 0n);
async function sa(o, e) {
  const r = e.map((n, a) => ({
      jsonrpc: "2.0",
      id: a,
      method: "eth_call",
      params: [{ to: bs, data: n }, "latest"],
    })),
    i = await fetch(o, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(r),
    });
  if (!i.ok) throw new Error(`RPC ${i.status}`);
  const t = await i.json();
  if (!Array.isArray(t)) throw new Error("RPC batch unsupported");
  const s = {};
  return (
    t.forEach((n) => {
      s[n.id] = n.result;
    }),
    s
  );
}
async function na() {
  const o = [ta, ia, ...Wo.map(oa)];
  for (const e of ea)
    try {
      const r = await sa(e, o),
        i = Nr(r[1]);
      if (!i) continue;
      const t = Number(Nr(r[0])) || 18,
        s = Wo.reduce((n, a, c) => n + Nr(r[2 + c]), 0n);
      return { decimals: t, total: i, burned: s };
    } catch {}
  throw new Error("all RPC endpoints failed");
}
function aa() {
  const o = document.querySelector("[data-burn-pct]"),
    e = document.querySelector("[data-burn-available]");
  if (!o) return;
  const r = ({ decimals: t, total: s, burned: n }) => {
      const a = 10n ** BigInt(t),
        c = Number((n * 10000n) / s) / 100,
        m = Number((s - n) / a);
      (o.textContent = `${c.toFixed(2)}%`),
        e && (e.textContent = `${m.toLocaleString("en-US")} LEFT`);
    },
    i = () =>
      na()
        .then(r)
        .catch((t) => console.warn("[SAIYAN] Burn tracker unavailable:", t));
  i(), setInterval(i, ra);
}
function la() {
  document.querySelectorAll(".token-card").forEach((o) => {
    const e = (r) => {
      if (o.classList.contains("is-bursting")) return;
      const i = o.matches("a.token-card");
      if (
        (i && r.preventDefault(),
        o.classList.add("is-bursting"),
        window.setTimeout(() => o.classList.remove("is-bursting"), Uo),
        !i)
      )
        return;
      const t = o.getAttribute("target"),
        s = o.getAttribute("href");
      window.setTimeout(() => {
        if (t === "_blank") {
          window.open(s, "_blank", "noopener,noreferrer");
          return;
        }
        window.location.href = s;
      }, Uo);
    };
    o.addEventListener("click", e),
      o.addEventListener("keydown", (r) => {
        (r.key !== "Enter" && r.key !== " ") || e(r);
      });
  });
}
function ca() {
  const o = document.querySelector("[data-token-market]");
  if (!o) return;
  const e = document.querySelector("[data-market-status]"),
    r = o.querySelector("[data-market-price]"),
    i = o.querySelector("[data-market-cap]"),
    t = o.querySelector("[data-market-volume]"),
    s = o.querySelector("[data-market-liquidity]"),
    n = (a, c = !1) => {
      e && ((e.textContent = a), e.classList.toggle("is-error", c));
    };
  fetch(Jn, { headers: { Accept: "application/json" } })
    .then((a) => {
      if (!a.ok) throw new Error(`DexScreener ${a.status}`);
      return a.json();
    })
    .then((a) => {
      const c = ua(a?.pairs);
      if (!c) throw new Error("No token pair returned");
      (r.textContent = ha(c.priceUsd)),
        (i.textContent = Ir(c.marketCap || c.fdv)),
        (t.textContent = Ir(c.volume?.h24)),
        (s.textContent = Ir(c.liquidity?.usd)),
        n("LIVE");
    })
    .catch((a) => {
      console.warn("[SAIYAN] Market pulse unavailable:", a),
        n("UNAVAILABLE", !0);
    });
}
function ua(o = []) {
  return o
    .filter((e) => e?.chainId === "ethereum")
    .sort((e, r) => (r?.liquidity?.usd || 0) - (e?.liquidity?.usd || 0))[0];
}
function Ir(o) {
  const e = Number(o);
  return !Number.isFinite(e) || e <= 0
    ? "—"
    : e >= 1e9
    ? `$${Or(e / 1e9)}B`
    : e >= 1e6
    ? `$${Or(e / 1e6)}M`
    : e >= 1e3
    ? `$${Or(e / 1e3)}K`
    : `$${e.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
}
function ha(o) {
  const e = Number(o);
  return !Number.isFinite(e) || e <= 0
    ? "—"
    : e >= 1
    ? `$${e.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`
    : `$${e.toLocaleString("en-US", {
        minimumSignificantDigits: 2,
        maximumSignificantDigits: 4,
      })}`;
}
function Or(o) {
  return o.toLocaleString("en-US", {
    minimumFractionDigits: o < 10 ? 2 : 1,
    maximumFractionDigits: o < 10 ? 2 : 1,
  });
}
U.registerPlugin(A);
const fa = 7,
  da = 0.26,
  pa = 3e3,
  Yo = 6,
  ga = 1.86,
  ma = 15;
function _a() {
  const o = document.getElementById("team"),
    e = o?.querySelector(".team__stage"),
    r = document.getElementById("team-ring"),
    i = Array.from(r?.querySelectorAll(".team-card") || []),
    t = document.getElementById("team-dialog");
  if (!o || !e || !r || !i.length) return;
  const n = 360 / i.length,
    a = window.matchMedia("(prefers-reduced-motion: reduce)"),
    c = t?.querySelector(".team-dialog__image"),
    m = t?.querySelector(".team-dialog__name");
  i.forEach((l) => {
    if (!l.querySelector(".team-card__back")) {
      const O = document.createElement("div");
      (O.className = "team-card__back"),
        O.setAttribute("aria-hidden", "true"),
        (O.innerHTML =
          '<img src="/images/logo.png" alt="" /><span>$SAIYAN</span>'),
        l.appendChild(O);
    }
  });
  let d = 480,
    p = 0,
    f = null,
    h = !1,
    g = null,
    L = !1,
    E = !1,
    C = !1,
    w = !1,
    D = null,
    y = 0,
    K = 0,
    N = 0,
    x = null,
    ce = performance.now();
  function de() {
    const l = i[0].offsetWidth || 240;
    (d = Math.round(l * ga)),
      i.forEach((O, Ce) => {
        O.style.transform = `rotateY(${Ce * n}deg) translateZ(${d}px)`;
      });
  }
  function b(l) {
    return (l %= 360), l > 180 && (l -= 360), l < -180 && (l += 360), l;
  }
  function oe() {
    r.style.transform = `translate(-50%, -50%) rotateX(${ma}deg) rotateY(${p}deg)`;
  }
  function T() {
    i.forEach((l, O) => {
      const Ce = b(O * n + p),
        $e = Math.cos((Ce * Math.PI) / 180);
      (l.style.zIndex = String(Math.round(200 + $e * 100))),
        (l.style.opacity = (0.46 + 0.54 * (($e + 1) / 2)).toFixed(3)),
        (l.style.filter = `brightness(${(0.74 + 0.26 * (($e + 1) / 2)).toFixed(
          3
        )})`),
        l.classList.toggle("is-far", $e < -0.08),
        l.classList.toggle("is-active", Math.abs(Ce) < n / 2);
    });
  }
  function nt() {
    return L && !E && !w && !h && !a.matches && !(t && t.open);
  }
  function te(l) {
    const O = Math.min((l - ce) / 1e3, 0.05);
    (ce = l),
      f !== null
        ? ((p += (f - p) * Math.min(1, O * 7)),
          Math.abs(f - p) < 0.05 && ((p = f), (f = null)))
        : nt() && (p += fa * O),
      p > 360 && (p -= 360),
      p < -360 && (p += 360),
      oe(),
      T(),
      (x = requestAnimationFrame(te));
  }
  function pe() {
    (h = !0),
      clearTimeout(g),
      (g = setTimeout(() => {
        h = !1;
      }, pa));
  }
  function ve(l) {
    (f = (f ?? p) + l * n), pe();
  }
  function X(l) {
    (f = p - b(l * n + p)), pe();
  }
  function Z(l) {
    if (!t || !c) return;
    const O = l.querySelector(".team-card__image-wrap img");
    (c.src = O?.currentSrc || O?.src || ""),
      (c.alt = l.dataset.name || ""),
      m && (m.textContent = l.dataset.name || ""),
      t.showModal();
  }
  i.forEach((l, O) => {
    l.addEventListener("click", () => {
      Math.abs(N) > Yo || (Math.abs(b(O * n + p)) < n / 2 ? Z(l) : X(O));
    }),
      l.addEventListener("keydown", (Ce) => {
        (Ce.key === "Enter" || Ce.key === " ") && (Ce.preventDefault(), Z(l));
      });
  }),
    e.addEventListener("pointerenter", (l) => {
      l.pointerType === "mouse" && (E = !0);
    }),
    e.addEventListener("pointerleave", (l) => {
      l.pointerType === "mouse" && !w && (E = !1);
    }),
    e.addEventListener("pointerdown", (l) => {
      (C = !0),
        (D = l.pointerId),
        (y = l.clientX),
        (K = p),
        (N = 0),
        (w = !1),
        (f = null);
    }),
    e.addEventListener("pointermove", (l) => {
      !C ||
        l.pointerId !== D ||
        ((N = l.clientX - y),
        !w &&
          Math.abs(N) > Yo &&
          ((w = !0), e.classList.add("is-dragging"), e.setPointerCapture?.(D)),
        w && (p = K + N * da));
    });
  function J(l) {
    !C ||
      l.pointerId !== D ||
      ((C = !1),
      w
        ? ((w = !1),
          e.classList.remove("is-dragging"),
          e.releasePointerCapture?.(D),
          (f = Math.round(p / n) * n),
          pe(),
          setTimeout(() => {
            N = 0;
          }, 0))
        : l.pointerType === "mouse" && (E = e.matches(":hover")),
      (D = null));
  }
  e.addEventListener("pointerup", J),
    e.addEventListener("pointercancel", J),
    e.addEventListener("keydown", (l) => {
      l.key === "ArrowLeft" && (l.preventDefault(), ve(-1)),
        l.key === "ArrowRight" && (l.preventDefault(), ve(1));
    }),
    t
      ?.querySelector(".team-dialog__close")
      ?.addEventListener("click", () => t.close()),
    t?.addEventListener("click", (l) => {
      l.target === t && t.close();
    }),
    new IntersectionObserver(
      ([l]) => {
        L = l.isIntersecting;
      },
      { threshold: 0.05 }
    ).observe(o),
    de(),
    oe(),
    T(),
    (x = requestAnimationFrame(te)),
    window.addEventListener(
      "resize",
      () => {
        de(), T();
      },
      { passive: !0 }
    ),
    U.fromTo(
      [".team__header", ".team__hint"],
      { opacity: 0, y: 36 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: o,
          start: "top 72%",
          end: "bottom 18%",
          toggleActions: "play reverse play reverse",
        },
      }
    ),
    U.fromTo(
      e,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: o,
          start: "top 64%",
          end: "bottom 18%",
          toggleActions: "play reverse play reverse",
        },
      }
    ),
    window.addEventListener(
      "pagehide",
      () => {
        cancelAnimationFrame(x), clearTimeout(g);
      },
      { once: !0 }
    );
}
let G = null,
  Zt = [];
const jr = new Set(),
  Ni = (o) => new URL(o, location.origin).href,
  dt = () => jr.forEach((o) => o());
function Ss(o) {
  const e = Ii(),
    r = Ni(o);
  e.src !== r && (e.src = r);
  try {
    e.currentTime = 0;
  } catch {}
  return e.play();
}
function va() {
  if (!Zt.length || !G?.src) return null;
  const o = Zt.indexOf(G.src);
  return Zt[(o + 1) % Zt.length];
}
function Ii() {
  return (
    G ||
    ((G = new Audio()),
    (G.preload = "none"),
    (G.volume = 0.7),
    G.addEventListener("play", dt),
    G.addEventListener("pause", dt),
    G.addEventListener("timeupdate", dt),
    G.addEventListener("ended", () => {
      const o = va();
      o && Ss(o).catch(() => dt()), dt();
    }),
    window.addEventListener("pagehide", () => G.pause(), { once: !0 }),
    G)
  );
}
const Q = {
  setPlaylist(o) {
    Zt = o.map(Ni);
  },
  setPlaylistIfEmpty(o) {
    Zt.length || (Zt = o.map(Ni));
  },
  subscribe(o) {
    return jr.add(o), () => jr.delete(o);
  },
  get playing() {
    return !!G && !G.paused;
  },
  get muted() {
    return !!G && G.muted;
  },
  get hasTrack() {
    return !!G && !!G.src;
  },
  get currentTime() {
    return G?.currentTime || 0;
  },
  get duration() {
    return G?.duration || 0;
  },
  isCurrent(o) {
    return !!G && G.src === Ni(o);
  },
  isPlaying(o) {
    return this.isCurrent(o) && this.playing;
  },
  play(o) {
    Ss(o).catch(() => dt());
  },
  playMuted(o) {
    const e = Ii();
    e.src !== Ni(o) && (e.src = o),
      (e.muted = !0),
      e.play().catch(() => dt()),
      dt();
  },
  pause() {
    G?.pause();
  },
  resume() {
    G?.play().catch(() => dt());
  },
  unmute() {
    const o = Ii();
    (o.muted = !1), dt();
  },
  mute() {
    const o = Ii();
    (o.muted = !0), dt();
  },
  toggle(o) {
    const e = Ii();
    this.isCurrent(o)
      ? e.paused
        ? e.play().catch(() => {})
        : e.pause()
      : this.play(o);
  },
  seekFraction(o) {
    G?.duration && (G.currentTime = Math.min(1, Math.max(0, o)) * G.duration);
  },
};
function ya() {
  const o = document.querySelector("[data-music]");
  if (!o) return;
  const e = [...o.querySelectorAll(".music__track")];
  if (!e.length) return;
  Q.setPlaylist(e.map((t) => t.dataset.src));
  const r = (t) => {
    if (!isFinite(t)) return "0:00";
    const s = Math.floor(t / 60),
      n = Math.floor(t % 60);
    return `${s}:${String(n).padStart(2, "0")}`;
  };
  function i() {
    e.forEach((t) => {
      const s = t.dataset.src,
        n = Q.isPlaying(s),
        a = Q.isCurrent(s);
      t.classList.toggle("is-playing", n);
      const c = t.querySelector(".music__name")?.textContent || "";
      t.querySelector(".music__toggle")?.setAttribute(
        "aria-label",
        `${n ? "Pause" : "Play"} ${c}`
      );
      const m = t.querySelector(".music__progress-fill"),
        d = t.querySelector(".music__time");
      a && Q.duration
        ? (m && (m.style.width = (Q.currentTime / Q.duration) * 100 + "%"),
          d && (d.textContent = r(Q.currentTime)))
        : (m && (m.style.width = "0%"), d && (d.textContent = "0:00"));
    });
  }
  e.forEach((t) => {
    t.querySelector(".music__toggle")?.addEventListener("click", () =>
      Q.toggle(t.dataset.src)
    );
    const s = t.querySelector(".music__progress");
    s?.addEventListener("click", (n) => {
      if (!Q.isCurrent(t.dataset.src)) return;
      const a = s.getBoundingClientRect();
      Q.seekFraction((n.clientX - a.left) / a.width);
    });
  }),
    Q.subscribe(i),
    i();
}
const Tr = "/music/awaken-the-saiyan.mp3";
function wa() {
  const o = document.getElementById("hero-anthem-wrap"),
    e = document.getElementById("hero-anthem");
  if (!o || !e) return;
  const r = o.querySelector(".hero__anthem-name");
  Q.setPlaylistIfEmpty?.([Tr]);
  function i() {
    const t = Q.playing && !Q.muted;
    o.classList.toggle("is-on", t),
      o.classList.toggle("is-muted", !t),
      e.setAttribute("aria-pressed", String(t)),
      e.setAttribute(
        "aria-label",
        t ? "Mute the $SAIYAN soundtrack" : "Unmute the $SAIYAN soundtrack"
      ),
      r && (r.textContent = t ? "TAP TO MUTE" : "TAP FOR SOUND");
  }
  e.addEventListener("click", () => {
    if (Q.playing && !Q.muted) {
      Q.mute();
      return;
    }
    Q.playing || (Q.hasTrack ? Q.resume() : Q.play(Tr)), Q.unmute();
  }),
    Q.subscribe(i),
    i();
}
function ba() {
  Q.setPlaylistIfEmpty?.([Tr]), Q.play(Tr);
}
const Sa = "0x1f7566299f6111a0d492f473bdbe4a1ebd9cef56",
  qo = `https://app.uniswap.org/swap?outputCurrency=${Sa}&chain=ethereum`,
  xa = "https://phantom.app/download",
  Ta = () =>
    !!(
      window.phantom?.ethereum ||
      window.phantom?.solana ||
      window.solana?.isPhantom
    );
function Ma() {
  const o = document.querySelector("[data-buy-modal]");
  if (!o) return;
  const e = o.querySelector("[data-buy-close]"),
    r = o.querySelector("[data-buy-phantom]"),
    i = o.querySelector("[data-buy-notice]"),
    t = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  let s = null;
  const n = () => {
      (s = document.activeElement),
        i && (i.hidden = !0),
        (o.hidden = !1),
        e?.focus();
    },
    a = () => {
      (o.hidden = !0), s?.focus?.();
    };
  document.querySelectorAll("[data-buy]").forEach((c) => {
    c.addEventListener("click", (m) => {
      m.preventDefault(), n();
    });
  }),
    e?.addEventListener("click", a),
    o.addEventListener("click", (c) => {
      c.target === o && a();
    }),
    window.addEventListener("keydown", (c) => {
      c.key === "Escape" && !o.hidden && a();
    }),
    r?.addEventListener("click", () => {
      if (t) {
        window.open(
          `https://phantom.app/ul/browse/${encodeURIComponent(
            qo
          )}?ref=${encodeURIComponent(location.origin)}`,
          "_blank",
          "noopener,noreferrer"
        ),
          a();
        return;
      }
      if (Ta()) {
        window.open(qo, "_blank", "noopener,noreferrer"), a();
        return;
      }
      i ? (i.hidden = !1) : window.open(xa, "_blank", "noopener,noreferrer");
    });
}
U.registerPlugin(A);
async function Ca() {
  const o = Cn(),
    e = document.getElementById("hero-canvas"),
    r = new mn({ onAwaken: () => ba(), onComplete: () => Ea(o, i) }),
    i = new Xn(e);
  r.start(),
    Aa(["/images/logo.webp", "/images/logo.png"]),
    i.load().catch((t) => console.error("[SAIYAN] Scene load error:", t));
}
async function Ea(o, e) {
  function r(i) {
    e.update(i / 1e3), requestAnimationFrame(r);
  }
  requestAnimationFrame(r),
    wa(),
    await Qn(e),
    Vn(),
    Kn(),
    Zn(),
    _a(),
    ya(),
    Ma(),
    $n(o);
}
function Aa(o) {
  o.forEach((e) => {
    const r = new Image();
    r.src = e;
  });
}
Ca().catch((o) => {
  console.error("[SAIYAN] Init error:", o),
    document.querySelector(".preloader")?.remove();
});
const pi = document.querySelector("[data-forge]"),
  cr = pi?.querySelector("[data-type]");
if (pi && cr) {
  const o = [
      "turn my pfp into a golden $SAIYAN warrior",
      "ascended aura, blue lightning, glowing eyes",
      "make a $SAIYAN meme, diamond hands, max power",
      "battle-ready $SAIYAN, gold flames, cinematic",
      "my cat as a super $SAIYAN, ultra detailed",
      "epic $SAIYAN energy blast, hype, to the moon",
    ],
    e = [
      "/images/hero-1.webp",
      "/images/mid-page.webp",
      "/images/og-logo.jpg",
      "/images/logo.webp",
      "/images/team/team-meekro.jpg",
      "/images/team/team-atreyu.jpg",
    ],
    r = pi.querySelector("[data-preview]"),
    i = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    t = (s) => new Promise((n) => setTimeout(n, s));
  i
    ? ((cr.textContent = o[0]),
      r && (r.style.backgroundImage = `url('${e[0]}')`))
    : (async function () {
        let n = 0;
        for (;;) {
          const a = o[n];
          r && (r.style.backgroundImage = `url('${e[n % e.length]}')`),
            (pi.dataset.state = "typing");
          for (let c = 1; c <= a.length; c++)
            (cr.textContent = a.slice(0, c)), await t(45 + Math.random() * 55);
          await t(700),
            (pi.dataset.state = "thinking"),
            await t(1600),
            (pi.dataset.state = "typing");
          for (let c = a.length; c >= 0; c--)
            (cr.textContent = a.slice(0, c)), await t(22);
          await t(350), (n = (n + 1) % o.length);
        }
      })();
}
