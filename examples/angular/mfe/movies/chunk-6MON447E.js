import { a as ve, b as N, f as $ } from "@nf-internal/chunk-XXIVDYIX";
import { G as dn, H as ln, I as ye, J as De, K as fn, L as gn, a as w, b as m, c as an, s as me, w as un, z as cn } from "@nf-internal/chunk-NXPXE5U3";
import { a as W, b as Y, d as pe } from "@nf-internal/chunk-PZNONLPT";
import { BehaviorSubject as Tt, Observable as wt, Subject as Nt, Subscription as Mt } from "rxjs";
var Ie = class {
    full;
    major;
    minor;
    patch;
    constructor(n) { this.full = n; let t = n.split("."); this.major = t[0], this.minor = t[1], this.patch = t.slice(2).join("."); }
}, hn = new Ie("22.3.3"), vo = (() => { let e = hn.full; return `https://${e.includes("-next") || e.includes("-rc") || e === "0.0.0-PLACEHOLDER" ? "next" : `v${hn.major}`}.angular.dev`; })();
var yo = "https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss", f = class extends Error {
    code;
    constructor(n, t) { super(He(n, t)), this.code = n; }
};
function bt(e) { return `NG0${Math.abs(e)}`; }
function He(e, n) { return `${bt(e)}${n ? ": " + n : ""}`; }
function d(e) { for (let n in e)
    if (e[n] === d)
        return n; throw Error(""); }
function Do(e, n) { for (let t in n)
    Object.hasOwn(n, t) && !Object.hasOwn(e, t) && (e[t] = n[t]); }
function _t(e) {
    if (typeof e == "string")
        return e;
    if (Array.isArray(e))
        return `[${e.map(_t).join(", ")}]`;
    if (e == null)
        return "" + e;
    let n = e.overriddenName || e.name;
    if (n)
        return `${n}`;
    let t = e.toString();
    if (t == null)
        return "" + t;
    let r = t.indexOf(`
`);
    return r >= 0 ? t.slice(0, r) : t;
}
function Eo(e, n) { return e ? n ? `${e} ${n}` : e : n || ""; }
function Io(e, n = 100) { if (!e || n < 1 || e.length <= n)
    return e; if (n == 1)
    return e.substring(0, 1) + "..."; let t = Math.round(n / 2); return e.substring(0, t) + "..." + e.substring(e.length - t); }
var Ct = d({ __forward_ref__: d });
function Cn(e) { return e.__forward_ref__ = Cn, e; }
function I(e) { return Rt(e) ? e() : e; }
function Rt(e) { return typeof e == "function" && Object.hasOwn(e, Ct) && e.__forward_ref__ === Cn; }
function St(e, n, t) { e != n && B(t, e, n, "=="); }
function Rn(e, n) { e == null && B(n, e, null, "!="); }
function B(e, n, t, r) { throw new Error(`ASSERTION ERROR: ${e}` + (r == null ? "" : ` [Expected=> ${t} ${r} ${n} <=Actual]`)); }
function P(e) { return { token: e.token, providedIn: e.providedIn || null, factory: e.factory, value: void 0 }; }
function To(e) { return { providers: e.providers || [], imports: e.imports || [] }; }
function se(e) { return xt(e, Sn); }
function wo(e) { return se(e) !== null; }
function xt(e, n) { return Object.hasOwn(e, n) && e[n] || null; }
function Ot(e) { let n = e?.[Sn] ?? null; return n || null; }
function pn(e) { return e && Object.hasOwn(e, mn) ? e[mn] : null; }
var Sn = d({ \u0275prov: d }), mn = d({ \u0275inj: d }), h = class {
    _desc;
    ngMetadataName = "InjectionToken";
    \u0275prov;
    constructor(n, t) { this._desc = n, this.\u0275prov = void 0, typeof t == "number" ? this.__NG_ELEMENT_ID__ = t : t !== void 0 && (this.\u0275prov = P({ token: this, providedIn: t.providedIn || "root", factory: t.factory })); }
    get multi() { return this; }
    toString() { return `InjectionToken ${this._desc}`; }
}, vn;
function No(e) { B("setInjectorProfilerContext should never be called in production mode"); let n = vn; return vn = e, n; }
function xn(e) { return e && !!e.\u0275providers; }
var Ft = d({ \u0275cmp: d }), jt = d({ \u0275dir: d }), kt = d({ \u0275pipe: d }), Lt = d({ \u0275mod: d }), yn = d({ \u0275fac: d }), Mo = d({ __NG_ELEMENT_ID__: d }), Dn = d({ __NG_ENV_ID__: d });
function Pt(e) { return ae(e, "@NgModule"), e[Lt] || null; }
function bo(e) { let n = Pt(e); if (!n)
    throw new f(915, !1); return n; }
function On(e) { return ae(e, "@Component"), e[Ft] || null; }
function At(e) { return ae(e, "@Directive"), e[jt] || null; }
function Vt(e) { return ae(e, "@Pipe"), e[kt] || null; }
function ae(e, n) { if (e == null)
    throw new f(-919, !1); }
function _o(e) { let n = On(e) || At(e) || Vt(e); return n !== null && n.standalone; }
function $t(e) { return typeof e == "string" ? e : e == null ? "" : String(e); }
function Co(e) { return typeof e == "function" ? e.name || e.toString() : typeof e == "object" && e != null && typeof e.type == "function" ? e.type.name || e.type.toString() : $t(e); }
var Fn = d({ ngErrorCode: d }), Ht = d({ ngErrorMessage: d }), qt = d({ ngTokenPath: d });
function Gt(e, n) { return jn("", -200, n); }
function Ut(e, n) { throw new f(-201, !1); }
function jn(e, n, t) { let r = new f(n, e); return r[Fn] = n, r[Ht] = e, t && (r[qt] = t), r; }
function Bt(e) { return e[Fn]; }
var Te;
function kn() { return Te; }
function b(e) { let n = Te; return Te = e, n; }
function Zt(e, n, t) { let r = se(e); if (r && r.providedIn == "root")
    return r.value === void 0 ? r.value = r.factory() : r.value; if (t & 8)
    return null; if (n !== void 0)
    return n; Ut(e, ""); }
var Ro = globalThis;
var Wt = {}, x = Wt, we = "__NG_DI_FLAG__", Ne = class {
    injector;
    constructor(n) { this.injector = n; }
    retrieve(n, t) { let r = K(t) || 0; try {
        return this.injector.get(n, r & 8 ? null : x, r);
    }
    catch (o) {
        if ($(o))
            return o;
        throw o;
    } }
};
function Yt(e, n = 0) { let t = ve(); if (t === void 0)
    throw new f(-203, !1); if (t === null)
    return Zt(e, void 0, n); {
    let r = Jt(n), o = t.retrieve(e, r);
    if ($(o)) {
        if (r.optional)
            return null;
        throw o;
    }
    return o;
} }
function k(e, n = 0) { return (kn() || Yt)(I(e), n); }
function So(e) { throw new f(202, !1); }
function g(e, n) { return k(e, K(n)); }
function K(e) { return typeof e > "u" || typeof e == "number" ? e : 0 | (e.optional && 8) | (e.host && 1) | (e.self && 2) | (e.skipSelf && 4); }
function Jt(e) { return { optional: !!(e & 8), host: !!(e & 1), self: !!(e & 2), skipSelf: !!(e & 4) }; }
function Me(e) { let n = []; for (let t = 0; t < e.length; t++) {
    let r = I(e[t]);
    if (Array.isArray(r)) {
        if (r.length === 0)
            throw new f(900, !1);
        let o, i = 0;
        for (let s = 0; s < r.length; s++) {
            let c = r[s], a = Kt(c);
            typeof a == "number" ? a === -1 ? o = c.token : i |= a : o = c;
        }
        n.push(k(o, i));
    }
    else
        n.push(k(r));
} return n; }
function xo(e, n) { return e[we] = n, e.prototype[we] = n, e; }
function Kt(e) { return e[we]; }
function Q(e, n) { let t = Object.hasOwn(e, yn); return t ? e[yn] : null; }
function Oo(e, n, t) { if (e.length !== n.length)
    return !1; for (let r = 0; r < e.length; r++) {
    let o = e[r], i = n[r];
    if (t && (o = t(o), i = t(i)), i !== o)
        return !1;
} return !0; }
function Fo(e) { return e.flat(Number.POSITIVE_INFINITY); }
function qe(e, n) { e.forEach(t => Array.isArray(t) ? qe(t, n) : n(t)); }
function jo(e, n, t) { n >= e.length ? e.push(t) : e.splice(n, 0, t); }
function ko(e, n) { return n >= e.length - 1 ? e.pop() : e.splice(n, 1)[0]; }
function Lo(e, n) { let t = []; for (let r = 0; r < e; r++)
    t.push(n); return t; }
function Po(e, n, t) { let r = e.length - t; for (; n < r;)
    e[n] = e[n + t], n++; for (; t--;)
    e.pop(); }
function Qt(e, n, t, r) { let o = e.length; if (o == n)
    e.push(t, r);
else if (o === 1)
    e.push(r, e[0]), e[0] = t;
else {
    for (o--, e.push(e[o - 1], e[o]); o > n;) {
        let i = o - 2;
        e[o] = e[i], o--;
    }
    e[n] = t, e[n + 1] = r;
} }
function Ao(e, n, t) { let r = Ln(e, n); return r >= 0 ? e[r | 1] = t : (r = ~r, Qt(e, r, n, t)), r; }
function Vo(e, n) { let t = Ln(e, n); if (t >= 0)
    return e[t | 1]; }
function Ln(e, n) { return Xt(e, n, 1); }
function Xt(e, n, t) { let r = 0, o = e.length >> t; for (; o !== r;) {
    let i = r + (o - r >> 1), s = e[i << t];
    if (n === s)
        return i << t;
    s > n ? o = i : r = i + 1;
} return ~(o << t); }
var $o = {}, X = [], Z = new h(""), Pn = new h("", -1), An = new h(""), z = class {
    get(n, t = x) { if (t === x) {
        let o = jn("", -201);
        throw o.name = "\u0275NotFound", o;
    } return t; }
};
function Vn(e) { return { \u0275providers: e }; }
function zt(e) { return Vn([{ provide: Z, multi: !0, useValue: e }]); }
function er(...e) { return { \u0275providers: nr(!0, e), \u0275fromNgModule: !0 }; }
function nr(e, ...n) { let t = [], r = new Set, o, i = s => { t.push(s); }; return qe(n, s => { let c = s; be(c, i, [], r) && (o ||= [], o.push(c)); }), o !== void 0 && $n(o, i), t; }
function $n(e, n) { for (let t = 0; t < e.length; t++) {
    let { ngModule: r, providers: o } = e[t];
    Ge(o, i => { n(i, r); });
} }
function be(e, n, t, r) { if (e = I(e), !e)
    return !1; let o = null, i = pn(e), s = !i && On(e); if (!i && !s) {
    let a = e.ngModule;
    if (i = pn(a), i)
        o = a;
    else
        return !1;
}
else {
    if (s && !s.standalone)
        return !1;
    o = e;
} let c = r.has(o); if (s) {
    if (c)
        return !1;
    if (r.add(o), s.dependencies) {
        let a = typeof s.dependencies == "function" ? s.dependencies() : s.dependencies;
        for (let l of a)
            be(l, n, t, r);
    }
}
else if (i) {
    if (i.imports != null && !c) {
        r.add(o);
        let l;
        qe(i.imports, D => { be(D, n, t, r) && (l ||= [], l.push(D)); }), l !== void 0 && $n(l, n);
    }
    if (!c) {
        let l = Q(o) || (() => new o);
        n({ provide: o, useFactory: l, deps: X }, o), n({ provide: An, useValue: o, multi: !0 }, o), n({ provide: Z, useValue: () => k(o), multi: !0 }, o);
    }
    let a = i.providers;
    if (a != null && !c) {
        let l = e;
        Ge(a, D => { n(D, l); });
    }
}
else
    return !1; return o !== e && e.providers !== void 0; }
function Ge(e, n) { for (let t of e)
    xn(t) && (t = t.\u0275providers), Array.isArray(t) ? Ge(t, n) : n(t); }
var tr = d({ provide: String, useValue: d });
function Hn(e) { return e !== null && typeof e == "object" && tr in e; }
function rr(e) { return !!(e && e.useExisting); }
function or(e) { return !!(e && e.useFactory); }
function _e(e) { return typeof e == "function"; }
function Ho(e) { return !!e.useClass; }
var ir = new h(""), J = {}, En = {}, Ee;
function qn() { return Ee === void 0 && (Ee = new z), Ee; }
var G = class {
}, ee = class extends G {
    parent;
    source;
    scopes;
    records = new Map;
    _ngOnDestroyHooks = new Set;
    _onDestroyHooks = [];
    get destroyed() { return this._destroyed; }
    _destroyed = !1;
    injectorDefTypes;
    constructor(n, t, r, o) { super(), this.parent = t, this.source = r, this.scopes = o, Re(n, s => this.processProvider(s)), this.records.set(Pn, F(void 0, this)), o.has("environment") && this.records.set(G, F(void 0, this)); let i = this.records.get(ir); i != null && typeof i.value == "string" && this.scopes.add(i.value), this.injectorDefTypes = new Set(this.get(An, X, { self: !0 })); }
    retrieve(n, t) { let r = K(t) || 0; try {
        return this.get(n, x, r);
    }
    catch (o) {
        if ($(o))
            return o;
        throw o;
    } }
    destroy() { H(this), this._destroyed = !0; let n = m(null); try {
        for (let r of this._ngOnDestroyHooks)
            r.ngOnDestroy();
        let t = this._onDestroyHooks;
        this._onDestroyHooks = [];
        for (let r of t)
            r();
    }
    finally {
        this.records.clear(), this._ngOnDestroyHooks.clear(), this.injectorDefTypes.clear(), m(n);
    } }
    onDestroy(n) { return H(this), this._onDestroyHooks.push(n), () => this.removeOnDestroy(n); }
    runInContext(n) { H(this); let t = N(this), r = b(void 0), o; try {
        return n();
    }
    finally {
        N(t), b(r);
    } }
    get(n, t = x, r) { if (H(this), Object.hasOwn(n, Dn))
        return n[Dn](this); let o = K(r), i, s = N(this), c = b(void 0); try {
        if (!(o & 4)) {
            let l = this.records.get(n);
            if (l === void 0) {
                let D = lr(n) && se(n);
                D && this.injectableDefInScope(D) ? l = F(Ce(n), J) : l = null, this.records.set(n, l);
            }
            if (l != null)
                return this.hydrate(n, l, o);
        }
        let a = o & 2 ? qn() : this.parent;
        return t = o & 8 && t === x ? null : t, a.get(n, t);
    }
    catch (a) {
        let l = Bt(a);
        throw l === -200 || l === -201 ? new f(l, null) : a;
    }
    finally {
        b(c), N(s);
    } }
    resolveInjectorInitializers() { let n = m(null), t = N(this), r = b(void 0), o; try {
        let i = this.get(Z, X, { self: !0 });
        for (let s of i)
            s();
    }
    finally {
        N(t), b(r), m(n);
    } }
    toString() { return "R3Injector[...]"; }
    processProvider(n) { n = I(n); let t = _e(n) ? n : I(n && n.provide), r = ar(n); if (!_e(n) && n.multi === !0) {
        let o = this.records.get(t);
        o || (o = F(void 0, J, !0), o.factory = () => Me(o.multi), this.records.set(t, o)), t = n, o.multi.push(n);
    } this.records.set(t, r); }
    hydrate(n, t, r) { let o = m(null); try {
        if (t.value === En)
            throw Gt("");
        return t.value === J && (t.value = En, t.value = t.factory(void 0, r)), typeof t.value == "object" && t.value && dr(t.value) && this._ngOnDestroyHooks.add(t.value), t.value;
    }
    finally {
        m(o);
    } }
    injectableDefInScope(n) { if (!n.providedIn)
        return !1; let t = I(n.providedIn); return typeof t == "string" ? t === "any" || this.scopes.has(t) : this.injectorDefTypes.has(t); }
    removeOnDestroy(n) { let t = this._onDestroyHooks.indexOf(n); t !== -1 && this._onDestroyHooks.splice(t, 1); }
};
function Ce(e) { let n = se(e), t = n !== null ? n.factory : Q(e); if (t !== null)
    return t; if (e instanceof h)
    throw new f(-204, !1); if (e instanceof Function)
    return sr(e); throw new f(-204, !1); }
function sr(e) { if (e.length > 0)
    throw new f(-204, !1); let t = Ot(e); return t !== null ? () => t.factory(e) : () => new e; }
function ar(e) { if (Hn(e))
    return F(void 0, e.useValue); {
    let n = ur(e);
    return F(n, J);
} }
function ur(e, n, t) { let r; if (_e(e)) {
    let o = I(e);
    return Q(o) || Ce(o);
}
else if (Hn(e))
    r = () => I(e.useValue);
else if (or(e))
    r = () => e.useFactory(...Me(e.deps || []));
else if (rr(e))
    r = (o, i) => k(I(e.useExisting), i !== void 0 && i & 8 ? 8 : void 0);
else {
    let o = I(e && (e.useClass || e.provide));
    if (cr(e))
        r = () => new o(...Me(e.deps));
    else
        return Q(o) || Ce(o);
} return r; }
function H(e) { if (e.destroyed)
    throw new f(-205, !1); }
function F(e, n, t = !1) { return { factory: e, value: n, multi: t ? [] : void 0 }; }
function cr(e) { return !!e.deps; }
function dr(e) { return e !== null && typeof e == "object" && typeof e.ngOnDestroy == "function"; }
function lr(e) { return typeof e == "function" || typeof e == "object" && e.ngMetadataName === "InjectionToken"; }
function Re(e, n) { for (let t of e)
    Array.isArray(t) ? Re(t, n) : t && xn(t) ? Re(t.\u0275providers, n) : n(t); }
function qo(e, n) { let t; e instanceof ee ? (H(e), t = e) : t = new Ne(e); let r, o = N(t), i = b(void 0); try {
    return n();
}
finally {
    N(o), b(i);
} }
function Gn() { return kn() !== void 0 || ve() != null; }
function Go(e) { if (!Gn())
    throw new f(-203, !1); }
var Ue = 0, Be = 1, y = 2, Se = 3, Uo = 4, fr = 5, Bo = 6, gr = 7, Un = 8, Zo = 9, Bn = 10, Wo = 11, Yo = 12, Jo = 13, Zn = 14, Ko = 15, Qo = 16, hr = 17, Xo = 18, zo = 19, ei = 20, j = 21, ni = 22, xe = 23, pr = 24, ti = 25, ri = 26, oi = 27, mr = 28, Ze = 1, ii = 6, si = 7, ai = 8, ui = 9, ci = 10;
function Wn(e) { return Array.isArray(e) && typeof e[Ze] == "object"; }
function Yn(e) { return Array.isArray(e) && e[Ze] === !0; }
function di(e) { return (e.flags & 4) !== 0; }
function li(e) { return e.componentOffset > -1; }
function fi(e) { return (e.flags & 1) === 1; }
function gi(e) { return !!e.template; }
function hi(e) { return (e[y] & 512) !== 0; }
function pi(e) { return (e.type & 16) === 16; }
function mi(e) { return (e[y] & 32) === 32; }
function Jn(e) { return (e[y] & 256) === 256; }
function vi(e, n) { vr(e, n[Be]); }
function vr(e, n) { yr(e); let t = n.data; for (let r = mr; r < t.length; r++)
    if (t[r] === e)
        return; B("This TNode does not belong to this TView."); }
function yr(e) { Rn(e, "TNode must be defined"), e && typeof e == "object" && Object.hasOwn(e, "directiveStylingLast") || B("Not of type TNode, got: " + e); }
function yi(e) { Rn(e, "LView must be defined"), St(Wn(e), !0, "Expecting LView"); }
var E = (function (e) { return e[e.NONE = 0] = "NONE", e[e.HTML = 1] = "HTML", e[e.STYLE = 2] = "STYLE", e[e.SCRIPT = 3] = "SCRIPT", e[e.URL = 4] = "URL", e[e.RESOURCE_URL = 5] = "RESOURCE_URL", e[e.ATTRIBUTE_NO_BINDING = 6] = "ATTRIBUTE_NO_BINDING", e; })(E || {}), q, ne = "svg", Kn = "math", Oe = "", In = "*", Fe = () => Object.create(null);
function Dr() { return q || (q = Fe(), M(E.HTML, void 0, [["iframe", ["srcdoc"]], ["*", ["innerHTML", "outerHTML"]]]), M(E.STYLE, void 0, [["*", ["style"]]]), M(E.URL, void 0, [["*", ["formAction"]], ["area", ["href"]], ["a", ["href", "xlink:href"]], ["form", ["action"]]]), M(E.URL, Kn, [["*", ["href", "xlink:href"]]]), M(E.RESOURCE_URL, void 0, [["base", ["href"]], ["embed", ["src"]], ["frame", ["src"]], ["iframe", ["src"]], ["link", ["href"]], ["object", ["codebase", "data"]]]), M(E.URL, ne, [["a", ["href", "xlink:href"]]]), M(E.ATTRIBUTE_NO_BINDING, ne, [["animate", ["attributeName", "values", "to", "from"]], ["set", ["to", "attributeName"]], ["animateMotion", ["attributeName"]], ["animateTransform", ["attributeName"]]]), M(E.ATTRIBUTE_NO_BINDING, void 0, [["unknown", ["attributeName", "values", "to", "from", "sandbox", "allow", "allowFullscreen", "referrerPolicy", "csp", "fetchPriority", "credentialless"]], ["iframe", ["sandbox", "allow", "allowFullscreen", "referrerPolicy", "csp", "fetchPriority", "credentialless"]]]), q); }
function M(e, n, t) { let r = n ?? Oe; for (let [o, i] of t) {
    let s = o.toLowerCase();
    for (let c of i) {
        let a = c.toLowerCase(), l = q[a] ??= Fe(), D = l[r] ??= Fe();
        D[s] = e;
    }
} }
function Di(e, n, t) { let r = Dr(), o = n.replace(/^:+/, "").toLowerCase(), i = r[o]; if (!i)
    return E.NONE; let s = e.toLowerCase(), c; if (t) {
    let a = i[t];
    a && (c = a[s] ?? a[In]);
} if (c === void 0) {
    let a = i[Oe];
    a && (c = a[s] ?? a[In]);
} if (c === void 0 && (!t || t === Oe)) {
    let a = i[ne];
    a && (c = a[s]);
} return c ?? E.NONE; }
function We(e) { for (; Array.isArray(e);)
    e = e[Ue]; return e; }
function Ei(e) { for (; Array.isArray(e);) {
    if (typeof e[Ze] == "object")
        return e;
    e = e[Ue];
} return null; }
function Ii(e, n) { return We(n[e]); }
function Ti(e, n) { return We(n[e.index]); }
function wi(e, n) { let t = e === null ? -1 : e.index; return t !== -1 ? We(n[t]) : null; }
function Er(e, n) { return e.data[n]; }
function Ni(e, n) { return e[n]; }
function Mi(e, n, t, r) { t >= e.data.length && (e.data[t] = null, e.blueprint[t] = null), n[t] = r; }
function bi(e, n) { let t = n[e]; return Wn(t) ? t : t[Ue]; }
function _i(e) { return (e[y] & 4) === 4; }
function Qn(e) { return (e[y] & 128) === 128; }
function Ci(e) { return Yn(e[Se]); }
function Ri(e, n) { return n == null ? null : e[n]; }
function Si(e) { e[hr] = 0; }
function xi(e) { e[y] & 1024 || (e[y] |= 1024, Qn(e) && Ye(e)); }
function Ir(e, n) { for (; e > 0;)
    n = n[Zn], e--; return n; }
function Tr(e) { return !!(e[y] & 5120 || e[pr]?.dirty); }
function Oi(e) { e[Bn].changeDetectionScheduler?.notify(8), e[y] & 64 && (e[y] |= 1024), Tr(e) && Ye(e); }
function Ye(e) { e[Bn].changeDetectionScheduler?.notify(0); let n = Tn(e); for (; n !== null && !(n[y] & 4096 || (n[y] |= 4096, !Qn(n)));)
    n = Tn(n); }
function wr(e, n) { if (Jn(e))
    throw new f(911, !1); e[j] === null && (e[j] = []), e[j].push(n); }
function Nr(e, n) { if (e[j] === null)
    return; let t = e[j].indexOf(n); t !== -1 && e[j].splice(t, 1); }
function Tn(e) { let n = e[Se]; return Yn(n) ? n[Se] : n; }
function Mr(e) { return e[gr] ??= []; }
function br(e) { return e.cleanup ??= []; }
function Fi(e, n, t, r) { let o = Mr(n); o.push(t), e.firstCreatePass && br(e).push(r, o.length - 1); }
var u = { lFrame: et(null), bindingsEnabled: !0, skipHydrationRootTNode: null };
var je = !1;
function ji() { return u.lFrame.elementDepthCount; }
function ki() { u.lFrame.elementDepthCount++; }
function Li() { u.lFrame.elementDepthCount--; }
function Pi() { return u.bindingsEnabled; }
function Ai() { return u.skipHydrationRootTNode !== null; }
function Vi(e) { return u.skipHydrationRootTNode === e; }
function $i() { u.bindingsEnabled = !0; }
function Hi(e) { u.skipHydrationRootTNode = e; }
function qi() { u.bindingsEnabled = !1; }
function Gi() { u.skipHydrationRootTNode = null; }
function Xn() { return u.lFrame.lView; }
function Ui() { return u.lFrame.tView; }
function Bi(e) { return u.lFrame.contextLView = e, e[Un]; }
function Zi(e) { return u.lFrame.contextLView = null, e; }
function _r() { let e = Cr(); for (; e !== null && e.type === 64;)
    e = e.parent; return e; }
function Cr() { return u.lFrame.currentTNode; }
function Wi() { let e = u.lFrame, n = e.currentTNode; return e.isParent ? n : n.parent; }
function Yi(e, n) { let t = u.lFrame; t.currentTNode = e, t.isParent = n; }
function Ji() { return u.lFrame.isParent; }
function Ki() { u.lFrame.isParent = !1; }
function Qi() { return u.lFrame.contextLView; }
function Xi() { return je; }
function wn(e) { let n = je; return je = e, n; }
function zi() { let e = u.lFrame, n = e.bindingRootIndex; return n === -1 && (n = e.bindingRootIndex = e.tView.bindingStartIndex), n; }
function es() { return u.lFrame.bindingIndex; }
function ns(e) { return u.lFrame.bindingIndex = e; }
function ts() { return u.lFrame.bindingIndex++; }
function rs(e) { let n = u.lFrame, t = n.bindingIndex; return n.bindingIndex = n.bindingIndex + e, t; }
function os() { return u.lFrame.inI18n; }
function is(e) { u.lFrame.inI18n = e; }
function ss(e, n) { let t = u.lFrame; t.bindingIndex = t.bindingRootIndex = e, Rr(n); }
function as() { return u.lFrame.currentDirectiveIndex; }
function Rr(e) { u.lFrame.currentDirectiveIndex = e; }
function us(e) { let n = u.lFrame.currentDirectiveIndex; return n === -1 ? null : e[n]; }
function cs() { return u.lFrame.currentQueryIndex; }
function ds(e) { u.lFrame.currentQueryIndex = e; }
function Sr(e) { let n = e[Be]; return n.type === 2 ? n.declTNode : n.type === 1 ? e[fr] : null; }
function ls(e, n, t) { if (t & 4) {
    let o = n, i = e;
    for (; o = o.parent, o === null && !(t & 1);)
        if (o = Sr(i), o === null || (i = i[Zn], o.type & 10))
            break;
    if (o === null)
        return !1;
    n = o, e = i;
} let r = u.lFrame = zn(); return r.currentTNode = n, r.lView = e, !0; }
function fs(e) { let n = zn(), t = e[Be]; u.lFrame = n, n.currentTNode = t.firstChild, n.lView = e, n.tView = t, n.contextLView = e, n.bindingIndex = t.bindingStartIndex, n.inI18n = !1; }
function zn() { let e = u.lFrame, n = e === null ? null : e.child; return n === null ? et(e) : n; }
function et(e) { let n = { currentTNode: null, isParent: !0, lView: null, tView: null, selectedIndex: -1, contextLView: null, elementDepthCount: 0, currentNamespace: null, currentDirectiveIndex: -1, bindingRootIndex: -1, bindingIndex: -1, currentQueryIndex: 0, parent: e, child: null, inI18n: !1 }; return e !== null && (e.child = n), n; }
function nt() { let e = u.lFrame; return u.lFrame = e.parent, e.currentTNode = null, e.lView = null, e; }
var gs = nt;
function hs() { let e = nt(); e.isParent = !0, e.tView = null, e.selectedIndex = -1, e.contextLView = null, e.elementDepthCount = 0, e.currentDirectiveIndex = -1, e.currentNamespace = null, e.bindingRootIndex = -1, e.bindingIndex = -1, e.currentQueryIndex = 0; }
function ps(e) { return (u.lFrame.contextLView = Ir(e, u.lFrame.contextLView))[Un]; }
function ms() { return u.lFrame.selectedIndex; }
function vs(e) { u.lFrame.selectedIndex = e; }
function ys() { let e = u.lFrame; return Er(e.tView, e.selectedIndex); }
function Ds() { u.lFrame.currentNamespace = ne; }
function Es() { u.lFrame.currentNamespace = Kn; }
function Is() { xr(); }
function xr() { u.lFrame.currentNamespace = null; }
function Ts() { return u.lFrame.currentNamespace; }
var tt = !0;
function ws() { return tt; }
function Ns(e) { tt = e; }
function Ms() { let e, n; return { promise: new Promise((r, o) => { e = r, n = o; }), resolve: e, reject: n }; }
function Nn(e, n = null, t = null, r) { let o = Or(e, n, t, r); return o.resolveInjectorInitializers(), o; }
function Or(e, n = null, t = null, r, o = new Set) { let i = [t || X, er(e)], s; return new ee(i, n || qn(), s || null, o); }
var Fr = new Set;
function bs() { return Fr; }
var U = class e {
    static THROW_IF_NOT_FOUND = x;
    static NULL = new z;
    static create(n, t) { if (Array.isArray(n))
        return Nn({ name: "" }, t, n, ""); {
        let r = n.name ?? "";
        return Nn({ name: r }, n.parent, n.providers, r);
    } }
    static \u0275prov = P({ token: e, providedIn: "any", factory: () => k(Pn) });
    static __NG_ELEMENT_ID__ = -1;
}, Je = new h(""), C = (() => { class e {
    static __NG_ELEMENT_ID__ = jr;
    static __NG_ENV_ID__ = t => t;
} return e; })(), te = class extends C {
    _lView;
    constructor(n) { super(), this._lView = n; }
    get destroyed() { return Jn(this._lView); }
    onDestroy(n) { let t = this._lView; return wr(t, n), () => Nr(t, n); }
};
function jr() { return new te(Xn()); }
var kr = !1, Lr = new h(""), rt = (() => { class e {
    taskId = 0;
    pendingTasks = new Set;
    destroyed = !1;
    pendingTask = new Tt(!1);
    debugTaskTracker = g(Lr, { optional: !0 });
    get hasPendingTasks() { return this.destroyed ? !1 : this.pendingTask.value; }
    get hasPendingTasksObservable() { return this.destroyed ? new wt(t => { t.next(!1), t.complete(); }) : this.pendingTask; }
    add() { !this.hasPendingTasks && !this.destroyed && this.pendingTask.next(!0); let t = this.taskId++; return this.pendingTasks.add(t), this.debugTaskTracker?.add(t), t; }
    has(t) { return this.pendingTasks.has(t); }
    remove(t) { this.pendingTasks.delete(t), this.debugTaskTracker?.remove(t), this.pendingTasks.size === 0 && this.hasPendingTasks && this.pendingTask.next(!1); }
    ngOnDestroy() { this.pendingTasks.clear(), this.hasPendingTasks && this.pendingTask.next(!1), this.destroyed = !0, this.pendingTask.unsubscribe(); }
    static \u0275prov = P({ token: e, providedIn: "root", factory: () => new e });
} return e; })(), ke = class extends Nt {
    __isAsync;
    destroyRef = void 0;
    pendingTasks = void 0;
    constructor(n = !1) { super(), this.__isAsync = n, Gn() && (this.destroyRef = g(C, { optional: !0 }) ?? void 0, this.pendingTasks = g(rt, { optional: !0 }) ?? void 0); }
    emit(n) { let t = m(null); try {
        super.next(n);
    }
    finally {
        m(t);
    } }
    subscribe(n, t, r) { let o = n, i = t || (() => null), s = r; if (n && typeof n == "object") {
        let a = n;
        o = a.next?.bind(a), i = a.error?.bind(a), s = a.complete?.bind(a);
    } this.__isAsync && (i = this.wrapInTimeout(i), o && (o = this.wrapInTimeout(o)), s && (s = this.wrapInTimeout(s))); let c = super.subscribe({ next: o, error: i, complete: s }); return n instanceof Mt && n.add(c), c; }
    wrapInTimeout(n) { return t => { let r = this.pendingTasks?.add(); setTimeout(() => { try {
        n(t);
    }
    finally {
        r !== void 0 && this.pendingTasks?.remove(r);
    } }); }; }
}, _ = ke;
function re(...e) { }
function Pr(e) { let n, t; function r() { e = re; try {
    t !== void 0 && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(t), n !== void 0 && clearTimeout(n);
}
catch { } } return n = setTimeout(() => { e(), r(); }), typeof requestAnimationFrame == "function" && (t = requestAnimationFrame(() => { e(), r(); })), () => r(); }
function _s(e) { return queueMicrotask(() => e()), () => { e = re; }; }
var ot = "isAngularZone", Le = class e {
    hasPendingMacrotasks = !1;
    hasPendingMicrotasks = !1;
    isStable = !0;
    onUnstable = new _(!1);
    onMicrotaskEmpty = new _(!1);
    onStable = new _(!1);
    onError = new _(!1);
    constructor(n) { let { enableLongStackTrace: t = !1, shouldCoalesceEventChangeDetection: r = !1, shouldCoalesceRunChangeDetection: o = !1, scheduleInRootZone: i = kr } = n; if (typeof Zone > "u")
        throw new f(908, !1); Zone.assertZonePatched(); let s = this; s._nesting = 0, s._outer = s._inner = Zone.current, Zone.TaskTrackingZoneSpec && (s._inner = s._inner.fork(new Zone.TaskTrackingZoneSpec)), t && Zone.longStackTraceZoneSpec && (s._inner = s._inner.fork(Zone.longStackTraceZoneSpec)), s.shouldCoalesceEventChangeDetection = !o && r, s.shouldCoalesceRunChangeDetection = o, s.callbackScheduled = !1, s.scheduleInRootZone = i, $r(s); }
    static isInAngularZone() { return typeof Zone < "u" && Zone.current.get(ot) === !0; }
    static assertInAngularZone() { if (!e.isInAngularZone())
        throw new f(909, !1); }
    static assertNotInAngularZone() { if (e.isInAngularZone())
        throw new f(909, !1); }
    run(n, t, r) { return this._inner.run(n, t, r); }
    runTask(n, t, r, o) { let i = this._inner, s = i.scheduleEventTask("NgZoneEvent: " + o, n, Ar, re, re); try {
        return i.runTask(s, t, r);
    }
    finally {
        i.cancelTask(s);
    } }
    runGuarded(n, t, r) { return this._inner.runGuarded(n, t, r); }
    runOutsideAngular(n) { return this._outer.run(n); }
}, Ar = {};
function Ke(e) { if (e._nesting == 0 && !e.hasPendingMicrotasks && !e.isStable)
    try {
        e._nesting++, e.onMicrotaskEmpty.emit(null);
    }
    finally {
        if (e._nesting--, !e.hasPendingMicrotasks)
            try {
                e.runOutsideAngular(() => e.onStable.emit(null));
            }
            finally {
                e.isStable = !0;
            }
    } }
function Vr(e) { if (e.isCheckStableRunning || e.callbackScheduled)
    return; e.callbackScheduled = !0; function n() { Pr(() => { e.callbackScheduled = !1, Pe(e), e.isCheckStableRunning = !0, Ke(e), e.isCheckStableRunning = !1; }); } e.scheduleInRootZone ? Zone.root.run(() => { n(); }) : e._outer.run(() => { n(); }), Pe(e); }
function $r(e) { let n = () => { Vr(e); }; e._inner = e._inner.fork({ name: "angular", properties: { [ot]: !0 }, onInvokeTask: (t, r, o, i, s, c) => { if (Hr(c))
        return t.invokeTask(o, i, s, c); try {
        return Mn(e), t.invokeTask(o, i, s, c);
    }
    finally {
        (e.shouldCoalesceEventChangeDetection && i.type === "eventTask" || e.shouldCoalesceRunChangeDetection) && n(), bn(e);
    } }, onInvoke: (t, r, o, i, s, c, a) => { try {
        return Mn(e), t.invoke(o, i, s, c, a);
    }
    finally {
        e.shouldCoalesceRunChangeDetection && !e.callbackScheduled && !qr(c) && n(), bn(e);
    } }, onHasTask: (t, r, o, i) => { t.hasTask(o, i), r === o && (i.change == "microTask" ? (e._hasPendingMicrotasks = i.microTask, Pe(e), Ke(e)) : i.change == "macroTask" && (e.hasPendingMacrotasks = i.macroTask)); }, onHandleError: (t, r, o, i) => (t.handleError(o, i), e.runOutsideAngular(() => e.onError.emit(i)), !1) }); }
function Pe(e) { e._hasPendingMicrotasks || (e.shouldCoalesceEventChangeDetection || e.shouldCoalesceRunChangeDetection) && e.callbackScheduled === !0 ? e.hasPendingMicrotasks = !0 : e.hasPendingMicrotasks = !1; }
function Mn(e) { e._nesting++, e.isStable && (e.isStable = !1, e.onUnstable.emit(null)); }
function bn(e) { e._nesting--, Ke(e); }
var _n = class {
    hasPendingMicrotasks = !1;
    hasPendingMacrotasks = !1;
    isStable = !0;
    onUnstable = new _;
    onMicrotaskEmpty = new _;
    onStable = new _;
    onError = new _;
    run(n, t, r) { return n.apply(t, r); }
    runGuarded(n, t, r) { return n.apply(t, r); }
    runOutsideAngular(n) { return n(); }
    runTask(n, t, r, o) { return n.apply(t, r); }
};
function Hr(e) { return it(e, "__ignore_ng_zone__"); }
function qr(e) { return it(e, "__scheduler_tick__"); }
function it(e, n) { return !Array.isArray(e) || e.length !== 1 ? !1 : e[0]?.data?.[n] === !0; }
var L = class {
    _console = console;
    handleError(n) { this._console.error("ERROR", n); }
};
function Cs(e) { return Qe(e) ? e : new Ae(e); }
function Qe(e) { return e instanceof Error || typeof e == "object" && e !== null && typeof e.name == "string" && typeof e.message == "string"; }
var Ae = class extends Error {
    constructor(n) { super(String(n), { cause: n }), this.name = "ErrorBoundaryWrappedError"; }
}, st = new h("", { factory: () => { let e = g(Le), n = g(G), t = typeof ngServerMode < "u" && ngServerMode, r; return o => { e.runOutsideAngular(() => { n.destroyed && !r ? t ? console.error("ERROR", o) : setTimeout(() => { throw o; }) : (r ??= n.get(L), r.handleError(o)); }); }; } }), Rs = { provide: Z, useValue: () => { let e = g(L, { optional: !0 }); }, multi: !0 }, Gr = new h("", { factory: () => { if (typeof ngServerMode < "u" && ngServerMode)
        return; let e = g(Je).defaultView; if (!e)
        return; let n = g(st), t = i => { n(i.reason), i.preventDefault(); }, r = i => { i.error ? n(i.error) : n(new Error(i.message, { cause: i })), i.preventDefault(); }, o = () => { e.addEventListener("unhandledrejection", t), e.addEventListener("error", r); }; typeof Zone < "u" ? Zone.root.run(o) : o(), g(C).onDestroy(() => { e.removeEventListener("error", r), e.removeEventListener("unhandledrejection", t); }); } });
function Ss() { return Vn([zt(() => { g(Gr); })]); }
function xs(e) { return null; }
function O(e, n) { let [t, r, o] = cn(e, n?.equal), i = t, s = i[w]; return i.set = r, i.update = o, i.asReadonly = ue.bind(i), i; }
function ue() { let e = this[w]; if (e.readonlyFn === void 0) {
    let n = () => this();
    n[w] = e, e.readonlyFn = n;
} return e.readonlyFn; }
var at = new h("", { factory: () => Ur }), Ur = "ng", Os = new h("", { factory: () => !1 }), Fs = { provide: Z, multi: !0, useValue: () => { let e = g(at); if (!/^[a-zA-Z0-9\-_]+$/.test(e))
        throw new f(211, `APP_ID value "${e}" is not alphanumeric. The APP_ID must be a string of alphanumeric characters. (a-zA-Z0-9), hyphens (-) and underscores (_) are allowed.`); } }, js = new h(""), ks = new h("", { providedIn: "platform", factory: () => "unknown" }), Ls = new h(""), Ps = new h("", { factory: () => g(Je).body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce") || null }), Br = { breakpoints: [16, 32, 48, 64, 96, 128, 256, 384, 640, 750, 828, 1080, 1200, 1920, 2048, 3840], placeholderResolution: 30, disableImageSizeWarning: !1, disableImageLazyLoadWarning: !1 }, As = new h("", { factory: () => Br });
function Vs(e) { return e; }
function oe() { return Object.create(null); }
var ut = (() => { class e {
    static \u0275prov = P({ token: e, providedIn: "root", factory: () => { let t = new e; return (typeof ngServerMode > "u" || !ngServerMode) && (t.store = Zr(g(Je), g(at))), t; } });
    store = oe();
    onSerializeCallbacks = oe();
    get(t, r) { if (!Object.hasOwn(this.store, t))
        return r; let o = this.store[t]; return o !== void 0 ? o : r; }
    set(t, r) { this.store[t] = r; }
    remove(t) { delete this.store[t]; }
    hasKey(t) { return Object.hasOwn(this.store, t); }
    get isEmpty() { return Object.keys(this.store).length === 0; }
    onSerialize(t, r) { this.onSerializeCallbacks[t] = r; }
    toJson() { for (let t in this.onSerializeCallbacks)
        if (Object.hasOwn(this.onSerializeCallbacks, t))
            try {
                this.store[t] = this.onSerializeCallbacks[t]();
            }
            catch (r) {
                console.warn("Exception in onSerialize callback: ", r);
            } return JSON.stringify(this.store).replace(/</g, "\\u003C").replace(/\//g, "\\u002F"); }
} return e; })();
function Zr(e, n) { let t = e.getElementById(n + "-state"); if (t?.tagName === "SCRIPT" && t.textContent)
    try {
        return Object.assign(oe(), JSON.parse(t.textContent));
    }
    catch (r) {
        console.warn("Exception while restoring TransferState for app " + n, r);
    } return oe(); }
function $s(e, n) { if (an() !== null)
    throw new f(-602, !1); }
var ct = (() => { class e {
    view;
    node;
    constructor(t, r) { this.view = t, this.node = r; }
    static __NG_ELEMENT_ID__ = Wr;
} return e; })();
function Wr() { return new ct(Xn(), _r()); }
var ie = class {
}, Hs = new h("", { factory: () => !0 }), qs = new h("", { factory: () => !1 }), Gs = new h(""), Yr = (() => { class e {
    static \u0275prov = P({ token: e, providedIn: "root", factory: () => new Ve });
} return e; })(), Ve = class {
    dirtyEffectCount = 0;
    queues = new Map;
    add(n) { this.enqueue(n), this.schedule(n); }
    schedule(n) { n.dirty && this.dirtyEffectCount++; }
    remove(n) { let t = n.zone, r = this.queues.get(t); r.has(n) && (r.delete(n), n.dirty && this.dirtyEffectCount--); }
    enqueue(n) { let t = n.zone; this.queues.has(t) || this.queues.set(t, new Set); let r = this.queues.get(t); r.has(n) || r.add(n); }
    flush() { for (; this.dirtyEffectCount > 0;) {
        let n = !1;
        for (let [t, r] of this.queues)
            t === null ? n ||= this.flushQueue(r) : n ||= t.run(() => this.flushQueue(r));
        n || (this.dirtyEffectCount = 0);
    } }
    flushQueue(n) { let t = !1; for (let r of n)
        r.dirty && (this.dirtyEffectCount--, t = !0, r.run()); return t; }
}, $e = class {
    constructor(n) { this[w] = n; }
    destroy() { this[w].destroy(); }
};
function dt(e, n) { let t = n?.injector ?? g(U), r = n?.manualCleanup !== !0 ? t.get(C) : null, o, i = t.get(ct, null, { optional: !0 }), s = t.get(ie); return i !== null ? (o = Qr(i.view, s, e), r instanceof te && r._lView === i.view && (r = null)) : o = Xr(e, t.get(Yr), s), o.injector = t, r !== null && (o.onDestroyFns = [r.onDestroy(() => o.destroy())]), new $e(o); }
var lt = Y(W({}, dn), { cleanupFns: void 0, zone: null, onDestroyFns: null, run() { let e = wn(!1); try {
        ln(this);
    }
    finally {
        wn(e);
    } }, cleanup() { if (!this.cleanupFns?.length)
        return; let e = m(null); try {
        for (; this.cleanupFns.length;)
            this.cleanupFns.pop()();
    }
    finally {
        this.cleanupFns = [], m(e);
    } } }), Jr = Y(W({}, lt), { consumerMarkedDirty() { this.scheduler.schedule(this), this.notifier.notify(12); }, destroy() { if (me(this), this.onDestroyFns !== null)
        for (let e of this.onDestroyFns)
            e(); this.cleanup(), this.scheduler.remove(this); } }), Kr = Y(W({}, lt), { consumerMarkedDirty() { this.view[y] |= 4096, Ye(this.view), this.notifier.notify(13); }, destroy() { if (me(this), this.onDestroyFns !== null)
        for (let e of this.onDestroyFns)
            e(); this.cleanup(), this.view[xe]?.delete(this); } });
function Qr(e, n, t) { let r = Object.create(Kr); return r.view = e, r.zone = typeof Zone < "u" ? Zone.current : null, r.notifier = n, r.userFn = t, r.fn = ft(r, t), e[xe] ??= new Set, e[xe].add(r), r.consumerMarkedDirty(r), r; }
function Xr(e, n, t) { let r = Object.create(Jr); return r.userFn = e, r.fn = ft(r, e), r.scheduler = n, r.notifier = t, r.zone = typeof Zone < "u" ? Zone.current : null, r.scheduler.add(r), r.notifier.notify(12), r; }
function ft(e, n) { return () => { n(t => (e.cleanupFns ??= []).push(t)); }; }
function ce(e) { return typeof e == "function" && e[w] !== void 0; }
function Us(e) { return ce(e) && typeof e.set == "function"; }
var gt = (() => { class e {
    internalPendingTasks = g(rt);
    scheduler = g(ie);
    errorHandler = g(st);
    destroyRef = g(C);
    add() { let t = this.internalPendingTasks.add(); return () => { this.internalPendingTasks.has(t) && (this.scheduler.notify(11), this.internalPendingTasks.remove(t)); }; }
    run(t) { let r = this.add(); try {
        t().catch(o => { this.destroyRef.destroyed || this.errorHandler(o); }).finally(r);
    }
    catch (o) {
        this.destroyRef.destroyed || this.errorHandler(o), r();
    } }
    static \u0275prov = P({ token: e, providedIn: "root", factory: () => new e });
} return e; })();
var ht = class {
    destroyed = !1;
    listeners = null;
    errorHandler = g(L, { optional: !0 });
    isEmitting = !1;
    hasNullListeners = !1;
    destroyRef = g(C);
    constructor() { this.destroyRef.onDestroy(() => { this.destroyed = !0, this.listeners = null; }); }
    subscribe(n) { if (this.destroyed)
        throw new f(953, !1); return (this.listeners ??= []).push(n), { unsubscribe: () => { let t = this.listeners ? this.listeners.indexOf(n) : -1; t > -1 && (this.isEmitting ? (this.hasNullListeners = !0, this.listeners[t] = null) : this.listeners.splice(t, 1)); } }; }
    emit(n) { if (this.destroyed) {
        console.warn(He(953, !1));
        return;
    } if (this.listeners === null)
        return; this.isEmitting = !0; let t = m(null); try {
        for (let r of this.listeners)
            try {
                r !== null && r(n);
            }
            catch (o) {
                this.errorHandler?.handleError(o);
            }
    }
    finally {
        this.hasNullListeners && (this.hasNullListeners = !1, this.listeners && zr(this.listeners)), m(t), this.isEmitting = !1;
    } }
};
function zr(e) { let n = e.length - 1; for (; n > -1;)
    e[n] === null && e.splice(n, 1), n--; }
function Qs(e) { return e.destroyRef; }
var eo = new h("");
function R(e, n) { return un(e, n?.equal); }
function v(e) { return gn(e); }
var Xe = class extends Error {
    dependency;
    constructor(n) { super("Dependency error", { cause: n.error() }), this.name = "ResourceDependencyError", this.dependency = n; }
}, le = (() => { class e extends Error {
    _brand;
    constructor(t) { super(t); }
    static IDLE = new e("IDLE");
    static LOADING = new e("LOADING");
} return e; })(), no = e => e;
function pt(e, n) { if (typeof e == "function") {
    let t = ye(e, no, n?.equal);
    return mt(t, void 0, n?.set);
}
else {
    let t = ye(e.source, e.computation, e.equal);
    return mt(t, void 0, e.set);
} }
function mt(e, n, t) { let r = e[w], o = e; if (t !== void 0) {
    let i = s => De(r, s);
    o.set = s => t(s, i), o.update = s => t(s(v(e)), i);
}
else
    o.set = i => De(r, i), o.update = i => fn(r, i); return o.asReadonly = ue.bind(e), o; }
function Xs(e) { let n = e.request, t = e.params ?? n ?? (() => null), r = io(e); return new en(t, r ? e.stream : oo(e), e.defaultValue, e.equal, e.debugName, e.injector ?? g(U), e.id, void 0, r); }
var ze = class {
    value;
    isLoading;
    constructor(n, t) { this.value = n, this.value.set = this.set.bind(this), this.value.update = this.update.bind(this), this.value.asReadonly = ue, this.isLoading = R(() => this.status() === "loading" || this.status() === "reloading", void 0); }
    isError = R(() => this.status() === "error");
    update(n) { this.set(n(v(this.value))); }
    isValueDefined = R(() => this.isError() ? !1 : this.value() !== void 0);
    _snapshot;
    get snapshot() { return this._snapshot ??= R(() => { let n = this.status(); return n === "error" ? { status: "error", error: this.error() } : { status: n, value: this.value() }; }); }
    hasValue() { return this.isValueDefined(); }
    asReadonly() { return this; }
}, en = class extends ze {
    loaderFn;
    debugName;
    transferCacheKey;
    isStreaming;
    pendingTasks;
    state;
    extRequest;
    effectRef;
    pendingController;
    resolvePendingTask = void 0;
    destroyed = !1;
    unregisterOnDestroy;
    status;
    error;
    transferState;
    equal;
    constructor(n, t, r, o, i, s, c, a, l = !1) { if (uo())
        throw co(); let D = o ? (p, T) => p === void 0 || T === void 0 ? p === T : o(p, T) : void 0; super(R(() => { let p = this.state().stream?.(); if (!p || this.state().status === "loading" && this.error())
        return r; if (!fe(p))
        throw new tn(this.error()); return p.value; }, { equal: D }), i), this.loaderFn = t, this.debugName = i, this.transferCacheKey = c, this.isStreaming = l, this.equal = D; let on = s.get(eo, void 0, { optional: !0 }) ?? { isActive: !1 }; this.transferState = typeof ngServerMode < "u" && ngServerMode ? s.get(ut, void 0, { optional: !0 }) ?? void 0 : on.getTransferState?.(s); let It = ce(n) ? n : R(() => { try {
        return de(!0), n(ao);
    }
    finally {
        de(!1);
    } }, void 0); this.extRequest = pt(() => { try {
        return de(!0), { request: It(), reload: 0 };
    }
    catch (p) {
        return Dt(p), p === le.IDLE ? { status: "idle", reload: 0 } : p === le.LOADING ? { status: "loading", reload: 0 } : { error: nn(p), reload: 0 };
    }
    finally {
        de(!1);
    } }, void 0), this.state = pt({ source: this.extRequest, computation: (p, T) => { let { request: A, error: sn } = p, V = p.status, S; if (sn)
            V = "resolved", S = O({ error: sn }, void 0);
        else if (!V)
            if (T)
                V = A === void 0 ? "idle" : "loading", A !== void 0 && T.value.extRequest.request === A && (S = T.value.stream);
            else {
                let ge = this.transferState, he = this.transferCacheKey;
                on.isActive && he && ge && A !== void 0 && ge.hasKey(he) && (S = O({ value: ge.get(he, r) }, void 0)), S || (S = a?.(p.request)), a = void 0, V = A === void 0 ? "idle" : S ? "resolved" : "loading";
            } return { extRequest: p, status: V, previousStatus: T ? v(() => yt(T.value)) : "idle", stream: S }; } }), this.effectRef = dt(this.loadEffect.bind(this), { injector: s, manualCleanup: !0 }), this.pendingTasks = s.get(gt), this.unregisterOnDestroy = s.get(C).onDestroy(() => this.destroy()), this.status = R(() => yt(this.state()), void 0), this.error = R(() => { let p = this.state().stream?.(); return p && !fe(p) ? p.error : void 0; }, void 0); }
    set(n) { if (this.destroyed)
        return; let t = v(this.error), r = v(this.state); if (!t) {
        let o = v(this.value);
        if (r.status === "local" && (this.equal ? this.equal(o, n) : o === n))
            return;
    } this.state.set({ extRequest: r.extRequest, status: "local", previousStatus: "local", stream: O({ value: n }, void 0) }), this.abortInProgressLoad(); }
    reload() { let { status: n, extRequest: t } = v(this.state); return n === "idle" || n === "loading" || t.request === void 0 ? !1 : (this.extRequest.set({ request: t.request, reload: t.reload + 1 }), !0); }
    destroy() { this.destroyed = !0, this.unregisterOnDestroy(), this.effectRef.destroy(), this.abortInProgressLoad(), this.state.set({ extRequest: { request: void 0, reload: 0 }, status: "idle", previousStatus: "idle", stream: void 0 }); }
    loadEffect() { return pe(this, null, function* () { let n = this.extRequest(), { status: t, previousStatus: r } = v(this.state); if (this.abortInProgressLoad(), n.request === void 0)
        return; if (t !== "loading")
        return; let o = this.resolvePendingTask = this.pendingTasks.add(), { signal: i } = this.pendingController = new AbortController; try {
        let s = v(() => this.loaderFn({ params: n.request, abortSignal: i, previous: { status: r } })), c = () => i.aborted || v(this.extRequest) !== n;
        if (ce(s)) {
            if (c())
                return;
            this.state.set({ extRequest: n, status: "resolved", previousStatus: "resolved", stream: s });
            let a = v(s);
            typeof ngServerMode < "u" && ngServerMode && vt(a, this.transferCacheKey, this.transferState);
        }
        else {
            let a = yield s;
            if (c())
                return;
            this.state.set({ extRequest: n, status: "resolved", previousStatus: "resolved", stream: a });
            let l = a ? v(a) : void 0;
            typeof ngServerMode < "u" && ngServerMode && vt(l, this.transferCacheKey, this.transferState);
        }
    }
    catch (s) {
        if (Dt(s), i.aborted || v(this.extRequest) !== n)
            return;
        this.state.set({ extRequest: n, status: "resolved", previousStatus: "error", stream: O({ error: nn(s) }, void 0) });
    }
    finally {
        o?.(), o = void 0, !this.isStreaming && this.pendingController?.signal === i && (this.pendingController = void 0);
    } }); }
    abortInProgressLoad() { v(() => this.pendingController?.abort(ro())), this.pendingController = void 0, this.resolvePendingTask?.(), this.resolvePendingTask = void 0; }
}, to;
function ro() { return to ??= new DOMException("The operation was aborted.", "AbortError"); }
function vt(e, n, t) { n && t && e && fe(e) && t.set(n, e.value); }
function oo(e) { return n => pe(null, null, function* () { try {
    return O({ value: yield e.loader(n) }, void 0);
}
catch (t) {
    return O({ error: nn(t) }, void 0);
} }); }
function io(e) { return !!e.stream; }
function yt(e) { switch (e.status) {
    case "loading": return e.extRequest.reload === 0 ? "loading" : "reloading";
    case "resolved": return fe(e.stream()) ? "resolved" : "error";
    default: return e.status;
} }
function fe(e) { return e.error === void 0; }
function nn(e) { return Qe(e) ? e : new rn(e); }
var tn = class extends Error {
    constructor(n) { super(n.message, { cause: n }); }
}, rn = class extends Error {
    constructor(n) { super(String(n), { cause: n }); }
};
function so(e) { switch (e.status()) {
    case "idle": throw le.IDLE;
    case "error": throw new Xe(e);
    case "loading":
    case "reloading": throw le.LOADING;
} return e.value(); }
var ao = { chain: so }, Et = !1;
function uo() { return Et; }
function de(e) { Et = e; }
function co() { return new f(992, !1); }
function Dt(e) { if (e instanceof f && e.code === 992)
    throw e; }
export { Ie as a, hn as b, vo as c, yo as d, f as e, He as f, d as g, Do as h, _t as i, Eo as j, Io as k, Cn as l, I as m, Rt as n, B as o, P as p, To as q, se as r, wo as s, pn as t, Sn as u, mn as v, h as w, No as x, xn as y, Ft as z, jt as A, kt as B, Lt as C, yn as D, Mo as E, Pt as F, bo as G, On as H, At as I, Vt as J, _o as K, $t as L, Co as M, Gt as N, Ut as O, b as P, Zt as Q, Ro as R, k as S, So as T, g as U, K as V, xo as W, Q as X, Oo as Y, Fo as Z, qe as _, jo as $, ko as aa, Lo as ba, Po as ca, Qt as da, Ao as ea, Vo as fa, Ln as ga, $o as ha, X as ia, Z as ja, Pn as ka, An as la, z as ma, Vn as na, zt as oa, er as pa, nr as qa, be as ra, _e as sa, Ho as ta, ir as ua, qn as va, G as wa, ee as xa, ur as ya, qo as za, Gn as Aa, Go as Ba, Ue as Ca, Be as Da, y as Ea, Se as Fa, Uo as Ga, fr as Ha, Bo as Ia, gr as Ja, Un as Ka, Zo as La, Bn as Ma, Wo as Na, Yo as Oa, Jo as Pa, Zn as Qa, Ko as Ra, Qo as Sa, hr as Ta, Xo as Ua, zo as Va, ei as Wa, j as Xa, ni as Ya, xe as Za, pr as _a, ti as $a, ri as ab, oi as bb, mr as cb, ii as db, si as eb, ai as fb, ui as gb, ci as hb, Wn as ib, Yn as jb, di as kb, li as lb, fi as mb, gi as nb, hi as ob, pi as pb, mi as qb, Jn as rb, vi as sb, yr as tb, yi as ub, E as vb, ne as wb, Kn as xb, Di as yb, We as zb, Ei as Ab, Ii as Bb, Ti as Cb, wi as Db, Er as Eb, Ni as Fb, Mi as Gb, bi as Hb, _i as Ib, Qn as Jb, Ci as Kb, Ri as Lb, Si as Mb, xi as Nb, Ir as Ob, Tr as Pb, Oi as Qb, Ye as Rb, wr as Sb, Nr as Tb, Tn as Ub, Mr as Vb, br as Wb, Fi as Xb, ji as Yb, ki as Zb, Li as _b, Pi as $b, Ai as ac, Vi as bc, $i as cc, Hi as dc, qi as ec, Gi as fc, Xn as gc, Ui as hc, Bi as ic, Zi as jc, _r as kc, Cr as lc, Wi as mc, Yi as nc, Ji as oc, Ki as pc, Qi as qc, Xi as rc, wn as sc, zi as tc, es as uc, ns as vc, ts as wc, rs as xc, os as yc, is as zc, ss as Ac, as as Bc, Rr as Cc, us as Dc, cs as Ec, ds as Fc, ls as Gc, fs as Hc, gs as Ic, hs as Jc, ps as Kc, ms as Lc, vs as Mc, ys as Nc, Ds as Oc, Es as Pc, Is as Qc, Ts as Rc, ws as Sc, Ns as Tc, Ms as Uc, Nn as Vc, Or as Wc, bs as Xc, U as Yc, Je as Zc, C as _c, kr as $c, Lr as ad, rt as bd, _ as cd, Pr as dd, _s as ed, Le as fd, _n as gd, L as hd, Cs as id, st as jd, Rs as kd, Ss as ld, xs as md, O as nd, ue as od, at as pd, Os as qd, Fs as rd, js as sd, ks as td, Ls as ud, Ps as vd, Br as wd, As as xd, Vs as yd, oe as zd, ut as Ad, Zr as Bd, $s as Cd, ct as Dd, ie as Ed, Hs as Fd, qs as Gd, Gs as Hd, Yr as Id, $e as Jd, dt as Kd, Qr as Ld, ce as Md, Us as Nd, gt as Od, ht as Pd, Qs as Qd, eo as Rd, R as Sd, v as Td, Xe as Ud, le as Vd, pt as Wd, Xs as Xd, en as Yd, nn as Zd, tn as _d, so as $d, uo as ae, de as be, co as ce, Dt as de };
/*! Bundled license information:

@angular/core/fesm2022/_pending_tasks-chunk.mjs:
@angular/core/fesm2022/_resource-chunk.mjs:
  (**
   * @license Angular v22.3.3
   * (c) 2010-2026 Google LLC. https://angular.dev/
   * License: MIT
   *)
*/
