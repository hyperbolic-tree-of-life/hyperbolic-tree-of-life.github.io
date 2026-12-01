var htol = (function(exports) {
	Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
	// \0rolldown/runtime.js
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
	var __exportAll = (all, no_symbols) => {
		let target = {};
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
		if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
		return target;
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
			key = keys[i];
			if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: ((k) => from[k]).bind(null, key),
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	// src/settings.ts
	var settings_exports = /* @__PURE__ */ __exportAll({
		DEFAULT_RENDERER: () => DEFAULT_RENDERER,
		VIEWS: () => VIEWS,
		alllanguages: () => alllanguages,
		applyTheme: () => applyTheme,
		chooseLanguage: () => chooseLanguage,
		chooseSplit: () => chooseSplit,
		chooseTheme: () => chooseTheme,
		chooseView: () => chooseView,
		highlightUpdate: () => highlightUpdate,
		language: () => language,
		onLanguageChange: () => onLanguageChange,
		onThemeChange: () => onThemeChange,
		phone: () => phone$1,
		renderer: () => renderer,
		split: () => split,
		theme: () => theme,
		updateLinks: () => updateLinks,
		view: () => view,
		wikipediaLanguage: () => wikipediaLanguage,
		wikipediaUrl: () => wikipediaUrl,
		withChoices: () => withChoices
	});
	var params = () => new URLSearchParams(window.location.search);
	var THEMES = ["light", "dark"];
	var VIEWS = [
		"rect",
		"ball",
		"glatzhofer",
		"band",
		"half-band"
	];
	var RENDERERS = [
		"svg",
		"webgl.filtered",
		"webgl.all"
	];
	var SPLIT_KEYS = {
		horizontal: "split",
		vertical: "splitPhone"
	};
	var splitValue = (v) => {
		const n = v === null || v === "" ? NaN : Number(v);
		return isFinite(n) && n >= 0 && n <= 100 ? String(Math.round(n * 10) / 10) : void 0;
	};
	var chosen = {};
	{
		const p = params();
		if (p.get("lang")) chosen.lang = p.get("lang");
		if (THEMES.includes(p.get("theme"))) chosen.theme = p.get("theme");
		if (VIEWS.includes(p.get("view"))) chosen.view = p.get("view");
		for (const k of Object.values(SPLIT_KEYS)) {
			const s = splitValue(p.get(k));
			if (s !== void 0) chosen[k] = s;
		}
		if (RENDERERS.includes(p.get("renderer"))) chosen.renderer = p.get("renderer");
	}
	/** The splitter position chosen by the user (the tree's share in %), undefined: the page's default. */
	function split(direction) {
		const s = chosen[SPLIT_KEYS[direction]];
		return s === void 0 ? void 0 : Number(s);
	}
	/** The user moved the splitter: keep the position in the URL and the links. */
	function chooseSplit(direction, share) {
		const s = splitValue(String(share));
		if (s === void 0) return;
		chosen[SPLIT_KEYS[direction]] = s;
		keepInUrl();
	}
	/** The view of the branch pages: the chosen one (?view=), else 'disk'. */
	function view() {
		return chosen.view || "disk";
	}
	/**
	* The user switched the view (without reloading): kept in the URL and the internal
	* links; 'disk' takes ?view= out of them.
	*/
	function chooseView(v) {
		chosen.view = v === "disk" || VIEWS.includes(v) ? v : void 0;
		keepInUrl();
	}
	/** The language: the chosen one, else the first system language in `available`, else en. */
	/** The languages of the labels (sci: the scientific names). */
	var alllanguages = [
		"sci",
		"de",
		"en",
		"es",
		"nl",
		"ro",
		"ru",
		"uk",
		"hr",
		"zh",
		"ja",
		"ko",
		"fa",
		"ar",
		"he"
	];
	function language(available) {
		if (chosen.lang && available.includes(chosen.lang)) return chosen.lang;
		return (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"]).map((l) => l.split("-")[0].toLowerCase()).find((l) => available.includes(l)) || (available.includes("en") ? "en" : available[0]);
	}
	var systemDark = () => !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
	/** The theme: the chosen one, else the system's. */
	function theme() {
		return chosen.theme || (systemDark() ? "dark" : "light");
	}
	var themeListeners = [];
	var applied = void 0;
	/** Calls f with the new theme whenever it changes (e.g. to reload the Wikipedia panel). */
	function onThemeChange(f) {
		themeListeners.push(f);
	}
	/**
	* A Wikipedia article in the mobile skin, in the theme in use (Minerva's night mode
	* by URL: ?useskin=minerva&minervanightmode=1). sci (scientific names) has no
	* Wikipedia of its own: English.
	*/
	function wikipediaUrl(lang, title) {
		return `https://${wikipediaLanguage(lang)}.m.wikipedia.org/wiki/${encodeURIComponent(String(title).replace(/ /g, "_"))}?useskin=minerva&minervanightmode=${theme() === "dark" ? 1 : 0}`;
	}
	/** The Wikipedia of a language of the app (sci: English). */
	function wikipediaLanguage(lang) {
		return !lang || lang === "sci" ? "en" : lang;
	}
	/** Uses a theme: the stylesheet (link#ldswitch), the logo. */
	function applyTheme(t = theme()) {
		const changed = applied !== void 0 && applied !== t;
		applied = t;
		const css = document.getElementById("ldswitch");
		if (css) css.setAttribute("href", `hypertree-of-life-${t}.css`);
		for (const logo of document.querySelectorAll("img#logo")) logo.src = `img/avatar-${t}.png`;
		document.documentElement.dataset.theme = t;
		if (changed) for (const f of themeListeners) f(t);
	}
	/** The user switched the theme: use it and keep it in the URL and the links. */
	function chooseTheme(t) {
		chosen.theme = t;
		applyTheme(t);
		keepInUrl();
	}
	/** The user switched the language: keep it in the URL and the links. */
	function chooseLanguage(l) {
		const changed = chosen.lang !== l;
		chosen.lang = l;
		keepInUrl();
		if (changed) for (const f of languageListeners) f(l);
	}
	var languageListeners = [];
	/** Calls f with the new language whenever the user switches it. */
	function onLanguageChange(f) {
		languageListeners.push(f);
	}
	/** An internal link with the user's choices (?lang, ?theme, ?view, ?split, ?splitPhone, ?renderer); other links unchanged. */
	function withChoices(href) {
		if (!href || !internal(href) || !chosen.lang && !chosen.theme && !chosen.view && !chosen.split && !chosen.splitPhone && !chosen.renderer) return href;
		const u = new URL(href, window.location.href);
		if (chosen.lang) u.searchParams.set("lang", chosen.lang);
		if (chosen.renderer) u.searchParams.set("renderer", chosen.renderer);
		if (chosen.theme) u.searchParams.set("theme", chosen.theme);
		if (chosen.view === "disk") u.searchParams.delete("view");
		else if (chosen.view) u.searchParams.set("view", chosen.view);
		for (const k of Object.values(SPLIT_KEYS)) if (chosen[k]) u.searchParams.set(k, chosen[k]);
		return u.origin === window.location.origin ? u.pathname + u.search + u.hash : u.toString();
	}
	var internal = (href) => {
		if (/^(mailto:|javascript:|#)/.test(href)) return false;
		try {
			return new URL(href, window.location.href).origin === window.location.origin;
		} catch (e) {
			return false;
		}
	};
	function keepInUrl() {
		const here = withChoices(window.location.pathname + window.location.search + window.location.hash);
		window.history.replaceState(window.history.state, "", here);
		updateLinks();
	}
	/** Adds the user's choices to the internal links of the page (also links added later). */
	function updateLinks(root = document) {
		for (const a of root.querySelectorAll("a[href]")) {
			const href = a.getAttribute("href");
			const kept = withChoices(href);
			if (kept !== href) a.setAttribute("href", kept);
		}
	}
	/** The phone layout is in use. */
	function phone$1() {
		const p = params().get("phone");
		if (p === "1") return true;
		if (p === "0") return false;
		return !!(window.matchMedia && window.matchMedia("only screen and (max-width: 760px)").matches);
	}
	document.documentElement.classList.toggle("phone", phone$1());
	/**
	* When the highlight is set (d3-hypertree highlight.update): 'live' (default) at once,
	* also while dragging; ?highlight=settled only when the view stands still (cheaper on
	* slow phones, for comparing).
	*/
	function highlightUpdate() {
		return params().get("highlight") === "settled" ? "settled" : "live";
	}
	/**
	* The renderer of the trees (presets.ts renderers, d3-hypertree view.renderer):
	* ?renderer=webgl.filtered the WebGL canvas for the geometric layers with the filtered
	* nodes (the default since 2026-12-01: the fastest measured), ?renderer=webgl.all with
	* the whole tree on the GPU, ?renderer=svg. Kept in the internal links like the language.
	* (Without WebGL2 d3-hypertree draws svg.)
	*/
	var DEFAULT_RENDERER = "webgl.filtered";
	function renderer() {
		return chosen.renderer || "webgl.filtered";
	}
	if (window.matchMedia) {
		const m = window.matchMedia("(prefers-color-scheme: dark)");
		const follow = () => {
			if (!chosen.theme) applyTheme();
		};
		if (m.addEventListener) m.addEventListener("change", follow);
	}
	applyTheme();
	// ../d3-hypertree/dist/d3-hypertree.mjs
	var HTML$1 = class {
		static parse(htmlstr) {
			return function() {
				if (navigator.userAgent.includes("Edge") || navigator.userAgent.includes("MSIE")) {
					var div = document.createElement("div");
					div.innerHTML = htmlstr;
					return div.firstChild;
				} else {
					var template = document.createElement("template");
					template.innerHTML = htmlstr;
					return template.content.firstElementChild;
				}
			};
		}
	};
	function clone$1(o) {
		return JSON.parse(JSON.stringify(o));
	}
	function stringhash(s) {
		let hash = 0, i, chr;
		if (!s || s.length === 0) return hash;
		for (i = 0; i < s.length; i++) {
			chr = s.charCodeAt(i);
			hash = (hash << 5) - hash + chr;
			hash |= 0;
		}
		return Math.abs(hash);
	}
	var googlePalette_ = [
		"#3366cc",
		"#dc3912",
		"#ff9900",
		"#109618",
		"#990099",
		"#0099c6",
		"#dd4477",
		"#66aa00",
		"#b82e2e",
		"#316395",
		"#994499",
		"#22aa99",
		"#aaaa11",
		"#6633cc",
		"#e67300",
		"#8b0707",
		"#651067",
		"#329262",
		"#5574a6",
		"#3b3eac"
	];
	function googlePalette(idx) {
		return googlePalette_[idx % googlePalette_.length];
	}
	function dfs(n, fpre, idx) {
		idx = idx || 0;
		if (!n) return [];
		if (fpre) fpre(n, idx);
		if (n.children) for (var i = 0; i < n.children.length; i++) dfs(n.children[i], fpre, i);
	}
	function dfsFlat(n, f) {
		if (!n) return [];
		var r = [];
		dfs(n, (n) => {
			if (!f || f(n)) r.push(n);
		});
		return r;
	}
	function dfs2({ node, abortFilter, preAction, highway, idx = 0 }) {
		if (!node) return;
		if (!abortFilter(node, idx, highway)) return;
		if (preAction) preAction(node, idx, highway);
		if (node.children) for (var i = 0; i < node.children.length; i++) {
			var h = highway;
			if (highway.length > 1) {
				if (node.children[i] == highway[1]) h = highway.slice(1);
			}
			dfs2({
				node: node.children[i],
				abortFilter,
				preAction,
				highway: h,
				idx: i
			});
		}
	}
	function clone(o) {
		return JSON.parse(JSON.stringify(o));
	}
	function sigmoid(x) {
		return .5 + .5 * Math.tanh(x * 6 - 3);
	}
	var sigmoid0 = sigmoid(0);
	var sigmoid1 = sigmoid(1);
	function sigmoid01(x) {
		return (sigmoid(x) - sigmoid0) / (sigmoid1 - sigmoid0);
	}
	function maxR(c, v) {
		var mp = CktoCp(c);
		mp.r = mp.r > v ? v : mp.r;
		return CptoCk(mp);
	}
	function setR(c, r) {
		var mp = CktoCp(c);
		mp.r = r;
		return CptoCk(mp);
	}
	function πify(α) {
		if (α < 0) return α + 2 * Math.PI;
		if (α > 2 * Math.PI) return α - 2 * Math.PI;
		return α;
	}
	function makeT(a, b) {
		return {
			P: a,
			θ: b,
			λ: null
		};
	}
	var one$1 = {
		re: 1,
		im: 0
	};
	function h2e(t, z) {
		return CdivC(CaddC(CmulC(t.θ, z), t.P), CaddC(CmulC(CmulC(Ccon(t.P), t.θ), z), one$1));
	}
	function compose(t1, t2) {
		var divisor = CaddC(CmulC(t2.θ, CmulC(t1.P, Ccon(t2.P))), one$1);
		var θ = CdivC(CaddC(CmulC(t1.θ, t2.θ), CmulC(t1.θ, CmulC(Ccon(t1.P), t2.P))), divisor);
		return {
			P: CdivC(CaddC(CmulC(t2.θ, t1.P), t2.P), divisor),
			θ: setR(θ, 1),
			λ: null
		};
	}
	function shift(h, s, e) {
		var p = h2e(h, {
			re: 0,
			im: 0
		});
		var a = h2e(makeT(Cneg(p), one$1), s);
		var esuba = CsubC(e, a);
		var aec = Ccon(CmulC(a, e));
		var divisor = 1 - Math.pow(CktoCp(CmulC(a, e)).r, 2);
		var b = {
			re: CmulC(esuba, CaddC(one$1, aec)).re / divisor,
			im: CmulC(esuba, CsubC(one$1, aec)).im / divisor
		};
		return compose(makeT(Cneg(p), one$1), makeT(b, one$1));
	}
	/**
	* The center of the circle through a and b on which the origin has the power p
	* (|c|² − r² = p): p = 1 (the default) the circle orthogonal to the unit circle, the
	* hyperbolic geodesic; p = −1 the circle through two opposite points of it (a great
	* circle of the sphere, stereographically; projection/bend.ts).
	*/
	function arcCenter(a, b, p = 1) {
		var d = a.re * b.im - b.re * a.im;
		var br = CktoCp(b).r;
		var ar = CktoCp(a).r;
		return {
			c: CmulC({
				re: 0,
				im: 1
			}, CdivR(CsubC(CmulR(a, p + br * br), CmulR(b, p + ar * ar)), 2 * d)),
			d
		};
	}
	function lengthDilledation(p) {
		var r = Math.sqrt(p.re * p.re + p.im * p.im);
		return Math.sin(Math.acos(r > 1 ? 1 : r));
	}
	var CktoCp = (k) => ({
		θ: Math.atan2(k.im, k.re),
		r: Math.sqrt(k.re * k.re + k.im * k.im)
	});
	var CptoCk = (p) => ({
		re: p.r * Math.cos(p.θ),
		im: p.r * Math.sin(p.θ)
	});
	var CkassignCk = (a, b) => {
		a.re = b.re;
		a.im = b.im;
		return a;
	};
	var Ckneg = (p) => ({
		re: -p.re,
		im: -p.im
	});
	var Ckcon = (p) => ({
		re: p.re,
		im: -p.im
	});
	var CkaddC = (a, b) => ({
		re: a.re + b.re,
		im: a.im + b.im
	});
	var CksubCk = (a, b) => ({
		re: a.re - b.re,
		im: a.im - b.im
	});
	var CkmulR = (p, s) => ({
		re: p.re * s,
		im: p.im * s
	});
	var CkmulCk = (a, b) => ({
		re: a.re * b.re - a.im * b.im,
		im: a.im * b.re + a.re * b.im
	});
	var CkdivR = (p, s) => ({
		re: p.re / s,
		im: p.im / s
	});
	var CkdivCk = (a, b) => CkdivCkImpl2(a, b);
	var CassignC = CkassignCk;
	var Cneg = Ckneg;
	var Ccon = Ckcon;
	var CaddC = CkaddC;
	var CsubC = CksubCk;
	var CmulR = CkmulR;
	var CmulC = CkmulCk;
	var CdivC = CkdivCk;
	var CdivR = CkdivR;
	var ArrtoC = (p) => ({
		re: p[0],
		im: p[1]
	});
	function CkdivCkImpl2(a, b) {
		var ap = CktoCp(a);
		var bp = CktoCp(b);
		return {
			re: ap.r / bp.r * Math.cos(ap.θ - bp.θ),
			im: ap.r / bp.r * Math.sin(ap.θ - bp.θ)
		};
	}
	var TransformationCache = class {
		constructor() {
			this.cells = [];
		}
	};
	var typedFamilies = {};
	function registerTypedFamily(path, family) {
		typedFamilies[path] = family;
	}
	/** The key of a type's namespace in inactive: only named types keep members. */
	var typeKey = (type) => typeof type === "string" ? type : null;
	/** The members a type declares (its own, without the base). */
	function membersOf(family, type) {
		const k = typeKey(type);
		const d = k !== null ? family.types()[k] : void 0;
		return d ? Object.keys(d) : [];
	}
	var HyperbolicTransformation = class {
		constructor(tp) {
			this.cache = new TransformationCache();
			this.transformPoint = (p) => h2e(this.state, p);
			this.transformDist = (p) => lengthDilledation(p);
			this.onDragλ = (l) => this.state.λ = l;
			this.state = tp;
		}
	};
	var transformationTypes = { hyperbolic: HyperbolicTransformation };
	/** The transformation of navigation.transformation's type, starting at start. */
	function createTransformation(type, start) {
		if (typeof type === "function") return type(start);
		return new (transformationTypes[type] || HyperbolicTransformation)(start);
	}
	registerTypedFamily("navigation.transformation", {
		base: [],
		types: () => Object.fromEntries(Object.keys(transformationTypes).map((k) => [k, {}])),
		isTypeValue: (v) => typeof v === "string" || typeof v === "function"
	});
	function overview$1(root, layout, orientation, λstart, λbounds, o = {}) {
		const count = o.nodes || 300, fill = o.fill || .95, rounds = o.rounds || 6;
		const inner = [];
		root.each((n) => {
			if (n.children && n.children.length) inner.push(n);
		});
		inner.sort((a, b) => b.precalc.layoutWeight - a.precalc.layoutWeight);
		const S = inner.slice(0, count);
		if (!S.length) return {
			P: {
				re: 0,
				im: 0
			},
			λ: λstart
		};
		const keep = /* @__PURE__ */ new Set();
		for (const n of S) for (let a = n; a && !keep.has(a); a = a.parent) keep.add(a);
		const hidden = inner.filter((n) => !keep.has(n)).map((n) => [n, n.children]);
		for (const [n] of hidden) n.children = void 0;
		try {
			return search();
		} finally {
			for (const [n, c] of hidden) n.children = c;
		}
		function search() {
			const down = {
				re: -Math.cos(orientation),
				im: -Math.sin(orientation)
			};
			const positions = (λ) => {
				layout(root, λ);
				return S.map((n) => ({
					re: n.layout.z.re,
					im: n.layout.z.im
				}));
			};
			const moved = (z, P) => h2e(makeT(P, one$1), z);
			const quantile = (a, f) => {
				const s = a.slice().sort((x, y) => x - y);
				return s[Math.floor(f * (s.length - 1))];
			};
			const MAX_R = .97;
			const along = (p) => ({
				re: down.re * p,
				im: down.im * p
			});
			const center = (zs, _P) => {
				let lo = 0, hi = MAX_R;
				for (let i = 0; i < 30; i++) {
					const p = (lo + hi) / 2;
					let c = 0;
					for (const z of zs) {
						const w = moved(z, along(p));
						c += w.re * down.re + w.im * down.im;
					}
					if (c < 0) lo = p;
					else hi = p;
				}
				return along((lo + hi) / 2);
			};
			const fit = (P) => {
				let lo = λbounds[0], hi = λbounds[1];
				for (let i = 0; i < 25; i++) {
					const λ = Math.sqrt(lo * hi);
					if (quantile(positions(λ).map((z) => {
						const w = moved(z, P);
						return Math.hypot(w.re, w.im);
					}), fill) < fill) lo = λ;
					else hi = λ;
				}
				return Math.sqrt(lo * hi);
			};
			let λ = Math.min(λbounds[1], Math.max(λbounds[0], λstart));
			let P = {
				re: down.re * .5,
				im: down.im * .5
			};
			for (let i = 0; i < rounds; i++) {
				const P2 = center(positions(λ), P);
				const λ2 = fit(P2);
				const settled = Math.hypot(P2.re - P.re, P2.im - P.im) < .001 && Math.abs(λ2 - λ) < 1e-4;
				P = P2;
				λ = λ2;
				if (settled) break;
			}
			return {
				P,
				λ
			};
		}
	}
	function ascending$1(a, b) {
		return a == null || b == null ? NaN : a < b ? -1 : a > b ? 1 : a >= b ? 0 : NaN;
	}
	function descending(a, b) {
		return a == null || b == null ? NaN : b < a ? -1 : b > a ? 1 : b >= a ? 0 : NaN;
	}
	function bisector(f) {
		let compare1, compare2, delta;
		if (f.length !== 2) {
			compare1 = ascending$1;
			compare2 = (d, x) => ascending$1(f(d), x);
			delta = (d, x) => f(d) - x;
		} else {
			compare1 = f === ascending$1 || f === descending ? f : zero$1;
			compare2 = f;
			delta = f;
		}
		function left(a, x, lo = 0, hi = a.length) {
			if (lo < hi) {
				if (compare1(x, x) !== 0) return hi;
				do {
					const mid = lo + hi >>> 1;
					if (compare2(a[mid], x) < 0) lo = mid + 1;
					else hi = mid;
				} while (lo < hi);
			}
			return lo;
		}
		function right(a, x, lo = 0, hi = a.length) {
			if (lo < hi) {
				if (compare1(x, x) !== 0) return hi;
				do {
					const mid = lo + hi >>> 1;
					if (compare2(a[mid], x) <= 0) lo = mid + 1;
					else hi = mid;
				} while (lo < hi);
			}
			return lo;
		}
		function center(a, x, lo = 0, hi = a.length) {
			const i = left(a, x, lo, hi - 1);
			return i > lo && delta(a[i - 1], x) > -delta(a[i], x) ? i - 1 : i;
		}
		return {
			left,
			center,
			right
		};
	}
	function zero$1() {
		return 0;
	}
	function number$2(x) {
		return x === null ? NaN : +x;
	}
	var ascendingBisect = bisector(ascending$1);
	var bisectRight = ascendingBisect.right;
	ascendingBisect.left;
	bisector(number$2).center;
	function extent(values, valueof) {
		let min;
		let max;
		if (valueof === void 0) {
			for (const value of values) if (value != null) {
				if (min === void 0) {
					if (value >= value) min = max = value;
				} else {
					if (min > value) min = value;
					if (max < value) max = value;
				}
			}
		} else {
			let index = -1;
			for (let value of values) if ((value = valueof(value, ++index, values)) != null) {
				if (min === void 0) {
					if (value >= value) min = max = value;
				} else {
					if (min > value) min = value;
					if (max < value) max = value;
				}
			}
		}
		return [min, max];
	}
	Array.prototype.slice;
	var e10 = Math.sqrt(50);
	var e5 = Math.sqrt(10);
	var e2 = Math.sqrt(2);
	function tickSpec(start, stop, count) {
		const step = (stop - start) / Math.max(0, count), power = Math.floor(Math.log10(step)), error = step / Math.pow(10, power), factor = error >= e10 ? 10 : error >= e5 ? 5 : error >= e2 ? 2 : 1;
		let i1, i2, inc;
		if (power < 0) {
			inc = Math.pow(10, -power) / factor;
			i1 = Math.round(start * inc);
			i2 = Math.round(stop * inc);
			if (i1 / inc < start) ++i1;
			if (i2 / inc > stop) --i2;
			inc = -inc;
		} else {
			inc = Math.pow(10, power) * factor;
			i1 = Math.round(start / inc);
			i2 = Math.round(stop / inc);
			if (i1 * inc < start) ++i1;
			if (i2 * inc > stop) --i2;
		}
		if (i2 < i1 && .5 <= count && count < 2) return tickSpec(start, stop, count * 2);
		return [
			i1,
			i2,
			inc
		];
	}
	function ticks(start, stop, count) {
		stop = +stop, start = +start, count = +count;
		if (!(count > 0)) return [];
		if (start === stop) return [start];
		const reverse = stop < start, [i1, i2, inc] = reverse ? tickSpec(stop, start, count) : tickSpec(start, stop, count);
		if (!(i2 >= i1)) return [];
		const n = i2 - i1 + 1, ticks = new Array(n);
		if (reverse) {
			if (inc < 0) for (let i = 0; i < n; ++i) ticks[i] = (i2 - i) / -inc;
			else for (let i = 0; i < n; ++i) ticks[i] = (i2 - i) * inc;
		} else if (inc < 0) for (let i = 0; i < n; ++i) ticks[i] = (i1 + i) / -inc;
		else for (let i = 0; i < n; ++i) ticks[i] = (i1 + i) * inc;
		return ticks;
	}
	function tickIncrement(start, stop, count) {
		stop = +stop, start = +start, count = +count;
		return tickSpec(start, stop, count)[2];
	}
	function tickStep(start, stop, count) {
		stop = +stop, start = +start, count = +count;
		const reverse = stop < start, inc = reverse ? tickIncrement(stop, start, count) : tickIncrement(start, stop, count);
		return (reverse ? -1 : 1) * (inc < 0 ? 1 / -inc : inc);
	}
	var xhtml$1 = "http://www.w3.org/1999/xhtml";
	var namespaces$1 = {
		svg: "http://www.w3.org/2000/svg",
		xhtml: xhtml$1,
		xlink: "http://www.w3.org/1999/xlink",
		xml: "http://www.w3.org/XML/1998/namespace",
		xmlns: "http://www.w3.org/2000/xmlns/"
	};
	function namespace$1(name) {
		var prefix = name += "", i = prefix.indexOf(":");
		if (i >= 0 && (prefix = name.slice(0, i)) !== "xmlns") name = name.slice(i + 1);
		return namespaces$1.hasOwnProperty(prefix) ? {
			space: namespaces$1[prefix],
			local: name
		} : name;
	}
	function creatorInherit$1(name) {
		return function() {
			var document = this.ownerDocument, uri = this.namespaceURI;
			return uri === xhtml$1 && document.documentElement.namespaceURI === xhtml$1 ? document.createElement(name) : document.createElementNS(uri, name);
		};
	}
	function creatorFixed$1(fullname) {
		return function() {
			return this.ownerDocument.createElementNS(fullname.space, fullname.local);
		};
	}
	function creator$1(name) {
		var fullname = namespace$1(name);
		return (fullname.local ? creatorFixed$1 : creatorInherit$1)(fullname);
	}
	function none$1() {}
	function selector$1(selector) {
		return selector == null ? none$1 : function() {
			return this.querySelector(selector);
		};
	}
	function selection_select$1(select) {
		if (typeof select !== "function") select = selector$1(select);
		for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) for (var group = groups[j], n = group.length, subgroup = subgroups[j] = new Array(n), node, subnode, i = 0; i < n; ++i) if ((node = group[i]) && (subnode = select.call(node, node.__data__, i, group))) {
			if ("__data__" in node) subnode.__data__ = node.__data__;
			subgroup[i] = subnode;
		}
		return new Selection$1(subgroups, this._parents);
	}
	function array$1(x) {
		return x == null ? [] : Array.isArray(x) ? x : Array.from(x);
	}
	function empty$1() {
		return [];
	}
	function selectorAll$1(selector) {
		return selector == null ? empty$1 : function() {
			return this.querySelectorAll(selector);
		};
	}
	function arrayAll$1(select) {
		return function() {
			return array$1(select.apply(this, arguments));
		};
	}
	function selection_selectAll$1(select) {
		if (typeof select === "function") select = arrayAll$1(select);
		else select = selectorAll$1(select);
		for (var groups = this._groups, m = groups.length, subgroups = [], parents = [], j = 0; j < m; ++j) for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) if (node = group[i]) {
			subgroups.push(select.call(node, node.__data__, i, group));
			parents.push(node);
		}
		return new Selection$1(subgroups, parents);
	}
	function matcher$1(selector) {
		return function() {
			return this.matches(selector);
		};
	}
	function childMatcher$1(selector) {
		return function(node) {
			return node.matches(selector);
		};
	}
	var find$1 = Array.prototype.find;
	function childFind$1(match) {
		return function() {
			return find$1.call(this.children, match);
		};
	}
	function childFirst$1() {
		return this.firstElementChild;
	}
	function selection_selectChild$1(match) {
		return this.select(match == null ? childFirst$1 : childFind$1(typeof match === "function" ? match : childMatcher$1(match)));
	}
	var filter$1 = Array.prototype.filter;
	function children$1() {
		return Array.from(this.children);
	}
	function childrenFilter$1(match) {
		return function() {
			return filter$1.call(this.children, match);
		};
	}
	function selection_selectChildren$1(match) {
		return this.selectAll(match == null ? children$1 : childrenFilter$1(typeof match === "function" ? match : childMatcher$1(match)));
	}
	function selection_filter$1(match) {
		if (typeof match !== "function") match = matcher$1(match);
		for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) for (var group = groups[j], n = group.length, subgroup = subgroups[j] = [], node, i = 0; i < n; ++i) if ((node = group[i]) && match.call(node, node.__data__, i, group)) subgroup.push(node);
		return new Selection$1(subgroups, this._parents);
	}
	function sparse$1(update) {
		return new Array(update.length);
	}
	function selection_enter$1() {
		return new Selection$1(this._enter || this._groups.map(sparse$1), this._parents);
	}
	function EnterNode$1(parent, datum) {
		this.ownerDocument = parent.ownerDocument;
		this.namespaceURI = parent.namespaceURI;
		this._next = null;
		this._parent = parent;
		this.__data__ = datum;
	}
	EnterNode$1.prototype = {
		constructor: EnterNode$1,
		appendChild: function(child) {
			return this._parent.insertBefore(child, this._next);
		},
		insertBefore: function(child, next) {
			return this._parent.insertBefore(child, next);
		},
		querySelector: function(selector) {
			return this._parent.querySelector(selector);
		},
		querySelectorAll: function(selector) {
			return this._parent.querySelectorAll(selector);
		}
	};
	function constant$2(x) {
		return function() {
			return x;
		};
	}
	function bindIndex$1(parent, group, enter, update, exit, data) {
		var i = 0, node, groupLength = group.length, dataLength = data.length;
		for (; i < dataLength; ++i) if (node = group[i]) {
			node.__data__ = data[i];
			update[i] = node;
		} else enter[i] = new EnterNode$1(parent, data[i]);
		for (; i < groupLength; ++i) if (node = group[i]) exit[i] = node;
	}
	function bindKey$1(parent, group, enter, update, exit, data, key) {
		var i, node, nodeByKeyValue = /* @__PURE__ */ new Map(), groupLength = group.length, dataLength = data.length, keyValues = new Array(groupLength), keyValue;
		for (i = 0; i < groupLength; ++i) if (node = group[i]) {
			keyValues[i] = keyValue = key.call(node, node.__data__, i, group) + "";
			if (nodeByKeyValue.has(keyValue)) exit[i] = node;
			else nodeByKeyValue.set(keyValue, node);
		}
		for (i = 0; i < dataLength; ++i) {
			keyValue = key.call(parent, data[i], i, data) + "";
			if (node = nodeByKeyValue.get(keyValue)) {
				update[i] = node;
				node.__data__ = data[i];
				nodeByKeyValue.delete(keyValue);
			} else enter[i] = new EnterNode$1(parent, data[i]);
		}
		for (i = 0; i < groupLength; ++i) if ((node = group[i]) && nodeByKeyValue.get(keyValues[i]) === node) exit[i] = node;
	}
	function datum$1(node) {
		return node.__data__;
	}
	function selection_data$1(value, key) {
		if (!arguments.length) return Array.from(this, datum$1);
		var bind = key ? bindKey$1 : bindIndex$1, parents = this._parents, groups = this._groups;
		if (typeof value !== "function") value = constant$2(value);
		for (var m = groups.length, update = new Array(m), enter = new Array(m), exit = new Array(m), j = 0; j < m; ++j) {
			var parent = parents[j], group = groups[j], groupLength = group.length, data = arraylike$1(value.call(parent, parent && parent.__data__, j, parents)), dataLength = data.length, enterGroup = enter[j] = new Array(dataLength), updateGroup = update[j] = new Array(dataLength);
			bind(parent, group, enterGroup, updateGroup, exit[j] = new Array(groupLength), data, key);
			for (var i0 = 0, i1 = 0, previous, next; i0 < dataLength; ++i0) if (previous = enterGroup[i0]) {
				if (i0 >= i1) i1 = i0 + 1;
				while (!(next = updateGroup[i1]) && ++i1 < dataLength);
				previous._next = next || null;
			}
		}
		update = new Selection$1(update, parents);
		update._enter = enter;
		update._exit = exit;
		return update;
	}
	function arraylike$1(data) {
		return typeof data === "object" && "length" in data ? data : Array.from(data);
	}
	function selection_exit$1() {
		return new Selection$1(this._exit || this._groups.map(sparse$1), this._parents);
	}
	function selection_join$1(onenter, onupdate, onexit) {
		var enter = this.enter(), update = this, exit = this.exit();
		if (typeof onenter === "function") {
			enter = onenter(enter);
			if (enter) enter = enter.selection();
		} else enter = enter.append(onenter + "");
		if (onupdate != null) {
			update = onupdate(update);
			if (update) update = update.selection();
		}
		if (onexit == null) exit.remove();
		else onexit(exit);
		return enter && update ? enter.merge(update).order() : update;
	}
	function selection_merge$1(context) {
		var selection = context.selection ? context.selection() : context;
		for (var groups0 = this._groups, groups1 = selection._groups, m0 = groups0.length, m1 = groups1.length, m = Math.min(m0, m1), merges = new Array(m0), j = 0; j < m; ++j) for (var group0 = groups0[j], group1 = groups1[j], n = group0.length, merge = merges[j] = new Array(n), node, i = 0; i < n; ++i) if (node = group0[i] || group1[i]) merge[i] = node;
		for (; j < m0; ++j) merges[j] = groups0[j];
		return new Selection$1(merges, this._parents);
	}
	function selection_order$1() {
		for (var groups = this._groups, j = -1, m = groups.length; ++j < m;) for (var group = groups[j], i = group.length - 1, next = group[i], node; --i >= 0;) if (node = group[i]) {
			if (next && node.compareDocumentPosition(next) ^ 4) next.parentNode.insertBefore(node, next);
			next = node;
		}
		return this;
	}
	function selection_sort$1(compare) {
		if (!compare) compare = ascending$2;
		function compareNode(a, b) {
			return a && b ? compare(a.__data__, b.__data__) : !a - !b;
		}
		for (var groups = this._groups, m = groups.length, sortgroups = new Array(m), j = 0; j < m; ++j) {
			for (var group = groups[j], n = group.length, sortgroup = sortgroups[j] = new Array(n), node, i = 0; i < n; ++i) if (node = group[i]) sortgroup[i] = node;
			sortgroup.sort(compareNode);
		}
		return new Selection$1(sortgroups, this._parents).order();
	}
	function ascending$2(a, b) {
		return a < b ? -1 : a > b ? 1 : a >= b ? 0 : NaN;
	}
	function selection_call$1() {
		var callback = arguments[0];
		arguments[0] = this;
		callback.apply(null, arguments);
		return this;
	}
	function selection_nodes$1() {
		return Array.from(this);
	}
	function selection_node$1() {
		for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) for (var group = groups[j], i = 0, n = group.length; i < n; ++i) {
			var node = group[i];
			if (node) return node;
		}
		return null;
	}
	function selection_size$1() {
		let size = 0;
		for (const node of this) ++size;
		return size;
	}
	function selection_empty$1() {
		return !this.node();
	}
	function selection_each$1(callback) {
		for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) if (node = group[i]) callback.call(node, node.__data__, i, group);
		return this;
	}
	function attrRemove$1(name) {
		return function() {
			this.removeAttribute(name);
		};
	}
	function attrRemoveNS$1(fullname) {
		return function() {
			this.removeAttributeNS(fullname.space, fullname.local);
		};
	}
	function attrConstant$1(name, value) {
		return function() {
			this.setAttribute(name, value);
		};
	}
	function attrConstantNS$1(fullname, value) {
		return function() {
			this.setAttributeNS(fullname.space, fullname.local, value);
		};
	}
	function attrFunction$1(name, value) {
		return function() {
			var v = value.apply(this, arguments);
			if (v == null) this.removeAttribute(name);
			else this.setAttribute(name, v);
		};
	}
	function attrFunctionNS$1(fullname, value) {
		return function() {
			var v = value.apply(this, arguments);
			if (v == null) this.removeAttributeNS(fullname.space, fullname.local);
			else this.setAttributeNS(fullname.space, fullname.local, v);
		};
	}
	function selection_attr$1(name, value) {
		var fullname = namespace$1(name);
		if (arguments.length < 2) {
			var node = this.node();
			return fullname.local ? node.getAttributeNS(fullname.space, fullname.local) : node.getAttribute(fullname);
		}
		return this.each((value == null ? fullname.local ? attrRemoveNS$1 : attrRemove$1 : typeof value === "function" ? fullname.local ? attrFunctionNS$1 : attrFunction$1 : fullname.local ? attrConstantNS$1 : attrConstant$1)(fullname, value));
	}
	function defaultView$1(node) {
		return node.ownerDocument && node.ownerDocument.defaultView || node.document && node || node.defaultView;
	}
	function styleRemove$1(name) {
		return function() {
			this.style.removeProperty(name);
		};
	}
	function styleConstant$1(name, value, priority) {
		return function() {
			this.style.setProperty(name, value, priority);
		};
	}
	function styleFunction$1(name, value, priority) {
		return function() {
			var v = value.apply(this, arguments);
			if (v == null) this.style.removeProperty(name);
			else this.style.setProperty(name, v, priority);
		};
	}
	function selection_style$1(name, value, priority) {
		return arguments.length > 1 ? this.each((value == null ? styleRemove$1 : typeof value === "function" ? styleFunction$1 : styleConstant$1)(name, value, priority == null ? "" : priority)) : styleValue$1(this.node(), name);
	}
	function styleValue$1(node, name) {
		return node.style.getPropertyValue(name) || defaultView$1(node).getComputedStyle(node, null).getPropertyValue(name);
	}
	function propertyRemove$1(name) {
		return function() {
			delete this[name];
		};
	}
	function propertyConstant$1(name, value) {
		return function() {
			this[name] = value;
		};
	}
	function propertyFunction$1(name, value) {
		return function() {
			var v = value.apply(this, arguments);
			if (v == null) delete this[name];
			else this[name] = v;
		};
	}
	function selection_property$1(name, value) {
		return arguments.length > 1 ? this.each((value == null ? propertyRemove$1 : typeof value === "function" ? propertyFunction$1 : propertyConstant$1)(name, value)) : this.node()[name];
	}
	function classArray$1(string) {
		return string.trim().split(/^|\s+/);
	}
	function classList$1(node) {
		return node.classList || new ClassList$1(node);
	}
	function ClassList$1(node) {
		this._node = node;
		this._names = classArray$1(node.getAttribute("class") || "");
	}
	ClassList$1.prototype = {
		add: function(name) {
			if (this._names.indexOf(name) < 0) {
				this._names.push(name);
				this._node.setAttribute("class", this._names.join(" "));
			}
		},
		remove: function(name) {
			var i = this._names.indexOf(name);
			if (i >= 0) {
				this._names.splice(i, 1);
				this._node.setAttribute("class", this._names.join(" "));
			}
		},
		contains: function(name) {
			return this._names.indexOf(name) >= 0;
		}
	};
	function classedAdd$1(node, names) {
		var list = classList$1(node), i = -1, n = names.length;
		while (++i < n) list.add(names[i]);
	}
	function classedRemove$1(node, names) {
		var list = classList$1(node), i = -1, n = names.length;
		while (++i < n) list.remove(names[i]);
	}
	function classedTrue$1(names) {
		return function() {
			classedAdd$1(this, names);
		};
	}
	function classedFalse$1(names) {
		return function() {
			classedRemove$1(this, names);
		};
	}
	function classedFunction$1(names, value) {
		return function() {
			(value.apply(this, arguments) ? classedAdd$1 : classedRemove$1)(this, names);
		};
	}
	function selection_classed$1(name, value) {
		var names = classArray$1(name + "");
		if (arguments.length < 2) {
			var list = classList$1(this.node()), i = -1, n = names.length;
			while (++i < n) if (!list.contains(names[i])) return false;
			return true;
		}
		return this.each((typeof value === "function" ? classedFunction$1 : value ? classedTrue$1 : classedFalse$1)(names, value));
	}
	function textRemove$1() {
		this.textContent = "";
	}
	function textConstant$1(value) {
		return function() {
			this.textContent = value;
		};
	}
	function textFunction$1(value) {
		return function() {
			var v = value.apply(this, arguments);
			this.textContent = v == null ? "" : v;
		};
	}
	function selection_text$1(value) {
		return arguments.length ? this.each(value == null ? textRemove$1 : (typeof value === "function" ? textFunction$1 : textConstant$1)(value)) : this.node().textContent;
	}
	function htmlRemove$1() {
		this.innerHTML = "";
	}
	function htmlConstant$1(value) {
		return function() {
			this.innerHTML = value;
		};
	}
	function htmlFunction$1(value) {
		return function() {
			var v = value.apply(this, arguments);
			this.innerHTML = v == null ? "" : v;
		};
	}
	function selection_html$1(value) {
		return arguments.length ? this.each(value == null ? htmlRemove$1 : (typeof value === "function" ? htmlFunction$1 : htmlConstant$1)(value)) : this.node().innerHTML;
	}
	function raise$1() {
		if (this.nextSibling) this.parentNode.appendChild(this);
	}
	function selection_raise$1() {
		return this.each(raise$1);
	}
	function lower$1() {
		if (this.previousSibling) this.parentNode.insertBefore(this, this.parentNode.firstChild);
	}
	function selection_lower$1() {
		return this.each(lower$1);
	}
	function selection_append$1(name) {
		var create = typeof name === "function" ? name : creator$1(name);
		return this.select(function() {
			return this.appendChild(create.apply(this, arguments));
		});
	}
	function constantNull$1() {
		return null;
	}
	function selection_insert$1(name, before) {
		var create = typeof name === "function" ? name : creator$1(name), select = before == null ? constantNull$1 : typeof before === "function" ? before : selector$1(before);
		return this.select(function() {
			return this.insertBefore(create.apply(this, arguments), select.apply(this, arguments) || null);
		});
	}
	function remove$1() {
		var parent = this.parentNode;
		if (parent) parent.removeChild(this);
	}
	function selection_remove$1() {
		return this.each(remove$1);
	}
	function selection_cloneShallow$1() {
		var clone = this.cloneNode(false), parent = this.parentNode;
		return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
	}
	function selection_cloneDeep$1() {
		var clone = this.cloneNode(true), parent = this.parentNode;
		return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
	}
	function selection_clone$1(deep) {
		return this.select(deep ? selection_cloneDeep$1 : selection_cloneShallow$1);
	}
	function selection_datum$1(value) {
		return arguments.length ? this.property("__data__", value) : this.node().__data__;
	}
	function contextListener$1(listener) {
		return function(event) {
			listener.call(this, event, this.__data__);
		};
	}
	function parseTypenames$1(typenames) {
		return typenames.trim().split(/^|\s+/).map(function(t) {
			var name = "", i = t.indexOf(".");
			if (i >= 0) name = t.slice(i + 1), t = t.slice(0, i);
			return {
				type: t,
				name
			};
		});
	}
	function onRemove$1(typename) {
		return function() {
			var on = this.__on;
			if (!on) return;
			for (var j = 0, i = -1, m = on.length, o; j < m; ++j) if (o = on[j], (!typename.type || o.type === typename.type) && o.name === typename.name) this.removeEventListener(o.type, o.listener, o.options);
			else on[++i] = o;
			if (++i) on.length = i;
			else delete this.__on;
		};
	}
	function onAdd$1(typename, value, options) {
		return function() {
			var on = this.__on, o, listener = contextListener$1(value);
			if (on) {
				for (var j = 0, m = on.length; j < m; ++j) if ((o = on[j]).type === typename.type && o.name === typename.name) {
					this.removeEventListener(o.type, o.listener, o.options);
					this.addEventListener(o.type, o.listener = listener, o.options = options);
					o.value = value;
					return;
				}
			}
			this.addEventListener(typename.type, listener, options);
			o = {
				type: typename.type,
				name: typename.name,
				value,
				listener,
				options
			};
			if (!on) this.__on = [o];
			else on.push(o);
		};
	}
	function selection_on$1(typename, value, options) {
		var typenames = parseTypenames$1(typename + ""), i, n = typenames.length, t;
		if (arguments.length < 2) {
			var on = this.node().__on;
			if (on) {
				for (var j = 0, m = on.length, o; j < m; ++j) for (i = 0, o = on[j]; i < n; ++i) if ((t = typenames[i]).type === o.type && t.name === o.name) return o.value;
			}
			return;
		}
		on = value ? onAdd$1 : onRemove$1;
		for (i = 0; i < n; ++i) this.each(on(typenames[i], value, options));
		return this;
	}
	function dispatchEvent$1(node, type, params) {
		var window = defaultView$1(node), event = window.CustomEvent;
		if (typeof event === "function") event = new event(type, params);
		else {
			event = window.document.createEvent("Event");
			if (params) event.initEvent(type, params.bubbles, params.cancelable), event.detail = params.detail;
			else event.initEvent(type, false, false);
		}
		node.dispatchEvent(event);
	}
	function dispatchConstant$1(type, params) {
		return function() {
			return dispatchEvent$1(this, type, params);
		};
	}
	function dispatchFunction$1(type, params) {
		return function() {
			return dispatchEvent$1(this, type, params.apply(this, arguments));
		};
	}
	function selection_dispatch$1(type, params) {
		return this.each((typeof params === "function" ? dispatchFunction$1 : dispatchConstant$1)(type, params));
	}
	function* selection_iterator$1() {
		for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) if (node = group[i]) yield node;
	}
	var root$1 = [null];
	function Selection$1(groups, parents) {
		this._groups = groups;
		this._parents = parents;
	}
	function selection$1() {
		return new Selection$1([[document.documentElement]], root$1);
	}
	function selection_selection$1() {
		return this;
	}
	Selection$1.prototype = selection$1.prototype = {
		constructor: Selection$1,
		select: selection_select$1,
		selectAll: selection_selectAll$1,
		selectChild: selection_selectChild$1,
		selectChildren: selection_selectChildren$1,
		filter: selection_filter$1,
		data: selection_data$1,
		enter: selection_enter$1,
		exit: selection_exit$1,
		join: selection_join$1,
		merge: selection_merge$1,
		selection: selection_selection$1,
		order: selection_order$1,
		sort: selection_sort$1,
		call: selection_call$1,
		nodes: selection_nodes$1,
		node: selection_node$1,
		size: selection_size$1,
		empty: selection_empty$1,
		each: selection_each$1,
		attr: selection_attr$1,
		style: selection_style$1,
		property: selection_property$1,
		classed: selection_classed$1,
		text: selection_text$1,
		html: selection_html$1,
		raise: selection_raise$1,
		lower: selection_lower$1,
		append: selection_append$1,
		insert: selection_insert$1,
		remove: selection_remove$1,
		clone: selection_clone$1,
		datum: selection_datum$1,
		on: selection_on$1,
		dispatch: selection_dispatch$1,
		[Symbol.iterator]: selection_iterator$1
	};
	function select$1(selector) {
		return typeof selector === "string" ? new Selection$1([[document.querySelector(selector)]], [document.documentElement]) : new Selection$1([[selector]], root$1);
	}
	var nextId$1 = 0;
	function local$2() {
		return new Local$1();
	}
	function Local$1() {
		this._ = "@" + (++nextId$1).toString(36);
	}
	Local$1.prototype = local$2.prototype = {
		constructor: Local$1,
		get: function(node) {
			var id = this._;
			while (!(id in node)) if (!(node = node.parentNode)) return;
			return node[id];
		},
		set: function(node, value) {
			return node[this._] = value;
		},
		remove: function(node) {
			return this._ in node && delete node[this._];
		},
		toString: function() {
			return this._;
		}
	};
	function sourceEvent(event) {
		let sourceEvent;
		while (sourceEvent = event.sourceEvent) event = sourceEvent;
		return event;
	}
	function pointer(event, node) {
		event = sourceEvent(event);
		if (node === void 0) node = event.currentTarget;
		if (node) {
			var svg = node.ownerSVGElement || node;
			if (svg.createSVGPoint) {
				var point = svg.createSVGPoint();
				point.x = event.clientX, point.y = event.clientY;
				point = point.matrixTransform(node.getScreenCTM().inverse());
				return [point.x, point.y];
			}
			if (node.getBoundingClientRect) {
				var rect = node.getBoundingClientRect();
				return [event.clientX - rect.left - node.clientLeft, event.clientY - rect.top - node.clientTop];
			}
		}
		return [event.pageX, event.pageY];
	}
	function define$1(constructor, factory, prototype) {
		constructor.prototype = factory.prototype = prototype;
		prototype.constructor = constructor;
	}
	function extend(parent, definition) {
		var prototype = Object.create(parent.prototype);
		for (var key in definition) prototype[key] = definition[key];
		return prototype;
	}
	function Color() {}
	var darker = .7;
	var brighter = 1 / darker;
	var reI = "\\s*([+-]?\\d+)\\s*";
	var reN = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*";
	var reP = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*";
	var reHex = /^#([0-9a-f]{3,8})$/;
	var reRgbInteger = new RegExp(`^rgb\\(${reI},${reI},${reI}\\)$`);
	var reRgbPercent = new RegExp(`^rgb\\(${reP},${reP},${reP}\\)$`);
	var reRgbaInteger = new RegExp(`^rgba\\(${reI},${reI},${reI},${reN}\\)$`);
	var reRgbaPercent = new RegExp(`^rgba\\(${reP},${reP},${reP},${reN}\\)$`);
	var reHslPercent = new RegExp(`^hsl\\(${reN},${reP},${reP}\\)$`);
	var reHslaPercent = new RegExp(`^hsla\\(${reN},${reP},${reP},${reN}\\)$`);
	var named = {
		aliceblue: 15792383,
		antiquewhite: 16444375,
		aqua: 65535,
		aquamarine: 8388564,
		azure: 15794175,
		beige: 16119260,
		bisque: 16770244,
		black: 0,
		blanchedalmond: 16772045,
		blue: 255,
		blueviolet: 9055202,
		brown: 10824234,
		burlywood: 14596231,
		cadetblue: 6266528,
		chartreuse: 8388352,
		chocolate: 13789470,
		coral: 16744272,
		cornflowerblue: 6591981,
		cornsilk: 16775388,
		crimson: 14423100,
		cyan: 65535,
		darkblue: 139,
		darkcyan: 35723,
		darkgoldenrod: 12092939,
		darkgray: 11119017,
		darkgreen: 25600,
		darkgrey: 11119017,
		darkkhaki: 12433259,
		darkmagenta: 9109643,
		darkolivegreen: 5597999,
		darkorange: 16747520,
		darkorchid: 10040012,
		darkred: 9109504,
		darksalmon: 15308410,
		darkseagreen: 9419919,
		darkslateblue: 4734347,
		darkslategray: 3100495,
		darkslategrey: 3100495,
		darkturquoise: 52945,
		darkviolet: 9699539,
		deeppink: 16716947,
		deepskyblue: 49151,
		dimgray: 6908265,
		dimgrey: 6908265,
		dodgerblue: 2003199,
		firebrick: 11674146,
		floralwhite: 16775920,
		forestgreen: 2263842,
		fuchsia: 16711935,
		gainsboro: 14474460,
		ghostwhite: 16316671,
		gold: 16766720,
		goldenrod: 14329120,
		gray: 8421504,
		green: 32768,
		greenyellow: 11403055,
		grey: 8421504,
		honeydew: 15794160,
		hotpink: 16738740,
		indianred: 13458524,
		indigo: 4915330,
		ivory: 16777200,
		khaki: 15787660,
		lavender: 15132410,
		lavenderblush: 16773365,
		lawngreen: 8190976,
		lemonchiffon: 16775885,
		lightblue: 11393254,
		lightcoral: 15761536,
		lightcyan: 14745599,
		lightgoldenrodyellow: 16448210,
		lightgray: 13882323,
		lightgreen: 9498256,
		lightgrey: 13882323,
		lightpink: 16758465,
		lightsalmon: 16752762,
		lightseagreen: 2142890,
		lightskyblue: 8900346,
		lightslategray: 7833753,
		lightslategrey: 7833753,
		lightsteelblue: 11584734,
		lightyellow: 16777184,
		lime: 65280,
		limegreen: 3329330,
		linen: 16445670,
		magenta: 16711935,
		maroon: 8388608,
		mediumaquamarine: 6737322,
		mediumblue: 205,
		mediumorchid: 12211667,
		mediumpurple: 9662683,
		mediumseagreen: 3978097,
		mediumslateblue: 8087790,
		mediumspringgreen: 64154,
		mediumturquoise: 4772300,
		mediumvioletred: 13047173,
		midnightblue: 1644912,
		mintcream: 16121850,
		mistyrose: 16770273,
		moccasin: 16770229,
		navajowhite: 16768685,
		navy: 128,
		oldlace: 16643558,
		olive: 8421376,
		olivedrab: 7048739,
		orange: 16753920,
		orangered: 16729344,
		orchid: 14315734,
		palegoldenrod: 15657130,
		palegreen: 10025880,
		paleturquoise: 11529966,
		palevioletred: 14381203,
		papayawhip: 16773077,
		peachpuff: 16767673,
		peru: 13468991,
		pink: 16761035,
		plum: 14524637,
		powderblue: 11591910,
		purple: 8388736,
		rebeccapurple: 6697881,
		red: 16711680,
		rosybrown: 12357519,
		royalblue: 4286945,
		saddlebrown: 9127187,
		salmon: 16416882,
		sandybrown: 16032864,
		seagreen: 3050327,
		seashell: 16774638,
		sienna: 10506797,
		silver: 12632256,
		skyblue: 8900331,
		slateblue: 6970061,
		slategray: 7372944,
		slategrey: 7372944,
		snow: 16775930,
		springgreen: 65407,
		steelblue: 4620980,
		tan: 13808780,
		teal: 32896,
		thistle: 14204888,
		tomato: 16737095,
		turquoise: 4251856,
		violet: 15631086,
		wheat: 16113331,
		white: 16777215,
		whitesmoke: 16119285,
		yellow: 16776960,
		yellowgreen: 10145074
	};
	define$1(Color, color, {
		copy(channels) {
			return Object.assign(new this.constructor(), this, channels);
		},
		displayable() {
			return this.rgb().displayable();
		},
		hex: color_formatHex,
		formatHex: color_formatHex,
		formatHex8: color_formatHex8,
		formatHsl: color_formatHsl,
		formatRgb: color_formatRgb,
		toString: color_formatRgb
	});
	function color_formatHex() {
		return this.rgb().formatHex();
	}
	function color_formatHex8() {
		return this.rgb().formatHex8();
	}
	function color_formatHsl() {
		return hslConvert(this).formatHsl();
	}
	function color_formatRgb() {
		return this.rgb().formatRgb();
	}
	function color(format) {
		var m, l;
		format = (format + "").trim().toLowerCase();
		return (m = reHex.exec(format)) ? (l = m[1].length, m = parseInt(m[1], 16), l === 6 ? rgbn(m) : l === 3 ? new Rgb(m >> 8 & 15 | m >> 4 & 240, m >> 4 & 15 | m & 240, (m & 15) << 4 | m & 15, 1) : l === 8 ? rgba(m >> 24 & 255, m >> 16 & 255, m >> 8 & 255, (m & 255) / 255) : l === 4 ? rgba(m >> 12 & 15 | m >> 8 & 240, m >> 8 & 15 | m >> 4 & 240, m >> 4 & 15 | m & 240, ((m & 15) << 4 | m & 15) / 255) : null) : (m = reRgbInteger.exec(format)) ? new Rgb(m[1], m[2], m[3], 1) : (m = reRgbPercent.exec(format)) ? new Rgb(m[1] * 255 / 100, m[2] * 255 / 100, m[3] * 255 / 100, 1) : (m = reRgbaInteger.exec(format)) ? rgba(m[1], m[2], m[3], m[4]) : (m = reRgbaPercent.exec(format)) ? rgba(m[1] * 255 / 100, m[2] * 255 / 100, m[3] * 255 / 100, m[4]) : (m = reHslPercent.exec(format)) ? hsla(m[1], m[2] / 100, m[3] / 100, 1) : (m = reHslaPercent.exec(format)) ? hsla(m[1], m[2] / 100, m[3] / 100, m[4]) : named.hasOwnProperty(format) ? rgbn(named[format]) : format === "transparent" ? new Rgb(NaN, NaN, NaN, 0) : null;
	}
	function rgbn(n) {
		return new Rgb(n >> 16 & 255, n >> 8 & 255, n & 255, 1);
	}
	function rgba(r, g, b, a) {
		if (a <= 0) r = g = b = NaN;
		return new Rgb(r, g, b, a);
	}
	function rgbConvert(o) {
		if (!(o instanceof Color)) o = color(o);
		if (!o) return new Rgb();
		o = o.rgb();
		return new Rgb(o.r, o.g, o.b, o.opacity);
	}
	function rgb$1(r, g, b, opacity) {
		return arguments.length === 1 ? rgbConvert(r) : new Rgb(r, g, b, opacity == null ? 1 : opacity);
	}
	function Rgb(r, g, b, opacity) {
		this.r = +r;
		this.g = +g;
		this.b = +b;
		this.opacity = +opacity;
	}
	define$1(Rgb, rgb$1, extend(Color, {
		brighter(k) {
			k = k == null ? brighter : Math.pow(brighter, k);
			return new Rgb(this.r * k, this.g * k, this.b * k, this.opacity);
		},
		darker(k) {
			k = k == null ? darker : Math.pow(darker, k);
			return new Rgb(this.r * k, this.g * k, this.b * k, this.opacity);
		},
		rgb() {
			return this;
		},
		clamp() {
			return new Rgb(clampi(this.r), clampi(this.g), clampi(this.b), clampa(this.opacity));
		},
		displayable() {
			return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
		},
		hex: rgb_formatHex,
		formatHex: rgb_formatHex,
		formatHex8: rgb_formatHex8,
		formatRgb: rgb_formatRgb,
		toString: rgb_formatRgb
	}));
	function rgb_formatHex() {
		return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}`;
	}
	function rgb_formatHex8() {
		return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}${hex((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
	}
	function rgb_formatRgb() {
		const a = clampa(this.opacity);
		return `${a === 1 ? "rgb(" : "rgba("}${clampi(this.r)}, ${clampi(this.g)}, ${clampi(this.b)}${a === 1 ? ")" : `, ${a})`}`;
	}
	function clampa(opacity) {
		return isNaN(opacity) ? 1 : Math.max(0, Math.min(1, opacity));
	}
	function clampi(value) {
		return Math.max(0, Math.min(255, Math.round(value) || 0));
	}
	function hex(value) {
		value = clampi(value);
		return (value < 16 ? "0" : "") + value.toString(16);
	}
	function hsla(h, s, l, a) {
		if (a <= 0) h = s = l = NaN;
		else if (l <= 0 || l >= 1) h = s = NaN;
		else if (s <= 0) h = NaN;
		return new Hsl(h, s, l, a);
	}
	function hslConvert(o) {
		if (o instanceof Hsl) return new Hsl(o.h, o.s, o.l, o.opacity);
		if (!(o instanceof Color)) o = color(o);
		if (!o) return new Hsl();
		if (o instanceof Hsl) return o;
		o = o.rgb();
		var r = o.r / 255, g = o.g / 255, b = o.b / 255, min = Math.min(r, g, b), max = Math.max(r, g, b), h = NaN, s = max - min, l = (max + min) / 2;
		if (s) {
			if (r === max) h = (g - b) / s + (g < b) * 6;
			else if (g === max) h = (b - r) / s + 2;
			else h = (r - g) / s + 4;
			s /= l < .5 ? max + min : 2 - max - min;
			h *= 60;
		} else s = l > 0 && l < 1 ? 0 : h;
		return new Hsl(h, s, l, o.opacity);
	}
	function hsl$1(h, s, l, opacity) {
		return arguments.length === 1 ? hslConvert(h) : new Hsl(h, s, l, opacity == null ? 1 : opacity);
	}
	function Hsl(h, s, l, opacity) {
		this.h = +h;
		this.s = +s;
		this.l = +l;
		this.opacity = +opacity;
	}
	define$1(Hsl, hsl$1, extend(Color, {
		brighter(k) {
			k = k == null ? brighter : Math.pow(brighter, k);
			return new Hsl(this.h, this.s, this.l * k, this.opacity);
		},
		darker(k) {
			k = k == null ? darker : Math.pow(darker, k);
			return new Hsl(this.h, this.s, this.l * k, this.opacity);
		},
		rgb() {
			var h = this.h % 360 + (this.h < 0) * 360, s = isNaN(h) || isNaN(this.s) ? 0 : this.s, l = this.l, m2 = l + (l < .5 ? l : 1 - l) * s, m1 = 2 * l - m2;
			return new Rgb(hsl2rgb(h >= 240 ? h - 240 : h + 120, m1, m2), hsl2rgb(h, m1, m2), hsl2rgb(h < 120 ? h + 240 : h - 120, m1, m2), this.opacity);
		},
		clamp() {
			return new Hsl(clamph(this.h), clampt(this.s), clampt(this.l), clampa(this.opacity));
		},
		displayable() {
			return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
		},
		formatHsl() {
			const a = clampa(this.opacity);
			return `${a === 1 ? "hsl(" : "hsla("}${clamph(this.h)}, ${clampt(this.s) * 100}%, ${clampt(this.l) * 100}%${a === 1 ? ")" : `, ${a})`}`;
		}
	}));
	function clamph(value) {
		value = (value || 0) % 360;
		return value < 0 ? value + 360 : value;
	}
	function clampt(value) {
		return Math.max(0, Math.min(1, value || 0));
	}
	function hsl2rgb(h, m1, m2) {
		return (h < 60 ? m1 + (m2 - m1) * h / 60 : h < 180 ? m2 : h < 240 ? m1 + (m2 - m1) * (240 - h) / 60 : m1) * 255;
	}
	var radians = Math.PI / 180;
	var degrees$1 = 180 / Math.PI;
	var K = 18;
	var Xn = .96422;
	var Yn = 1;
	var Zn = .82521;
	var t0 = 4 / 29;
	var t1 = 6 / 29;
	var t2 = 3 * t1 * t1;
	var t3 = t1 * t1 * t1;
	function labConvert(o) {
		if (o instanceof Lab) return new Lab(o.l, o.a, o.b, o.opacity);
		if (o instanceof Hcl) return hcl2lab(o);
		if (!(o instanceof Rgb)) o = rgbConvert(o);
		var r = rgb2lrgb(o.r), g = rgb2lrgb(o.g), b = rgb2lrgb(o.b), y = xyz2lab((.2225045 * r + .7168786 * g + .0606169 * b) / Yn), x, z;
		if (r === g && g === b) x = z = y;
		else {
			x = xyz2lab((.4360747 * r + .3850649 * g + .1430804 * b) / Xn);
			z = xyz2lab((.0139322 * r + .0971045 * g + .7141733 * b) / Zn);
		}
		return new Lab(116 * y - 16, 500 * (x - y), 200 * (y - z), o.opacity);
	}
	function lab(l, a, b, opacity) {
		return arguments.length === 1 ? labConvert(l) : new Lab(l, a, b, opacity == null ? 1 : opacity);
	}
	function Lab(l, a, b, opacity) {
		this.l = +l;
		this.a = +a;
		this.b = +b;
		this.opacity = +opacity;
	}
	define$1(Lab, lab, extend(Color, {
		brighter(k) {
			return new Lab(this.l + K * (k == null ? 1 : k), this.a, this.b, this.opacity);
		},
		darker(k) {
			return new Lab(this.l - K * (k == null ? 1 : k), this.a, this.b, this.opacity);
		},
		rgb() {
			var y = (this.l + 16) / 116, x = isNaN(this.a) ? y : y + this.a / 500, z = isNaN(this.b) ? y : y - this.b / 200;
			x = Xn * lab2xyz(x);
			y = Yn * lab2xyz(y);
			z = Zn * lab2xyz(z);
			return new Rgb(lrgb2rgb(3.1338561 * x - 1.6168667 * y - .4906146 * z), lrgb2rgb(-.9787684 * x + 1.9161415 * y + .033454 * z), lrgb2rgb(.0719453 * x - .2289914 * y + 1.4052427 * z), this.opacity);
		}
	}));
	function xyz2lab(t) {
		return t > t3 ? Math.pow(t, 1 / 3) : t / t2 + t0;
	}
	function lab2xyz(t) {
		return t > t1 ? t * t * t : t2 * (t - t0);
	}
	function lrgb2rgb(x) {
		return 255 * (x <= .0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - .055);
	}
	function rgb2lrgb(x) {
		return (x /= 255) <= .04045 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4);
	}
	function hclConvert(o) {
		if (o instanceof Hcl) return new Hcl(o.h, o.c, o.l, o.opacity);
		if (!(o instanceof Lab)) o = labConvert(o);
		if (o.a === 0 && o.b === 0) return new Hcl(NaN, 0 < o.l && o.l < 100 ? 0 : NaN, o.l, o.opacity);
		var h = Math.atan2(o.b, o.a) * degrees$1;
		return new Hcl(h < 0 ? h + 360 : h, Math.sqrt(o.a * o.a + o.b * o.b), o.l, o.opacity);
	}
	function hcl$1(h, c, l, opacity) {
		return arguments.length === 1 ? hclConvert(h) : new Hcl(h, c, l, opacity == null ? 1 : opacity);
	}
	function Hcl(h, c, l, opacity) {
		this.h = +h;
		this.c = +c;
		this.l = +l;
		this.opacity = +opacity;
	}
	function hcl2lab(o) {
		if (isNaN(o.h)) return new Lab(o.l, 0, 0, o.opacity);
		var h = o.h * radians;
		return new Lab(o.l, Math.cos(h) * o.c, Math.sin(h) * o.c, o.opacity);
	}
	define$1(Hcl, hcl$1, extend(Color, {
		brighter(k) {
			return new Hcl(this.h, this.c, this.l + K * (k == null ? 1 : k), this.opacity);
		},
		darker(k) {
			return new Hcl(this.h, this.c, this.l - K * (k == null ? 1 : k), this.opacity);
		},
		rgb() {
			return hcl2lab(this).rgb();
		}
	}));
	var A = -.14861;
	var B$1 = 1.78277;
	var C = -.29227;
	var D$1 = -.90649;
	var E = 1.97294;
	var ED = E * D$1;
	var EB = E * B$1;
	var BC_DA = B$1 * C - D$1 * A;
	function cubehelixConvert(o) {
		if (o instanceof Cubehelix) return new Cubehelix(o.h, o.s, o.l, o.opacity);
		if (!(o instanceof Rgb)) o = rgbConvert(o);
		var r = o.r / 255, g = o.g / 255, b = o.b / 255, l = (BC_DA * b + ED * r - EB * g) / (BC_DA + ED - EB), bl = b - l, k = (E * (g - l) - C * bl) / D$1, s = Math.sqrt(k * k + bl * bl) / (E * l * (1 - l)), h = s ? Math.atan2(k, bl) * degrees$1 - 120 : NaN;
		return new Cubehelix(h < 0 ? h + 360 : h, s, l, o.opacity);
	}
	function cubehelix$1(h, s, l, opacity) {
		return arguments.length === 1 ? cubehelixConvert(h) : new Cubehelix(h, s, l, opacity == null ? 1 : opacity);
	}
	function Cubehelix(h, s, l, opacity) {
		this.h = +h;
		this.s = +s;
		this.l = +l;
		this.opacity = +opacity;
	}
	define$1(Cubehelix, cubehelix$1, extend(Color, {
		brighter(k) {
			k = k == null ? brighter : Math.pow(brighter, k);
			return new Cubehelix(this.h, this.s, this.l * k, this.opacity);
		},
		darker(k) {
			k = k == null ? darker : Math.pow(darker, k);
			return new Cubehelix(this.h, this.s, this.l * k, this.opacity);
		},
		rgb() {
			var h = isNaN(this.h) ? 0 : (this.h + 120) * radians, l = +this.l, a = isNaN(this.s) ? 0 : this.s * l * (1 - l), cosh = Math.cos(h), sinh = Math.sin(h);
			return new Rgb(255 * (l + a * (A * cosh + B$1 * sinh)), 255 * (l + a * (C * cosh + D$1 * sinh)), 255 * (l + a * (E * cosh)), this.opacity);
		}
	}));
	function basis(t1, v0, v1, v2, v3) {
		var t2 = t1 * t1, t3 = t2 * t1;
		return ((1 - 3 * t1 + 3 * t2 - t3) * v0 + (4 - 6 * t2 + 3 * t3) * v1 + (1 + 3 * t1 + 3 * t2 - 3 * t3) * v2 + t3 * v3) / 6;
	}
	function basis$1(values) {
		var n = values.length - 1;
		return function(t) {
			var i = t <= 0 ? t = 0 : t >= 1 ? (t = 1, n - 1) : Math.floor(t * n), v1 = values[i], v2 = values[i + 1], v0 = i > 0 ? values[i - 1] : 2 * v1 - v2, v3 = i < n - 1 ? values[i + 2] : 2 * v2 - v1;
			return basis((t - i / n) * n, v0, v1, v2, v3);
		};
	}
	var constant$1 = (x) => () => x;
	function linear$1(a, d) {
		return function(t) {
			return a + t * d;
		};
	}
	function exponential(a, b, y) {
		return a = Math.pow(a, y), b = Math.pow(b, y) - a, y = 1 / y, function(t) {
			return Math.pow(a + t * b, y);
		};
	}
	function hue$1(a, b) {
		var d = b - a;
		return d ? linear$1(a, d > 180 || d < -180 ? d - 360 * Math.round(d / 360) : d) : constant$1(isNaN(a) ? b : a);
	}
	function gamma(y) {
		return (y = +y) === 1 ? nogamma : function(a, b) {
			return b - a ? exponential(a, b, y) : constant$1(isNaN(a) ? b : a);
		};
	}
	function nogamma(a, b) {
		var d = b - a;
		return d ? linear$1(a, d) : constant$1(isNaN(a) ? b : a);
	}
	var rgb = (function rgbGamma(y) {
		var color = gamma(y);
		function rgb(start, end) {
			var r = color((start = rgb$1(start)).r, (end = rgb$1(end)).r), g = color(start.g, end.g), b = color(start.b, end.b), opacity = nogamma(start.opacity, end.opacity);
			return function(t) {
				start.r = r(t);
				start.g = g(t);
				start.b = b(t);
				start.opacity = opacity(t);
				return start + "";
			};
		}
		rgb.gamma = rgbGamma;
		return rgb;
	})(1);
	function rgbSpline(spline) {
		return function(colors) {
			var n = colors.length, r = new Array(n), g = new Array(n), b = new Array(n), i = 0, color;
			for (; i < n; ++i) {
				color = rgb$1(colors[i]);
				r[i] = color.r || 0;
				g[i] = color.g || 0;
				b[i] = color.b || 0;
			}
			r = spline(r);
			g = spline(g);
			b = spline(b);
			color.opacity = 1;
			return function(t) {
				color.r = r(t);
				color.g = g(t);
				color.b = b(t);
				return color + "";
			};
		};
	}
	var rgbBasis = rgbSpline(basis$1);
	function numberArray(a, b) {
		if (!b) b = [];
		var n = a ? Math.min(b.length, a.length) : 0, c = b.slice(), i;
		return function(t) {
			for (i = 0; i < n; ++i) c[i] = a[i] * (1 - t) + b[i] * t;
			return c;
		};
	}
	function isNumberArray(x) {
		return ArrayBuffer.isView(x) && !(x instanceof DataView);
	}
	function genericArray(a, b) {
		var nb = b ? b.length : 0, na = a ? Math.min(nb, a.length) : 0, x = new Array(na), c = new Array(nb), i = 0;
		for (; i < na; ++i) x[i] = value(a[i], b[i]);
		for (; i < nb; ++i) c[i] = b[i];
		return function(t) {
			for (i = 0; i < na; ++i) c[i] = x[i](t);
			return c;
		};
	}
	function date(a, b) {
		var d = /* @__PURE__ */ new Date();
		return a = +a, b = +b, function(t) {
			return d.setTime(a * (1 - t) + b * t), d;
		};
	}
	function number(a, b) {
		return a = +a, b = +b, function(t) {
			return a * (1 - t) + b * t;
		};
	}
	function object(a, b) {
		var i = {}, c = {}, k;
		if (a === null || typeof a !== "object") a = {};
		if (b === null || typeof b !== "object") b = {};
		for (k in b) if (k in a) i[k] = value(a[k], b[k]);
		else c[k] = b[k];
		return function(t) {
			for (k in i) c[k] = i[k](t);
			return c;
		};
	}
	var reA = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g;
	var reB = new RegExp(reA.source, "g");
	function zero(b) {
		return function() {
			return b;
		};
	}
	function one(b) {
		return function(t) {
			return b(t) + "";
		};
	}
	function string(a, b) {
		var bi = reA.lastIndex = reB.lastIndex = 0, am, bm, bs, i = -1, s = [], q = [];
		a = a + "", b = b + "";
		while ((am = reA.exec(a)) && (bm = reB.exec(b))) {
			if ((bs = bm.index) > bi) {
				bs = b.slice(bi, bs);
				if (s[i]) s[i] += bs;
				else s[++i] = bs;
			}
			if ((am = am[0]) === (bm = bm[0])) {
				if (s[i]) s[i] += bm;
				else s[++i] = bm;
			} else {
				s[++i] = null;
				q.push({
					i,
					x: number(am, bm)
				});
			}
			bi = reB.lastIndex;
		}
		if (bi < b.length) {
			bs = b.slice(bi);
			if (s[i]) s[i] += bs;
			else s[++i] = bs;
		}
		return s.length < 2 ? q[0] ? one(q[0].x) : zero(b) : (b = q.length, function(t) {
			for (var i = 0, o; i < b; ++i) s[(o = q[i]).i] = o.x(t);
			return s.join("");
		});
	}
	function value(a, b) {
		var t = typeof b, c;
		return b == null || t === "boolean" ? constant$1(b) : (t === "number" ? number : t === "string" ? (c = color(b)) ? (b = c, rgb) : string : b instanceof color ? rgb : b instanceof Date ? date : isNumberArray(b) ? numberArray : Array.isArray(b) ? genericArray : typeof b.valueOf !== "function" && typeof b.toString !== "function" || isNaN(b) ? object : number)(a, b);
	}
	function round(a, b) {
		return a = +a, b = +b, function(t) {
			return Math.round(a * (1 - t) + b * t);
		};
	}
	var epsilon2 = 1e-12;
	function cosh(x) {
		return ((x = Math.exp(x)) + 1 / x) / 2;
	}
	function sinh(x) {
		return ((x = Math.exp(x)) - 1 / x) / 2;
	}
	function tanh(x) {
		return ((x = Math.exp(2 * x)) - 1) / (x + 1);
	}
	(function zoomRho(rho, rho2, rho4) {
		function zoom(p0, p1) {
			var ux0 = p0[0], uy0 = p0[1], w0 = p0[2], ux1 = p1[0], uy1 = p1[1], w1 = p1[2], dx = ux1 - ux0, dy = uy1 - uy0, d2 = dx * dx + dy * dy, i, S;
			if (d2 < epsilon2) {
				S = Math.log(w1 / w0) / rho;
				i = function(t) {
					return [
						ux0 + t * dx,
						uy0 + t * dy,
						w0 * Math.exp(rho * t * S)
					];
				};
			} else {
				var d1 = Math.sqrt(d2), b0 = (w1 * w1 - w0 * w0 + rho4 * d2) / (2 * w0 * rho2 * d1), b1 = (w1 * w1 - w0 * w0 - rho4 * d2) / (2 * w1 * rho2 * d1), r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0);
				S = (Math.log(Math.sqrt(b1 * b1 + 1) - b1) - r0) / rho;
				i = function(t) {
					var s = t * S, coshr0 = cosh(r0), u = w0 / (rho2 * d1) * (coshr0 * tanh(rho * s + r0) - sinh(r0));
					return [
						ux0 + u * dx,
						uy0 + u * dy,
						w0 * coshr0 / cosh(rho * s + r0)
					];
				};
			}
			i.duration = Math.abs(S) * 1e3 * rho / Math.SQRT2;
			return i;
		}
		zoom.rho = function(_) {
			var _1 = Math.max(.001, +_), _2 = _1 * _1;
			return zoomRho(_1, _2, _2 * _2);
		};
		return zoom;
	})(Math.SQRT2, 2, 4);
	function cubehelix$2(hue) {
		return (function cubehelixGamma(y) {
			y = +y;
			function cubehelix(start, end) {
				var h = hue((start = cubehelix$1(start)).h, (end = cubehelix$1(end)).h), s = nogamma(start.s, end.s), l = nogamma(start.l, end.l), opacity = nogamma(start.opacity, end.opacity);
				return function(t) {
					start.h = h(t);
					start.s = s(t);
					start.l = l(Math.pow(t, y));
					start.opacity = opacity(t);
					return start + "";
				};
			}
			cubehelix.gamma = cubehelixGamma;
			return cubehelix;
		})(1);
	}
	cubehelix$2(hue$1);
	var cubehelixLong = cubehelix$2(nogamma);
	var pi$1 = Math.PI;
	var tau$2 = 2 * pi$1;
	var epsilon$3 = 1e-6;
	var tauEpsilon = tau$2 - epsilon$3;
	function append(strings) {
		this._ += strings[0];
		for (let i = 1, n = strings.length; i < n; ++i) this._ += arguments[i] + strings[i];
	}
	function appendRound(digits) {
		let d = Math.floor(digits);
		if (!(d >= 0)) throw new Error(`invalid digits: ${digits}`);
		if (d > 15) return append;
		const k = 10 ** d;
		return function(strings) {
			this._ += strings[0];
			for (let i = 1, n = strings.length; i < n; ++i) this._ += Math.round(arguments[i] * k) / k + strings[i];
		};
	}
	function equal(x0, y0, x1, y1) {
		return x0 === x1 && y0 === y1;
	}
	function equalRound(digits) {
		const d = Math.floor(digits);
		if (!(d <= 15)) return equal;
		const k = 10 ** d;
		const r = function(value) {
			return Math.round(value * k);
		};
		return function(x0, y0, x1, y1) {
			return r(x0) === r(x1) && r(y0) === r(y1);
		};
	}
	var Path$1 = class {
		constructor(digits) {
			this._x0 = this._y0 = this._x1 = this._y1 = null;
			this._ = "";
			this._append = digits == null ? append : appendRound(digits);
			this._equal = digits == null ? equal : equalRound(digits);
		}
		moveTo(x, y) {
			this._append`M${this._x0 = this._x1 = +x},${this._y0 = this._y1 = +y}`;
		}
		closePath() {
			if (this._x1 !== null) {
				this._x1 = this._x0, this._y1 = this._y0;
				this._append`Z`;
			}
		}
		lineTo(x, y) {
			this._append`L${this._x1 = +x},${this._y1 = +y}`;
		}
		quadraticCurveTo(x1, y1, x, y) {
			this._append`Q${+x1},${+y1},${this._x1 = +x},${this._y1 = +y}`;
		}
		bezierCurveTo(x1, y1, x2, y2, x, y) {
			this._append`C${+x1},${+y1},${+x2},${+y2},${this._x1 = +x},${this._y1 = +y}`;
		}
		arcTo(x1, y1, x2, y2, r) {
			x1 = +x1, y1 = +y1, x2 = +x2, y2 = +y2, r = +r;
			if (r < 0) throw new Error(`negative radius: ${r}`);
			let x0 = this._x1, y0 = this._y1, x21 = x2 - x1, y21 = y2 - y1, x01 = x0 - x1, y01 = y0 - y1, l01_2 = x01 * x01 + y01 * y01;
			if (this._x1 === null) this._append`M${this._x1 = x1},${this._y1 = y1}`;
			else if (!(l01_2 > epsilon$3));
			else if (!(Math.abs(y01 * x21 - y21 * x01) > epsilon$3) || !r) this._append`L${this._x1 = x1},${this._y1 = y1}`;
			else {
				let x20 = x2 - x0, y20 = y2 - y0, l21_2 = x21 * x21 + y21 * y21, l20_2 = x20 * x20 + y20 * y20, l21 = Math.sqrt(l21_2), l01 = Math.sqrt(l01_2), l = r * Math.tan((pi$1 - Math.acos((l21_2 + l01_2 - l20_2) / (2 * l21 * l01))) / 2), t01 = l / l01, t21 = l / l21;
				if (Math.abs(t01 - 1) > epsilon$3) this._append`L${x1 + t01 * x01},${y1 + t01 * y01}`;
				this._append`A${r},${r},0,0,${+(y01 * x20 > x01 * y20)},${this._x1 = x1 + t21 * x21},${this._y1 = y1 + t21 * y21}`;
			}
		}
		arc(x, y, r, a0, a1, ccw) {
			x = +x, y = +y, r = +r, ccw = !!ccw;
			if (r < 0) throw new Error(`negative radius: ${r}`);
			let dx = r * Math.cos(a0), dy = r * Math.sin(a0), x0 = x + dx, y0 = y + dy, cw = 1 ^ ccw, da = ccw ? a0 - a1 : a1 - a0;
			if (this._x1 === null) this._append`M${x0},${y0}`;
			else if (Math.abs(this._x1 - x0) > epsilon$3 || Math.abs(this._y1 - y0) > epsilon$3) this._append`L${x0},${y0}`;
			if (!r) return;
			if (da < 0) da = da % tau$2 + tau$2;
			if (da > tauEpsilon) this._append`A${r},${r},0,1,${cw},${x - dx},${y - dy}A${r},${r},0,1,${cw},${this._x1 = x0},${this._y1 = y0}`;
			else if (da > epsilon$3) {
				const x1 = x + r * Math.cos(a1);
				const y1 = y + r * Math.sin(a1);
				if (da >= pi$1 && this._equal(x0, y0, x1, y1)) {
					da /= 2;
					let a00 = a0 + da;
					this._append`A${r},${r},0,${+(da >= pi$1)},${cw},${x + r * Math.cos(a00)},${y + r * Math.sin(a00)}`;
				}
				this._append`A${r},${r},0,${+(da >= pi$1)},${cw},${this._x1 = x1},${this._y1 = y1}`;
			}
		}
		rect(x, y, w, h) {
			this._append`M${this._x0 = this._x1 = +x},${this._y0 = this._y1 = +y}h${w = +w}v${+h}h${-w}Z`;
		}
		toString() {
			return this._;
		}
	};
	function path$1() {
		return new Path$1();
	}
	path$1.prototype = Path$1.prototype;
	var epsilon$1 = 11102230246251565e-32;
	var splitter = 134217729;
	var resulterrbound = 3.000000000000001 * epsilon$1;
	function sum(elen, e, flen, f, h) {
		let Q, Qnew, hh, bvirt;
		let enow = e[0];
		let fnow = f[0];
		let eindex = 0;
		let findex = 0;
		if (fnow > enow === fnow > -enow) {
			Q = enow;
			enow = e[++eindex];
		} else {
			Q = fnow;
			fnow = f[++findex];
		}
		let hindex = 0;
		if (eindex < elen && findex < flen) {
			if (fnow > enow === fnow > -enow) {
				Qnew = enow + Q;
				hh = Q - (Qnew - enow);
				enow = e[++eindex];
			} else {
				Qnew = fnow + Q;
				hh = Q - (Qnew - fnow);
				fnow = f[++findex];
			}
			Q = Qnew;
			if (hh !== 0) h[hindex++] = hh;
			while (eindex < elen && findex < flen) {
				if (fnow > enow === fnow > -enow) {
					Qnew = Q + enow;
					bvirt = Qnew - Q;
					hh = Q - (Qnew - bvirt) + (enow - bvirt);
					enow = e[++eindex];
				} else {
					Qnew = Q + fnow;
					bvirt = Qnew - Q;
					hh = Q - (Qnew - bvirt) + (fnow - bvirt);
					fnow = f[++findex];
				}
				Q = Qnew;
				if (hh !== 0) h[hindex++] = hh;
			}
		}
		while (eindex < elen) {
			Qnew = Q + enow;
			bvirt = Qnew - Q;
			hh = Q - (Qnew - bvirt) + (enow - bvirt);
			enow = e[++eindex];
			Q = Qnew;
			if (hh !== 0) h[hindex++] = hh;
		}
		while (findex < flen) {
			Qnew = Q + fnow;
			bvirt = Qnew - Q;
			hh = Q - (Qnew - bvirt) + (fnow - bvirt);
			fnow = f[++findex];
			Q = Qnew;
			if (hh !== 0) h[hindex++] = hh;
		}
		if (Q !== 0 || hindex === 0) h[hindex++] = Q;
		return hindex;
	}
	function estimate(elen, e) {
		let Q = e[0];
		for (let i = 1; i < elen; i++) Q += e[i];
		return Q;
	}
	function vec(n) {
		return new Float64Array(n);
	}
	var ccwerrboundA = 3.0000000000000018 * epsilon$1;
	var ccwerrboundB = 2.0000000000000013 * epsilon$1;
	var ccwerrboundC = 9.000000000000007 * epsilon$1 * epsilon$1;
	var B = vec(4);
	var C1 = vec(8);
	var C2 = vec(12);
	var D = vec(16);
	var u = vec(4);
	function orient2dadapt(ax, ay, bx, by, cx, cy, detsum) {
		let acxtail, acytail, bcxtail, bcytail;
		let bvirt, c, ahi, alo, bhi, blo, _i, _j, _0, s1, s0, t1, t0, u3;
		const acx = ax - cx;
		const bcx = bx - cx;
		const acy = ay - cy;
		const bcy = by - cy;
		s1 = acx * bcy;
		c = splitter * acx;
		ahi = c - (c - acx);
		alo = acx - ahi;
		c = splitter * bcy;
		bhi = c - (c - bcy);
		blo = bcy - bhi;
		s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
		t1 = acy * bcx;
		c = splitter * acy;
		ahi = c - (c - acy);
		alo = acy - ahi;
		c = splitter * bcx;
		bhi = c - (c - bcx);
		blo = bcx - bhi;
		t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
		_i = s0 - t0;
		bvirt = s0 - _i;
		B[0] = s0 - (_i + bvirt) + (bvirt - t0);
		_j = s1 + _i;
		bvirt = _j - s1;
		_0 = s1 - (_j - bvirt) + (_i - bvirt);
		_i = _0 - t1;
		bvirt = _0 - _i;
		B[1] = _0 - (_i + bvirt) + (bvirt - t1);
		u3 = _j + _i;
		bvirt = u3 - _j;
		B[2] = _j - (u3 - bvirt) + (_i - bvirt);
		B[3] = u3;
		let det = estimate(4, B);
		let errbound = ccwerrboundB * detsum;
		if (det >= errbound || -det >= errbound) return det;
		bvirt = ax - acx;
		acxtail = ax - (acx + bvirt) + (bvirt - cx);
		bvirt = bx - bcx;
		bcxtail = bx - (bcx + bvirt) + (bvirt - cx);
		bvirt = ay - acy;
		acytail = ay - (acy + bvirt) + (bvirt - cy);
		bvirt = by - bcy;
		bcytail = by - (bcy + bvirt) + (bvirt - cy);
		if (acxtail === 0 && acytail === 0 && bcxtail === 0 && bcytail === 0) return det;
		errbound = ccwerrboundC * detsum + resulterrbound * Math.abs(det);
		det += acx * bcytail + bcy * acxtail - (acy * bcxtail + bcx * acytail);
		if (det >= errbound || -det >= errbound) return det;
		s1 = acxtail * bcy;
		c = splitter * acxtail;
		ahi = c - (c - acxtail);
		alo = acxtail - ahi;
		c = splitter * bcy;
		bhi = c - (c - bcy);
		blo = bcy - bhi;
		s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
		t1 = acytail * bcx;
		c = splitter * acytail;
		ahi = c - (c - acytail);
		alo = acytail - ahi;
		c = splitter * bcx;
		bhi = c - (c - bcx);
		blo = bcx - bhi;
		t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
		_i = s0 - t0;
		bvirt = s0 - _i;
		u[0] = s0 - (_i + bvirt) + (bvirt - t0);
		_j = s1 + _i;
		bvirt = _j - s1;
		_0 = s1 - (_j - bvirt) + (_i - bvirt);
		_i = _0 - t1;
		bvirt = _0 - _i;
		u[1] = _0 - (_i + bvirt) + (bvirt - t1);
		u3 = _j + _i;
		bvirt = u3 - _j;
		u[2] = _j - (u3 - bvirt) + (_i - bvirt);
		u[3] = u3;
		const C1len = sum(4, B, 4, u, C1);
		s1 = acx * bcytail;
		c = splitter * acx;
		ahi = c - (c - acx);
		alo = acx - ahi;
		c = splitter * bcytail;
		bhi = c - (c - bcytail);
		blo = bcytail - bhi;
		s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
		t1 = acy * bcxtail;
		c = splitter * acy;
		ahi = c - (c - acy);
		alo = acy - ahi;
		c = splitter * bcxtail;
		bhi = c - (c - bcxtail);
		blo = bcxtail - bhi;
		t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
		_i = s0 - t0;
		bvirt = s0 - _i;
		u[0] = s0 - (_i + bvirt) + (bvirt - t0);
		_j = s1 + _i;
		bvirt = _j - s1;
		_0 = s1 - (_j - bvirt) + (_i - bvirt);
		_i = _0 - t1;
		bvirt = _0 - _i;
		u[1] = _0 - (_i + bvirt) + (bvirt - t1);
		u3 = _j + _i;
		bvirt = u3 - _j;
		u[2] = _j - (u3 - bvirt) + (_i - bvirt);
		u[3] = u3;
		const C2len = sum(C1len, C1, 4, u, C2);
		s1 = acxtail * bcytail;
		c = splitter * acxtail;
		ahi = c - (c - acxtail);
		alo = acxtail - ahi;
		c = splitter * bcytail;
		bhi = c - (c - bcytail);
		blo = bcytail - bhi;
		s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
		t1 = acytail * bcxtail;
		c = splitter * acytail;
		ahi = c - (c - acytail);
		alo = acytail - ahi;
		c = splitter * bcxtail;
		bhi = c - (c - bcxtail);
		blo = bcxtail - bhi;
		t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
		_i = s0 - t0;
		bvirt = s0 - _i;
		u[0] = s0 - (_i + bvirt) + (bvirt - t0);
		_j = s1 + _i;
		bvirt = _j - s1;
		_0 = s1 - (_j - bvirt) + (_i - bvirt);
		_i = _0 - t1;
		bvirt = _0 - _i;
		u[1] = _0 - (_i + bvirt) + (bvirt - t1);
		u3 = _j + _i;
		bvirt = u3 - _j;
		u[2] = _j - (u3 - bvirt) + (_i - bvirt);
		u[3] = u3;
		return D[sum(C2len, C2, 4, u, D) - 1];
	}
	function orient2d(ax, ay, bx, by, cx, cy) {
		const detleft = (ay - cy) * (bx - cx);
		const detright = (ax - cx) * (by - cy);
		const det = detleft - detright;
		const detsum = Math.abs(detleft + detright);
		if (Math.abs(det) >= ccwerrboundA * detsum) return det;
		return -orient2dadapt(ax, ay, bx, by, cx, cy, detsum);
	}
	vec(4);
	vec(4);
	vec(4);
	vec(4);
	vec(4);
	vec(4);
	vec(4);
	vec(4);
	vec(4);
	vec(8);
	vec(8);
	vec(8);
	vec(4);
	vec(8);
	vec(8);
	vec(16);
	vec(12);
	vec(192);
	vec(192);
	vec(4);
	vec(4);
	vec(4);
	vec(4);
	vec(4);
	vec(4);
	vec(4);
	vec(4);
	vec(8);
	vec(8);
	vec(8);
	vec(8);
	vec(8);
	vec(8);
	vec(8);
	vec(8);
	vec(8);
	vec(4);
	vec(4);
	vec(4);
	vec(8);
	vec(16);
	vec(16);
	vec(16);
	vec(32);
	vec(32);
	vec(48);
	vec(64);
	vec(1152);
	vec(1152);
	vec(4);
	vec(4);
	vec(4);
	vec(4);
	vec(4);
	vec(4);
	vec(4);
	vec(4);
	vec(4);
	vec(4);
	vec(24);
	vec(24);
	vec(24);
	vec(24);
	vec(24);
	vec(24);
	vec(24);
	vec(24);
	vec(24);
	vec(24);
	vec(1152);
	vec(1152);
	vec(1152);
	vec(1152);
	vec(1152);
	vec(2304);
	vec(2304);
	vec(3456);
	vec(5760);
	vec(8);
	vec(8);
	vec(8);
	vec(16);
	vec(24);
	vec(48);
	vec(48);
	vec(96);
	vec(192);
	vec(384);
	vec(384);
	vec(384);
	vec(768);
	vec(96);
	vec(96);
	vec(96);
	vec(1152);
	var EPSILON = Math.pow(2, -52);
	var EDGE_STACK = /* @__PURE__ */ new Uint32Array(512);
	/** @template {ArrayLike<number>} T */
	var Delaunator = class Delaunator {
		/**
		* Constructs a delaunay triangulation object given an array of points (`[x, y]` by default).
		* `getX` and `getY` are optional functions of the form `(point) => value` for custom point formats.
		*
		* @template P
		* @param {P[]} points
		* @param {(p: P) => number} [getX]
		* @param {(p: P) => number} [getY]
		*/
		static from(points, getX = defaultGetX, getY = defaultGetY) {
			const n = points.length;
			const coords = new Float64Array(n * 2);
			for (let i = 0; i < n; i++) {
				const p = points[i];
				coords[2 * i] = getX(p);
				coords[2 * i + 1] = getY(p);
			}
			return new Delaunator(coords);
		}
		/**
		* Constructs a delaunay triangulation object given an array of point coordinates of the form:
		* `[x0, y0, x1, y1, ...]` (use a typed array for best performance). Duplicate points are skipped.
		*
		* @param {T} coords
		*/
		constructor(coords) {
			const n = coords.length >> 1;
			if (n > 0 && typeof coords[0] !== "number") throw new Error("Expected coords to contain numbers.");
			this.coords = coords;
			const maxTriangles = Math.max(2 * n - 5, 0);
			/** @private */ this._triangles = new Uint32Array(maxTriangles * 3);
			/** @private */ this._halfedges = new Int32Array(maxTriangles * 3);
			/** @private */ this._hashSize = Math.ceil(Math.sqrt(n));
			/** @private */ this._hullPrev = new Uint32Array(n);
			/** @private */ this._hullNext = new Uint32Array(n);
			/** @private */ this._hullTri = new Uint32Array(n);
			/** @private */ this._hullHash = new Int32Array(this._hashSize);
			/** @private */ this._ids = new Uint32Array(n);
			/** @private */ this._dists = new Float64Array(n);
			/** @private */ this.trianglesLen = 0;
			/** @private */ this._cx = 0;
			/** @private */ this._cy = 0;
			/** @private */ this._hullStart = 0;
			/** A `Uint32Array` array of indices that reference points on the convex hull of the input data, counter-clockwise. */
			this.hull = this._triangles;
			/** A `Uint32Array` array of triangle vertex indices (each group of three numbers forms a triangle). All triangles are directed counterclockwise. */
			this.triangles = this._triangles;
			/**
			* A `Int32Array` array of triangle half-edge indices that allows you to traverse the triangulation.
			* `i`-th half-edge in the array corresponds to vertex `triangles[i]` the half-edge is coming from.
			* `halfedges[i]` is the index of a twin half-edge in an adjacent triangle (or `-1` for outer half-edges on the convex hull).
			*/
			this.halfedges = this._halfedges;
			this.update();
		}
		/**
		* Updates the triangulation if you modified `delaunay.coords` values in place, avoiding expensive memory allocations.
		* Useful for iterative relaxation algorithms such as Lloyd's.
		*/
		update() {
			const { coords, _hullPrev: hullPrev, _hullNext: hullNext, _hullTri: hullTri, _hullHash: hullHash } = this;
			const n = coords.length >> 1;
			let minX = Infinity;
			let minY = Infinity;
			let maxX = -Infinity;
			let maxY = -Infinity;
			for (let i = 0; i < n; i++) {
				const x = coords[2 * i];
				const y = coords[2 * i + 1];
				if (x < minX) minX = x;
				if (y < minY) minY = y;
				if (x > maxX) maxX = x;
				if (y > maxY) maxY = y;
				this._ids[i] = i;
			}
			const cx = (minX + maxX) / 2;
			const cy = (minY + maxY) / 2;
			let i0 = 0, i1 = 0, i2 = 0;
			for (let i = 0, minDist = Infinity; i < n; i++) {
				const d = dist(cx, cy, coords[2 * i], coords[2 * i + 1]);
				if (d < minDist) {
					i0 = i;
					minDist = d;
				}
			}
			const i0x = coords[2 * i0];
			const i0y = coords[2 * i0 + 1];
			for (let i = 0, minDist = Infinity; i < n; i++) {
				if (i === i0) continue;
				const d = dist(i0x, i0y, coords[2 * i], coords[2 * i + 1]);
				if (d < minDist && d > 0) {
					i1 = i;
					minDist = d;
				}
			}
			let i1x = coords[2 * i1];
			let i1y = coords[2 * i1 + 1];
			let minRadius = Infinity;
			for (let i = 0; i < n; i++) {
				if (i === i0 || i === i1) continue;
				const r = circumradius(i0x, i0y, i1x, i1y, coords[2 * i], coords[2 * i + 1]);
				if (r < minRadius) {
					i2 = i;
					minRadius = r;
				}
			}
			let i2x = coords[2 * i2];
			let i2y = coords[2 * i2 + 1];
			if (minRadius === Infinity) {
				for (let i = 0; i < n; i++) this._dists[i] = coords[2 * i] - coords[0] || coords[2 * i + 1] - coords[1];
				quicksort(this._ids, this._dists, 0, n - 1);
				const hull = new Uint32Array(n);
				let j = 0;
				for (let i = 0, d0 = -Infinity; i < n; i++) {
					const id = this._ids[i];
					const d = this._dists[id];
					if (d > d0) {
						hull[j++] = id;
						d0 = d;
					}
				}
				this.hull = hull.subarray(0, j);
				this.triangles = /* @__PURE__ */ new Uint32Array(0);
				this.halfedges = /* @__PURE__ */ new Int32Array(0);
				return;
			}
			if (orient2d(i0x, i0y, i1x, i1y, i2x, i2y) < 0) {
				const i = i1;
				const x = i1x;
				const y = i1y;
				i1 = i2;
				i1x = i2x;
				i1y = i2y;
				i2 = i;
				i2x = x;
				i2y = y;
			}
			const center = circumcenter(i0x, i0y, i1x, i1y, i2x, i2y);
			this._cx = center.x;
			this._cy = center.y;
			for (let i = 0; i < n; i++) this._dists[i] = dist(coords[2 * i], coords[2 * i + 1], center.x, center.y);
			quicksort(this._ids, this._dists, 0, n - 1);
			this._hullStart = i0;
			let hullSize = 3;
			hullNext[i0] = hullPrev[i2] = i1;
			hullNext[i1] = hullPrev[i0] = i2;
			hullNext[i2] = hullPrev[i1] = i0;
			hullTri[i0] = 0;
			hullTri[i1] = 1;
			hullTri[i2] = 2;
			hullHash.fill(-1);
			hullHash[this._hashKey(i0x, i0y)] = i0;
			hullHash[this._hashKey(i1x, i1y)] = i1;
			hullHash[this._hashKey(i2x, i2y)] = i2;
			this.trianglesLen = 0;
			this._addTriangle(i0, i1, i2, -1, -1, -1);
			for (let k = 0, xp = 0, yp = 0; k < this._ids.length; k++) {
				const i = this._ids[k];
				const x = coords[2 * i];
				const y = coords[2 * i + 1];
				if (k > 0 && Math.abs(x - xp) <= EPSILON && Math.abs(y - yp) <= EPSILON) continue;
				xp = x;
				yp = y;
				if (i === i0 || i === i1 || i === i2) continue;
				let start = 0;
				for (let j = 0, key = this._hashKey(x, y); j < this._hashSize; j++) {
					start = hullHash[(key + j) % this._hashSize];
					if (start !== -1 && start !== hullNext[start]) break;
				}
				start = hullPrev[start];
				let e = start, q;
				while (q = hullNext[e], orient2d(x, y, coords[2 * e], coords[2 * e + 1], coords[2 * q], coords[2 * q + 1]) >= 0) {
					e = q;
					if (e === start) {
						e = -1;
						break;
					}
				}
				if (e === -1) continue;
				let t = this._addTriangle(e, i, hullNext[e], -1, -1, hullTri[e]);
				hullTri[i] = this._legalize(t + 2);
				hullTri[e] = t;
				hullSize++;
				let n = hullNext[e];
				while (q = hullNext[n], orient2d(x, y, coords[2 * n], coords[2 * n + 1], coords[2 * q], coords[2 * q + 1]) < 0) {
					t = this._addTriangle(n, i, q, hullTri[i], -1, hullTri[n]);
					hullTri[i] = this._legalize(t + 2);
					hullNext[n] = n;
					hullSize--;
					n = q;
				}
				if (e === start) while (q = hullPrev[e], orient2d(x, y, coords[2 * q], coords[2 * q + 1], coords[2 * e], coords[2 * e + 1]) < 0) {
					t = this._addTriangle(q, i, e, -1, hullTri[e], hullTri[q]);
					this._legalize(t + 2);
					hullTri[q] = t;
					hullNext[e] = e;
					hullSize--;
					e = q;
				}
				this._hullStart = hullPrev[i] = e;
				hullNext[e] = hullPrev[n] = i;
				hullNext[i] = n;
				hullHash[this._hashKey(x, y)] = i;
				hullHash[this._hashKey(coords[2 * e], coords[2 * e + 1])] = e;
			}
			this.hull = new Uint32Array(hullSize);
			for (let i = 0, e = this._hullStart; i < hullSize; i++) {
				this.hull[i] = e;
				e = hullNext[e];
			}
			this.triangles = this._triangles.subarray(0, this.trianglesLen);
			this.halfedges = this._halfedges.subarray(0, this.trianglesLen);
		}
		/**
		* Calculate an angle-based key for the edge hash used for advancing convex hull.
		*
		* @param {number} x
		* @param {number} y
		* @private
		*/
		_hashKey(x, y) {
			return Math.floor(pseudoAngle(x - this._cx, y - this._cy) * this._hashSize) % this._hashSize;
		}
		/**
		* Flip an edge in a pair of triangles if it doesn't satisfy the Delaunay condition.
		*
		* @param {number} a
		* @private
		*/
		_legalize(a) {
			const { _triangles: triangles, _halfedges: halfedges, coords } = this;
			let i = 0;
			let ar = 0;
			while (true) {
				const b = halfedges[a];
				const a0 = a - a % 3;
				ar = a0 + (a + 2) % 3;
				if (b === -1) {
					if (i === 0) break;
					a = EDGE_STACK[--i];
					continue;
				}
				const b0 = b - b % 3;
				const al = a0 + (a + 1) % 3;
				const bl = b0 + (b + 2) % 3;
				const p0 = triangles[ar];
				const pr = triangles[a];
				const pl = triangles[al];
				const p1 = triangles[bl];
				if (inCircle(coords[2 * p0], coords[2 * p0 + 1], coords[2 * pr], coords[2 * pr + 1], coords[2 * pl], coords[2 * pl + 1], coords[2 * p1], coords[2 * p1 + 1])) {
					triangles[a] = p1;
					triangles[b] = p0;
					const hbl = halfedges[bl];
					if (hbl === -1) {
						let e = this._hullStart;
						do {
							if (this._hullTri[e] === bl) {
								this._hullTri[e] = a;
								break;
							}
							e = this._hullPrev[e];
						} while (e !== this._hullStart);
					}
					this._link(a, hbl);
					this._link(b, halfedges[ar]);
					this._link(ar, bl);
					const br = b0 + (b + 1) % 3;
					if (i < EDGE_STACK.length) EDGE_STACK[i++] = br;
				} else {
					if (i === 0) break;
					a = EDGE_STACK[--i];
				}
			}
			return ar;
		}
		/**
		* Link two half-edges to each other.
		* @param {number} a
		* @param {number} b
		* @private
		*/
		_link(a, b) {
			this._halfedges[a] = b;
			if (b !== -1) this._halfedges[b] = a;
		}
		/**
		* Add a new triangle given vertex indices and adjacent half-edge ids.
		*
		* @param {number} i0
		* @param {number} i1
		* @param {number} i2
		* @param {number} a
		* @param {number} b
		* @param {number} c
		* @private
		*/
		_addTriangle(i0, i1, i2, a, b, c) {
			const t = this.trianglesLen;
			this._triangles[t] = i0;
			this._triangles[t + 1] = i1;
			this._triangles[t + 2] = i2;
			this._link(t, a);
			this._link(t + 1, b);
			this._link(t + 2, c);
			this.trianglesLen += 3;
			return t;
		}
	};
	/**
	* Monotonically increases with real angle, but doesn't need expensive trigonometry.
	*
	* @param {number} dx
	* @param {number} dy
	*/
	function pseudoAngle(dx, dy) {
		const p = dx / (Math.abs(dx) + Math.abs(dy));
		return (dy > 0 ? 3 - p : 1 + p) / 4;
	}
	/**
	* Squared distance between two points.
	*
	* @param {number} ax
	* @param {number} ay
	* @param {number} bx
	* @param {number} by
	*/
	function dist(ax, ay, bx, by) {
		const dx = ax - bx;
		const dy = ay - by;
		return dx * dx + dy * dy;
	}
	/**
	* Check whether point P is inside a circle formed by points A, B, C.
	*
	* @param {number} ax
	* @param {number} ay
	* @param {number} bx
	* @param {number} by
	* @param {number} cx
	* @param {number} cy
	* @param {number} px
	* @param {number} py
	*/
	function inCircle(ax, ay, bx, by, cx, cy, px, py) {
		const dx = ax - px;
		const dy = ay - py;
		const ex = bx - px;
		const ey = by - py;
		const fx = cx - px;
		const fy = cy - py;
		const ap = dx * dx + dy * dy;
		const bp = ex * ex + ey * ey;
		const cp = fx * fx + fy * fy;
		return dx * (ey * cp - bp * fy) - dy * (ex * cp - bp * fx) + ap * (ex * fy - ey * fx) < 0;
	}
	/**
	* Squared radius of the circle formed by points A, B, C.
	*
	* @param {number} ax
	* @param {number} ay
	* @param {number} bx
	* @param {number} by
	* @param {number} cx
	* @param {number} cy
	*/
	function circumradius(ax, ay, bx, by, cx, cy) {
		const dx = bx - ax;
		const dy = by - ay;
		const ex = cx - ax;
		const ey = cy - ay;
		const bl = dx * dx + dy * dy;
		const cl = ex * ex + ey * ey;
		const d = .5 / (dx * ey - dy * ex);
		const x = (ey * bl - dy * cl) * d;
		const y = (dx * cl - ex * bl) * d;
		return x * x + y * y;
	}
	/**
	* Get coordinates of a circumcenter for points A, B, C.
	*
	* @param {number} ax
	* @param {number} ay
	* @param {number} bx
	* @param {number} by
	* @param {number} cx
	* @param {number} cy
	*/
	function circumcenter(ax, ay, bx, by, cx, cy) {
		const dx = bx - ax;
		const dy = by - ay;
		const ex = cx - ax;
		const ey = cy - ay;
		const bl = dx * dx + dy * dy;
		const cl = ex * ex + ey * ey;
		const d = .5 / (dx * ey - dy * ex);
		return {
			x: ax + (ey * bl - dy * cl) * d,
			y: ay + (dx * cl - ex * bl) * d
		};
	}
	/**
	* Sort points by distance via an array of point indices and an array of calculated distances.
	*
	* @param {Uint32Array} ids
	* @param {Float64Array} dists
	* @param {number} left
	* @param {number} right
	*/
	function quicksort(ids, dists, left, right) {
		if (right - left <= 20) for (let i = left + 1; i <= right; i++) {
			const temp = ids[i];
			const tempDist = dists[temp];
			let j = i - 1;
			while (j >= left && dists[ids[j]] > tempDist) ids[j + 1] = ids[j--];
			ids[j + 1] = temp;
		}
		else {
			const median = left + right >> 1;
			let i = left + 1;
			let j = right;
			swap(ids, median, i);
			if (dists[ids[left]] > dists[ids[right]]) swap(ids, left, right);
			if (dists[ids[i]] > dists[ids[right]]) swap(ids, i, right);
			if (dists[ids[left]] > dists[ids[i]]) swap(ids, left, i);
			const temp = ids[i];
			const tempDist = dists[temp];
			while (true) {
				do
					i++;
				while (dists[ids[i]] < tempDist);
				do
					j--;
				while (dists[ids[j]] > tempDist);
				if (j < i) break;
				swap(ids, i, j);
			}
			ids[left + 1] = ids[j];
			ids[j] = temp;
			if (right - i + 1 >= j - left) {
				quicksort(ids, dists, i, right);
				quicksort(ids, dists, left, j - 1);
			} else {
				quicksort(ids, dists, left, j - 1);
				quicksort(ids, dists, i, right);
			}
		}
	}
	/**
	* @param {Uint32Array} arr
	* @param {number} i
	* @param {number} j
	*/
	function swap(arr, i, j) {
		const tmp = arr[i];
		arr[i] = arr[j];
		arr[j] = tmp;
	}
	/** @param {[number, number]} p */
	function defaultGetX(p) {
		return p[0];
	}
	/** @param {[number, number]} p */
	function defaultGetY(p) {
		return p[1];
	}
	var epsilon$2 = 1e-6;
	var Path = class {
		constructor() {
			this._x0 = this._y0 = this._x1 = this._y1 = null;
			this._ = "";
		}
		moveTo(x, y) {
			this._ += `M${this._x0 = this._x1 = +x},${this._y0 = this._y1 = +y}`;
		}
		closePath() {
			if (this._x1 !== null) {
				this._x1 = this._x0, this._y1 = this._y0;
				this._ += "Z";
			}
		}
		lineTo(x, y) {
			this._ += `L${this._x1 = +x},${this._y1 = +y}`;
		}
		arc(x, y, r) {
			x = +x, y = +y, r = +r;
			const x0 = x + r;
			const y0 = y;
			if (r < 0) throw new Error("negative radius");
			if (this._x1 === null) this._ += `M${x0},${y0}`;
			else if (Math.abs(this._x1 - x0) > epsilon$2 || Math.abs(this._y1 - y0) > epsilon$2) this._ += "L" + x0 + "," + y0;
			if (!r) return;
			this._ += `A${r},${r},0,1,1,${x - r},${y}A${r},${r},0,1,1,${this._x1 = x0},${this._y1 = y0}`;
		}
		rect(x, y, w, h) {
			this._ += `M${this._x0 = this._x1 = +x},${this._y0 = this._y1 = +y}h${+w}v${+h}h${-w}Z`;
		}
		value() {
			return this._ || null;
		}
	};
	var Polygon = class {
		constructor() {
			this._ = [];
		}
		moveTo(x, y) {
			this._.push([x, y]);
		}
		closePath() {
			this._.push(this._[0].slice());
		}
		lineTo(x, y) {
			this._.push([x, y]);
		}
		value() {
			return this._.length ? this._ : null;
		}
	};
	var Voronoi = class {
		constructor(delaunay, [xmin, ymin, xmax, ymax] = [
			0,
			0,
			960,
			500
		]) {
			if (!((xmax = +xmax) >= (xmin = +xmin)) || !((ymax = +ymax) >= (ymin = +ymin))) throw new Error("invalid bounds");
			this.delaunay = delaunay;
			this._circumcenters = new Float64Array(delaunay.points.length * 2);
			this.vectors = new Float64Array(delaunay.points.length * 2);
			this.xmax = xmax, this.xmin = xmin;
			this.ymax = ymax, this.ymin = ymin;
			this._init();
		}
		update() {
			this.delaunay.update();
			this._init();
			return this;
		}
		_init() {
			const { delaunay: { points, hull, triangles }, vectors } = this;
			let bx, by;
			const circumcenters = this.circumcenters = this._circumcenters.subarray(0, triangles.length / 3 * 2);
			for (let i = 0, j = 0, n = triangles.length, x, y; i < n; i += 3, j += 2) {
				const t1 = triangles[i] * 2;
				const t2 = triangles[i + 1] * 2;
				const t3 = triangles[i + 2] * 2;
				const x1 = points[t1];
				const y1 = points[t1 + 1];
				const x2 = points[t2];
				const y2 = points[t2 + 1];
				const x3 = points[t3];
				const y3 = points[t3 + 1];
				const dx = x2 - x1;
				const dy = y2 - y1;
				const ex = x3 - x1;
				const ey = y3 - y1;
				const ab = (dx * ey - dy * ex) * 2;
				if (Math.abs(ab) < 1e-9) {
					if (bx === void 0) {
						bx = by = 0;
						for (const i of hull) bx += points[i * 2], by += points[i * 2 + 1];
						bx /= hull.length, by /= hull.length;
					}
					const a = 1e9 * Math.sign((bx - x1) * ey - (by - y1) * ex);
					x = (x1 + x3) / 2 - a * ey;
					y = (y1 + y3) / 2 + a * ex;
				} else {
					const d = 1 / ab;
					const bl = dx * dx + dy * dy;
					const cl = ex * ex + ey * ey;
					x = x1 + (ey * bl - dy * cl) * d;
					y = y1 + (dx * cl - ex * bl) * d;
				}
				circumcenters[j] = x;
				circumcenters[j + 1] = y;
			}
			let h = hull[hull.length - 1];
			let p0, p1 = h * 4;
			let x0, x1 = points[2 * h];
			let y0, y1 = points[2 * h + 1];
			vectors.fill(0);
			for (let i = 0; i < hull.length; ++i) {
				h = hull[i];
				p0 = p1, x0 = x1, y0 = y1;
				p1 = h * 4, x1 = points[2 * h], y1 = points[2 * h + 1];
				vectors[p0 + 2] = vectors[p1] = y0 - y1;
				vectors[p0 + 3] = vectors[p1 + 1] = x1 - x0;
			}
		}
		render(context) {
			const buffer = context == null ? context = new Path() : void 0;
			const { delaunay: { halfedges, inedges, hull }, circumcenters, vectors } = this;
			if (hull.length <= 1) return null;
			for (let i = 0, n = halfedges.length; i < n; ++i) {
				const j = halfedges[i];
				if (j < i) continue;
				const ti = Math.floor(i / 3) * 2;
				const tj = Math.floor(j / 3) * 2;
				const xi = circumcenters[ti];
				const yi = circumcenters[ti + 1];
				const xj = circumcenters[tj];
				const yj = circumcenters[tj + 1];
				this._renderSegment(xi, yi, xj, yj, context);
			}
			let h0, h1 = hull[hull.length - 1];
			for (let i = 0; i < hull.length; ++i) {
				h0 = h1, h1 = hull[i];
				const t = Math.floor(inedges[h1] / 3) * 2;
				const x = circumcenters[t];
				const y = circumcenters[t + 1];
				const v = h0 * 4;
				const p = this._project(x, y, vectors[v + 2], vectors[v + 3]);
				if (p) this._renderSegment(x, y, p[0], p[1], context);
			}
			return buffer && buffer.value();
		}
		renderBounds(context) {
			const buffer = context == null ? context = new Path() : void 0;
			context.rect(this.xmin, this.ymin, this.xmax - this.xmin, this.ymax - this.ymin);
			return buffer && buffer.value();
		}
		renderCell(i, context) {
			const buffer = context == null ? context = new Path() : void 0;
			const points = this._clip(i);
			if (points === null || !points.length) return;
			context.moveTo(points[0], points[1]);
			let n = points.length;
			while (points[0] === points[n - 2] && points[1] === points[n - 1] && n > 1) n -= 2;
			for (let i = 2; i < n; i += 2) if (points[i] !== points[i - 2] || points[i + 1] !== points[i - 1]) context.lineTo(points[i], points[i + 1]);
			context.closePath();
			return buffer && buffer.value();
		}
		*cellPolygons() {
			const { delaunay: { points } } = this;
			for (let i = 0, n = points.length / 2; i < n; ++i) {
				const cell = this.cellPolygon(i);
				if (cell) cell.index = i, yield cell;
			}
		}
		cellPolygon(i) {
			const polygon = new Polygon();
			this.renderCell(i, polygon);
			return polygon.value();
		}
		_renderSegment(x0, y0, x1, y1, context) {
			let S;
			const c0 = this._regioncode(x0, y0);
			const c1 = this._regioncode(x1, y1);
			if (c0 === 0 && c1 === 0) {
				context.moveTo(x0, y0);
				context.lineTo(x1, y1);
			} else if (S = this._clipSegment(x0, y0, x1, y1, c0, c1)) {
				context.moveTo(S[0], S[1]);
				context.lineTo(S[2], S[3]);
			}
		}
		contains(i, x, y) {
			if ((x = +x, x !== x) || (y = +y, y !== y)) return false;
			return this.delaunay._step(i, x, y) === i;
		}
		*neighbors(i) {
			const ci = this._clip(i);
			if (ci) for (const j of this.delaunay.neighbors(i)) {
				const cj = this._clip(j);
				if (cj) {
					loop: for (let ai = 0, li = ci.length; ai < li; ai += 2) for (let aj = 0, lj = cj.length; aj < lj; aj += 2) if (ci[ai] === cj[aj] && ci[ai + 1] === cj[aj + 1] && ci[(ai + 2) % li] === cj[(aj + lj - 2) % lj] && ci[(ai + 3) % li] === cj[(aj + lj - 1) % lj]) {
						yield j;
						break loop;
					}
				}
			}
		}
		_cell(i) {
			const { circumcenters, delaunay: { inedges, halfedges, triangles } } = this;
			const e0 = inedges[i];
			if (e0 === -1) return null;
			const points = [];
			let e = e0;
			do {
				const t = Math.floor(e / 3);
				points.push(circumcenters[t * 2], circumcenters[t * 2 + 1]);
				e = e % 3 === 2 ? e - 2 : e + 1;
				if (triangles[e] !== i) break;
				e = halfedges[e];
			} while (e !== e0 && e !== -1);
			return points;
		}
		_clip(i) {
			if (i === 0 && this.delaunay.hull.length === 1) return [
				this.xmax,
				this.ymin,
				this.xmax,
				this.ymax,
				this.xmin,
				this.ymax,
				this.xmin,
				this.ymin
			];
			const points = this._cell(i);
			if (points === null) return null;
			const { vectors: V } = this;
			const v = i * 4;
			return this._simplify(V[v] || V[v + 1] ? this._clipInfinite(i, points, V[v], V[v + 1], V[v + 2], V[v + 3]) : this._clipFinite(i, points));
		}
		_clipFinite(i, points) {
			const n = points.length;
			let P = null;
			let x0, y0, x1 = points[n - 2], y1 = points[n - 1];
			let c0, c1 = this._regioncode(x1, y1);
			let e0, e1 = 0;
			for (let j = 0; j < n; j += 2) {
				x0 = x1, y0 = y1, x1 = points[j], y1 = points[j + 1];
				c0 = c1, c1 = this._regioncode(x1, y1);
				if (c0 === 0 && c1 === 0) {
					e0 = e1, e1 = 0;
					if (P) P.push(x1, y1);
					else P = [x1, y1];
				} else {
					let S, sx0, sy0, sx1, sy1;
					if (c0 === 0) {
						if ((S = this._clipSegment(x0, y0, x1, y1, c0, c1)) === null) continue;
						[sx0, sy0, sx1, sy1] = S;
					} else {
						if ((S = this._clipSegment(x1, y1, x0, y0, c1, c0)) === null) continue;
						[sx1, sy1, sx0, sy0] = S;
						e0 = e1, e1 = this._edgecode(sx0, sy0);
						if (e0 && e1) this._edge(i, e0, e1, P, P.length);
						if (P) P.push(sx0, sy0);
						else P = [sx0, sy0];
					}
					e0 = e1, e1 = this._edgecode(sx1, sy1);
					if (e0 && e1) this._edge(i, e0, e1, P, P.length);
					if (P) P.push(sx1, sy1);
					else P = [sx1, sy1];
				}
			}
			if (P) {
				e0 = e1, e1 = this._edgecode(P[0], P[1]);
				if (e0 && e1) this._edge(i, e0, e1, P, P.length);
			} else if (this.contains(i, (this.xmin + this.xmax) / 2, (this.ymin + this.ymax) / 2)) return [
				this.xmax,
				this.ymin,
				this.xmax,
				this.ymax,
				this.xmin,
				this.ymax,
				this.xmin,
				this.ymin
			];
			return P;
		}
		_clipSegment(x0, y0, x1, y1, c0, c1) {
			const flip = c0 < c1;
			if (flip) [x0, y0, x1, y1, c0, c1] = [
				x1,
				y1,
				x0,
				y0,
				c1,
				c0
			];
			while (true) {
				if (c0 === 0 && c1 === 0) return flip ? [
					x1,
					y1,
					x0,
					y0
				] : [
					x0,
					y0,
					x1,
					y1
				];
				if (c0 & c1) return null;
				let x, y, c = c0 || c1;
				if (c & 8) x = x0 + (x1 - x0) * (this.ymax - y0) / (y1 - y0), y = this.ymax;
				else if (c & 4) x = x0 + (x1 - x0) * (this.ymin - y0) / (y1 - y0), y = this.ymin;
				else if (c & 2) y = y0 + (y1 - y0) * (this.xmax - x0) / (x1 - x0), x = this.xmax;
				else y = y0 + (y1 - y0) * (this.xmin - x0) / (x1 - x0), x = this.xmin;
				if (c0) x0 = x, y0 = y, c0 = this._regioncode(x0, y0);
				else x1 = x, y1 = y, c1 = this._regioncode(x1, y1);
			}
		}
		_clipInfinite(i, points, vx0, vy0, vxn, vyn) {
			let P = Array.from(points), p;
			if (p = this._project(P[0], P[1], vx0, vy0)) P.unshift(p[0], p[1]);
			if (p = this._project(P[P.length - 2], P[P.length - 1], vxn, vyn)) P.push(p[0], p[1]);
			if (P = this._clipFinite(i, P)) for (let j = 0, n = P.length, c0, c1 = this._edgecode(P[n - 2], P[n - 1]); j < n; j += 2) {
				c0 = c1, c1 = this._edgecode(P[j], P[j + 1]);
				if (c0 && c1) j = this._edge(i, c0, c1, P, j), n = P.length;
			}
			else if (this.contains(i, (this.xmin + this.xmax) / 2, (this.ymin + this.ymax) / 2)) P = [
				this.xmin,
				this.ymin,
				this.xmax,
				this.ymin,
				this.xmax,
				this.ymax,
				this.xmin,
				this.ymax
			];
			return P;
		}
		_edge(i, e0, e1, P, j) {
			while (e0 !== e1) {
				let x, y;
				switch (e0) {
					case 5:
						e0 = 4;
						continue;
					case 4:
						e0 = 6, x = this.xmax, y = this.ymin;
						break;
					case 6:
						e0 = 2;
						continue;
					case 2:
						e0 = 10, x = this.xmax, y = this.ymax;
						break;
					case 10:
						e0 = 8;
						continue;
					case 8:
						e0 = 9, x = this.xmin, y = this.ymax;
						break;
					case 9:
						e0 = 1;
						continue;
					case 1: e0 = 5, x = this.xmin, y = this.ymin;
				}
				if ((P[j] !== x || P[j + 1] !== y) && this.contains(i, x, y)) P.splice(j, 0, x, y), j += 2;
			}
			return j;
		}
		_project(x0, y0, vx, vy) {
			let t = Infinity, c, x, y;
			if (vy < 0) {
				if (y0 <= this.ymin) return null;
				if ((c = (this.ymin - y0) / vy) < t) y = this.ymin, x = x0 + (t = c) * vx;
			} else if (vy > 0) {
				if (y0 >= this.ymax) return null;
				if ((c = (this.ymax - y0) / vy) < t) y = this.ymax, x = x0 + (t = c) * vx;
			}
			if (vx > 0) {
				if (x0 >= this.xmax) return null;
				if ((c = (this.xmax - x0) / vx) < t) x = this.xmax, y = y0 + (t = c) * vy;
			} else if (vx < 0) {
				if (x0 <= this.xmin) return null;
				if ((c = (this.xmin - x0) / vx) < t) x = this.xmin, y = y0 + (t = c) * vy;
			}
			return [x, y];
		}
		_edgecode(x, y) {
			return (x === this.xmin ? 1 : x === this.xmax ? 2 : 0) | (y === this.ymin ? 4 : y === this.ymax ? 8 : 0);
		}
		_regioncode(x, y) {
			return (x < this.xmin ? 1 : x > this.xmax ? 2 : 0) | (y < this.ymin ? 4 : y > this.ymax ? 8 : 0);
		}
		_simplify(P) {
			if (P && P.length > 4) {
				for (let i = 0; i < P.length; i += 2) {
					const j = (i + 2) % P.length, k = (i + 4) % P.length;
					if (P[i] === P[j] && P[j] === P[k] || P[i + 1] === P[j + 1] && P[j + 1] === P[k + 1]) P.splice(j, 2), i -= 2;
				}
				if (!P.length) P = null;
			}
			return P;
		}
	};
	var tau$1 = 2 * Math.PI;
	var pow$1 = Math.pow;
	function pointX(p) {
		return p[0];
	}
	function pointY(p) {
		return p[1];
	}
	function collinear(d) {
		const { triangles, coords } = d;
		for (let i = 0; i < triangles.length; i += 3) {
			const a = 2 * triangles[i], b = 2 * triangles[i + 1], c = 2 * triangles[i + 2];
			if ((coords[c] - coords[a]) * (coords[b + 1] - coords[a + 1]) - (coords[b] - coords[a]) * (coords[c + 1] - coords[a + 1]) > 1e-10) return false;
		}
		return true;
	}
	function jitter(x, y, r) {
		return [x + Math.sin(x + y) * r, y + Math.cos(x - y) * r];
	}
	var Delaunay = class Delaunay {
		static from(points, fx = pointX, fy = pointY, that) {
			return new Delaunay("length" in points ? flatArray(points, fx, fy, that) : Float64Array.from(flatIterable(points, fx, fy, that)));
		}
		constructor(points) {
			this._delaunator = new Delaunator(points);
			this.inedges = new Int32Array(points.length / 2);
			this._hullIndex = new Int32Array(points.length / 2);
			this.points = this._delaunator.coords;
			this._init();
		}
		update() {
			this._delaunator.update();
			this._init();
			return this;
		}
		_init() {
			const d = this._delaunator, points = this.points;
			if (d.hull && d.hull.length > 2 && collinear(d)) {
				this.collinear = Int32Array.from({ length: points.length / 2 }, (_, i) => i).sort((i, j) => points[2 * i] - points[2 * j] || points[2 * i + 1] - points[2 * j + 1]);
				const e = this.collinear[0], f = this.collinear[this.collinear.length - 1], bounds = [
					points[2 * e],
					points[2 * e + 1],
					points[2 * f],
					points[2 * f + 1]
				], r = 1e-8 * Math.hypot(bounds[3] - bounds[1], bounds[2] - bounds[0]);
				for (let i = 0, n = points.length / 2; i < n; ++i) {
					const p = jitter(points[2 * i], points[2 * i + 1], r);
					points[2 * i] = p[0];
					points[2 * i + 1] = p[1];
				}
				this._delaunator = new Delaunator(points);
			} else delete this.collinear;
			const halfedges = this.halfedges = this._delaunator.halfedges;
			const hull = this.hull = this._delaunator.hull;
			const triangles = this.triangles = this._delaunator.triangles;
			const inedges = this.inedges.fill(-1);
			const hullIndex = this._hullIndex.fill(-1);
			for (let e = 0, n = halfedges.length; e < n; ++e) {
				const p = triangles[e % 3 === 2 ? e - 2 : e + 1];
				if (halfedges[e] === -1 || inedges[p] === -1) inedges[p] = e;
			}
			for (let i = 0, n = hull.length; i < n; ++i) hullIndex[hull[i]] = i;
			if (hull.length <= 2 && hull.length > 0) {
				this.triangles = (/* @__PURE__ */ new Int32Array(3)).fill(-1);
				this.halfedges = (/* @__PURE__ */ new Int32Array(3)).fill(-1);
				this.triangles[0] = hull[0];
				inedges[hull[0]] = 1;
				if (hull.length === 2) {
					inedges[hull[1]] = 0;
					this.triangles[1] = hull[1];
					this.triangles[2] = hull[1];
				}
			}
		}
		voronoi(bounds) {
			return new Voronoi(this, bounds);
		}
		*neighbors(i) {
			const { inedges, hull, _hullIndex, halfedges, triangles, collinear } = this;
			if (collinear) {
				const l = collinear.indexOf(i);
				if (l > 0) yield collinear[l - 1];
				if (l < collinear.length - 1) yield collinear[l + 1];
				return;
			}
			const e0 = inedges[i];
			if (e0 === -1) return;
			let e = e0, p0 = -1;
			do {
				yield p0 = triangles[e];
				e = e % 3 === 2 ? e - 2 : e + 1;
				if (triangles[e] !== i) return;
				e = halfedges[e];
				if (e === -1) {
					const p = hull[(_hullIndex[i] + 1) % hull.length];
					if (p !== p0) yield p;
					return;
				}
			} while (e !== e0);
		}
		find(x, y, i = 0) {
			if ((x = +x, x !== x) || (y = +y, y !== y)) return -1;
			const i0 = i;
			let c;
			while ((c = this._step(i, x, y)) >= 0 && c !== i && c !== i0) i = c;
			return c;
		}
		_step(i, x, y) {
			const { inedges, hull, _hullIndex, halfedges, triangles, points } = this;
			if (points.length < 2) return -1;
			if (inedges[i] === -1) return (i + 1) % (points.length >> 1);
			let c = i;
			let dc = pow$1(x - points[i * 2], 2) + pow$1(y - points[i * 2 + 1], 2);
			const e0 = inedges[i];
			let e = e0;
			do {
				let t = triangles[e];
				const dt = pow$1(x - points[t * 2], 2) + pow$1(y - points[t * 2 + 1], 2);
				if (dt < dc) dc = dt, c = t;
				e = e % 3 === 2 ? e - 2 : e + 1;
				if (triangles[e] !== i) break;
				e = halfedges[e];
				if (e === -1) {
					e = hull[(_hullIndex[i] + 1) % hull.length];
					if (e !== t) {
						if (pow$1(x - points[e * 2], 2) + pow$1(y - points[e * 2 + 1], 2) < dc) return e;
					}
					break;
				}
			} while (e !== e0);
			return c;
		}
		render(context) {
			const buffer = context == null ? context = new Path() : void 0;
			const { points, halfedges, triangles } = this;
			for (let i = 0, n = halfedges.length; i < n; ++i) {
				const j = halfedges[i];
				if (j < i) continue;
				const ti = triangles[i] * 2;
				const tj = triangles[j] * 2;
				context.moveTo(points[ti], points[ti + 1]);
				context.lineTo(points[tj], points[tj + 1]);
			}
			this.renderHull(context);
			return buffer && buffer.value();
		}
		renderPoints(context, r) {
			if (r === void 0 && (!context || typeof context.moveTo !== "function")) r = context, context = null;
			r = r == void 0 ? 2 : +r;
			const buffer = context == null ? context = new Path() : void 0;
			const { points } = this;
			for (let i = 0, n = points.length & -2; i < n; i += 2) {
				const x = points[i], y = points[i + 1];
				context.moveTo(x + r, y);
				context.arc(x, y, r, 0, tau$1);
			}
			return buffer && buffer.value();
		}
		renderHull(context) {
			const buffer = context == null ? context = new Path() : void 0;
			const { hull, points } = this;
			const h = hull[0] * 2, n = hull.length;
			context.moveTo(points[h], points[h + 1]);
			for (let i = 1; i < n; ++i) {
				const h = 2 * hull[i];
				context.lineTo(points[h], points[h + 1]);
			}
			context.closePath();
			return buffer && buffer.value();
		}
		hullPolygon() {
			const polygon = new Polygon();
			this.renderHull(polygon);
			return polygon.value();
		}
		renderTriangle(i, context) {
			const buffer = context == null ? context = new Path() : void 0;
			const { points, triangles } = this;
			const t0 = triangles[i *= 3] * 2;
			const t1 = triangles[i + 1] * 2;
			const t2 = triangles[i + 2] * 2;
			context.moveTo(points[t0], points[t0 + 1]);
			context.lineTo(points[t1], points[t1 + 1]);
			context.lineTo(points[t2], points[t2 + 1]);
			context.closePath();
			return buffer && buffer.value();
		}
		*trianglePolygons() {
			const { triangles } = this;
			for (let i = 0, n = triangles.length / 3; i < n; ++i) yield this.trianglePolygon(i);
		}
		trianglePolygon(i) {
			const polygon = new Polygon();
			this.renderTriangle(i, polygon);
			return polygon.value();
		}
	};
	function flatArray(points, fx, fy, that) {
		const n = points.length;
		const array = new Float64Array(n * 2);
		for (let i = 0; i < n; ++i) {
			const p = points[i];
			array[i * 2] = fx.call(that, p, i, points);
			array[i * 2 + 1] = fy.call(that, p, i, points);
		}
		return array;
	}
	function* flatIterable(points, fx, fy, that) {
		let i = 0;
		for (const p of points) {
			yield fx.call(that, p, i, points);
			yield fy.call(that, p, i, points);
			++i;
		}
	}
	var EOL = {};
	var EOF = {};
	var QUOTE = 34;
	var NEWLINE = 10;
	var RETURN = 13;
	function objectConverter(columns) {
		return new Function("d", "return {" + columns.map(function(name, i) {
			return JSON.stringify(name) + ": d[" + i + "] || \"\"";
		}).join(",") + "}");
	}
	function customConverter(columns, f) {
		var object = objectConverter(columns);
		return function(row, i) {
			return f(object(row), i, columns);
		};
	}
	function inferColumns(rows) {
		var columnSet = Object.create(null), columns = [];
		rows.forEach(function(row) {
			for (var column in row) if (!(column in columnSet)) columns.push(columnSet[column] = column);
		});
		return columns;
	}
	function pad(value, width) {
		var s = value + "", length = s.length;
		return length < width ? new Array(width - length + 1).join(0) + s : s;
	}
	function formatYear(year) {
		return year < 0 ? "-" + pad(-year, 6) : year > 9999 ? "+" + pad(year, 6) : pad(year, 4);
	}
	function formatDate(date) {
		var hours = date.getUTCHours(), minutes = date.getUTCMinutes(), seconds = date.getUTCSeconds(), milliseconds = date.getUTCMilliseconds();
		return isNaN(date) ? "Invalid Date" : formatYear(date.getUTCFullYear()) + "-" + pad(date.getUTCMonth() + 1, 2) + "-" + pad(date.getUTCDate(), 2) + (milliseconds ? "T" + pad(hours, 2) + ":" + pad(minutes, 2) + ":" + pad(seconds, 2) + "." + pad(milliseconds, 3) + "Z" : seconds ? "T" + pad(hours, 2) + ":" + pad(minutes, 2) + ":" + pad(seconds, 2) + "Z" : minutes || hours ? "T" + pad(hours, 2) + ":" + pad(minutes, 2) + "Z" : "");
	}
	function dsv(delimiter) {
		var reFormat = new RegExp("[\"" + delimiter + "\n\r]"), DELIMITER = delimiter.charCodeAt(0);
		function parse(text, f) {
			var convert, columns, rows = parseRows(text, function(row, i) {
				if (convert) return convert(row, i - 1);
				columns = row, convert = f ? customConverter(row, f) : objectConverter(row);
			});
			rows.columns = columns || [];
			return rows;
		}
		function parseRows(text, f) {
			var rows = [], N = text.length, I = 0, n = 0, t, eof = N <= 0, eol = false;
			if (text.charCodeAt(N - 1) === NEWLINE) --N;
			if (text.charCodeAt(N - 1) === RETURN) --N;
			function token() {
				if (eof) return EOF;
				if (eol) return eol = false, EOL;
				var i, j = I, c;
				if (text.charCodeAt(j) === QUOTE) {
					while (I++ < N && text.charCodeAt(I) !== QUOTE || text.charCodeAt(++I) === QUOTE);
					if ((i = I) >= N) eof = true;
					else if ((c = text.charCodeAt(I++)) === NEWLINE) eol = true;
					else if (c === RETURN) {
						eol = true;
						if (text.charCodeAt(I) === NEWLINE) ++I;
					}
					return text.slice(j + 1, i - 1).replace(/""/g, "\"");
				}
				while (I < N) {
					if ((c = text.charCodeAt(i = I++)) === NEWLINE) eol = true;
					else if (c === RETURN) {
						eol = true;
						if (text.charCodeAt(I) === NEWLINE) ++I;
					} else if (c !== DELIMITER) continue;
					return text.slice(j, i);
				}
				return eof = true, text.slice(j, N);
			}
			while ((t = token()) !== EOF) {
				var row = [];
				while (t !== EOL && t !== EOF) row.push(t), t = token();
				if (f && (row = f(row, n++)) == null) continue;
				rows.push(row);
			}
			return rows;
		}
		function preformatBody(rows, columns) {
			return rows.map(function(row) {
				return columns.map(function(column) {
					return formatValue(row[column]);
				}).join(delimiter);
			});
		}
		function format(rows, columns) {
			if (columns == null) columns = inferColumns(rows);
			return [columns.map(formatValue).join(delimiter)].concat(preformatBody(rows, columns)).join("\n");
		}
		function formatBody(rows, columns) {
			if (columns == null) columns = inferColumns(rows);
			return preformatBody(rows, columns).join("\n");
		}
		function formatRows(rows) {
			return rows.map(formatRow).join("\n");
		}
		function formatRow(row) {
			return row.map(formatValue).join(delimiter);
		}
		function formatValue(value) {
			return value == null ? "" : value instanceof Date ? formatDate(value) : reFormat.test(value += "") ? "\"" + value.replace(/"/g, "\"\"") + "\"" : value;
		}
		return {
			parse,
			parseRows,
			format,
			formatBody,
			formatRows,
			formatRow,
			formatValue
		};
	}
	var csv = dsv(",");
	csv.parse;
	csv.parseRows;
	csv.format;
	csv.formatBody;
	csv.formatRows;
	csv.formatRow;
	csv.formatValue;
	var tsv = dsv("	");
	tsv.parse;
	tsv.parseRows;
	tsv.format;
	tsv.formatBody;
	tsv.formatRows;
	tsv.formatRow;
	tsv.formatValue;
	(/* @__PURE__ */ new Date("2019-01-01T00:00")).getHours() || (/* @__PURE__ */ new Date("2019-07-01T00:00")).getHours();
	function formatDecimal(x) {
		return Math.abs(x = Math.round(x)) >= 1e21 ? x.toLocaleString("en").replace(/,/g, "") : x.toString(10);
	}
	function formatDecimalParts(x, p) {
		if (!isFinite(x) || x === 0) return null;
		var i = (x = p ? x.toExponential(p - 1) : x.toExponential()).indexOf("e"), coefficient = x.slice(0, i);
		return [coefficient.length > 1 ? coefficient[0] + coefficient.slice(2) : coefficient, +x.slice(i + 1)];
	}
	function exponent(x) {
		return x = formatDecimalParts(Math.abs(x)), x ? x[1] : NaN;
	}
	function formatGroup(grouping, thousands) {
		return function(value, width) {
			var i = value.length, t = [], j = 0, g = grouping[0], length = 0;
			while (i > 0 && g > 0) {
				if (length + g + 1 > width) g = Math.max(1, width - length);
				t.push(value.substring(i -= g, i + g));
				if ((length += g + 1) > width) break;
				g = grouping[j = (j + 1) % grouping.length];
			}
			return t.reverse().join(thousands);
		};
	}
	function formatNumerals(numerals) {
		return function(value) {
			return value.replace(/[0-9]/g, function(i) {
				return numerals[+i];
			});
		};
	}
	var re = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
	function formatSpecifier(specifier) {
		if (!(match = re.exec(specifier))) throw new Error("invalid format: " + specifier);
		var match;
		return new FormatSpecifier({
			fill: match[1],
			align: match[2],
			sign: match[3],
			symbol: match[4],
			zero: match[5],
			width: match[6],
			comma: match[7],
			precision: match[8] && match[8].slice(1),
			trim: match[9],
			type: match[10]
		});
	}
	formatSpecifier.prototype = FormatSpecifier.prototype;
	function FormatSpecifier(specifier) {
		this.fill = specifier.fill === void 0 ? " " : specifier.fill + "";
		this.align = specifier.align === void 0 ? ">" : specifier.align + "";
		this.sign = specifier.sign === void 0 ? "-" : specifier.sign + "";
		this.symbol = specifier.symbol === void 0 ? "" : specifier.symbol + "";
		this.zero = !!specifier.zero;
		this.width = specifier.width === void 0 ? void 0 : +specifier.width;
		this.comma = !!specifier.comma;
		this.precision = specifier.precision === void 0 ? void 0 : +specifier.precision;
		this.trim = !!specifier.trim;
		this.type = specifier.type === void 0 ? "" : specifier.type + "";
	}
	FormatSpecifier.prototype.toString = function() {
		return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
	};
	function formatTrim(s) {
		out: for (var n = s.length, i = 1, i0 = -1, i1; i < n; ++i) switch (s[i]) {
			case ".":
				i0 = i1 = i;
				break;
			case "0":
				if (i0 === 0) i0 = i;
				i1 = i;
				break;
			default:
				if (!+s[i]) break out;
				if (i0 > 0) i0 = 0;
		}
		return i0 > 0 ? s.slice(0, i0) + s.slice(i1 + 1) : s;
	}
	var prefixExponent;
	function formatPrefixAuto(x, p) {
		var d = formatDecimalParts(x, p);
		if (!d) return prefixExponent = void 0, x.toPrecision(p);
		var coefficient = d[0], exponent = d[1], i = exponent - (prefixExponent = Math.max(-8, Math.min(8, Math.floor(exponent / 3))) * 3) + 1, n = coefficient.length;
		return i === n ? coefficient : i > n ? coefficient + new Array(i - n + 1).join("0") : i > 0 ? coefficient.slice(0, i) + "." + coefficient.slice(i) : "0." + new Array(1 - i).join("0") + formatDecimalParts(x, Math.max(0, p + i - 1))[0];
	}
	function formatRounded(x, p) {
		var d = formatDecimalParts(x, p);
		if (!d) return x + "";
		var coefficient = d[0], exponent = d[1];
		return exponent < 0 ? "0." + new Array(-exponent).join("0") + coefficient : coefficient.length > exponent + 1 ? coefficient.slice(0, exponent + 1) + "." + coefficient.slice(exponent + 1) : coefficient + new Array(exponent - coefficient.length + 2).join("0");
	}
	var formatTypes = {
		"%": (x, p) => (x * 100).toFixed(p),
		"b": (x) => Math.round(x).toString(2),
		"c": (x) => x + "",
		"d": formatDecimal,
		"e": (x, p) => x.toExponential(p),
		"f": (x, p) => x.toFixed(p),
		"g": (x, p) => x.toPrecision(p),
		"o": (x) => Math.round(x).toString(8),
		"p": (x, p) => formatRounded(x * 100, p),
		"r": formatRounded,
		"s": formatPrefixAuto,
		"X": (x) => Math.round(x).toString(16).toUpperCase(),
		"x": (x) => Math.round(x).toString(16)
	};
	function identity(x) {
		return x;
	}
	var map = Array.prototype.map;
	var prefixes = [
		"y",
		"z",
		"a",
		"f",
		"p",
		"n",
		"µ",
		"m",
		"",
		"k",
		"M",
		"G",
		"T",
		"P",
		"E",
		"Z",
		"Y"
	];
	function formatLocale(locale) {
		var group = locale.grouping === void 0 || locale.thousands === void 0 ? identity : formatGroup(map.call(locale.grouping, Number), locale.thousands + ""), currencyPrefix = locale.currency === void 0 ? "" : locale.currency[0] + "", currencySuffix = locale.currency === void 0 ? "" : locale.currency[1] + "", decimal = locale.decimal === void 0 ? "." : locale.decimal + "", numerals = locale.numerals === void 0 ? identity : formatNumerals(map.call(locale.numerals, String)), percent = locale.percent === void 0 ? "%" : locale.percent + "", minus = locale.minus === void 0 ? "−" : locale.minus + "", nan = locale.nan === void 0 ? "NaN" : locale.nan + "";
		function newFormat(specifier, options) {
			specifier = formatSpecifier(specifier);
			var fill = specifier.fill, align = specifier.align, sign = specifier.sign, symbol = specifier.symbol, zero = specifier.zero, width = specifier.width, comma = specifier.comma, precision = specifier.precision, trim = specifier.trim, type = specifier.type;
			if (type === "n") comma = true, type = "g";
			else if (!formatTypes[type]) precision === void 0 && (precision = 12), trim = true, type = "g";
			if (zero || fill === "0" && align === "=") zero = true, fill = "0", align = "=";
			var prefix = (options && options.prefix !== void 0 ? options.prefix : "") + (symbol === "$" ? currencyPrefix : symbol === "#" && /[boxX]/.test(type) ? "0" + type.toLowerCase() : ""), suffix = (symbol === "$" ? currencySuffix : /[%p]/.test(type) ? percent : "") + (options && options.suffix !== void 0 ? options.suffix : "");
			var formatType = formatTypes[type], maybeSuffix = /[defgprs%]/.test(type);
			precision = precision === void 0 ? 6 : /[gprs]/.test(type) ? Math.max(1, Math.min(21, precision)) : Math.max(0, Math.min(20, precision));
			function format(value) {
				var valuePrefix = prefix, valueSuffix = suffix, i, n, c;
				if (type === "c") {
					valueSuffix = formatType(value) + valueSuffix;
					value = "";
				} else {
					value = +value;
					var valueNegative = value < 0 || 1 / value < 0;
					value = isNaN(value) ? nan : formatType(Math.abs(value), precision);
					if (trim) value = formatTrim(value);
					if (valueNegative && +value === 0 && sign !== "+") valueNegative = false;
					valuePrefix = (valueNegative ? sign === "(" ? sign : minus : sign === "-" || sign === "(" ? "" : sign) + valuePrefix;
					valueSuffix = (type === "s" && !isNaN(value) && prefixExponent !== void 0 ? prefixes[8 + prefixExponent / 3] : "") + valueSuffix + (valueNegative && sign === "(" ? ")" : "");
					if (maybeSuffix) {
						i = -1, n = value.length;
						while (++i < n) if (c = value.charCodeAt(i), 48 > c || c > 57) {
							valueSuffix = (c === 46 ? decimal + value.slice(i + 1) : value.slice(i)) + valueSuffix;
							value = value.slice(0, i);
							break;
						}
					}
				}
				if (comma && !zero) value = group(value, Infinity);
				var length = valuePrefix.length + value.length + valueSuffix.length, padding = length < width ? new Array(width - length + 1).join(fill) : "";
				if (comma && zero) value = group(padding + value, padding.length ? width - valueSuffix.length : Infinity), padding = "";
				switch (align) {
					case "<":
						value = valuePrefix + value + valueSuffix + padding;
						break;
					case "=":
						value = valuePrefix + padding + value + valueSuffix;
						break;
					case "^":
						value = padding.slice(0, length = padding.length >> 1) + valuePrefix + value + valueSuffix + padding.slice(length);
						break;
					default: value = padding + valuePrefix + value + valueSuffix;
				}
				return numerals(value);
			}
			format.toString = function() {
				return specifier + "";
			};
			return format;
		}
		function formatPrefix(specifier, value) {
			var e = Math.max(-8, Math.min(8, Math.floor(exponent(value) / 3))) * 3, k = Math.pow(10, -e), f = newFormat((specifier = formatSpecifier(specifier), specifier.type = "f", specifier), { suffix: prefixes[8 + e / 3] });
			return function(value) {
				return f(k * value);
			};
		}
		return {
			format: newFormat,
			formatPrefix
		};
	}
	var locale;
	var format;
	var formatPrefix;
	defaultLocale({
		thousands: ",",
		grouping: [3],
		currency: ["$", ""]
	});
	function defaultLocale(definition) {
		locale = formatLocale(definition);
		format = locale.format;
		formatPrefix = locale.formatPrefix;
		return locale;
	}
	function precisionFixed(step) {
		return Math.max(0, -exponent(Math.abs(step)));
	}
	function precisionPrefix(step, value) {
		return Math.max(0, Math.max(-8, Math.min(8, Math.floor(exponent(value) / 3))) * 3 - exponent(Math.abs(step)));
	}
	function precisionRound(step, max) {
		step = Math.abs(step), max = Math.abs(max) - step;
		return Math.max(0, exponent(max) - exponent(step)) + 1;
	}
	function count(node) {
		var sum = 0, children = node.children, i = children && children.length;
		if (!i) sum = 1;
		else while (--i >= 0) sum += children[i].value;
		node.value = sum;
	}
	function node_count() {
		return this.eachAfter(count);
	}
	function node_each(callback, that) {
		let index = -1;
		for (const node of this) callback.call(that, node, ++index, this);
		return this;
	}
	function node_eachBefore(callback, that) {
		var node = this, nodes = [node], children, i, index = -1;
		while (node = nodes.pop()) {
			callback.call(that, node, ++index, this);
			if (children = node.children) for (i = children.length - 1; i >= 0; --i) nodes.push(children[i]);
		}
		return this;
	}
	function node_eachAfter(callback, that) {
		var node = this, nodes = [node], next = [], children, i, n, index = -1;
		while (node = nodes.pop()) {
			next.push(node);
			if (children = node.children) for (i = 0, n = children.length; i < n; ++i) nodes.push(children[i]);
		}
		while (node = next.pop()) callback.call(that, node, ++index, this);
		return this;
	}
	function node_find(callback, that) {
		let index = -1;
		for (const node of this) if (callback.call(that, node, ++index, this)) return node;
	}
	function node_sum(value) {
		return this.eachAfter(function(node) {
			var sum = +value(node.data) || 0, children = node.children, i = children && children.length;
			while (--i >= 0) sum += children[i].value;
			node.value = sum;
		});
	}
	function node_sort(compare) {
		return this.eachBefore(function(node) {
			if (node.children) node.children.sort(compare);
		});
	}
	function node_path(end) {
		var start = this, ancestor = leastCommonAncestor(start, end), nodes = [start];
		while (start !== ancestor) {
			start = start.parent;
			nodes.push(start);
		}
		var k = nodes.length;
		while (end !== ancestor) {
			nodes.splice(k, 0, end);
			end = end.parent;
		}
		return nodes;
	}
	function leastCommonAncestor(a, b) {
		if (a === b) return a;
		var aNodes = a.ancestors(), bNodes = b.ancestors(), c = null;
		a = aNodes.pop();
		b = bNodes.pop();
		while (a === b) {
			c = a;
			a = aNodes.pop();
			b = bNodes.pop();
		}
		return c;
	}
	function node_ancestors() {
		var node = this, nodes = [node];
		while (node = node.parent) nodes.push(node);
		return nodes;
	}
	function node_descendants() {
		return Array.from(this);
	}
	function node_leaves() {
		var leaves = [];
		this.eachBefore(function(node) {
			if (!node.children) leaves.push(node);
		});
		return leaves;
	}
	function node_links() {
		var root = this, links = [];
		root.each(function(node) {
			if (node !== root) links.push({
				source: node.parent,
				target: node
			});
		});
		return links;
	}
	function* node_iterator() {
		var node = this, current, next = [node], children, i, n;
		do {
			current = next.reverse(), next = [];
			while (node = current.pop()) {
				yield node;
				if (children = node.children) for (i = 0, n = children.length; i < n; ++i) next.push(children[i]);
			}
		} while (next.length);
	}
	function hierarchy(data, children) {
		if (data instanceof Map) {
			data = [void 0, data];
			if (children === void 0) children = mapChildren;
		} else if (children === void 0) children = objectChildren;
		var root = new Node$1(data), node, nodes = [root], child, childs, i, n;
		while (node = nodes.pop()) if ((childs = children(node.data)) && (n = (childs = Array.from(childs)).length)) {
			node.children = childs;
			for (i = n - 1; i >= 0; --i) {
				nodes.push(child = childs[i] = new Node$1(childs[i]));
				child.parent = node;
				child.depth = node.depth + 1;
			}
		}
		return root.eachBefore(computeHeight);
	}
	function node_copy() {
		return hierarchy(this).eachBefore(copyData);
	}
	function objectChildren(d) {
		return d.children;
	}
	function mapChildren(d) {
		return Array.isArray(d) ? d[1] : null;
	}
	function copyData(node) {
		if (node.data.value !== void 0) node.value = node.data.value;
		node.data = node.data.data;
	}
	function computeHeight(node) {
		var height = 0;
		do
			node.height = height;
		while ((node = node.parent) && node.height < ++height);
	}
	function Node$1(data) {
		this.data = data;
		this.depth = this.height = 0;
		this.parent = null;
	}
	Node$1.prototype = hierarchy.prototype = {
		constructor: Node$1,
		count: node_count,
		each: node_each,
		eachAfter: node_eachAfter,
		eachBefore: node_eachBefore,
		find: node_find,
		sum: node_sum,
		sort: node_sort,
		path: node_path,
		ancestors: node_ancestors,
		descendants: node_descendants,
		leaves: node_leaves,
		links: node_links,
		copy: node_copy,
		[Symbol.iterator]: node_iterator
	};
	function treemapDice(parent, x0, y0, x1, y1) {
		var nodes = parent.children, node, i = -1, n = nodes.length, k = parent.value && (x1 - x0) / parent.value;
		while (++i < n) {
			node = nodes[i], node.y0 = y0, node.y1 = y1;
			node.x0 = x0, node.x1 = x0 += node.value * k;
		}
	}
	function defaultSeparation(a, b) {
		return a.parent === b.parent ? 1 : 2;
	}
	function nextLeft(v) {
		var children = v.children;
		return children ? children[0] : v.t;
	}
	function nextRight(v) {
		var children = v.children;
		return children ? children[children.length - 1] : v.t;
	}
	function moveSubtree(wm, wp, shift) {
		var change = shift / (wp.i - wm.i);
		wp.c -= change;
		wp.s += shift;
		wm.c += change;
		wp.z += shift;
		wp.m += shift;
	}
	function executeShifts(v) {
		var shift = 0, change = 0, children = v.children, i = children.length, w;
		while (--i >= 0) {
			w = children[i];
			w.z += shift;
			w.m += shift;
			shift += w.s + (change += w.c);
		}
	}
	function nextAncestor(vim, v, ancestor) {
		return vim.a.parent === v.parent ? vim.a : ancestor;
	}
	function TreeNode$1(node, i) {
		this._ = node;
		this.parent = null;
		this.children = null;
		this.A = null;
		this.a = this;
		this.z = 0;
		this.m = 0;
		this.c = 0;
		this.s = 0;
		this.t = null;
		this.i = i;
	}
	TreeNode$1.prototype = Object.create(Node$1.prototype);
	function treeRoot(root) {
		var tree = new TreeNode$1(root, 0), node, nodes = [tree], child, children, i, n;
		while (node = nodes.pop()) if (children = node._.children) {
			node.children = new Array(n = children.length);
			for (i = n - 1; i >= 0; --i) {
				nodes.push(child = node.children[i] = new TreeNode$1(children[i], i));
				child.parent = node;
			}
		}
		(tree.parent = new TreeNode$1(null, 0)).children = [tree];
		return tree;
	}
	function tree() {
		var separation = defaultSeparation, dx = 1, dy = 1, nodeSize = null;
		function tree(root) {
			var t = treeRoot(root);
			t.eachAfter(firstWalk), t.parent.m = -t.z;
			t.eachBefore(secondWalk);
			if (nodeSize) root.eachBefore(sizeNode);
			else {
				var left = root, right = root, bottom = root;
				root.eachBefore(function(node) {
					if (node.x < left.x) left = node;
					if (node.x > right.x) right = node;
					if (node.depth > bottom.depth) bottom = node;
				});
				var s = left === right ? 1 : separation(left, right) / 2, tx = s - left.x, kx = dx / (right.x + s + tx), ky = dy / (bottom.depth || 1);
				root.eachBefore(function(node) {
					node.x = (node.x + tx) * kx;
					node.y = node.depth * ky;
				});
			}
			return root;
		}
		function firstWalk(v) {
			var children = v.children, siblings = v.parent.children, w = v.i ? siblings[v.i - 1] : null;
			if (children) {
				executeShifts(v);
				var midpoint = (children[0].z + children[children.length - 1].z) / 2;
				if (w) {
					v.z = w.z + separation(v._, w._);
					v.m = v.z - midpoint;
				} else v.z = midpoint;
			} else if (w) v.z = w.z + separation(v._, w._);
			v.parent.A = apportion(v, w, v.parent.A || siblings[0]);
		}
		function secondWalk(v) {
			v._.x = v.z + v.parent.m;
			v.m += v.parent.m;
		}
		function apportion(v, w, ancestor) {
			if (w) {
				var vip = v, vop = v, vim = w, vom = vip.parent.children[0], sip = vip.m, sop = vop.m, sim = vim.m, som = vom.m, shift;
				while (vim = nextRight(vim), vip = nextLeft(vip), vim && vip) {
					vom = nextLeft(vom);
					vop = nextRight(vop);
					vop.a = v;
					shift = vim.z + sim - vip.z - sip + separation(vim._, vip._);
					if (shift > 0) {
						moveSubtree(nextAncestor(vim, v, ancestor), v, shift);
						sip += shift;
						sop += shift;
					}
					sim += vim.m;
					sip += vip.m;
					som += vom.m;
					sop += vop.m;
				}
				if (vim && !nextRight(vop)) {
					vop.t = vim;
					vop.m += sim - sop;
				}
				if (vip && !nextLeft(vom)) {
					vom.t = vip;
					vom.m += sip - som;
					ancestor = v;
				}
			}
			return ancestor;
		}
		function sizeNode(node) {
			node.x *= dx;
			node.y = node.depth * dy;
		}
		tree.separation = function(x) {
			return arguments.length ? (separation = x, tree) : separation;
		};
		tree.size = function(x) {
			return arguments.length ? (nodeSize = false, dx = +x[0], dy = +x[1], tree) : nodeSize ? null : [dx, dy];
		};
		tree.nodeSize = function(x) {
			return arguments.length ? (nodeSize = true, dx = +x[0], dy = +x[1], tree) : nodeSize ? [dx, dy] : null;
		};
		return tree;
	}
	function treemapSlice(parent, x0, y0, x1, y1) {
		var nodes = parent.children, node, i = -1, n = nodes.length, k = parent.value && (y1 - y0) / parent.value;
		while (++i < n) {
			node = nodes[i], node.x0 = x0, node.x1 = x1;
			node.y0 = y0, node.y1 = y0 += node.value * k;
		}
	}
	var phi = (1 + Math.sqrt(5)) / 2;
	function squarifyRatio(ratio, parent, x0, y0, x1, y1) {
		var rows = [], nodes = parent.children, row, nodeValue, i0 = 0, i1 = 0, n = nodes.length, dx, dy, value = parent.value, sumValue, minValue, maxValue, newRatio, minRatio, alpha, beta;
		while (i0 < n) {
			dx = x1 - x0, dy = y1 - y0;
			do
				sumValue = nodes[i1++].value;
			while (!sumValue && i1 < n);
			minValue = maxValue = sumValue;
			alpha = Math.max(dy / dx, dx / dy) / (value * ratio);
			beta = sumValue * sumValue * alpha;
			minRatio = Math.max(maxValue / beta, beta / minValue);
			for (; i1 < n; ++i1) {
				sumValue += nodeValue = nodes[i1].value;
				if (nodeValue < minValue) minValue = nodeValue;
				if (nodeValue > maxValue) maxValue = nodeValue;
				beta = sumValue * sumValue * alpha;
				newRatio = Math.max(maxValue / beta, beta / minValue);
				if (newRatio > minRatio) {
					sumValue -= nodeValue;
					break;
				}
				minRatio = newRatio;
			}
			rows.push(row = {
				value: sumValue,
				dice: dx < dy,
				children: nodes.slice(i0, i1)
			});
			if (row.dice) treemapDice(row, x0, y0, x1, value ? y0 += dy * sumValue / value : y1);
			else treemapSlice(row, x0, y0, value ? x0 += dx * sumValue / value : x1, y1);
			value -= sumValue, i0 = i1;
		}
		return rows;
	}
	(function custom(ratio) {
		function squarify(parent, x0, y0, x1, y1) {
			squarifyRatio(ratio, parent, x0, y0, x1, y1);
		}
		squarify.ratio = function(x) {
			return custom((x = +x) > 1 ? x : 1);
		};
		return squarify;
	})(phi);
	(function custom(ratio) {
		function resquarify(parent, x0, y0, x1, y1) {
			if ((rows = parent._squarify) && rows.ratio === ratio) {
				var rows, row, nodes, i, j = -1, n, m = rows.length, value = parent.value;
				while (++j < m) {
					row = rows[j], nodes = row.children;
					for (i = row.value = 0, n = nodes.length; i < n; ++i) row.value += nodes[i].value;
					if (row.dice) treemapDice(row, x0, y0, x1, value ? y0 += (y1 - y0) * row.value / value : y1);
					else treemapSlice(row, x0, y0, value ? x0 += (x1 - x0) * row.value / value : x1, y1);
					value -= row.value;
				}
			} else {
				parent._squarify = rows = squarifyRatio(ratio, parent, x0, y0, x1, y1);
				rows.ratio = ratio;
			}
		}
		resquarify.ratio = function(x) {
			return custom((x = +x) > 1 ? x : 1);
		};
		return resquarify;
	})(phi);
	function initRange(domain, range) {
		switch (arguments.length) {
			case 0: break;
			case 1:
				this.range(domain);
				break;
			default: this.range(range).domain(domain);
		}
		return this;
	}
	function constants(x) {
		return function() {
			return x;
		};
	}
	function number$1(x) {
		return +x;
	}
	var unit$1 = [0, 1];
	function identity$1(x) {
		return x;
	}
	function normalize$2(a, b) {
		return (b -= a = +a) ? function(x) {
			return (x - a) / b;
		} : constants(isNaN(b) ? NaN : .5);
	}
	function clamper(a, b) {
		var t;
		if (a > b) t = a, a = b, b = t;
		return function(x) {
			return Math.max(a, Math.min(b, x));
		};
	}
	function bimap(domain, range, interpolate) {
		var d0 = domain[0], d1 = domain[1], r0 = range[0], r1 = range[1];
		if (d1 < d0) d0 = normalize$2(d1, d0), r0 = interpolate(r1, r0);
		else d0 = normalize$2(d0, d1), r0 = interpolate(r0, r1);
		return function(x) {
			return r0(d0(x));
		};
	}
	function polymap(domain, range, interpolate) {
		var j = Math.min(domain.length, range.length) - 1, d = new Array(j), r = new Array(j), i = -1;
		if (domain[j] < domain[0]) {
			domain = domain.slice().reverse();
			range = range.slice().reverse();
		}
		while (++i < j) {
			d[i] = normalize$2(domain[i], domain[i + 1]);
			r[i] = interpolate(range[i], range[i + 1]);
		}
		return function(x) {
			var i = bisectRight(domain, x, 1, j) - 1;
			return r[i](d[i](x));
		};
	}
	function copy$1(source, target) {
		return target.domain(source.domain()).range(source.range()).interpolate(source.interpolate()).clamp(source.clamp()).unknown(source.unknown());
	}
	function transformer$2() {
		var domain = unit$1, range = unit$1, interpolate$1 = value, transform, untransform, unknown, clamp = identity$1, piecewise, output, input;
		function rescale() {
			var n = Math.min(domain.length, range.length);
			if (clamp !== identity$1) clamp = clamper(domain[0], domain[n - 1]);
			piecewise = n > 2 ? polymap : bimap;
			output = input = null;
			return scale;
		}
		function scale(x) {
			return x == null || isNaN(x = +x) ? unknown : (output || (output = piecewise(domain.map(transform), range, interpolate$1)))(transform(clamp(x)));
		}
		scale.invert = function(y) {
			return clamp(untransform((input || (input = piecewise(range, domain.map(transform), number)))(y)));
		};
		scale.domain = function(_) {
			return arguments.length ? (domain = Array.from(_, number$1), rescale()) : domain.slice();
		};
		scale.range = function(_) {
			return arguments.length ? (range = Array.from(_), rescale()) : range.slice();
		};
		scale.rangeRound = function(_) {
			return range = Array.from(_), interpolate$1 = round, rescale();
		};
		scale.clamp = function(_) {
			return arguments.length ? (clamp = _ ? true : identity$1, rescale()) : clamp !== identity$1;
		};
		scale.interpolate = function(_) {
			return arguments.length ? (interpolate$1 = _, rescale()) : interpolate$1;
		};
		scale.unknown = function(_) {
			return arguments.length ? (unknown = _, scale) : unknown;
		};
		return function(t, u) {
			transform = t, untransform = u;
			return rescale();
		};
	}
	function continuous() {
		return transformer$2()(identity$1, identity$1);
	}
	function tickFormat(start, stop, count, specifier) {
		var step = tickStep(start, stop, count), precision;
		specifier = formatSpecifier(specifier == null ? ",f" : specifier);
		switch (specifier.type) {
			case "s":
				var value = Math.max(Math.abs(start), Math.abs(stop));
				if (specifier.precision == null && !isNaN(precision = precisionPrefix(step, value))) specifier.precision = precision;
				return formatPrefix(specifier, value);
			case "":
			case "e":
			case "g":
			case "p":
			case "r":
				if (specifier.precision == null && !isNaN(precision = precisionRound(step, Math.max(Math.abs(start), Math.abs(stop))))) specifier.precision = precision - (specifier.type === "e");
				break;
			case "f":
			case "%": if (specifier.precision == null && !isNaN(precision = precisionFixed(step))) specifier.precision = precision - (specifier.type === "%") * 2;
		}
		return format(specifier);
	}
	function linearish(scale) {
		var domain = scale.domain;
		scale.ticks = function(count) {
			var d = domain();
			return ticks(d[0], d[d.length - 1], count == null ? 10 : count);
		};
		scale.tickFormat = function(count, specifier) {
			var d = domain();
			return tickFormat(d[0], d[d.length - 1], count == null ? 10 : count, specifier);
		};
		scale.nice = function(count) {
			if (count == null) count = 10;
			var d = domain();
			var i0 = 0;
			var i1 = d.length - 1;
			var start = d[i0];
			var stop = d[i1];
			var prestep;
			var step;
			var maxIter = 10;
			if (stop < start) {
				step = start, start = stop, stop = step;
				step = i0, i0 = i1, i1 = step;
			}
			while (maxIter-- > 0) {
				step = tickIncrement(start, stop, count);
				if (step === prestep) {
					d[i0] = start;
					d[i1] = stop;
					return domain(d);
				} else if (step > 0) {
					start = Math.floor(start / step) * step;
					stop = Math.ceil(stop / step) * step;
				} else if (step < 0) {
					start = Math.ceil(start * step) / step;
					stop = Math.floor(stop * step) / step;
				} else break;
				prestep = step;
			}
			return scale;
		};
		return scale;
	}
	function linear() {
		var scale = continuous();
		scale.copy = function() {
			return copy$1(scale, linear());
		};
		initRange.apply(scale, arguments);
		return linearish(scale);
	}
	function nice(domain, interval) {
		domain = domain.slice();
		var i0 = 0, i1 = domain.length - 1, x0 = domain[i0], x1 = domain[i1], t;
		if (x1 < x0) {
			t = i0, i0 = i1, i1 = t;
			t = x0, x0 = x1, x1 = t;
		}
		domain[i0] = interval.floor(x0);
		domain[i1] = interval.ceil(x1);
		return domain;
	}
	function transformLog(x) {
		return Math.log(x);
	}
	function transformExp(x) {
		return Math.exp(x);
	}
	function transformLogn(x) {
		return -Math.log(-x);
	}
	function transformExpn(x) {
		return -Math.exp(-x);
	}
	function pow10(x) {
		return isFinite(x) ? +("1e" + x) : x < 0 ? 0 : x;
	}
	function powp(base) {
		return base === 10 ? pow10 : base === Math.E ? Math.exp : (x) => Math.pow(base, x);
	}
	function logp(base) {
		return base === Math.E ? Math.log : base === 10 && Math.log10 || base === 2 && Math.log2 || (base = Math.log(base), (x) => Math.log(x) / base);
	}
	function reflect(f) {
		return (x, k) => -f(-x, k);
	}
	function loggish(transform) {
		const scale = transform(transformLog, transformExp);
		const domain = scale.domain;
		let base = 10;
		let logs;
		let pows;
		function rescale() {
			logs = logp(base), pows = powp(base);
			if (domain()[0] < 0) {
				logs = reflect(logs), pows = reflect(pows);
				transform(transformLogn, transformExpn);
			} else transform(transformLog, transformExp);
			return scale;
		}
		scale.base = function(_) {
			return arguments.length ? (base = +_, rescale()) : base;
		};
		scale.domain = function(_) {
			return arguments.length ? (domain(_), rescale()) : domain();
		};
		scale.ticks = (count) => {
			const d = domain();
			let u = d[0];
			let v = d[d.length - 1];
			const r = v < u;
			if (r) [u, v] = [v, u];
			let i = logs(u);
			let j = logs(v);
			let k;
			let t;
			const n = count == null ? 10 : +count;
			let z = [];
			if (!(base % 1) && j - i < n) {
				i = Math.floor(i), j = Math.ceil(j);
				if (u > 0) for (; i <= j; ++i) for (k = 1; k < base; ++k) {
					t = i < 0 ? k / pows(-i) : k * pows(i);
					if (t < u) continue;
					if (t > v) break;
					z.push(t);
				}
				else for (; i <= j; ++i) for (k = base - 1; k >= 1; --k) {
					t = i > 0 ? k / pows(-i) : k * pows(i);
					if (t < u) continue;
					if (t > v) break;
					z.push(t);
				}
				if (z.length * 2 < n) z = ticks(u, v, n);
			} else z = ticks(i, j, Math.min(j - i, n)).map(pows);
			return r ? z.reverse() : z;
		};
		scale.tickFormat = (count, specifier) => {
			if (count == null) count = 10;
			if (specifier == null) specifier = base === 10 ? "s" : ",";
			if (typeof specifier !== "function") {
				if (!(base % 1) && (specifier = formatSpecifier(specifier)).precision == null) specifier.trim = true;
				specifier = format(specifier);
			}
			if (count === Infinity) return specifier;
			const k = Math.max(1, base * count / scale.ticks().length);
			return (d) => {
				let i = d / pows(Math.round(logs(d)));
				if (i * base < base - .5) i *= base;
				return i <= k ? specifier(d) : "";
			};
		};
		scale.nice = () => {
			return domain(nice(domain(), {
				floor: (x) => pows(Math.floor(logs(x))),
				ceil: (x) => pows(Math.ceil(logs(x)))
			}));
		};
		return scale;
	}
	function log() {
		const scale = loggish(transformer$2()).domain([1, 10]);
		scale.copy = () => copy$1(scale, log()).base(scale.base());
		initRange.apply(scale, arguments);
		return scale;
	}
	function transformPow(exponent) {
		return function(x) {
			return x < 0 ? -Math.pow(-x, exponent) : Math.pow(x, exponent);
		};
	}
	function transformSqrt(x) {
		return x < 0 ? -Math.sqrt(-x) : Math.sqrt(x);
	}
	function transformSquare(x) {
		return x < 0 ? -x * x : x * x;
	}
	function powish(transform) {
		var scale = transform(identity$1, identity$1), exponent = 1;
		function rescale() {
			return exponent === 1 ? transform(identity$1, identity$1) : exponent === .5 ? transform(transformSqrt, transformSquare) : transform(transformPow(exponent), transformPow(1 / exponent));
		}
		scale.exponent = function(_) {
			return arguments.length ? (exponent = +_, rescale()) : exponent;
		};
		return linearish(scale);
	}
	function pow() {
		var scale = powish(transformer$2());
		scale.copy = function() {
			return copy$1(scale, pow()).exponent(scale.exponent());
		};
		initRange.apply(scale, arguments);
		return scale;
	}
	function sqrt$1() {
		return pow.apply(null, arguments).exponent(.5);
	}
	function colors(specifier) {
		var n = specifier.length / 6 | 0, colors = new Array(n), i = 0;
		while (i < n) colors[i] = "#" + specifier.slice(i * 6, ++i * 6);
		return colors;
	}
	colors("1f77b4ff7f0e2ca02cd627289467bd8c564be377c27f7f7fbcbd2217becf");
	colors("7fc97fbeaed4fdc086ffff99386cb0f0027fbf5b17666666");
	colors("1b9e77d95f027570b3e7298a66a61ee6ab02a6761d666666");
	colors("4269d0efb118ff725c6cc5b03ca951ff8ab7a463f297bbf59c6b4e9498a0");
	colors("a6cee31f78b4b2df8a33a02cfb9a99e31a1cfdbf6fff7f00cab2d66a3d9affff99b15928");
	colors("fbb4aeb3cde3ccebc5decbe4fed9a6ffffcce5d8bdfddaecf2f2f2");
	colors("b3e2cdfdcdaccbd5e8f4cae4e6f5c9fff2aef1e2cccccccc");
	colors("e41a1c377eb84daf4a984ea3ff7f00ffff33a65628f781bf999999");
	colors("66c2a5fc8d628da0cbe78ac3a6d854ffd92fe5c494b3b3b3");
	colors("8dd3c7ffffb3bebadafb807280b1d3fdb462b3de69fccde5d9d9d9bc80bdccebc5ffed6f");
	colors("4e79a7f28e2ce1575976b7b259a14fedc949af7aa1ff9da79c755fbab0ab");
	var ramp$1 = (scheme) => rgbBasis(scheme[scheme.length - 1]);
	ramp$1(new Array(3).concat("d8b365f5f5f55ab4ac", "a6611adfc27d80cdc1018571", "a6611adfc27df5f5f580cdc1018571", "8c510ad8b365f6e8c3c7eae55ab4ac01665e", "8c510ad8b365f6e8c3f5f5f5c7eae55ab4ac01665e", "8c510abf812ddfc27df6e8c3c7eae580cdc135978f01665e", "8c510abf812ddfc27df6e8c3f5f5f5c7eae580cdc135978f01665e", "5430058c510abf812ddfc27df6e8c3c7eae580cdc135978f01665e003c30", "5430058c510abf812ddfc27df6e8c3f5f5f5c7eae580cdc135978f01665e003c30").map(colors));
	ramp$1(new Array(3).concat("af8dc3f7f7f77fbf7b", "7b3294c2a5cfa6dba0008837", "7b3294c2a5cff7f7f7a6dba0008837", "762a83af8dc3e7d4e8d9f0d37fbf7b1b7837", "762a83af8dc3e7d4e8f7f7f7d9f0d37fbf7b1b7837", "762a839970abc2a5cfe7d4e8d9f0d3a6dba05aae611b7837", "762a839970abc2a5cfe7d4e8f7f7f7d9f0d3a6dba05aae611b7837", "40004b762a839970abc2a5cfe7d4e8d9f0d3a6dba05aae611b783700441b", "40004b762a839970abc2a5cfe7d4e8f7f7f7d9f0d3a6dba05aae611b783700441b").map(colors));
	ramp$1(new Array(3).concat("e9a3c9f7f7f7a1d76a", "d01c8bf1b6dab8e1864dac26", "d01c8bf1b6daf7f7f7b8e1864dac26", "c51b7de9a3c9fde0efe6f5d0a1d76a4d9221", "c51b7de9a3c9fde0eff7f7f7e6f5d0a1d76a4d9221", "c51b7dde77aef1b6dafde0efe6f5d0b8e1867fbc414d9221", "c51b7dde77aef1b6dafde0eff7f7f7e6f5d0b8e1867fbc414d9221", "8e0152c51b7dde77aef1b6dafde0efe6f5d0b8e1867fbc414d9221276419", "8e0152c51b7dde77aef1b6dafde0eff7f7f7e6f5d0b8e1867fbc414d9221276419").map(colors));
	ramp$1(new Array(3).concat("998ec3f7f7f7f1a340", "5e3c99b2abd2fdb863e66101", "5e3c99b2abd2f7f7f7fdb863e66101", "542788998ec3d8daebfee0b6f1a340b35806", "542788998ec3d8daebf7f7f7fee0b6f1a340b35806", "5427888073acb2abd2d8daebfee0b6fdb863e08214b35806", "5427888073acb2abd2d8daebf7f7f7fee0b6fdb863e08214b35806", "2d004b5427888073acb2abd2d8daebfee0b6fdb863e08214b358067f3b08", "2d004b5427888073acb2abd2d8daebf7f7f7fee0b6fdb863e08214b358067f3b08").map(colors));
	ramp$1(new Array(3).concat("ef8a62f7f7f767a9cf", "ca0020f4a58292c5de0571b0", "ca0020f4a582f7f7f792c5de0571b0", "b2182bef8a62fddbc7d1e5f067a9cf2166ac", "b2182bef8a62fddbc7f7f7f7d1e5f067a9cf2166ac", "b2182bd6604df4a582fddbc7d1e5f092c5de4393c32166ac", "b2182bd6604df4a582fddbc7f7f7f7d1e5f092c5de4393c32166ac", "67001fb2182bd6604df4a582fddbc7d1e5f092c5de4393c32166ac053061", "67001fb2182bd6604df4a582fddbc7f7f7f7d1e5f092c5de4393c32166ac053061").map(colors));
	ramp$1(new Array(3).concat("ef8a62ffffff999999", "ca0020f4a582bababa404040", "ca0020f4a582ffffffbababa404040", "b2182bef8a62fddbc7e0e0e09999994d4d4d", "b2182bef8a62fddbc7ffffffe0e0e09999994d4d4d", "b2182bd6604df4a582fddbc7e0e0e0bababa8787874d4d4d", "b2182bd6604df4a582fddbc7ffffffe0e0e0bababa8787874d4d4d", "67001fb2182bd6604df4a582fddbc7e0e0e0bababa8787874d4d4d1a1a1a", "67001fb2182bd6604df4a582fddbc7ffffffe0e0e0bababa8787874d4d4d1a1a1a").map(colors));
	ramp$1(new Array(3).concat("fc8d59ffffbf91bfdb", "d7191cfdae61abd9e92c7bb6", "d7191cfdae61ffffbfabd9e92c7bb6", "d73027fc8d59fee090e0f3f891bfdb4575b4", "d73027fc8d59fee090ffffbfe0f3f891bfdb4575b4", "d73027f46d43fdae61fee090e0f3f8abd9e974add14575b4", "d73027f46d43fdae61fee090ffffbfe0f3f8abd9e974add14575b4", "a50026d73027f46d43fdae61fee090e0f3f8abd9e974add14575b4313695", "a50026d73027f46d43fdae61fee090ffffbfe0f3f8abd9e974add14575b4313695").map(colors));
	ramp$1(new Array(3).concat("fc8d59ffffbf91cf60", "d7191cfdae61a6d96a1a9641", "d7191cfdae61ffffbfa6d96a1a9641", "d73027fc8d59fee08bd9ef8b91cf601a9850", "d73027fc8d59fee08bffffbfd9ef8b91cf601a9850", "d73027f46d43fdae61fee08bd9ef8ba6d96a66bd631a9850", "d73027f46d43fdae61fee08bffffbfd9ef8ba6d96a66bd631a9850", "a50026d73027f46d43fdae61fee08bd9ef8ba6d96a66bd631a9850006837", "a50026d73027f46d43fdae61fee08bffffbfd9ef8ba6d96a66bd631a9850006837").map(colors));
	ramp$1(new Array(3).concat("fc8d59ffffbf99d594", "d7191cfdae61abdda42b83ba", "d7191cfdae61ffffbfabdda42b83ba", "d53e4ffc8d59fee08be6f59899d5943288bd", "d53e4ffc8d59fee08bffffbfe6f59899d5943288bd", "d53e4ff46d43fdae61fee08be6f598abdda466c2a53288bd", "d53e4ff46d43fdae61fee08bffffbfe6f598abdda466c2a53288bd", "9e0142d53e4ff46d43fdae61fee08be6f598abdda466c2a53288bd5e4fa2", "9e0142d53e4ff46d43fdae61fee08bffffbfe6f598abdda466c2a53288bd5e4fa2").map(colors));
	ramp$1(new Array(3).concat("e5f5f999d8c92ca25f", "edf8fbb2e2e266c2a4238b45", "edf8fbb2e2e266c2a42ca25f006d2c", "edf8fbccece699d8c966c2a42ca25f006d2c", "edf8fbccece699d8c966c2a441ae76238b45005824", "f7fcfde5f5f9ccece699d8c966c2a441ae76238b45005824", "f7fcfde5f5f9ccece699d8c966c2a441ae76238b45006d2c00441b").map(colors));
	ramp$1(new Array(3).concat("e0ecf49ebcda8856a7", "edf8fbb3cde38c96c688419d", "edf8fbb3cde38c96c68856a7810f7c", "edf8fbbfd3e69ebcda8c96c68856a7810f7c", "edf8fbbfd3e69ebcda8c96c68c6bb188419d6e016b", "f7fcfde0ecf4bfd3e69ebcda8c96c68c6bb188419d6e016b", "f7fcfde0ecf4bfd3e69ebcda8c96c68c6bb188419d810f7c4d004b").map(colors));
	ramp$1(new Array(3).concat("e0f3dba8ddb543a2ca", "f0f9e8bae4bc7bccc42b8cbe", "f0f9e8bae4bc7bccc443a2ca0868ac", "f0f9e8ccebc5a8ddb57bccc443a2ca0868ac", "f0f9e8ccebc5a8ddb57bccc44eb3d32b8cbe08589e", "f7fcf0e0f3dbccebc5a8ddb57bccc44eb3d32b8cbe08589e", "f7fcf0e0f3dbccebc5a8ddb57bccc44eb3d32b8cbe0868ac084081").map(colors));
	ramp$1(new Array(3).concat("fee8c8fdbb84e34a33", "fef0d9fdcc8afc8d59d7301f", "fef0d9fdcc8afc8d59e34a33b30000", "fef0d9fdd49efdbb84fc8d59e34a33b30000", "fef0d9fdd49efdbb84fc8d59ef6548d7301f990000", "fff7ecfee8c8fdd49efdbb84fc8d59ef6548d7301f990000", "fff7ecfee8c8fdd49efdbb84fc8d59ef6548d7301fb300007f0000").map(colors));
	ramp$1(new Array(3).concat("ece2f0a6bddb1c9099", "f6eff7bdc9e167a9cf02818a", "f6eff7bdc9e167a9cf1c9099016c59", "f6eff7d0d1e6a6bddb67a9cf1c9099016c59", "f6eff7d0d1e6a6bddb67a9cf3690c002818a016450", "fff7fbece2f0d0d1e6a6bddb67a9cf3690c002818a016450", "fff7fbece2f0d0d1e6a6bddb67a9cf3690c002818a016c59014636").map(colors));
	ramp$1(new Array(3).concat("ece7f2a6bddb2b8cbe", "f1eef6bdc9e174a9cf0570b0", "f1eef6bdc9e174a9cf2b8cbe045a8d", "f1eef6d0d1e6a6bddb74a9cf2b8cbe045a8d", "f1eef6d0d1e6a6bddb74a9cf3690c00570b0034e7b", "fff7fbece7f2d0d1e6a6bddb74a9cf3690c00570b0034e7b", "fff7fbece7f2d0d1e6a6bddb74a9cf3690c00570b0045a8d023858").map(colors));
	ramp$1(new Array(3).concat("e7e1efc994c7dd1c77", "f1eef6d7b5d8df65b0ce1256", "f1eef6d7b5d8df65b0dd1c77980043", "f1eef6d4b9dac994c7df65b0dd1c77980043", "f1eef6d4b9dac994c7df65b0e7298ace125691003f", "f7f4f9e7e1efd4b9dac994c7df65b0e7298ace125691003f", "f7f4f9e7e1efd4b9dac994c7df65b0e7298ace125698004367001f").map(colors));
	ramp$1(new Array(3).concat("fde0ddfa9fb5c51b8a", "feebe2fbb4b9f768a1ae017e", "feebe2fbb4b9f768a1c51b8a7a0177", "feebe2fcc5c0fa9fb5f768a1c51b8a7a0177", "feebe2fcc5c0fa9fb5f768a1dd3497ae017e7a0177", "fff7f3fde0ddfcc5c0fa9fb5f768a1dd3497ae017e7a0177", "fff7f3fde0ddfcc5c0fa9fb5f768a1dd3497ae017e7a017749006a").map(colors));
	ramp$1(new Array(3).concat("edf8b17fcdbb2c7fb8", "ffffcca1dab441b6c4225ea8", "ffffcca1dab441b6c42c7fb8253494", "ffffccc7e9b47fcdbb41b6c42c7fb8253494", "ffffccc7e9b47fcdbb41b6c41d91c0225ea80c2c84", "ffffd9edf8b1c7e9b47fcdbb41b6c41d91c0225ea80c2c84", "ffffd9edf8b1c7e9b47fcdbb41b6c41d91c0225ea8253494081d58").map(colors));
	ramp$1(new Array(3).concat("f7fcb9addd8e31a354", "ffffccc2e69978c679238443", "ffffccc2e69978c67931a354006837", "ffffccd9f0a3addd8e78c67931a354006837", "ffffccd9f0a3addd8e78c67941ab5d238443005a32", "ffffe5f7fcb9d9f0a3addd8e78c67941ab5d238443005a32", "ffffe5f7fcb9d9f0a3addd8e78c67941ab5d238443006837004529").map(colors));
	ramp$1(new Array(3).concat("fff7bcfec44fd95f0e", "ffffd4fed98efe9929cc4c02", "ffffd4fed98efe9929d95f0e993404", "ffffd4fee391fec44ffe9929d95f0e993404", "ffffd4fee391fec44ffe9929ec7014cc4c028c2d04", "ffffe5fff7bcfee391fec44ffe9929ec7014cc4c028c2d04", "ffffe5fff7bcfee391fec44ffe9929ec7014cc4c02993404662506").map(colors));
	ramp$1(new Array(3).concat("ffeda0feb24cf03b20", "ffffb2fecc5cfd8d3ce31a1c", "ffffb2fecc5cfd8d3cf03b20bd0026", "ffffb2fed976feb24cfd8d3cf03b20bd0026", "ffffb2fed976feb24cfd8d3cfc4e2ae31a1cb10026", "ffffccffeda0fed976feb24cfd8d3cfc4e2ae31a1cb10026", "ffffccffeda0fed976feb24cfd8d3cfc4e2ae31a1cbd0026800026").map(colors));
	ramp$1(new Array(3).concat("deebf79ecae13182bd", "eff3ffbdd7e76baed62171b5", "eff3ffbdd7e76baed63182bd08519c", "eff3ffc6dbef9ecae16baed63182bd08519c", "eff3ffc6dbef9ecae16baed64292c62171b5084594", "f7fbffdeebf7c6dbef9ecae16baed64292c62171b5084594", "f7fbffdeebf7c6dbef9ecae16baed64292c62171b508519c08306b").map(colors));
	ramp$1(new Array(3).concat("e5f5e0a1d99b31a354", "edf8e9bae4b374c476238b45", "edf8e9bae4b374c47631a354006d2c", "edf8e9c7e9c0a1d99b74c47631a354006d2c", "edf8e9c7e9c0a1d99b74c47641ab5d238b45005a32", "f7fcf5e5f5e0c7e9c0a1d99b74c47641ab5d238b45005a32", "f7fcf5e5f5e0c7e9c0a1d99b74c47641ab5d238b45006d2c00441b").map(colors));
	ramp$1(new Array(3).concat("f0f0f0bdbdbd636363", "f7f7f7cccccc969696525252", "f7f7f7cccccc969696636363252525", "f7f7f7d9d9d9bdbdbd969696636363252525", "f7f7f7d9d9d9bdbdbd969696737373525252252525", "fffffff0f0f0d9d9d9bdbdbd969696737373525252252525", "fffffff0f0f0d9d9d9bdbdbd969696737373525252252525000000").map(colors));
	ramp$1(new Array(3).concat("efedf5bcbddc756bb1", "f2f0f7cbc9e29e9ac86a51a3", "f2f0f7cbc9e29e9ac8756bb154278f", "f2f0f7dadaebbcbddc9e9ac8756bb154278f", "f2f0f7dadaebbcbddc9e9ac8807dba6a51a34a1486", "fcfbfdefedf5dadaebbcbddc9e9ac8807dba6a51a34a1486", "fcfbfdefedf5dadaebbcbddc9e9ac8807dba6a51a354278f3f007d").map(colors));
	ramp$1(new Array(3).concat("fee0d2fc9272de2d26", "fee5d9fcae91fb6a4acb181d", "fee5d9fcae91fb6a4ade2d26a50f15", "fee5d9fcbba1fc9272fb6a4ade2d26a50f15", "fee5d9fcbba1fc9272fb6a4aef3b2ccb181d99000d", "fff5f0fee0d2fcbba1fc9272fb6a4aef3b2ccb181d99000d", "fff5f0fee0d2fcbba1fc9272fb6a4aef3b2ccb181da50f1567000d").map(colors));
	ramp$1(new Array(3).concat("fee6cefdae6be6550d", "feeddefdbe85fd8d3cd94701", "feeddefdbe85fd8d3ce6550da63603", "feeddefdd0a2fdae6bfd8d3ce6550da63603", "feeddefdd0a2fdae6bfd8d3cf16913d948018c2d04", "fff5ebfee6cefdd0a2fdae6bfd8d3cf16913d948018c2d04", "fff5ebfee6cefdd0a2fdae6bfd8d3cf16913d94801a636037f2704").map(colors));
	cubehelixLong(cubehelix$1(300, .5, 0), cubehelix$1(-240, .5, 1));
	cubehelixLong(cubehelix$1(-100, .75, .35), cubehelix$1(80, 1.5, .8));
	cubehelixLong(cubehelix$1(260, .75, .35), cubehelix$1(80, 1.5, .8));
	cubehelix$1();
	rgb$1();
	function ramp(range) {
		var n = range.length;
		return function(t) {
			return range[Math.max(0, Math.min(n - 1, Math.floor(t * n)))];
		};
	}
	var viridis = ramp(colors("44015444025645045745055946075a46085c460a5d460b5e470d60470e6147106347116447136548146748166848176948186a481a6c481b6d481c6e481d6f481f70482071482173482374482475482576482677482878482979472a7a472c7a472d7b472e7c472f7d46307e46327e46337f463480453581453781453882443983443a83443b84433d84433e85423f854240864241864142874144874045884046883f47883f48893e49893e4a893e4c8a3d4d8a3d4e8a3c4f8a3c508b3b518b3b528b3a538b3a548c39558c39568c38588c38598c375a8c375b8d365c8d365d8d355e8d355f8d34608d34618d33628d33638d32648e32658e31668e31678e31688e30698e306a8e2f6b8e2f6c8e2e6d8e2e6e8e2e6f8e2d708e2d718e2c718e2c728e2c738e2b748e2b758e2a768e2a778e2a788e29798e297a8e297b8e287c8e287d8e277e8e277f8e27808e26818e26828e26828e25838e25848e25858e24868e24878e23888e23898e238a8d228b8d228c8d228d8d218e8d218f8d21908d21918c20928c20928c20938c1f948c1f958b1f968b1f978b1f988b1f998a1f9a8a1e9b8a1e9c891e9d891f9e891f9f881fa0881fa1881fa1871fa28720a38620a48621a58521a68522a78522a88423a98324aa8325ab8225ac8226ad8127ad8128ae8029af7f2ab07f2cb17e2db27d2eb37c2fb47c31b57b32b67a34b67935b77937b87838b9773aba763bbb753dbc743fbc7340bd7242be7144bf7046c06f48c16e4ac16d4cc26c4ec36b50c46a52c56954c56856c66758c7655ac8645cc8635ec96260ca6063cb5f65cb5e67cc5c69cd5b6ccd5a6ece5870cf5773d05675d05477d1537ad1517cd2507fd34e81d34d84d44b86d54989d5488bd6468ed64590d74393d74195d84098d83e9bd93c9dd93ba0da39a2da37a5db36a8db34aadc32addc30b0dd2fb2dd2db5de2bb8de29bade28bddf26c0df25c2df23c5e021c8e020cae11fcde11dd0e11cd2e21bd5e21ad8e219dae319dde318dfe318e2e418e5e419e7e419eae51aece51befe51cf1e51df4e61ef6e620f8e621fbe723fde725"));
	ramp(colors("00000401000501010601010802010902020b02020d03030f03031204041405041606051806051a07061c08071e0907200a08220b09240c09260d0a290e0b2b100b2d110c2f120d31130d34140e36150e38160f3b180f3d19103f1a10421c10441d11471e114920114b21114e22115024125325125527125829115a2a115c2c115f2d11612f116331116533106734106936106b38106c390f6e3b0f703d0f713f0f72400f74420f75440f764510774710784910784a10794c117a4e117b4f127b51127c52137c54137d56147d57157e59157e5a167e5c167f5d177f5f187f601880621980641a80651a80671b80681c816a1c816b1d816d1d816e1e81701f81721f817320817521817621817822817922827b23827c23827e24828025828125818326818426818627818827818928818b29818c29818e2a81902a81912b81932b80942c80962c80982d80992d809b2e7f9c2e7f9e2f7fa02f7fa1307ea3307ea5317ea6317da8327daa337dab337cad347cae347bb0357bb2357bb3367ab5367ab73779b83779ba3878bc3978bd3977bf3a77c03a76c23b75c43c75c53c74c73d73c83e73ca3e72cc3f71cd4071cf4070d0416fd2426fd3436ed5446dd6456cd8456cd9466bdb476adc4869de4968df4a68e04c67e24d66e34e65e44f64e55064e75263e85362e95462ea5661eb5760ec5860ed5a5fee5b5eef5d5ef05f5ef1605df2625df2645cf3655cf4675cf4695cf56b5cf66c5cf66e5cf7705cf7725cf8745cf8765cf9785df9795df97b5dfa7d5efa7f5efa815ffb835ffb8560fb8761fc8961fc8a62fc8c63fc8e64fc9065fd9266fd9467fd9668fd9869fd9a6afd9b6bfe9d6cfe9f6dfea16efea36ffea571fea772fea973feaa74feac76feae77feb078feb27afeb47bfeb67cfeb77efeb97ffebb81febd82febf84fec185fec287fec488fec68afec88cfeca8dfecc8ffecd90fecf92fed194fed395fed597fed799fed89afdda9cfddc9efddea0fde0a1fde2a3fde3a5fde5a7fde7a9fde9aafdebacfcecaefceeb0fcf0b2fcf2b4fcf4b6fcf6b8fcf7b9fcf9bbfcfbbdfcfdbf"));
	ramp(colors("00000401000501010601010802010a02020c02020e03021004031204031405041706041907051b08051d09061f0a07220b07240c08260d08290e092b10092d110a30120a32140b34150b37160b39180c3c190c3e1b0c411c0c431e0c451f0c48210c4a230c4c240c4f260c51280b53290b552b0b572d0b592f0a5b310a5c320a5e340a5f3609613809623909633b09643d09653e0966400a67420a68440a68450a69470b6a490b6a4a0c6b4c0c6b4d0d6c4f0d6c510e6c520e6d540f6d550f6d57106e59106e5a116e5c126e5d126e5f136e61136e62146e64156e65156e67166e69166e6a176e6c186e6d186e6f196e71196e721a6e741a6e751b6e771c6d781c6d7a1d6d7c1d6d7d1e6d7f1e6c801f6c82206c84206b85216b87216b88226a8a226a8c23698d23698f24699025689225689326679526679727669827669a28659b29649d29649f2a63a02a63a22b62a32c61a52c60a62d60a82e5fa92e5eab2f5ead305dae305cb0315bb1325ab3325ab43359b63458b73557b93556ba3655bc3754bd3853bf3952c03a51c13a50c33b4fc43c4ec63d4dc73e4cc83f4bca404acb4149cc4248ce4347cf4446d04545d24644d34743d44842d54a41d74b3fd84c3ed94d3dda4e3cdb503bdd513ade5238df5337e05536e15635e25734e35933e45a31e55c30e65d2fe75e2ee8602de9612bea632aeb6429eb6628ec6726ed6925ee6a24ef6c23ef6e21f06f20f1711ff1731df2741cf3761bf37819f47918f57b17f57d15f67e14f68013f78212f78410f8850ff8870ef8890cf98b0bf98c0af98e09fa9008fa9207fa9407fb9606fb9706fb9906fb9b06fb9d07fc9f07fca108fca309fca50afca60cfca80dfcaa0ffcac11fcae12fcb014fcb216fcb418fbb61afbb81dfbba1ffbbc21fbbe23fac026fac228fac42afac62df9c72ff9c932f9cb35f8cd37f8cf3af7d13df7d340f6d543f6d746f5d949f5db4cf4dd4ff4df53f4e156f3e35af3e55df2e661f2e865f2ea69f1ec6df1ed71f1ef75f1f179f2f27df2f482f3f586f3f68af4f88ef5f992f6fa96f8fb9af9fc9dfafda1fcffa4"));
	ramp(colors("0d088710078813078916078a19068c1b068d1d068e20068f2206902406912605912805922a05932c05942e05952f059631059733059735049837049938049a3a049a3c049b3e049c3f049c41049d43039e44039e46039f48039f4903a04b03a14c02a14e02a25002a25102a35302a35502a45601a45801a45901a55b01a55c01a65e01a66001a66100a76300a76400a76600a76700a86900a86a00a86c00a86e00a86f00a87100a87201a87401a87501a87701a87801a87a02a87b02a87d03a87e03a88004a88104a78305a78405a78606a68707a68808a68a09a58b0aa58d0ba58e0ca48f0da4910ea3920fa39410a29511a19613a19814a099159f9a169f9c179e9d189d9e199da01a9ca11b9ba21d9aa31e9aa51f99a62098a72197a82296aa2395ab2494ac2694ad2793ae2892b02991b12a90b22b8fb32c8eb42e8db52f8cb6308bb7318ab83289ba3388bb3488bc3587bd3786be3885bf3984c03a83c13b82c23c81c33d80c43e7fc5407ec6417dc7427cc8437bc9447aca457acb4679cc4778cc4977cd4a76ce4b75cf4c74d04d73d14e72d24f71d35171d45270d5536fd5546ed6556dd7566cd8576bd9586ada5a6ada5b69db5c68dc5d67dd5e66de5f65de6164df6263e06363e16462e26561e26660e3685fe4695ee56a5de56b5de66c5ce76e5be76f5ae87059e97158e97257ea7457eb7556eb7655ec7754ed7953ed7a52ee7b51ef7c51ef7e50f07f4ff0804ef1814df1834cf2844bf3854bf3874af48849f48948f58b47f58c46f68d45f68f44f79044f79143f79342f89441f89540f9973ff9983ef99a3efa9b3dfa9c3cfa9e3bfb9f3afba139fba238fca338fca537fca636fca835fca934fdab33fdac33fdae32fdaf31fdb130fdb22ffdb42ffdb52efeb72dfeb82cfeba2cfebb2bfebd2afebe2afec029fdc229fdc328fdc527fdc627fdc827fdca26fdcb26fccd25fcce25fcd025fcd225fbd324fbd524fbd724fad824fada24f9dc24f9dd25f8df25f8e125f7e225f7e425f6e626f6e826f5e926f5eb27f4ed27f3ee27f3f027f2f227f1f426f1f525f0f724f0f921"));
	function constant$3(x) {
		return function constant() {
			return x;
		};
	}
	var cos = Math.cos;
	var sin = Math.sin;
	var sqrt = Math.sqrt;
	var epsilon = 1e-12;
	var pi = Math.PI;
	pi / 2;
	var tau = 2 * pi;
	function withPath(shape) {
		let digits = 3;
		shape.digits = function(_) {
			if (!arguments.length) return digits;
			if (_ == null) digits = null;
			else {
				const d = Math.floor(_);
				if (!(d >= 0)) throw new RangeError(`invalid digits: ${_}`);
				digits = d;
			}
			return shape;
		};
		return () => new Path$1(digits);
	}
	Array.prototype.slice;
	function Linear(context) {
		this._context = context;
	}
	Linear.prototype = {
		areaStart: function() {
			this._line = 0;
		},
		areaEnd: function() {
			this._line = NaN;
		},
		lineStart: function() {
			this._point = 0;
		},
		lineEnd: function() {
			if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
			this._line = 1 - this._line;
		},
		point: function(x, y) {
			x = +x, y = +y;
			switch (this._point) {
				case 0:
					this._point = 1;
					this._line ? this._context.lineTo(x, y) : this._context.moveTo(x, y);
					break;
				case 1: this._point = 2;
				default: this._context.lineTo(x, y);
			}
		}
	};
	function curveLinear(context) {
		return new Linear(context);
	}
	curveRadial(curveLinear);
	function Radial(curve) {
		this._curve = curve;
	}
	Radial.prototype = {
		areaStart: function() {
			this._curve.areaStart();
		},
		areaEnd: function() {
			this._curve.areaEnd();
		},
		lineStart: function() {
			this._curve.lineStart();
		},
		lineEnd: function() {
			this._curve.lineEnd();
		},
		point: function(a, r) {
			this._curve.point(r * Math.sin(a), r * -Math.cos(a));
		}
	};
	function curveRadial(curve) {
		function radial(context) {
			return new Radial(curve(context));
		}
		radial._curve = curve;
		return radial;
	}
	sqrt(3);
	var circle = { draw(context, size) {
		const r = sqrt(size / pi);
		context.moveTo(r, 0);
		context.arc(0, 0, r, 0, tau);
	} };
	sqrt(1 / 3) * 2;
	var ka = .8908130915292852;
	var kr = sin(pi / 10) / sin(7 * pi / 10);
	var kx = sin(tau / 10) * kr;
	var ky = -cos(tau / 10) * kr;
	var star$1 = { draw(context, size) {
		const r = sqrt(size * ka);
		const x = kx * r;
		const y = ky * r;
		context.moveTo(0, -r);
		context.lineTo(x, y);
		for (let i = 1; i < 5; ++i) {
			const a = tau * i / 5;
			const c = cos(a);
			const s = sin(a);
			context.lineTo(s * r, -c * r);
			context.lineTo(c * x - s * y, s * x + c * y);
		}
		context.closePath();
	} };
	sqrt(3);
	sqrt(3);
	sqrt(3) / 2;
	(1 / sqrt(12) / 2 + 1) * 3;
	function Symbol$1(type, size) {
		let context = null, path = withPath(symbol);
		type = typeof type === "function" ? type : constant$3(type || circle);
		size = typeof size === "function" ? size : constant$3(size === void 0 ? 64 : +size);
		function symbol() {
			let buffer;
			if (!context) context = buffer = path();
			type.apply(this, arguments).draw(context, +size.apply(this, arguments));
			if (buffer) return context = null, buffer + "" || null;
		}
		symbol.type = function(_) {
			return arguments.length ? (type = typeof _ === "function" ? _ : constant$3(_), symbol) : type;
		};
		symbol.size = function(_) {
			return arguments.length ? (size = typeof _ === "function" ? _ : constant$3(+_), symbol) : size;
		};
		symbol.context = function(_) {
			return arguments.length ? (context = _ == null ? null : _, symbol) : context;
		};
		return symbol;
	}
	function noop() {}
	function point$3(that, x, y) {
		that._context.bezierCurveTo((2 * that._x0 + that._x1) / 3, (2 * that._y0 + that._y1) / 3, (that._x0 + 2 * that._x1) / 3, (that._y0 + 2 * that._y1) / 3, (that._x0 + 4 * that._x1 + x) / 6, (that._y0 + 4 * that._y1 + y) / 6);
	}
	function Basis(context) {
		this._context = context;
	}
	Basis.prototype = {
		areaStart: function() {
			this._line = 0;
		},
		areaEnd: function() {
			this._line = NaN;
		},
		lineStart: function() {
			this._x0 = this._x1 = this._y0 = this._y1 = NaN;
			this._point = 0;
		},
		lineEnd: function() {
			switch (this._point) {
				case 3: point$3(this, this._x1, this._y1);
				case 2: this._context.lineTo(this._x1, this._y1);
			}
			if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
			this._line = 1 - this._line;
		},
		point: function(x, y) {
			x = +x, y = +y;
			switch (this._point) {
				case 0:
					this._point = 1;
					this._line ? this._context.lineTo(x, y) : this._context.moveTo(x, y);
					break;
				case 1:
					this._point = 2;
					break;
				case 2:
					this._point = 3;
					this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
				default: point$3(this, x, y);
			}
			this._x0 = this._x1, this._x1 = x;
			this._y0 = this._y1, this._y1 = y;
		}
	};
	function BasisClosed(context) {
		this._context = context;
	}
	BasisClosed.prototype = {
		areaStart: noop,
		areaEnd: noop,
		lineStart: function() {
			this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN;
			this._point = 0;
		},
		lineEnd: function() {
			switch (this._point) {
				case 1:
					this._context.moveTo(this._x2, this._y2);
					this._context.closePath();
					break;
				case 2:
					this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3);
					this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3);
					this._context.closePath();
					break;
				case 3:
					this.point(this._x2, this._y2);
					this.point(this._x3, this._y3);
					this.point(this._x4, this._y4);
			}
		},
		point: function(x, y) {
			x = +x, y = +y;
			switch (this._point) {
				case 0:
					this._point = 1;
					this._x2 = x, this._y2 = y;
					break;
				case 1:
					this._point = 2;
					this._x3 = x, this._y3 = y;
					break;
				case 2:
					this._point = 3;
					this._x4 = x, this._y4 = y;
					this._context.moveTo((this._x0 + 4 * this._x1 + x) / 6, (this._y0 + 4 * this._y1 + y) / 6);
					break;
				default: point$3(this, x, y);
			}
			this._x0 = this._x1, this._x1 = x;
			this._y0 = this._y1, this._y1 = y;
		}
	};
	function BasisOpen(context) {
		this._context = context;
	}
	BasisOpen.prototype = {
		areaStart: function() {
			this._line = 0;
		},
		areaEnd: function() {
			this._line = NaN;
		},
		lineStart: function() {
			this._x0 = this._x1 = this._y0 = this._y1 = NaN;
			this._point = 0;
		},
		lineEnd: function() {
			if (this._line || this._line !== 0 && this._point === 3) this._context.closePath();
			this._line = 1 - this._line;
		},
		point: function(x, y) {
			x = +x, y = +y;
			switch (this._point) {
				case 0:
					this._point = 1;
					break;
				case 1:
					this._point = 2;
					break;
				case 2:
					this._point = 3;
					var x0 = (this._x0 + 4 * this._x1 + x) / 6, y0 = (this._y0 + 4 * this._y1 + y) / 6;
					this._line ? this._context.lineTo(x0, y0) : this._context.moveTo(x0, y0);
					break;
				case 3: this._point = 4;
				default: point$3(this, x, y);
			}
			this._x0 = this._x1, this._x1 = x;
			this._y0 = this._y1, this._y1 = y;
		}
	};
	function Bundle(context, beta) {
		this._basis = new Basis(context);
		this._beta = beta;
	}
	Bundle.prototype = {
		lineStart: function() {
			this._x = [];
			this._y = [];
			this._basis.lineStart();
		},
		lineEnd: function() {
			var x = this._x, y = this._y, j = x.length - 1;
			if (j > 0) {
				var x0 = x[0], y0 = y[0], dx = x[j] - x0, dy = y[j] - y0, i = -1, t;
				while (++i <= j) {
					t = i / j;
					this._basis.point(this._beta * x[i] + (1 - this._beta) * (x0 + t * dx), this._beta * y[i] + (1 - this._beta) * (y0 + t * dy));
				}
			}
			this._x = this._y = null;
			this._basis.lineEnd();
		},
		point: function(x, y) {
			this._x.push(+x);
			this._y.push(+y);
		}
	};
	(function custom(beta) {
		function bundle(context) {
			return beta === 1 ? new Basis(context) : new Bundle(context, beta);
		}
		bundle.beta = function(beta) {
			return custom(+beta);
		};
		return bundle;
	})(.85);
	function point$2(that, x, y) {
		that._context.bezierCurveTo(that._x1 + that._k * (that._x2 - that._x0), that._y1 + that._k * (that._y2 - that._y0), that._x2 + that._k * (that._x1 - x), that._y2 + that._k * (that._y1 - y), that._x2, that._y2);
	}
	function Cardinal(context, tension) {
		this._context = context;
		this._k = (1 - tension) / 6;
	}
	Cardinal.prototype = {
		areaStart: function() {
			this._line = 0;
		},
		areaEnd: function() {
			this._line = NaN;
		},
		lineStart: function() {
			this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
			this._point = 0;
		},
		lineEnd: function() {
			switch (this._point) {
				case 2:
					this._context.lineTo(this._x2, this._y2);
					break;
				case 3: point$2(this, this._x1, this._y1);
			}
			if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
			this._line = 1 - this._line;
		},
		point: function(x, y) {
			x = +x, y = +y;
			switch (this._point) {
				case 0:
					this._point = 1;
					this._line ? this._context.lineTo(x, y) : this._context.moveTo(x, y);
					break;
				case 1:
					this._point = 2;
					this._x1 = x, this._y1 = y;
					break;
				case 2: this._point = 3;
				default: point$2(this, x, y);
			}
			this._x0 = this._x1, this._x1 = this._x2, this._x2 = x;
			this._y0 = this._y1, this._y1 = this._y2, this._y2 = y;
		}
	};
	(function custom(tension) {
		function cardinal(context) {
			return new Cardinal(context, tension);
		}
		cardinal.tension = function(tension) {
			return custom(+tension);
		};
		return cardinal;
	})(0);
	function CardinalClosed(context, tension) {
		this._context = context;
		this._k = (1 - tension) / 6;
	}
	CardinalClosed.prototype = {
		areaStart: noop,
		areaEnd: noop,
		lineStart: function() {
			this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN;
			this._point = 0;
		},
		lineEnd: function() {
			switch (this._point) {
				case 1:
					this._context.moveTo(this._x3, this._y3);
					this._context.closePath();
					break;
				case 2:
					this._context.lineTo(this._x3, this._y3);
					this._context.closePath();
					break;
				case 3:
					this.point(this._x3, this._y3);
					this.point(this._x4, this._y4);
					this.point(this._x5, this._y5);
			}
		},
		point: function(x, y) {
			x = +x, y = +y;
			switch (this._point) {
				case 0:
					this._point = 1;
					this._x3 = x, this._y3 = y;
					break;
				case 1:
					this._point = 2;
					this._context.moveTo(this._x4 = x, this._y4 = y);
					break;
				case 2:
					this._point = 3;
					this._x5 = x, this._y5 = y;
					break;
				default: point$2(this, x, y);
			}
			this._x0 = this._x1, this._x1 = this._x2, this._x2 = x;
			this._y0 = this._y1, this._y1 = this._y2, this._y2 = y;
		}
	};
	(function custom(tension) {
		function cardinal(context) {
			return new CardinalClosed(context, tension);
		}
		cardinal.tension = function(tension) {
			return custom(+tension);
		};
		return cardinal;
	})(0);
	function CardinalOpen(context, tension) {
		this._context = context;
		this._k = (1 - tension) / 6;
	}
	CardinalOpen.prototype = {
		areaStart: function() {
			this._line = 0;
		},
		areaEnd: function() {
			this._line = NaN;
		},
		lineStart: function() {
			this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
			this._point = 0;
		},
		lineEnd: function() {
			if (this._line || this._line !== 0 && this._point === 3) this._context.closePath();
			this._line = 1 - this._line;
		},
		point: function(x, y) {
			x = +x, y = +y;
			switch (this._point) {
				case 0:
					this._point = 1;
					break;
				case 1:
					this._point = 2;
					break;
				case 2:
					this._point = 3;
					this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
					break;
				case 3: this._point = 4;
				default: point$2(this, x, y);
			}
			this._x0 = this._x1, this._x1 = this._x2, this._x2 = x;
			this._y0 = this._y1, this._y1 = this._y2, this._y2 = y;
		}
	};
	(function custom(tension) {
		function cardinal(context) {
			return new CardinalOpen(context, tension);
		}
		cardinal.tension = function(tension) {
			return custom(+tension);
		};
		return cardinal;
	})(0);
	function point$1(that, x, y) {
		var x1 = that._x1, y1 = that._y1, x2 = that._x2, y2 = that._y2;
		if (that._l01_a > epsilon) {
			var a = 2 * that._l01_2a + 3 * that._l01_a * that._l12_a + that._l12_2a, n = 3 * that._l01_a * (that._l01_a + that._l12_a);
			x1 = (x1 * a - that._x0 * that._l12_2a + that._x2 * that._l01_2a) / n;
			y1 = (y1 * a - that._y0 * that._l12_2a + that._y2 * that._l01_2a) / n;
		}
		if (that._l23_a > epsilon) {
			var b = 2 * that._l23_2a + 3 * that._l23_a * that._l12_a + that._l12_2a, m = 3 * that._l23_a * (that._l23_a + that._l12_a);
			x2 = (x2 * b + that._x1 * that._l23_2a - x * that._l12_2a) / m;
			y2 = (y2 * b + that._y1 * that._l23_2a - y * that._l12_2a) / m;
		}
		that._context.bezierCurveTo(x1, y1, x2, y2, that._x2, that._y2);
	}
	function CatmullRom(context, alpha) {
		this._context = context;
		this._alpha = alpha;
	}
	CatmullRom.prototype = {
		areaStart: function() {
			this._line = 0;
		},
		areaEnd: function() {
			this._line = NaN;
		},
		lineStart: function() {
			this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
			this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
		},
		lineEnd: function() {
			switch (this._point) {
				case 2:
					this._context.lineTo(this._x2, this._y2);
					break;
				case 3: this.point(this._x2, this._y2);
			}
			if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
			this._line = 1 - this._line;
		},
		point: function(x, y) {
			x = +x, y = +y;
			if (this._point) {
				var x23 = this._x2 - x, y23 = this._y2 - y;
				this._l23_a = Math.sqrt(this._l23_2a = Math.pow(x23 * x23 + y23 * y23, this._alpha));
			}
			switch (this._point) {
				case 0:
					this._point = 1;
					this._line ? this._context.lineTo(x, y) : this._context.moveTo(x, y);
					break;
				case 1:
					this._point = 2;
					break;
				case 2: this._point = 3;
				default: point$1(this, x, y);
			}
			this._l01_a = this._l12_a, this._l12_a = this._l23_a;
			this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a;
			this._x0 = this._x1, this._x1 = this._x2, this._x2 = x;
			this._y0 = this._y1, this._y1 = this._y2, this._y2 = y;
		}
	};
	(function custom(alpha) {
		function catmullRom(context) {
			return alpha ? new CatmullRom(context, alpha) : new Cardinal(context, 0);
		}
		catmullRom.alpha = function(alpha) {
			return custom(+alpha);
		};
		return catmullRom;
	})(.5);
	function CatmullRomClosed(context, alpha) {
		this._context = context;
		this._alpha = alpha;
	}
	CatmullRomClosed.prototype = {
		areaStart: noop,
		areaEnd: noop,
		lineStart: function() {
			this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN;
			this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
		},
		lineEnd: function() {
			switch (this._point) {
				case 1:
					this._context.moveTo(this._x3, this._y3);
					this._context.closePath();
					break;
				case 2:
					this._context.lineTo(this._x3, this._y3);
					this._context.closePath();
					break;
				case 3:
					this.point(this._x3, this._y3);
					this.point(this._x4, this._y4);
					this.point(this._x5, this._y5);
			}
		},
		point: function(x, y) {
			x = +x, y = +y;
			if (this._point) {
				var x23 = this._x2 - x, y23 = this._y2 - y;
				this._l23_a = Math.sqrt(this._l23_2a = Math.pow(x23 * x23 + y23 * y23, this._alpha));
			}
			switch (this._point) {
				case 0:
					this._point = 1;
					this._x3 = x, this._y3 = y;
					break;
				case 1:
					this._point = 2;
					this._context.moveTo(this._x4 = x, this._y4 = y);
					break;
				case 2:
					this._point = 3;
					this._x5 = x, this._y5 = y;
					break;
				default: point$1(this, x, y);
			}
			this._l01_a = this._l12_a, this._l12_a = this._l23_a;
			this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a;
			this._x0 = this._x1, this._x1 = this._x2, this._x2 = x;
			this._y0 = this._y1, this._y1 = this._y2, this._y2 = y;
		}
	};
	(function custom(alpha) {
		function catmullRom(context) {
			return alpha ? new CatmullRomClosed(context, alpha) : new CardinalClosed(context, 0);
		}
		catmullRom.alpha = function(alpha) {
			return custom(+alpha);
		};
		return catmullRom;
	})(.5);
	function CatmullRomOpen(context, alpha) {
		this._context = context;
		this._alpha = alpha;
	}
	CatmullRomOpen.prototype = {
		areaStart: function() {
			this._line = 0;
		},
		areaEnd: function() {
			this._line = NaN;
		},
		lineStart: function() {
			this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
			this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
		},
		lineEnd: function() {
			if (this._line || this._line !== 0 && this._point === 3) this._context.closePath();
			this._line = 1 - this._line;
		},
		point: function(x, y) {
			x = +x, y = +y;
			if (this._point) {
				var x23 = this._x2 - x, y23 = this._y2 - y;
				this._l23_a = Math.sqrt(this._l23_2a = Math.pow(x23 * x23 + y23 * y23, this._alpha));
			}
			switch (this._point) {
				case 0:
					this._point = 1;
					break;
				case 1:
					this._point = 2;
					break;
				case 2:
					this._point = 3;
					this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
					break;
				case 3: this._point = 4;
				default: point$1(this, x, y);
			}
			this._l01_a = this._l12_a, this._l12_a = this._l23_a;
			this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a;
			this._x0 = this._x1, this._x1 = this._x2, this._x2 = x;
			this._y0 = this._y1, this._y1 = this._y2, this._y2 = y;
		}
	};
	(function custom(alpha) {
		function catmullRom(context) {
			return alpha ? new CatmullRomOpen(context, alpha) : new CardinalOpen(context, 0);
		}
		catmullRom.alpha = function(alpha) {
			return custom(+alpha);
		};
		return catmullRom;
	})(.5);
	function LinearClosed(context) {
		this._context = context;
	}
	LinearClosed.prototype = {
		areaStart: noop,
		areaEnd: noop,
		lineStart: function() {
			this._point = 0;
		},
		lineEnd: function() {
			if (this._point) this._context.closePath();
		},
		point: function(x, y) {
			x = +x, y = +y;
			if (this._point) this._context.lineTo(x, y);
			else this._point = 1, this._context.moveTo(x, y);
		}
	};
	function sign(x) {
		return x < 0 ? -1 : 1;
	}
	function slope3(that, x2, y2) {
		var h0 = that._x1 - that._x0, h1 = x2 - that._x1, s0 = (that._y1 - that._y0) / (h0 || h1 < 0 && -0), s1 = (y2 - that._y1) / (h1 || h0 < 0 && -0), p = (s0 * h1 + s1 * h0) / (h0 + h1);
		return (sign(s0) + sign(s1)) * Math.min(Math.abs(s0), Math.abs(s1), .5 * Math.abs(p)) || 0;
	}
	function slope2(that, t) {
		var h = that._x1 - that._x0;
		return h ? (3 * (that._y1 - that._y0) / h - t) / 2 : t;
	}
	function point(that, t0, t1) {
		var x0 = that._x0, y0 = that._y0, x1 = that._x1, y1 = that._y1, dx = (x1 - x0) / 3;
		that._context.bezierCurveTo(x0 + dx, y0 + dx * t0, x1 - dx, y1 - dx * t1, x1, y1);
	}
	function MonotoneX(context) {
		this._context = context;
	}
	MonotoneX.prototype = {
		areaStart: function() {
			this._line = 0;
		},
		areaEnd: function() {
			this._line = NaN;
		},
		lineStart: function() {
			this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN;
			this._point = 0;
		},
		lineEnd: function() {
			switch (this._point) {
				case 2:
					this._context.lineTo(this._x1, this._y1);
					break;
				case 3: point(this, this._t0, slope2(this, this._t0));
			}
			if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
			this._line = 1 - this._line;
		},
		point: function(x, y) {
			var t1 = NaN;
			x = +x, y = +y;
			if (x === this._x1 && y === this._y1) return;
			switch (this._point) {
				case 0:
					this._point = 1;
					this._line ? this._context.lineTo(x, y) : this._context.moveTo(x, y);
					break;
				case 1:
					this._point = 2;
					break;
				case 2:
					this._point = 3;
					point(this, slope2(this, t1 = slope3(this, x, y)), t1);
					break;
				default: point(this, this._t0, t1 = slope3(this, x, y));
			}
			this._x0 = this._x1, this._x1 = x;
			this._y0 = this._y1, this._y1 = y;
			this._t0 = t1;
		}
	};
	function MonotoneY(context) {
		this._context = new ReflectContext(context);
	}
	(MonotoneY.prototype = Object.create(MonotoneX.prototype)).point = function(x, y) {
		MonotoneX.prototype.point.call(this, y, x);
	};
	function ReflectContext(context) {
		this._context = context;
	}
	ReflectContext.prototype = {
		moveTo: function(x, y) {
			this._context.moveTo(y, x);
		},
		closePath: function() {
			this._context.closePath();
		},
		lineTo: function(x, y) {
			this._context.lineTo(y, x);
		},
		bezierCurveTo: function(x1, y1, x2, y2, x, y) {
			this._context.bezierCurveTo(y1, x1, y2, x2, y, x);
		}
	};
	function Natural(context) {
		this._context = context;
	}
	Natural.prototype = {
		areaStart: function() {
			this._line = 0;
		},
		areaEnd: function() {
			this._line = NaN;
		},
		lineStart: function() {
			this._x = [];
			this._y = [];
		},
		lineEnd: function() {
			var x = this._x, y = this._y, n = x.length;
			if (n) {
				this._line ? this._context.lineTo(x[0], y[0]) : this._context.moveTo(x[0], y[0]);
				if (n === 2) this._context.lineTo(x[1], y[1]);
				else {
					var px = controlPoints(x), py = controlPoints(y);
					for (var i0 = 0, i1 = 1; i1 < n; ++i0, ++i1) this._context.bezierCurveTo(px[0][i0], py[0][i0], px[1][i0], py[1][i0], x[i1], y[i1]);
				}
			}
			if (this._line || this._line !== 0 && n === 1) this._context.closePath();
			this._line = 1 - this._line;
			this._x = this._y = null;
		},
		point: function(x, y) {
			this._x.push(+x);
			this._y.push(+y);
		}
	};
	function controlPoints(x) {
		var i, n = x.length - 1, m, a = new Array(n), b = new Array(n), r = new Array(n);
		a[0] = 0, b[0] = 2, r[0] = x[0] + 2 * x[1];
		for (i = 1; i < n - 1; ++i) a[i] = 1, b[i] = 4, r[i] = 4 * x[i] + 2 * x[i + 1];
		a[n - 1] = 2, b[n - 1] = 7, r[n - 1] = 8 * x[n - 1] + x[n];
		for (i = 1; i < n; ++i) m = a[i] / b[i - 1], b[i] -= m, r[i] -= m * r[i - 1];
		a[n - 1] = r[n - 1] / b[n - 1];
		for (i = n - 2; i >= 0; --i) a[i] = (r[i] - a[i + 1]) / b[i];
		b[n - 1] = (x[n] + a[n - 1]) / 2;
		for (i = 0; i < n - 1; ++i) b[i] = 2 * x[i + 1] - a[i + 1];
		return [a, b];
	}
	function Step(context, t) {
		this._context = context;
		this._t = t;
	}
	Step.prototype = {
		areaStart: function() {
			this._line = 0;
		},
		areaEnd: function() {
			this._line = NaN;
		},
		lineStart: function() {
			this._x = this._y = NaN;
			this._point = 0;
		},
		lineEnd: function() {
			if (0 < this._t && this._t < 1 && this._point === 2) this._context.lineTo(this._x, this._y);
			if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
			if (this._line >= 0) this._t = 1 - this._t, this._line = 1 - this._line;
		},
		point: function(x, y) {
			x = +x, y = +y;
			switch (this._point) {
				case 0:
					this._point = 1;
					this._line ? this._context.lineTo(x, y) : this._context.moveTo(x, y);
					break;
				case 1: this._point = 2;
				default: if (this._t <= 0) {
					this._context.lineTo(this._x, y);
					this._context.lineTo(x, y);
				} else {
					var x1 = this._x * (1 - this._t) + x * this._t;
					this._context.lineTo(x1, this._y);
					this._context.lineTo(x1, y);
				}
			}
			this._x = x, this._y = y;
		}
	};
	function voronoiLayout(x, y, extent) {
		const bounds = [
			extent[0][0],
			extent[0][1],
			extent[1][0],
			extent[1][1]
		];
		return (data) => {
			const c = new Float64Array(data.length * 2);
			data.forEach((d, i) => {
				c[2 * i] = x(d);
				c[2 * i + 1] = y(d);
			});
			return collinearDiagram(data, c, bounds) || delaunayDiagram(data, c, bounds);
		};
	}
	function delaunayDiagram(data, c, bounds) {
		const delaunay = new Delaunay(c);
		let polygons = null;
		return {
			polygons: () => {
				if (polygons) return polygons;
				const voronoi = delaunay.voronoi(bounds);
				polygons = [];
				for (let i = 0; i < data.length; i++) {
					const ring = voronoi.cellPolygon(i);
					if (!ring) continue;
					const p = ring.slice(0, -1);
					p.data = data[i];
					polygons.push(p);
				}
				return polygons;
			},
			find: (px, py) => {
				if (!data.length) return void 0;
				const i = delaunay.find(px, py);
				return i >= 0 ? { data: data[i] } : void 0;
			}
		};
	}
	function collinearDiagram(data, c, bounds) {
		const n = data.length;
		if (n < 3) return void 0;
		let j = 1;
		while (j < n && c[2 * j] === c[0] && c[2 * j + 1] === c[1]) j++;
		if (j === n) return void 0;
		const ux0 = c[2 * j] - c[0], uy0 = c[2 * j + 1] - c[1], len = Math.hypot(ux0, uy0);
		const ux = ux0 / len, uy = uy0 / len;
		for (let i = 0; i < n; i++) if (Math.abs(ux * (c[2 * i + 1] - c[1]) - uy * (c[2 * i] - c[0])) > 1e-9) return void 0;
		const t = (px, py) => (px - c[0]) * ux + (py - c[1]) * uy;
		const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => t(c[2 * a], c[2 * a + 1]) - t(c[2 * b], c[2 * b + 1]));
		const ts = order.map((i) => t(c[2 * i], c[2 * i + 1]));
		const distinct = [];
		for (let k = 0; k < n; k++) if (k === 0 || ts[k] !== ts[k - 1]) distinct.push(k);
		let polygons = null;
		return {
			polygons: () => {
				if (polygons) return polygons;
				const rect = [
					[bounds[0], bounds[1]],
					[bounds[2], bounds[1]],
					[bounds[2], bounds[3]],
					[bounds[0], bounds[3]]
				];
				polygons = [];
				distinct.forEach((k, m) => {
					const lo = m === 0 ? -Infinity : (ts[distinct[m - 1]] + ts[k]) / 2;
					const hi = m === distinct.length - 1 ? Infinity : (ts[k] + ts[distinct[m + 1]]) / 2;
					let poly = rect;
					if (lo > -Infinity) poly = clip(poly, (px, py) => t(px, py) - lo);
					if (hi < Infinity) poly = clip(poly, (px, py) => hi - t(px, py));
					if (poly.length < 3) return;
					const p = poly;
					p.data = data[order[k]];
					polygons.push(p);
				});
				return polygons;
			},
			find: (px, py) => {
				const q = t(px, py);
				let lo = 0, hi = distinct.length - 1;
				while (hi - lo > 1) {
					const mid = lo + hi >> 1;
					if (ts[distinct[mid]] < q) lo = mid;
					else hi = mid;
				}
				const k = Math.abs(ts[distinct[lo]] - q) <= Math.abs(ts[distinct[hi]] - q) ? distinct[lo] : distinct[hi];
				return { data: data[order[k]] };
			}
		};
	}
	function clip(poly, f) {
		const out = [];
		for (let i = 0; i < poly.length; i++) {
			const a = poly[i], b = poly[(i + 1) % poly.length];
			const fa = f(a[0], a[1]), fb = f(b[0], b[1]);
			if (fa >= 0) out.push(a);
			if (fa >= 0 !== fb >= 0) {
				const s = fa / (fa - fb);
				out.push([a[0] + s * (b[0] - a[0]), a[1] + s * (b[1] - a[1])]);
			}
		}
		return out;
	}
	var isPlain$1 = (v) => v !== null && typeof v === "object" && !Array.isArray(v) && (Object.getPrototypeOf(v) === Object.prototype || Object.getPrototypeOf(v) === null);
	/**
	* Merges overlay into target (in place) and records in prov, per option path, the
	* name of the overlay that set it.
	*/
	function mergeInto(target, overlay, source = "overlay", prov, path = "") {
		if (!isPlain$1(overlay)) return target;
		for (const key of Object.keys(overlay)) {
			let v = overlay[key];
			if (v === void 0) continue;
			const p = path ? `${path}.${key}` : key;
			const family = typedFamilies[p];
			if (family && v !== null && family.isTypeValue(v)) v = { type: v };
			if (family && isPlain$1(v)) {
				target[key] = mergeTyped(isPlain$1(target[key]) ? target[key] : {}, v, family, source, prov, p);
				continue;
			}
			if (isPlain$1(v) && isPlain$1(target[key])) {
				mergeInto(target[key], v, source, prov, p);
				continue;
			}
			target[key] = isPlain$1(v) ? mergeInto({}, v, source, prov, p) : v;
			if (prov) prov[p] = source;
		}
		return target;
	}
	function moveProvenance(prov, from, to, keys) {
		if (!prov) return;
		for (const k of keys) for (const p of Object.keys(prov)) if (p === `${from}.${k}` || p.startsWith(`${from}.${k}.`)) {
			prov[to + p.slice(from.length)] = prov[p];
			delete prov[p];
		}
	}
	function mergeTyped(t, o, family, source, prov, path) {
		const oldType = t.type, newType = o.type !== void 0 ? o.type : oldType;
		if (oldType !== void 0 && newType !== oldType) {
			const own = Object.keys(t).filter((k) => k !== "type" && k !== "inactive" && !family.base.includes(k));
			const from = typeKey(oldType);
			if (own.length && from !== null) {
				t.inactive = t.inactive || {};
				t.inactive[from] = t.inactive[from] || {};
				for (const k of own) t.inactive[from][k] = t[k];
				moveProvenance(prov, path, `${path}.inactive.${from}`, own);
			}
			for (const k of own) delete t[k];
			const to = typeKey(newType);
			const kept = to !== null && t.inactive && t.inactive[to];
			if (kept) {
				Object.assign(t, kept);
				moveProvenance(prov, `${path}.inactive.${to}`, path, Object.keys(kept));
				delete t.inactive[to];
				if (!Object.keys(t.inactive).length) delete t.inactive;
			}
		}
		if (o.type !== void 0) {
			t.type = o.type;
			if (prov) prov[`${path}.type`] = source;
		}
		const rest = {};
		for (const k of Object.keys(o)) if (k !== "type" && k !== "inactive") rest[k] = o[k];
		mergeInto(t, rest, source, prov, path);
		if (isPlain$1(o.inactive)) {
			const active = typeKey(t.type);
			for (const ty of Object.keys(o.inactive)) {
				const vals = o.inactive[ty];
				if (!isPlain$1(vals)) continue;
				if (ty === active) {
					const own = {};
					for (const k of Object.keys(vals)) if (o[k] === void 0) own[k] = vals[k];
					mergeInto(t, own, source, prov, path);
				} else {
					t.inactive = t.inactive || {};
					t.inactive[ty] = mergeInto(isPlain$1(t.inactive[ty]) ? t.inactive[ty] : {}, vals, source, prov, `${path}.inactive.${ty}`);
				}
			}
		}
		return t;
	}
	var getAt = (o, path) => path.split(".").reduce((v, k) => v == null ? void 0 : v[k], o);
	var cloneDefault = (v) => Array.isArray(v) ? v.map(cloneDefault) : isPlain$1(v) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, cloneDefault(x)])) : v;
	/**
	* The typed entries of a merged model completed: the defaults of the type in effect
	* fill what is not set ('defaults' in the provenance); a member the type does not
	* know, or an unknown type, is reported. Returns the reports (also on the console).
	*/
	function completeTyped(model, prov) {
		const reports = [];
		for (const path of Object.keys(typedFamilies)) {
			const e = getAt(model, path), family = typedFamilies[path];
			if (!isPlain$1(e)) continue;
			const k = typeKey(e.type);
			const defaults = k !== null ? family.types()[k] : {};
			if (defaults === void 0) {
				reports.push(`${path}.type: unknown type '${k}' (known: ${Object.keys(family.types()).join(", ")})`);
				continue;
			}
			for (const m of Object.keys(defaults)) if (e[m] === void 0) {
				e[m] = cloneDefault(defaults[m]);
				if (prov) prov[`${path}.${m}`] = "defaults";
			}
			const known = /* @__PURE__ */ new Set([
				"type",
				"inactive",
				...family.base,
				...membersOf(family, e.type)
			]);
			for (const m of Object.keys(e)) if (!known.has(m)) reports.push(`${path}.${m}: not a member of the ${k !== null ? `type '${k}'` : "own type"} (it has no effect)`);
			if (isPlain$1(e.inactive)) {
				for (const ty of Object.keys(e.inactive)) {
					const mine = family.types()[ty], vals = e.inactive[ty];
					if (!mine || !isPlain$1(vals)) {
						delete e.inactive[ty];
						reports.push(`${path}.inactive.${ty}: unknown type, dropped`);
						continue;
					}
					for (const m of Object.keys(vals)) if (!(m in mine)) {
						delete vals[m];
						reports.push(`${path}.inactive.${ty}.${m}: not a member of '${ty}', dropped`);
					}
					if (!Object.keys(vals).length) delete e.inactive[ty];
				}
				if (!Object.keys(e.inactive).length) delete e.inactive;
			}
		}
		for (const r of reports) console.warn("d3-hypertree configuration:", r);
		return reports;
	}
	/**
	* The complete model: the defaults with the overlays applied in order. Each overlay
	* is { name, overlay }; the name goes into the provenance ('defaults' for the
	* defaults themselves).
	*/
	function resolveModel(defaults, overlays) {
		const provenance = {};
		const model = mergeInto({}, defaults, "defaults", provenance);
		for (const o of overlays) if (o && o.overlay) mergeInto(model, o.overlay, o.name, provenance);
		completeTyped(model, provenance);
		return {
			model,
			provenance
		};
	}
	/** The option paths an overlay sets (leaves of its plain objects). */
	function pathsOf(overlay, path = "", out = []) {
		if (!isPlain$1(overlay)) {
			if (path) out.push(path);
			return out;
		}
		for (const key of Object.keys(overlay)) {
			if (overlay[key] === void 0) continue;
			pathsOf(overlay[key], path ? `${path}.${key}` : key, out);
		}
		return out;
	}
	/** Several overlays as one (for presets built from parts; the later ones win). */
	function composeOverlays(...overlays) {
		const out = {};
		for (const o of overlays) if (o) mergeInto(out, o);
		return out;
	}
	var planes = [
		"disk",
		"content",
		"overlay"
	];
	var compositedPlanes = ["disk", "content"];
	var compositing = { mode: "planes" };
	var diskLayers = [
		"background",
		"culling-r",
		"mouse-r",
		"focus-r",
		"λ",
		"(0,0)"
	];
	var overlayLayers = [
		"traces",
		"interaction",
		"interaction-2"
	];
	/** The plane of a layer: its option plane, else by its name (content for all others). */
	function planeOf(layer) {
		const option = layer.args && layer.args.plane;
		if (option && planes.includes(option)) return option;
		if (diskLayers.includes(layer.name)) return "disk";
		if (overlayLayers.includes(layer.name)) return "overlay";
		return "content";
	}
	var resolved = /* @__PURE__ */ new WeakMap();
	var vars = /* @__PURE__ */ new WeakMap();
	var bases = /* @__PURE__ */ new WeakMap();
	var cssOf = /* @__PURE__ */ new WeakMap();
	/** The CSS helper a size function gets for this tree. */
	function captionCss(ht) {
		let c = cssOf.get(ht);
		if (!c) cssOf.set(ht, c = { var: (name, fallback = 1) => {
			let cache = vars.get(ht);
			if (!cache) vars.set(ht, cache = /* @__PURE__ */ new Map());
			let v = cache.get(name);
			if (v === void 0) {
				const parent = ht.view_ && ht.view_.parent;
				const text = parent ? getComputedStyle(parent).getPropertyValue(name).trim() : "";
				const x = parseFloat(text);
				v = isFinite(x) ? x : NaN;
				cache.set(name, v);
			}
			return isNaN(v) ? fallback : v;
		} });
		return c;
	}
	var PX$1 = /^\s*(-?[\d.]+)\s*px\s*$/;
	/** The screen pixels of a CSS size in the tree's element ('13px' directly; rem, em, pt, ... measured once). */
	function cssPx(ht, size) {
		let cache = resolved.get(ht);
		if (!cache) resolved.set(ht, cache = /* @__PURE__ */ new Map());
		let px = cache.get(size);
		if (px !== void 0) return px;
		const m = PX$1.exec(size);
		if (m) px = parseFloat(m[1]);
		else {
			const parent = ht.view_ && ht.view_.parent;
			if (!parent) return 0;
			const probe = document.createElement("span");
			probe.style.cssText = "position:absolute;visibility:hidden;line-height:1;padding:0;border:0";
			probe.style.fontSize = size;
			parent.appendChild(probe);
			px = parseFloat(getComputedStyle(probe).fontSize) || 0;
			parent.removeChild(probe);
		}
		cache.set(size, px);
		return px;
	}
	/** The base font's screen pixels: the size, or a function's size for the root. */
	function basePx(ht) {
		const size = ht.args.draw.caption.size;
		const s = typeof size === "function" ? ht.data ? size(ht.data, captionCss(ht)) : void 0 : size;
		return s ? cssPx(ht, s) : 0;
	}
	/**
	* A label's size relative to the base font (1 for a size that is a string): the factor a
	* function gives a node's label, in its transform and its box.
	*/
	function captionFactor(ht, n) {
		const size = ht && ht.args.draw.caption.size;
		if (typeof size !== "function") return 1;
		const base = bases.get(ht);
		const s = size(n, captionCss(ht));
		if (!base || !s) return 1;
		return cssPx(ht, s) / base;
	}
	/**
	* Sizes the labels to draw.caption.size (nothing without an SVG yet). changed: the size
	* option itself changed (configure, reconfigure): the labels measured and drawn again even
	* when the base font stayed (a function with the same root size gives the other labels
	* new factors; until 2026-11-29 nothing was drawn then).
	*/
	function sizeCaptions(ht, changed = false) {
		const html = ht.view_ && ht.view_.html;
		const ud = html && html.querySelector(".unitDisc");
		const svg = ud && ud.ownerSVGElement;
		if (!ud || !svg) return;
		resolved.delete(ht);
		vars.delete(ht);
		const want = basePx(ht);
		if (!(want > 0)) return;
		bases.set(ht, want);
		const before = svg.style.fontSize;
		const BIG = 1e4;
		svg.style.fontSize = `${BIG}px`;
		const probe = document.createElementNS("http://www.w3.org/2000/svg", "text");
		probe.setAttribute("class", "caption");
		probe.textContent = "M";
		ud.appendChild(probe);
		const m = probe.getScreenCTM();
		const em = parseFloat(getComputedStyle(probe).fontSize) / BIG;
		const scale = m ? Math.hypot(m.a, m.b) : 0;
		ud.removeChild(probe);
		if (!(em > 0) || !(scale > 0)) {
			svg.style.fontSize = before;
			return;
		}
		const font = want / scale;
		svg.style.fontSize = `${font / em}px`;
		const captionHeight = font * ht.args.draw.caption.ratio;
		if (!changed && svg.style.fontSize === before && Math.abs(captionHeight - ht.state.captionHeight) < 1e-9) return;
		ht.state.captionHeight = captionHeight;
		ht.remeasureLabels();
	}
	/**
	* Sizes the labels again whenever the tree's element changes its size, or its lang,
	* class or style (a size in em, or a language whose labels the application sizes
	* otherwise); one per frame.
	*/
	function watchCaptionSize(ht) {
		if (!ht.view_ || !ht.view_.parent) return;
		let pending = false;
		const again = () => {
			if (pending) return;
			pending = true;
			requestAnimationFrame(() => {
				pending = false;
				sizeCaptions(ht);
			});
		};
		if (typeof ResizeObserver !== "undefined") new ResizeObserver(again).observe(ht.view_.parent);
		if (typeof MutationObserver !== "undefined") new MutationObserver(again).observe(ht.view_.parent, {
			attributes: true,
			attributeFilter: [
				"lang",
				"class",
				"style"
			]
		});
	}
	/**
	* The height of a label line in disk units (ht.state.captionHeight: draw.caption.size
	* times draw.caption.ratio, measured; layers/caption-px.ts).
	*/
	var captionHeight = (ctx) => ctx.hypertree.state.captionHeight;
	var paddingLeftRight = .08;
	var paddingTopBottom = .02;
	function paddingsFor(captionHeight) {
		return {
			lr: captionHeight * paddingLeftRight / .05,
			tb: captionHeight * paddingTopBottom / .05
		};
	}
	var diskScale = (d) => d.diskDistScale !== void 0 ? d.diskDistScale : d.distScale;
	var dampedDiskScale = (d) => d.dampedDiskDistScale !== void 0 ? d.dampedDiskDistScale : d.dampedDistScale;
	function rimScale(ctx, d) {
		const mode = ctx.model.draw.caption.shrinkAtRim;
		const growth = ctx.hypertree ? ctx.hypertree.growth : 1;
		return (mode === "none" ? 1 : mode === "full" ? diskScale(d) : dampedDiskScale(d)) * growth;
	}
	function sizeAt(ctx, scale, d) {
		const s = scale === void 0 || scale === null ? 1 : typeof scale === "function" ? scale(d) : scale;
		return rimScale(ctx, d) * s;
	}
	/**
	* A text label's size: the rim factor times its size relative to the base font
	* (draw.caption.size as a function of the node: some labels larger; caption-px.ts
	* captionFactor). The label layers use it for the text and its box alike. (Until
	* 2026-11-29 also times the layer option scale.)
	*/
	function labelSizeAt(ctx, d) {
		return rimScale(ctx, d) * captionFactor(ctx.hypertree, d);
	}
	var offsetFactor = (ctx, d) => rimScale(ctx, d) / dampedDiskScale(d);
	/** The offset that puts a label's box beside its node, on the side away from the center. */
	var bboxOval = (d, cacheId = "labelslen", θn = void 0) => {
		var w = d.precalc[cacheId];
		var h = .045;
		console.assert(w);
		const θ = θn ? θn.θ : d.cachep.θ;
		const result = {
			re: (paddingLeftRight / 2 + w / 2) * Math.cos(θ) - w / 2,
			im: (paddingTopBottom / 2 + h / 2) * Math.sin(θ) + h / 3
		};
		console.assert(!!result.re);
		return result;
	};
	/** The offset of a label from its node: outward by the node radius, then its box beside the node. */
	function labelOffset(ctx, d, cacheId = "labelslen") {
		const r = ctx.model.draw.node.radius(ctx.unitdisk, d) * d.distScale * 1.5;
		return CaddC(CptoCk({
			θ: d.cachep.θ,
			r
		}), bboxOval(d, cacheId));
	}
	/** The direction away from the center (unit vector, view coordinates). */
	function outward(n, projection) {
		return projection.outward(n.cache);
	}
	var smoothstep = (a, b, x) => {
		const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
		return t * t * (3 - 2 * t);
	};
	/** 0 in the center (label above its node) .. 1 near the rim (label outward). */
	function rimness(n, projection) {
		return smoothstep(.3, .85, projection.rim(n.cache));
	}
	/** The box of a label: width from the measured text, height from the caption height. */
	function labelSize(n, lenprop, captionHeight, k) {
		const lines = String(n.precalc.label || "").split("\n").length;
		return {
			w: (n.precalc[lenprop] || 0) * k,
			h: captionHeight * lines * k
		};
	}
	/** The center of a box at distance `gap` from the node in direction u (box edge to node). */
	function besideNode(n, u, w, h, gap) {
		const d = Math.abs(u.re) * w / 2 + Math.abs(u.im) * h / 2 + gap;
		return {
			re: n.cache.re + u.re * d,
			im: n.cache.im + u.im * d
		};
	}
	/** The rest position (box center): above the node in the center, outward toward the rim. */
	function restCenter(n, w, h, gap, projection) {
		const t = rimness(n, projection);
		const above = besideNode(n, {
			re: 0,
			im: -1
		}, w, h, gap);
		const out = besideNode(n, outward(n, projection), w, h, gap);
		return {
			re: above.re + (out.re - above.re) * t,
			im: above.im + (out.im - above.im) * t
		};
	}
	/** Overlap of two boxes along x and y (both > 0: they overlap), with a margin. */
	function overlap(a, b, margin = 0) {
		return {
			x: (a.w + b.w) / 2 + margin - Math.abs(a.x - b.x),
			y: (a.h + b.h) / 2 + margin - Math.abs(a.y - b.y)
		};
	}
	var overlapping = (a, b, margin = 0) => {
		const o = overlap(a, b, margin);
		return o.x > 0 && o.y > 0;
	};
	/** Distance from a point to a box (0 inside). */
	function distanceToBox(p, b) {
		const dx = Math.max(0, Math.abs(p.re - b.x) - b.w / 2);
		const dy = Math.max(0, Math.abs(p.im - b.y) - b.h / 2);
		return Math.hypot(dx, dy);
	}
	var canvases = /* @__PURE__ */ new WeakMap();
	var waiting = /* @__PURE__ */ new WeakSet();
	/**
	* The canvas font and the factor from canvas pixels to the units of the SVG labels,
	* from a caption measured in this tree's SVG: the font the labels are drawn with
	* (family, weight and size from the CSS, e.g. the larger :lang(zh) size), so the
	* widths fit for every language and screen scaling. Until v1 the widths came from
	* draw.caption.font divided by devicePixelRatio: too narrow on scaled screens
	* (125 %, 150 %) and with the CSS weight 300 vs 400, so label backgrounds were too
	* small for their text.
	*/
	var centers = /* @__PURE__ */ new WeakMap();
	/**
	* Where a caption's text sits: center (the middle of its first line's box above the
	* baseline, negative), line (the distance of its lines) and height (the box of one
	* line, as getBBox gives it), in label units. undefined until the labels were measured
	* in an SVG.
	*/
	function captionBox(ht) {
		return centers.get(ht);
	}
	function captionMetrics(ht, context) {
		const html = ht.view_ && ht.view_.html;
		const svg = html && (html.querySelector(".unitdisk-nav svg") || html.querySelector("svg"));
		if (!svg) return null;
		const sample = "Hyperbolic tree labels 0123456789";
		const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
		text.setAttribute("class", "caption");
		text.textContent = sample;
		const parent = svg.querySelector(".unitDisc") || svg;
		parent.appendChild(text);
		let width = 0, bb, cs;
		try {
			bb = text.getBBox();
			width = bb.width;
			const s = getComputedStyle(text);
			cs = {
				fontStyle: s.fontStyle,
				fontWeight: s.fontWeight,
				fontFamily: s.fontFamily,
				fontSize: s.fontSize
			};
		} catch (e) {
			width = 0;
		}
		parent.removeChild(text);
		if (!width || !cs || !cs.fontFamily) return null;
		centers.set(ht, {
			center: bb.y + bb.height / 2,
			line: 1.2 * parseFloat(cs.fontSize),
			height: bb.height
		});
		const font = `${cs.fontStyle} ${cs.fontWeight} 100px ${cs.fontFamily}`;
		context.font = font;
		const canvasWidth = context.measureText(sample).width;
		return canvasWidth ? {
			font,
			factor: width / canvasWidth,
			probe: `${cs.fontStyle} ${cs.fontWeight} 16px ${cs.fontFamily}`
		} : null;
	}
	/**
	* Measures every label and emoji of the tree (precalc.labelslen, labels-forcelen,
	* labels-placedlen, emojislen). When the web font is not loaded yet, it is loaded and
	* the labels are measured again and redrawn when it is there.
	*/
	function measureLabels(ht) {
		let context = canvases.get(ht);
		if (!context) canvases.set(ht, context = document.createElement("canvas").getContext("2d"));
		const metrics = captionMetrics(ht, context);
		const font = metrics ? metrics.font : `100px ${ht.args.draw.caption.font}`;
		const factor = metrics ? metrics.factor : ht.state.captionHeight / ht.args.draw.caption.ratio / 100;
		context.font = font;
		const fonts = document.fonts;
		if (metrics && fonts && !waiting.has(ht)) {
			let missing = false;
			try {
				missing = !fonts.check(metrics.probe);
			} catch (e) {
				missing = false;
			}
			if (missing) {
				waiting.add(ht);
				fonts.load(metrics.probe).catch(() => {}).then(() => {
					waiting.delete(ht);
					if (!ht.data) return;
					let still = false;
					try {
						still = !fonts.check(metrics.probe);
					} catch (e) {}
					if (still) return;
					measureLabels(ht);
					ht.frames.request("data");
				});
			}
		}
		const measure = (txtprop, lenprop) => {
			ht.data.each((n) => {
				if (n.precalc[txtprop]) {
					const lines = String(n.precalc[txtprop]).split("\n");
					const width = Math.max(...lines.map((l) => context.measureText(l).width));
					n.precalc[lenprop] = width * factor;
					console.assert(typeof n.precalc[lenprop] === "number");
				} else n.precalc[lenprop] = void 0;
			});
		};
		measure("label", "labels-forcelen");
		measure("label", "labelslen");
		measure("label", "labels-placedlen");
		measure("icon", "emojislen");
	}
	var mergeKey = (d) => d && (d.mergeId !== void 0 ? d.mergeId : d.data && d.data.mergeId);
	var D3UpdatePattern = class {
		/** The pattern's group (with the WebGL renderer empty: its layer's style probes measure in it). */
		get group() {
			return this.mainSvgGroup.node();
		}
		constructor(args) {
			this.update = {
				parent: () => this.updateParent(),
				data: () => this.updateData(),
				transformation: () => this.elements.call(this.args.updateTransform),
				style: () => this.elements.call(this.args.updateColor)
			};
			this.mayEval = (d) => typeof d === "function" ? d() : d;
			this.args = args;
			this.updateParent();
		}
		updateParent() {
			this.mainSvgGroup = this.args.parent.append("g").attr("id", this.args.name).attr("clip-path", this.args.clip ? `url(${this.args.clip})` : void 0).style("transform", compositing.mode === "layers" ? "translateZ(0)" : null);
			this.elements = this.mainSvgGroup.selectAll(this.args.elementType);
		}
		updateData() {
			this.data = [];
			var isAnimating = this.args.layer.view.hypertree.isAnimationRunning();
			const layerArgs = this.args.layer.args;
			if (!layerArgs.invisible && !(isAnimating && layerArgs.hideOnDrag)) this.data = this.mayEval(this.args.data);
			this.elements = this.elements.data(this.data, mergeKey);
			this.elements.exit().remove();
			const newElements = this.elements.enter().append(this.args.elementType).attr("class", this.args.className).call(this.args.create);
			this.elements = this.elements.merge(newElements).call(this.args.updateTransform).call(this.args.updateColor);
		}
		addTextBackgroundRects(paddingLeftRight, paddingTopBottom, height, layername, background = true) {
			this.mainSvgGroup.selectAll("rect.caption-background").remove();
			var svgRootHere = this.mainSvgGroup;
			var layerView = this.args.layer.view;
			var hypertree = layerView.hypertree;
			this.mainSvgGroup.selectAll("text").each(function(d, i, v) {
				var view = v[i];
				var w = d.precalc[layername + "len"] || 0;
				var lines = view.childElementCount || 1;
				var ch = captionHeight(layerView);
				var h = ch * lines;
				var pad = paddingsFor(ch);
				var box = captionBox(hypertree) || {
					center: -pad.tb / 2,
					line: 0
				};
				var H = h + pad.tb;
				var middle = box.center + (lines - 1) * box.line / 2;
				const b = typeof background === "function" ? background(d) : background;
				const text = this;
				const prev = text.previousElementSibling;
				const before = prev && prev.classList.contains("caption-hover") ? prev : text;
				if (w && b) svgRootHere.insert("rect", (d) => before).attr("x", (x) => -pad.lr / 2).attr("y", (x) => middle - H / 2).attr("rx", (x) => .01 * ch / .05).attr("ry", (x) => .03 * ch / .05).attr("width", (x) => w + pad.lr).attr("height", (x) => H).attr("transform", (x) => view.attributes.transform.value).classed("caption-background", true).style("fill", typeof b === "string" ? b : null);
			});
		}
	};
	var line = (a, b) => `M ${a.re} ${a.im} L ${b.re} ${b.im}`;
	/** The power of the origin for a curvature (the arcs' circles: |c|² − r² = this). */
	var powerOf = (curvature) => 1 / curvature;
	/**
	* The disk arc from a to b for a curvature: its circle (center c, radius r) and its
	* midpoint (the point of the minor arc nearest the chord's middle); null: straight.
	*/
	function diskArc(a, b, curvature) {
		if (curvature === 0) return null;
		const c = arcCenter(a, b, powerOf(curvature)).c;
		const r = Math.hypot(a.re - c.re, a.im - c.im);
		const m = {
			re: (a.re + b.re) / 2,
			im: (a.im + b.im) / 2
		};
		const d = Math.hypot(m.re - c.re, m.im - c.im);
		if (!isFinite(r) || r > 1e3 || d < 1e-12) return null;
		return {
			c,
			r,
			mid: {
				re: c.re + (m.re - c.re) * r / d,
				im: c.im + (m.im - c.im) * r / d
			}
		};
	}
	/** The disk arc's midpoint (the chord's middle when straight). */
	function diskArcMiddle(a, b, curvature) {
		const arc = diskArc(a, b, curvature);
		return arc ? arc.mid : {
			re: (a.re + b.re) / 2,
			im: (a.im + b.im) / 2
		};
	}
	/** The SVG arc from a to b on the circle (c, r): the minor arc, on the side away from c. */
	function arcPath(a, b, c, r) {
		const cross = (b.re - a.re) * (c.im - a.im) - (b.im - a.im) * (c.re - a.re);
		return `M ${a.re} ${a.im} A ${r} ${r}, 0, 0, ${cross < 0 ? 0 : 1}, ${b.re} ${b.im}`;
	}
	/** A quadratic curve from a to b through mid (its control point 2·mid − the chord's middle). */
	function quadThrough(a, b, mid) {
		const cx = 2 * mid.re - (a.re + b.re) / 2, cy = 2 * mid.im - (a.im + b.im) / 2;
		return `M ${a.re} ${a.im} Q ${cx} ${cy}, ${b.re} ${b.im}`;
	}
	/** A line as a curve. */
	var lineCurve = (ax, ay, bx, by) => [
		ax,
		ay,
		bx,
		by,
		(ax + bx) / 2,
		(ay + by) / 2,
		0
	];
	/** The curves of a path (a cubic: as a few lines, the library writes none for links). */
	function pathCurves(d) {
		const out = [];
		const t = d.match(/[MLAQCZmlaqcz]|-?\d*\.?\d+(?:e[-+]?\d+)?/g);
		if (!t) return out;
		let i = 0, cmd = "", x = 0, y = 0, sx = 0, sy = 0;
		const num = () => +t[i++];
		const to = (c) => {
			out.push(c);
			x = c[2];
			y = c[3];
		};
		while (i < t.length) {
			if (/[A-Za-z]/.test(t[i])) cmd = t[i++];
			else if (!cmd) {
				i++;
				continue;
			}
			switch (cmd) {
				case "M":
					x = sx = num();
					y = sy = num();
					cmd = "L";
					break;
				case "L": {
					const bx = num(), by = num();
					to(lineCurve(x, y, bx, by));
					break;
				}
				case "Z":
				case "z":
					if (x !== sx || y !== sy) to(lineCurve(x, y, sx, sy));
					cmd = "";
					break;
				case "A": {
					const r = num();
					num();
					num();
					const large = num(), sweep = num(), bx = num(), by = num();
					to(arcCurve(x, y, bx, by, r, !!large, !!sweep));
					break;
				}
				case "Q": {
					const cx = num(), cy = num(), bx = num(), by = num();
					to([
						x,
						y,
						bx,
						by,
						cx,
						cy,
						0
					]);
					break;
				}
				case "C": {
					const c1x = num(), c1y = num(), c2x = num(), c2y = num(), bx = num(), by = num(), ax = x, ay = y;
					for (let k = 1; k <= 8; k++) {
						const s = k / 8, u = 1 - s;
						to(lineCurve(x, y, u * u * u * ax + 3 * u * u * s * c1x + 3 * u * s * s * c2x + s * s * s * bx, u * u * u * ay + 3 * u * u * s * c1y + 3 * u * s * s * c2y + s * s * s * by));
					}
					break;
				}
				default: cmd = "";
			}
		}
		return out;
	}
	/**
	* The circular arc from a to b with radius r and the SVG flags (the endpoint
	* parametrization, rx = ry, no rotation) as a curve: its center and signed angle.
	*/
	function arcCurve(ax, ay, bx, by, r, large, sweep) {
		const dx = (ax - bx) / 2, dy = (ay - by) / 2;
		const d2 = dx * dx + dy * dy;
		if (d2 < 1e-24 || !(r > 0)) return lineCurve(ax, ay, bx, by);
		r = Math.max(r, Math.sqrt(d2));
		const f = Math.sqrt(Math.max(0, (r * r - d2) / d2)) * (large === sweep ? -1 : 1);
		const cx = (ax + bx) / 2 + f * dy, cy = (ay + by) / 2 - f * dx;
		let da = Math.atan2(by - cy, bx - cx) - Math.atan2(ay - cy, ax - cx);
		if (sweep && da < 0) da += 2 * Math.PI;
		if (!sweep && da > 0) da -= 2 * Math.PI;
		return da === 0 ? lineCurve(ax, ay, bx, by) : [
			ax,
			ay,
			bx,
			by,
			cx,
			cy,
			da
		];
	}
	/**
	* The disk geodesic from a to b (positions of the Poincaré disk, maybe turned: a rotation
	* keeps the arcs) as a curve, as the svg's arc (bend.ts diskArc, arcPath): the minor arc
	* on the side away from its circle's center; straight for curvature 0.
	*/
	function geodesicCurve(a, z, curvature) {
		const arc = diskArc(a, z, curvature);
		if (!arc) return lineCurve(a.re, a.im, z.re, z.im);
		const ux = a.re - arc.c.re, uy = a.im - arc.c.im, vx = z.re - arc.c.re, vy = z.im - arc.c.im;
		return [
			a.re,
			a.im,
			z.re,
			z.im,
			arc.c.re,
			arc.c.im,
			Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy)
		];
	}
	/** A curve's length (view units; a quadratic: its control polygon, an upper bound). */
	function curveLength(c) {
		if (c[6] !== 0) return Math.hypot(c[0] - c[4], c[1] - c[5]) * Math.abs(c[6]);
		return Math.hypot(c[4] - c[0], c[5] - c[1]) + Math.hypot(c[2] - c[4], c[3] - c[5]);
	}
	/** A transform attribute's translate and scale (other functions ignored): { tx, ty, s }. */
	function translateScale(transform) {
		let tx = 0, ty = 0, s = 1;
		const re = /(translate|scale)\(\s*(-?[\d.e+-]+)(?:[\s,]+(-?[\d.e+-]+))?\s*\)/g;
		let m;
		while (m = re.exec(transform)) if (m[1] === "translate") {
			tx += s * +m[2];
			ty += s * +(m[3] || 0);
		} else s *= +m[2];
		return {
			tx,
			ty,
			s
		};
	}
	/** A stroke's width: the CSS's (or the inline style's) when it sets one, else the element's own. */
	var widthOf = (cssWidth, own) => cssWidth !== null ? cssWidth : own;
	/** A path string (a geodesic of another projection, the stem) drawn as its curves. */
	function strokePath(b, d, width, px, color) {
		if (!color || !d) return;
		for (const c of pathCurves(d)) b.curve(c, width, px, color);
	}
	/**
	* The attributes a projection's create function sets (projection.background(): a d3
	* selection is expected): recorded on a stand-in.
	*/
	function recordAttrs(create) {
		const rec = {};
		const s = {
			attr: (k, v) => {
				rec[k] = String(v);
				return s;
			},
			style: (k, v) => {
				rec[k] = String(v);
				return s;
			},
			classed: () => s,
			each: () => s,
			call: (f) => {
				f(s);
				return s;
			},
			on: () => s
		};
		create(s);
		return rec;
	}
	var _BackgroundLayer;
	var BackgroundLayer = class {
		constructor(view, name, args) {
			this.needs = ["data"];
			this.update = {
				parent: () => this.attach(),
				data: () => this.d3updatePattern.update.data(),
				transformation: () => this.d3updatePattern.update.transformation(),
				style: () => this.d3updatePattern.update.style()
			};
			this.view = view;
			this.args = args;
			this.name = name;
		}
		drawGL(gl) {
			const bg = this.view.projection.background(), a = recordAttrs(bg.create), b = gl.batch;
			const paint = gl.styles.paint(this.d3updatePattern.group, bg.elementType, bg.className, void 0, void 0, void 0, {
				fill: a.fill,
				stroke: a.stroke
			});
			const n = (k) => +(a[k] || 0), sw = widthOf(paint.width, 1);
			if (bg.elementType === "circle") {
				if (paint.fillUrl) b.gradientDisk(n("cx"), n("cy"), n("r"), gl.styles.gradient(gl.svg, paint.fillUrl, paint.fillOpacity));
				else b.disk(n("cx"), n("cy"), n("r"), paint.fill, null, 0);
				if (paint.stroke) b.disk(n("cx"), n("cy"), n("r"), null, paint.stroke, sw, paint.px);
			} else if (bg.elementType === "rect") {
				const rot = +(((a.transform || "").match(/rotate\(\s*(-?[\d.e+-]+)/) || [])[1] || 0) * Math.PI / 180;
				const c = Math.cos(rot), s = Math.sin(rot), x = n("x"), y = n("y"), w = n("width"), h = n("height");
				const pts = [
					x,
					y,
					x + w,
					y,
					x + w,
					y + h,
					x,
					y + h
				].map((v, i, arr) => i % 2 ? arr[i - 1] * s + v * c : v * c - arr[i + 1] * s);
				b.polygon(pts, paint.fill);
				if (paint.stroke) b.polyline(pts, sw, paint.px, paint.stroke, true);
			}
			return false;
		}
		attach() {
			const bg = this.view.projection.background();
			this.d3updatePattern = new D3UpdatePattern({
				parent: this.view.parent,
				layer: this,
				data: [1],
				name: this.name,
				className: bg.className,
				elementType: bg.elementType,
				create: bg.create,
				updateColor: (s) => {},
				updateTransform: (s) => {}
			});
		}
	};
	_BackgroundLayer = BackgroundLayer;
	_BackgroundLayer.type = {
		defaults: () => ({
			invisible: false,
			hideOnDrag: false
		}),
		create: (ctx, name, args) => new _BackgroundLayer(ctx, name, args)
	};
	/** The data of a layer as an array: the cache channel or the function's result. */
	function layerData(ctx, data, layer) {
		if (typeof data === "function") return data(layer) || [];
		if (typeof data === "string") return ctx.cache[data] || [];
		return [];
	}
	/** The class on or off, if it changed since the last call for this element. */
	function setClass(el, name, on) {
		const key = "__class_" + name, v = Boolean(on);
		if (el[key] === v) return;
		el.classList.toggle(name, v);
		el[key] = v;
	}
	/** The inline style property (null, undefined or '' removes it), if it changed. */
	function setStyle(el, prop, value) {
		const key = "__style_" + prop;
		const v = value === null || value === void 0 || value === "" ? null : String(value);
		if (el[key] === v) return;
		const style = el.style;
		if (v === null) style.removeProperty(prop);
		else style.setProperty(prop, v);
		el[key] = v;
	}
	/** The attribute (null or undefined removes it), if it changed. */
	function setAttr(el, name, value) {
		const key = "__attr_" + name;
		const v = value === null || value === void 0 ? null : String(value);
		if (el[key] === v) return;
		if (v === null) el.removeAttribute(name);
		else el.setAttribute(name, v);
		el[key] = v;
	}
	/**
	* selection.attr(name, value) with setAttr: for every element of a d3 selection, the
	* value a constant or a function of the datum (d, i, nodes). Returns the selection.
	*/
	function attrs(s, name, value) {
		return s.each(function(d, i, nodes) {
			setAttr(this, name, typeof value === "function" ? value.call(this, d, i, nodes) : value);
		});
	}
	/** selection.style(prop, value) with setStyle (see attrs). */
	function styles(s, prop, value) {
		return s.each(function(d, i, nodes) {
			setStyle(this, prop, typeof value === "function" ? value.call(this, d, i, nodes) : value);
		});
	}
	var _CellLayer;
	var CellLayer = class {
		constructor(view, name, args) {
			this.needs = [
				"data",
				"transform",
				"style"
			];
			this.update = {
				parent: () => this.attach(),
				data: () => this.d3updatePattern.update.data(),
				transformation: () => this.d3updatePattern.update.transformation(),
				style: () => this.d3updatePattern.update.style()
			};
			this.view = view;
			this.args = args;
			this.name = name;
		}
		drawGL(gl) {
			const b = gl.batch, g = this.d3updatePattern.group;
			const showHover = this.args.hover !== false, showSelection = this.args.selection !== false;
			for (const d of layerData(this.view, this.args.data, this)) {
				const n = d.data;
				if (!n || d.length < 3) continue;
				const classes = "cell lazy" + (showHover && n.hovered ? " hovered" : "") + (showSelection && n.selected ? " selected" : "");
				const lc = d.pathes && d.pathes.labelcolor;
				const paint = gl.styles.paint(g, "polygon", classes, lc || this.args.fill(d), lc || this.args.stroke(d), lc || this.args.strokeWidth(d));
				const pts = [];
				for (const p of d) pts.push(p[0], p[1]);
				b.polygon(pts, paint.fill);
				if (paint.stroke) b.polyline(pts, widthOf(paint.width, 1), paint.px, paint.stroke, true);
			}
			return true;
		}
		attach() {
			this.d3updatePattern = new D3UpdatePattern({
				parent: this.view.parent,
				layer: this,
				clip: "#circle-clip" + this.view.model.view.clipRadius,
				data: () => layerData(this.view, this.args.data, this),
				name: this.name,
				className: "cell",
				elementType: "polygon",
				create: (s) => s.attr("id", (d) => "cell-" + d.data.mergeId).classed("leaf", false).classed("lazy", true).style("stroke", (d) => d.pathes && d.pathes.labelcolor || this.args.stroke(d)).style("stroke-width", (d) => d.pathes && d.pathes.labelcolor || this.args.strokeWidth(d)),
				updateColor: (s) => {
					const showHover = this.args.hover !== false;
					const showSelection = this.args.selection !== false;
					const fill = this.args.fill;
					return s.each(function(d) {
						setClass(this, "hovered", showHover && !!d.data.hovered);
						setClass(this, "selected", showSelection && !!d.data.selected);
						setStyle(this, "fill", d.pathes && d.pathes.labelcolor || fill(d));
					});
				},
				updateTransform: (s) => attrs(s, "points", (d) => d && d.join(" "))
			});
		}
	};
	_CellLayer = CellLayer;
	_CellLayer.type = {
		defaults: () => ({
			invisible: true,
			hideOnDrag: true,
			data: "cells",
			hover: true,
			selection: true,
			fill: (n) => void 0,
			stroke: (n) => void 0,
			strokeWidth: (n) => void 0
		}),
		create: (ctx, name, args) => new _CellLayer(ctx, name, args)
	};
	var _FocusLayer;
	var FocusLayer = class {
		constructor(view, name, args) {
			this.needs = ["data", "transform"];
			this.update = {
				parent: () => this.attach(),
				data: () => this.d3updatePattern.update.data(),
				transformation: () => this.d3updatePattern.update.transformation(),
				style: () => this.d3updatePattern.update.style()
			};
			this.view = view;
			this.args = args;
			this.name = name;
		}
		transform() {
			const v = this.view.projection.circle(this.args.center(this.view), this.args.r(this.view));
			return v ? `translate(${v.cx} ${v.cy}) scale(${v.r})` : "translate(0 0) scale(0)";
		}
		attach() {
			this.d3updatePattern = new D3UpdatePattern({
				parent: this.view.parent,
				layer: this,
				data: [1],
				name: this.name,
				className: this.args.className,
				elementType: "circle",
				create: (s) => s.attr("r", 1),
				updateColor: (s) => {},
				updateTransform: (s) => attrs(s, "transform", this.transform())
			});
		}
	};
	_FocusLayer = FocusLayer;
	_FocusLayer.type = {
		defaults: () => ({
			invisible: true,
			hideOnDrag: true,
			className: "focus-circle",
			r: () => 1,
			center: () => ({
				re: 0,
				im: 0
			})
		}),
		create: (ctx, name, args) => new _FocusLayer(ctx, name, args)
	};
	function showsState(mode, d, kind, defaultMode = "path") {
		if (mode === false || mode === "none" || !d) return false;
		if ((mode === void 0 || mode === true ? defaultMode : mode) === "node") return !!(kind === "hover" ? d.hovered : d.selected);
		return !!(d.pathes && (kind === "hover" ? d.pathes.isPartOfAnyHoverPath : d.pathes.isPartOfAnySelectionPath));
	}
	var _NodeLayer;
	var isLeaf$1 = (n) => !n.children || !n.children.length;
	var showTests = {
		all: () => true,
		leaves: isLeaf$1,
		innerleaves: (n) => isLeaf$1(n) || !n.parent || n.hasOutChildren && n.isOutλ
	};
	var NodeLayer = class {
		constructor(view, name, args) {
			this.needs = [
				"data",
				"transform",
				"style"
			];
			this.update = {
				parent: () => this.attach(),
				data: () => this.d3updatePattern.update.data(),
				transformation: () => this.d3updatePattern.update.transformation(),
				style: () => this.d3updatePattern.update.style()
			};
			this.view = view;
			this.args = args;
			this.name = name;
		}
		data() {
			if (this.args.data) return layerData(this.view, this.args.data, this);
			const show = this.args.show, nodes = this.view.cache.unculledNodes;
			if (show === "all") return nodes;
			const test = typeof show === "function" ? show : showTests[show];
			if (!test) throw new Error(`layer ${this.name}: unknown show '${show}' (all, leaves, innerleaves or a function)`);
			return nodes.filter(test);
		}
		drawGL(gl) {
			if (gl.gpu && !this.args.data) {
				this.drawGPU(gl);
				const test = this.showTest();
				for (const d of this.view.cache.unculledNodes) if (d.hovered && test(d)) this.drawDisk(gl, d);
				return false;
			}
			const data = this.data(), hovered = data.filter((d) => d.hovered);
			for (const d of hovered.length ? data.filter((d) => !d.hovered).concat(hovered) : data) this.drawDisk(gl, d);
			return false;
		}
		showTest() {
			const show = this.args.show;
			return typeof show === "function" ? show : show === "all" ? () => true : show === "leaves" ? isLeaf$1 : (n) => isLeaf$1(n) || !n.parent;
		}
		drawDisk(gl, d) {
			const b = gl.batch, g = this.d3updatePattern.group;
			{
				let classes = this.args.className;
				if (!d.parent) classes += " root";
				else classes += " leaf";
				if ((!d.children || !d.children.length) && d.data && d.data.numLeafs) classes += " exit";
				if (d.hasOutChildren) classes += " lazy";
				if (showsState(this.args.hover, d, "hover")) classes += " hovered";
				if (showsState(this.args.selection, d, "selection")) classes += " selected";
				const lc = d.pathes && d.pathes.labelcolor;
				const paint = gl.styles.paint(g, "circle", classes, lc || this.args.fill(d), lc || this.args.stroke(d), lc || this.args.strokeWidth(d));
				const t = translateScale(this.args.transform(d)), sw = widthOf(paint.width, 1);
				b.disk(t.tx, t.ty, this.radius(d) * t.s, paint.fill, paint.stroke, paint.px ? sw : sw * t.s, paint.px);
			}
		}
		drawGPU(gl) {
			const g = this.d3updatePattern.group, f = gl.gpu, test = this.showTest();
			const style = (n) => {
				if (!test(n)) return null;
				let classes = this.args.className + (n.parent ? " leaf" : " root");
				if ((!n.children || !n.children.length) && n.data && n.data.numLeafs) classes += " exit";
				if (showsState(this.args.hover, n, "hover")) classes += " hovered";
				if (showsState(this.args.selection, n, "selection")) classes += " selected";
				const lc = n.pathes && n.pathes.labelcolor;
				const paint = gl.styles.paint(g, "circle", classes, lc || this.args.fill(n), lc || this.args.stroke(n), lc || this.args.strokeWidth(n));
				const ds = n.distScale;
				n.distScale = 1;
				const s = translateScale(this.args.transform(n)).s, r = this.args.r(n) * s;
				n.distScale = ds;
				const sw = widthOf(paint.width, 1);
				return {
					r0: r,
					fill: paint.fill,
					stroke: paint.stroke,
					sw0: paint.px ? sw * gl.batch.unitPerPx : sw * s
				};
			};
			f.tree.drawNodes(f.root, style, gl.reason !== "transform", f.P, f.θ, f.proj);
		}
		radius(d) {
			const r = this.args.r(d);
			return d.hasOutChildren ? r * this.args.lazyScale : r;
		}
		attach() {
			const $this = this;
			this.d3updatePattern = new D3UpdatePattern({
				parent: this.view.parent,
				layer: this,
				data: () => this.data(),
				name: this.name,
				className: this.args.className,
				elementType: "circle",
				create: (s) => s.classed("root", (d) => !d.parent).classed("leaf", (d) => d.parent).classed("exit", (d) => (!d.children || !d.children.length) && d.data && d.data.numLeafs).style("stroke", (d) => d.pathes && d.pathes.labelcolor || this.args.stroke(d)).style("stroke-width", (d) => d.pathes && d.pathes.labelcolor || this.args.strokeWidth(d)),
				updateColor: (s) => s.each(function(d) {
					setClass(this, "hovered", showsState($this.args.hover, d, "hover"));
					setClass(this, "selected", showsState($this.args.selection, d, "selection"));
					setStyle(this, "fill", d.pathes && d.pathes.labelcolor || $this.args.fill(d));
					setAttr(this, "r", $this.radius(d));
					if (d.hovered && this.parentNode && this.parentNode.lastChild !== this) this.parentNode.appendChild(this);
				}),
				updateTransform: (s) => attrs(s, "transform", (d) => this.args.transform(d)).each(function(d) {
					setAttr(this, "r", $this.radius(d));
					setClass(this, "lazy", d.hasOutChildren);
				})
			});
		}
	};
	_NodeLayer = NodeLayer;
	_NodeLayer.type = {
		defaults: (ctx) => ({
			invisible: false,
			hideOnDrag: false,
			className: "node",
			show: "innerleaves",
			r: (d) => ctx.model.draw.node.radius(ctx.unitdisk, d),
			transform: (d) => d.transformStrCache + ` scale(${ctx.model.draw.node.scale(d)})`,
			fill: (n) => void 0,
			stroke: (n) => void 0,
			strokeWidth: (n) => void 0,
			hover: "path",
			selection: "path",
			lazyScale: 1.2
		}),
		create: (ctx, name, args) => new _NodeLayer(ctx, name, args)
	};
	var STEP = .12;
	var MAX_STEPS = 160;
	var MAX_CHORD = .03;
	var MAX_SPLIT = 4;
	var FAR = 50;
	var CONVERGED = 1e-4;
	var IDEAL = 1 - 1e-7;
	var RIM_SAMPLES = 96;
	var SEARCH = 32;
	var cmul$1 = (a, b) => ({
		re: a.re * b.re - a.im * b.im,
		im: a.re * b.im + a.im * b.re
	});
	var cdiv$1 = (a, b) => {
		const n = b.re * b.re + b.im * b.im;
		return {
			re: (a.re * b.re + a.im * b.im) / n,
			im: (a.im * b.re - a.re * b.im) / n
		};
	};
	var conj = (a) => ({
		re: a.re,
		im: -a.im
	});
	var polar = (φ, r = IDEAL) => ({
		re: r * Math.cos(φ),
		im: r * Math.sin(φ)
	});
	var rimExtents = /* @__PURE__ */ new WeakMap();
	function rimExtent(p, across, ok) {
		const probe = p.toView(polar(.7));
		const cached = rimExtents.get(p);
		if (cached && cached.probe.re === probe.re && cached.probe.im === probe.im) return cached;
		let lo = Infinity, hi = -Infinity;
		for (let i = 0; i < RIM_SAMPLES; i++) {
			const v = p.toView(polar(2 * Math.PI * i / RIM_SAMPLES));
			const a = ok(v) ? across(v) : NaN;
			if (isFinite(a)) {
				lo = Math.min(lo, a);
				hi = Math.max(hi, a);
			}
		}
		const e = {
			probe,
			center: (lo + hi) / 2,
			half: (hi - lo) / 2
		};
		rimExtents.set(p, e);
		return e;
	}
	/**
	* The svg path of the root's stem (root: its view position). Curvature 1: the geodesic
	* into the gap; 0: a straight line; any other: the projection's arc for that curvature
	* from the root to the stem's end (projection/bend.ts).
	*/
	function stemPath(ctx, root, curvature) {
		const o = ctx.model.layout.rootWedge.orientation + Math.PI;
		const g = {
			re: Math.cos(o),
			im: Math.sin(o)
		};
		const transform = ctx.unitdisk.args.transformation.transformPoint;
		const p = ctx.projection;
		const ok = (v) => isFinite(v.re) && isFinite(v.im) && Math.abs(v.re) <= FAR && Math.abs(v.im) <= FAR;
		let at = (k) => {
			const r = Math.tanh(k * STEP / 2);
			return p.toView(transform({
				re: r * g.re,
				im: r * g.im
			}));
		};
		const range = ctx.model.draw.stem.range;
		if (range !== null && range !== void 0) {
			const across = p.growth === "left" || p.growth === "right" ? (v) => v.im : (v) => v.re;
			const { center, half } = rimExtent(p, across, ok);
			const bound = range * half;
			const offset = (φ) => {
				const v = p.toView(polar(φ));
				return ok(v) ? across(v) - center : 0;
			};
			const q = transform(polar(o)), φq = Math.atan2(q.im, q.re);
			if (Math.abs(offset(φq)) > bound) {
				const φ0 = o, δ = Math.atan2(Math.sin(φq - φ0), Math.cos(φq - φ0));
				let s0 = 0, s1 = 1;
				for (let i = 0; i < SEARCH; i++) {
					const s = (s0 + s1) / 2;
					if (Math.abs(offset(φ0 + s * δ)) > bound) s1 = s;
					else s0 = s;
				}
				const z0 = transform({
					re: 0,
					im: 0
				}), e = polar(φ0 + s0 * δ, 1);
				const ze = cmul$1(conj(z0), e);
				const m = cdiv$1({
					re: e.re - z0.re,
					im: e.im - z0.im
				}, {
					re: 1 - ze.re,
					im: -ze.im
				});
				const len = Math.hypot(m.re, m.im), u = {
					re: m.re / len,
					im: m.im / len
				};
				at = (k) => {
					const r = Math.tanh(k * STEP / 2), w = {
						re: r * u.re,
						im: r * u.im
					};
					const zw = cmul$1(conj(z0), w);
					return p.toView(cdiv$1({
						re: w.re + z0.re,
						im: w.im + z0.im
					}, {
						re: 1 + zw.re,
						im: zw.im
					}));
				};
			}
		}
		const v0 = root.cache;
		let d = `M ${v0.re} ${v0.im}`, last = v0, end = v0, lastK = 0;
		const segment = (k0, a, k1, b, split) => {
			if (split < MAX_SPLIT && Math.hypot(b.re - a.re, b.im - a.im) > MAX_CHORD) {
				const km = (k0 + k1) / 2, m = at(km);
				if (ok(m)) {
					segment(k0, a, km, m, split + 1);
					segment(km, m, k1, b, split + 1);
					return;
				}
			}
			d += ` L ${b.re} ${b.im}`;
		};
		for (let k = 1; k < MAX_STEPS; k++) {
			const v = at(k);
			if (!ok(v)) break;
			end = v;
			if (Math.hypot(v.re - last.re, v.im - last.im) < CONVERGED) break;
			segment(lastK, last, k, v, 0);
			last = v;
			lastK = k;
		}
		if (curvature === 1) return d;
		if (curvature === 0) return `M ${v0.re} ${v0.im} L ${end.re} ${end.im}`;
		return p.geodesic(v0, end, curvature);
	}
	var _ArcLayer;
	var ArcLayer = class {
		constructor(view, name, args) {
			this.needs = [
				"data",
				"transform",
				"style"
			];
			this.update = {
				parent: () => this.attach(),
				data: () => this.d3updatePattern.update.data(),
				transformation: () => this.d3updatePattern.update.transformation(),
				style: () => this.args.role === "paths" ? this.d3updatePattern.update.data() : this.d3updatePattern.update.style()
			};
			this.view = view;
			this.args = args;
			this.name = name;
		}
		data() {
			const nodes = layerData(this.view, this.args.data, this);
			if (this.args.role !== "paths") return nodes;
			const off = (m) => m === false || m === "none";
			if (!off(this.args.hover) && !off(this.args.selection)) return nodes;
			return nodes.filter((d) => d.pathes.partof.some((p) => p.type === "HoverPath" ? !off(this.args.hover) : p.type === "SelectionPath" ? !off(this.args.selection) : true));
		}
		path(d) {
			const p = this.view.projection;
			return d.parent ? p.geodesic(d.cache, d.parent.cache, this.args.curvature) : stemPath(this.view, d, this.args.curvature);
		}
		drawGL(gl) {
			const links = this.args.role !== "paths";
			const onPath = (d) => links && (showsState(this.args.hover, d, "hover") || showsState(this.args.selection, d, "selection"));
			const data = this.data(), path = data.filter(onPath);
			if (links && gl.gpu) {
				this.drawGPU(gl);
				this.drawLinks(gl, path);
				return true;
			}
			this.drawLinks(gl, path.length ? data.filter((d) => !onPath(d)).concat(path) : data);
			return links;
		}
		drawLinks(gl, nodes) {
			const links = this.args.role !== "paths", b = gl.batch, g = this.d3updatePattern.group;
			const poincare = this.view.projection.kind === "poincare";
			for (const d of nodes) {
				let classes = this.args.className, stroke;
				if (links) {
					if (showsState(this.args.hover, d, "hover")) classes += " hovered";
					if (showsState(this.args.selection, d, "selection")) classes += " selected";
					stroke = d.pathes && d.pathes.finalcolor || this.args.stroke(d);
				} else {
					if (d.pathes && d.pathes.isPartOfAnyHoverPath) classes += " hovered-path";
					if (d.pathes && d.pathes.isPartOfAnySelectionPath) classes += " selected-path";
					stroke = d.pathes && d.pathes.finalcolor;
				}
				const paint = gl.styles.paint(g, "path", classes, void 0, stroke);
				if (!paint.stroke) continue;
				const w = widthOf(paint.width, this.args.strokeWidth(d));
				if (poincare && d.parent) b.curve(geodesicCurve(d.cache, d.parent.cache, this.args.curvature), w, paint.px, paint.stroke);
				else strokePath(b, this.path(d), w, paint.px, paint.stroke);
			}
		}
		drawGPU(gl) {
			const g = this.d3updatePattern.group, f = gl.gpu;
			const style = (n) => {
				let classes = this.args.className;
				if (showsState(this.args.hover, n, "hover")) classes += " hovered";
				if (showsState(this.args.selection, n, "selection")) classes += " selected";
				const paint = gl.styles.paint(g, "path", classes, void 0, n.pathes && n.pathes.finalcolor || this.args.stroke(n));
				if (!paint.stroke) return null;
				const ds = n.distScale;
				n.distScale = 1;
				const w = widthOf(paint.width, this.args.strokeWidth(n));
				n.distScale = ds;
				return {
					color: paint.stroke,
					hw0: (paint.px ? w * gl.batch.unitPerPx : w) / 2
				};
			};
			f.tree.drawLinks(f.root, style, this.args.curvature, gl.reason !== "transform", f.P, f.θ, f.proj, f.clip);
		}
		attach() {
			const args = this.args;
			const style = this.args.role === "paths" ? (s) => s.each(function(d) {
				setClass(this, "hovered-path", d.pathes && d.pathes.isPartOfAnyHoverPath);
				setClass(this, "selected-path", d.pathes && d.pathes.isPartOfAnySelectionPath);
				setStyle(this, "stroke", d.pathes && d.pathes.finalcolor);
			}) : (s) => s.each(function(d) {
				setStyle(this, "stroke", d.pathes && d.pathes.finalcolor || args.stroke(d));
				const hovered = showsState(args.hover, d, "hover"), selected = showsState(args.selection, d, "selection");
				setClass(this, "hovered", hovered);
				setClass(this, "selected", selected);
				const next = this.nextElementSibling;
				if ((hovered || selected) && next && !next.classList.contains("hovered") && !next.classList.contains("selected")) this.parentNode.appendChild(this);
			});
			this.d3updatePattern = new D3UpdatePattern({
				parent: this.view.parent,
				layer: this,
				clip: this.args.role === "links" ? "#circle-clip" + this.view.model.view.clipRadius : void 0,
				data: () => this.data(),
				name: this.name,
				className: this.args.className,
				elementType: "path",
				create: (s) => s.attr("stroke-linecap", "round"),
				updateColor: style,
				updateTransform: (s) => attrs(attrs(s, "d", (d) => this.path(d)), "stroke-width", (d) => this.args.strokeWidth(d))
			});
		}
	};
	_ArcLayer = ArcLayer;
	_ArcLayer.links = {
		defaults: (ctx) => ({
			invisible: false,
			hideOnDrag: false,
			data: "links",
			className: "arc",
			role: "links",
			curvature: ctx.model.draw.link.curvature,
			stroke: (n) => void 0,
			strokeWidth: (d) => ctx.model.draw.link.width(d),
			hover: "path",
			selection: "path"
		}),
		create: (ctx, name, args) => new _ArcLayer(ctx, name, args)
	};
	_ArcLayer.paths = {
		defaults: (ctx) => ({
			invisible: false,
			hideOnDrag: false,
			data: "paths",
			className: "arc",
			role: "paths",
			curvature: ctx.model.draw.link.curvature,
			stroke: (n) => void 0,
			strokeWidth: (d) => ctx.model.draw.link.width(d) + .013 * d.dampedDistScale,
			hover: "path",
			selection: "path"
		}),
		create: (ctx, name, args) => new _ArcLayer(ctx, name, args)
	};
	var _StemLayer;
	var StemLayer = class {
		constructor(view, name, args) {
			this.needs = [
				"data",
				"transform",
				"style"
			];
			this.update = {
				parent: () => this.attach(),
				data: () => {
					this.d3updatePattern.update.data();
					this.d3updatePattern2.update.data();
				},
				transformation: () => {
					this.d3updatePattern.update.transformation();
					this.d3updatePattern2.update.transformation();
				},
				style: () => {
					this.d3updatePattern.update.style();
					this.d3updatePattern2.update.style();
				}
			};
			this.view = view;
			this.args = args;
			this.name = name;
		}
		drawGL(gl) {
			const root = this.view.hypertree.data;
			if (!root) return true;
			const b = gl.batch, d = stemPath(this.view, root, this.args.curvature);
			const hovered = root.pathes && root.pathes.isPartOfAnyHoverPath, selected = root.pathes && root.pathes.isPartOfAnySelectionPath;
			const stroke = root.pathes && root.pathes.finalcolor, w = this.args.width(root);
			const link = gl.styles.paint(this.d3updatePattern.group, "path", this.args.className + (hovered ? " hovered" : "") + (selected ? " selected" : ""), void 0, stroke);
			strokePath(b, d, widthOf(link.width, w), link.px, link.stroke);
			const path = gl.styles.paint(this.d3updatePattern2.group, "path", this.args.className + (hovered ? " hovered-path" : "") + (selected ? " selected-path" : ""), void 0, stroke);
			gl.group(this.d3updatePattern2.group, () => strokePath(b, d, widthOf(path.width, w + (hovered || selected ? .015 : 0)), path.px, path.stroke));
			return true;
		}
		attach() {
			const root = () => this.view.hypertree.data ? [this.view.hypertree.data] : [];
			const path = (d) => stemPath(this.view, d, this.args.curvature);
			const w = this.args.width;
			this.d3updatePattern = new D3UpdatePattern({
				parent: this.view.parent,
				layer: this,
				clip: "#circle-clip" + this.view.model.view.clipRadius,
				data: root,
				name: "stem-link",
				className: this.args.className,
				elementType: "path",
				create: (s) => s.attr("stroke-linecap", "round"),
				updateColor: (s) => s.each(function(d) {
					setClass(this, "hovered", d.pathes && d.pathes.isPartOfAnyHoverPath);
					setClass(this, "selected", d.pathes && d.pathes.isPartOfAnySelectionPath);
					setStyle(this, "stroke", d.pathes && d.pathes.finalcolor);
					setAttr(this, "stroke-width", w(d));
				}),
				updateTransform: (s) => attrs(s, "d", (d) => path(d))
			});
			this.d3updatePattern2 = new D3UpdatePattern({
				parent: this.view.parent,
				layer: this,
				clip: "#circle-clip" + this.view.model.view.clipRadius,
				data: root,
				name: "stem-path",
				className: this.args.className,
				elementType: "path",
				create: (s) => s.attr("stroke-linecap", "round"),
				updateColor: (s) => s.each(function(d) {
					const onPath = d.pathes && (d.pathes.isPartOfAnySelectionPath || d.pathes.isPartOfAnyHoverPath);
					setClass(this, "hovered-path", d.pathes && d.pathes.isPartOfAnyHoverPath);
					setClass(this, "selected-path", d.pathes && d.pathes.isPartOfAnySelectionPath);
					setStyle(this, "stroke", d.pathes && d.pathes.finalcolor);
					setAttr(this, "stroke-width", w(d) + (onPath ? .015 : 0));
				}),
				updateTransform: (s) => attrs(s, "d", (d) => path(d))
			});
		}
	};
	_StemLayer = StemLayer;
	_StemLayer.type = {
		defaults: (ctx) => ({
			invisible: false,
			hideOnDrag: false,
			className: "arc",
			curvature: ctx.model.draw.link.curvature,
			width: (d) => ctx.model.draw.link.width(d)
		}),
		create: (ctx, name, args) => new _StemLayer(ctx, name, args)
	};
	var _SymbolLayer;
	var d_star = Symbol$1().size(.0012).type(star$1)();
	var SymbolLayer = class {
		constructor(view, name, args) {
			this.needs = [
				"data",
				"transform",
				"style"
			];
			this.update = {
				parent: () => this.attach(),
				data: () => this.d3updatePattern.update.data(),
				transformation: () => this.d3updatePattern.update.transformation(),
				style: () => this.d3updatePattern.update.style()
			};
			this.view = view;
			this.args = args;
			this.name = name;
		}
		attach() {
			const $this = this;
			this.d3updatePattern = new D3UpdatePattern({
				parent: this.view.parent,
				layer: this,
				data: () => layerData(this.view, this.args.data, this),
				name: this.name,
				className: "node",
				elementType: "path",
				create: (s) => s.classed("root", (d) => !d.parent).classed("lazy", (d) => d.hasOutChildren).classed("leaf", (d) => d.parent).classed("exit", (d) => (!d.children || !d.children.length) && d.data && d.data.numLeafs),
				updateColor: (s) => s.each(function(d) {
					setClass(this, "hovered", showsState($this.args.hover, d, "hover") && d.parent);
					setClass(this, "selected", showsState($this.args.selection, d, "selection") && d.parent);
				}),
				updateTransform: (s) => attrs(attrs(s, "transform", (d) => this.args.transform(d)), "d", d_star)
			});
		}
	};
	_SymbolLayer = SymbolLayer;
	_SymbolLayer.type = {
		defaults: () => ({
			invisible: false,
			hideOnDrag: false,
			data: "spezialNodes",
			transform: (d) => d.transformStrCache + ` scale(${d.dampedDistScale})`,
			hover: "path",
			selection: "path"
		}),
		create: (ctx, name, args) => new _SymbolLayer(ctx, name, args)
	};
	var _ImageLayer;
	var ImageLayer = class {
		constructor(view, name, args) {
			this.needs = ["data", "transform"];
			this.update = {
				parent: () => this.attach(),
				data: () => this.d3updatePattern.update.data(),
				transformation: () => this.d3updatePattern.update.transformation(),
				style: () => this.d3updatePattern.update.style()
			};
			this.view = view;
			this.args = args;
			this.name = name;
		}
		attach() {
			this.d3updatePattern = new D3UpdatePattern({
				parent: this.view.parent,
				layer: this,
				data: () => layerData(this.view, this.args.data, this),
				name: this.name,
				className: "node",
				elementType: "image",
				create: (s) => s.attr("xlink:href", (d) => this.args.imagehref(d)).attr("width", this.args.width).attr("height", this.args.height),
				updateColor: (s) => {},
				updateTransform: (s) => attrs(s, "transform", (d) => {
					return ` translate(${-this.args.width * d.distScale / 2} ${-this.args.height * d.distScale / 2}) translate(${d.cache.re} ${d.cache.im}) scale(${d.distScale})`;
				})
			});
		}
	};
	_ImageLayer = ImageLayer;
	_ImageLayer.type = {
		defaults: () => ({
			invisible: false,
			hideOnDrag: false,
			data: "images",
			width: .05,
			height: .05,
			imagehref: (d) => d.precalc.imageHref
		}),
		create: (ctx, name, args) => new _ImageLayer(ctx, name, args)
	};
	var MAGIC_MIN = 1e-12;
	var MAGIC_MAX = 0xe8d4a51000;
	var FOCUS_FLOOR = .25;
	var differs = (a, learned) => !!learned && Math.abs(a - learned) > .1 * learned;
	var magicLimits = /* @__PURE__ */ new WeakMap();
	function adjustMagic(ud, cache) {
		const filter = ud.args.model.filter.culling.weightFilter;
		if (filter === null || !cache.unculledNodes) return;
		const st = ud.view.hypertree.state;
		const focus = Math.min(cache.focusCount || 0, cache.unculledNodes.length);
		const n = cache.unculledNodes.length - focus;
		const λ = ud.args.transformation.state.λ;
		const full = filter.visibleNodes;
		const range = {
			min: Math.max(full.min - focus, full.min * FOCUS_FLOOR),
			max: Math.max(full.max - focus, full.max * FOCUS_FLOOR)
		};
		const alpha = filter.alpha;
		const fresh = () => ({
			up: MAGIC_MAX,
			last: 0,
			stoppedAt: 0
		});
		let b = magicLimits.get(filter);
		if (!b || b.stoppedAt && Math.abs(n - b.stoppedAt) > .1 * b.stoppedAt) magicLimits.set(filter, b = fresh());
		const plainOnly = ud.view.hypertree.findingInitλ;
		if (n > range.max) {
			if (b.last > 0) {
				b.up = Math.min(b.up, b.lastAt || st.magic);
				b.upN = b.lastN;
				b.upλ = λ;
			}
			const next = plainOnly ? void 0 : cache.nextHideAt, plain = st.magic / alpha, at = next || 0;
			let m = next === null ? 0 : !at || plain <= at ? plain : at / Math.sqrt(alpha);
			if (!plainOnly && n > range.max * JUMP_ABOVE && cache.hideAts && cache.hideAts.length) {
				const j = jumpDown(cache.hideAts, n, (range.min + range.max) / 2, alpha);
				if (j < m) m = j;
			}
			if (m > MAGIC_MIN) {
				st.magic = m;
				b.last = -1;
				b.lastAt = at;
				b.stoppedAt = 0;
			} else {
				b.last = 0;
				b.stoppedAt = b.stoppedAt || n;
			}
		} else if (n < range.min) {
			if (differs(n, b.upN) || differs(λ, b.upλ)) {
				b.up = MAGIC_MAX;
				b.upN = b.upλ = void 0;
			}
			const next = plainOnly ? void 0 : cache.nextShowAt, plain = st.magic * alpha, at = next || 0;
			const m = next === null ? Infinity : !at || plain > at ? plain : at * Math.sqrt(alpha);
			if (m < b.up * .999999999) {
				st.magic = m;
				b.last = 1;
				b.lastAt = at;
				b.stoppedAt = 0;
			} else {
				b.last = 0;
				b.stoppedAt = b.stoppedAt || n;
			}
		} else {
			b.last = 0;
			b.stoppedAt = 0;
		}
		b.lastN = n;
		stepping.set(ud, b.last !== 0);
		if (b.last !== 0 && !plainOnly) settle(ud);
	}
	var JUMP_ABOVE = 1.1;
	function jumpDown(hideAts, n, target, alpha) {
		const a = Float64Array.from(hideAts).sort();
		const k = Math.round(target - (n - a.length));
		if (k <= 0) return a[0] / Math.sqrt(alpha);
		if (k >= a.length) return Infinity;
		return a[k] > a[k - 1] ? Math.sqrt(a[k - 1] * a[k]) : a[k - 1];
	}
	var stepping = /* @__PURE__ */ new WeakMap();
	var settling = /* @__PURE__ */ new WeakSet();
	var SETTLE_STEPS = 50;
	function settle(ud) {
		if (ud.isDraging || ud.isWheeling || settling.has(ud)) return;
		settling.add(ud);
		const ht = ud.view.hypertree;
		ht.frames.beforeFrame(() => {
			settling.delete(ud);
			if (!stepping.get(ud) || ud.isDraging || ud.isWheeling) return;
			if (!ht.isAnimationRunning()) settleMagic(ud, ud.cache, SETTLE_STEPS);
			ht.frames.request("transform");
		});
	}
	function relatednessFactor(rel, up, down, r = 0) {
		if (down === 0) return 1;
		if (up === 0) {
			if (rel.boostRadius) return 1 + ((rel.boost || 1) - 1) * Math.max(0, 1 - r / rel.boostRadius);
			return down < rel.below.length ? rel.below[down] : 1;
		}
		const t = rel.up;
		const f = up < t.length ? t[up] : t[t.length - 1] * Math.pow(rel.beyond, up - t.length + 1);
		return Math.max(f, rel.min || 0);
	}
	function commonAncestor(a, b) {
		while (a.depth > b.depth) a = a.parent;
		while (b.depth > a.depth) b = b.parent;
		while (a !== b) {
			a = a.parent;
			b = b.parent;
		}
		return a;
	}
	function referenceNode(rel, center, last) {
		if (rel.reference !== "middle" || !last || !last.length) return center;
		const R = rel.middleRadius || .5;
		let lca = null;
		for (const n of last) if (n.cachep && n.cachep.r < R) lca = lca ? commonAncestor(lca, n) : n;
		return lca || center;
	}
	function referenceUps(rel, ref) {
		const ups = /* @__PURE__ */ new Map();
		let k = 0;
		for (let a = ref; a; a = a.parent) {
			ups.set(a, k);
			if (!rel.named || a.precalc.label) k++;
		}
		return ups;
	}
	var relFrame = 0;
	function setRelatedness(rel, n, ups) {
		const m = n, p = n.parent;
		const up = ups.get(n);
		if (up !== void 0) {
			m.relUp = up;
			m.relDown = 0;
		} else if (p && p.relFrame === relFrame) {
			m.relUp = p.relUp;
			m.relDown = p.relDown + 1;
		} else {
			let a = n, d = 0;
			while (a && !ups.has(a)) {
				a = a.parent;
				d++;
			}
			m.relUp = a ? ups.get(a) : 0;
			m.relDown = a ? d : 0;
		}
		m.relFrame = relFrame;
		m.relatedness = relatednessFactor(rel, m.relUp, m.relDown, n.cachep ? n.cachep.r : 0);
	}
	function collectNodesByWeight(ud, cache, path) {
		const normλ = ud.args.transformation.state.λ;
		cache.focusR = Math.min(normλ * ud.args.model.filter.focus.extension, ud.args.model.filter.focus.maxRadius);
		console.assert(cache.focusR < 1 && cache.focusR > 0);
		adjustMagic(ud, cache);
		const lastVisible = cache.unculledNodes;
		const startNode = path[0];
		cache.unculledNodes = [];
		cache.spezialNodes = [ud.args.data, startNode !== ud.args.data ? startNode : null].filter((e) => e);
		cache.emojis = [];
		cache.cells = [];
		const mf = ud.view.hypertree.isAnimationRunning() ? 1 : 1;
		let nextHideAt = null, nextShowAt = null;
		const hideAts = [];
		let focusCount = 0;
		const rel = ud.args.model.filter.relatedness;
		const relCulling = !!(rel && rel.culling);
		const relUps = rel ? referenceUps(rel, referenceNode(rel, path[path.length - 1], lastVisible)) : null;
		relFrame++;
		function abortfilter(n, idx, highway) {
			n.minWeight = ud.args.model.filter.culling.weightFilter === null ? 0 : highway[0].precalc.cullingWeight / ud.view.hypertree.state.magic / mf;
			peocessNodeTransformation(ud, cache, n);
			if (rel) setRelatedness(rel, n, relUps);
			const factor = relCulling ? n.relatedness : 1;
			peocessNode(ud, cache, n, cache.focusR, n.minWeight, factor);
			if (!n.isOut && (!n.isOutλ || n.parent && !n.parent.isOutλ)) focusCount++;
			if (n !== startNode && !n.isOut99 && n.precalc.cullingWeight * factor > 0) {
				const at = highway[0].precalc.cullingWeight / (n.precalc.cullingWeight * factor);
				if (n.isOut && n.isOutWeight) {
					if (nextShowAt === null || at < nextShowAt) nextShowAt = at;
				} else if (!n.isOut && n.isOutλ && (!n.parent || n.parent.isOutλ)) {
					if (nextHideAt === null || at > nextHideAt) nextHideAt = at;
					hideAts.push(at);
				}
			}
			return !n.isOut || n === startNode;
		}
		const lastCenter = cache.centerNode;
		cache.centerNode = void 0;
		const t1 = performance.now();
		if (ud.args.data) {
			const root = ud.args.data;
			root.relUp = root.relDown = void 0;
			root.relatedness = 1;
			peocessNodeTransformation(ud, cache, ud.args.data);
			peocessNode(ud, cache, ud.args.data, cache.focusR, 0);
			if (startNode === root && cache.emojis[cache.emojis.length - 1] === root) cache.emojis.pop();
		}
		dfs2({
			node: startNode,
			abortFilter: abortfilter,
			preAction: (n) => cache.unculledNodes.push(n),
			highway: path
		});
		cache.nextHideAt = nextHideAt;
		cache.nextShowAt = nextShowAt;
		cache.hideAts = hideAts;
		cache.focusCount = focusCount;
		if (lastCenter && cache.centerNode && lastCenter !== cache.centerNode && !lastCenter.isOut && lastCenter.cachep && lastCenter.cachep.r < cache.centerNode.cachep.r + .02 && cache.unculledNodes.includes(lastCenter)) cache.centerNode = lastCenter;
		return t1;
	}
	function addPathToUnculled(ud, cache, p) {
		if (p.type !== "HoverPath") {
			const pathnodes = [];
			let n = p.head;
			while (n.parent && !cache.unculledNodes.includes(n)) {
				pathnodes.push(n);
				n = n.parent;
			}
			pathnodes.reverse().forEach((n) => {
				n.relatedness = 1;
				peocessNodeTransformation(ud, cache, n);
				peocessNode(ud, cache, n, cache.focusR, 0);
			});
			cache.unculledNodes = cache.unculledNodes.concat(pathnodes);
		}
	}
	/**
	* Settles the weight filter's magic (ht.state.magic) before the first frame.
	*
	* magic decides how much smaller than the focus a node's culling weight may be
	* before the node is hidden (minWeight = weight at the focus / magic): a larger
	* magic shows more nodes. adjustMagic changes it by one step (× or ÷ alpha) per
	* update until the number of visible nodes lies within visibleNodes. Done frame by
	* frame, the visible set kept changing for many frames after loading.
	*
	* This runs the same steps right away, without drawing, until magic doesn't
	* change any more: the number of visible nodes is within visibleNodes, or magic
	* reached its internal bound, or every node is visible already. The
	* result equals the state the frame-by-frame adaptation used to settle in.
	* Returns the number of steps.
	*/
	function settleMagic(ud, cache, maxSteps = 1e3) {
		const filter = ud.args.model.filter.culling.weightFilter, st = ud.view.hypertree.state;
		const total = ud.args.data ? ud.args.data.descendants().length : 0;
		for (let step = 0; step < maxSteps; step++) {
			const before = st.magic;
			collectNodesByWeight(ud, cache, pathToLastVisible(ud, cache));
			if (st.magic === before) return step;
			if (cache.unculledNodes.length + 1 >= total && cache.unculledNodes.length < filter.visibleNodes.min) return step;
		}
		return maxSteps;
	}
	function cacheUpdate(ud, cache) {
		const t0 = performance.now();
		const path = pathToLastVisible(ud, cache);
		const t1 = collectNodesByWeight(ud, cache, path);
		const t2 = performance.now();
		ud.view.hypertree.state.pathes.forEach((p) => addPathToUnculled(ud, cache, p));
		cache.unculledNodes = ud.args.projection.project(cache.unculledNodes);
		const root = ud.args.data;
		if (root && root.cache && !cache.unculledNodes.includes(root)) ud.args.projection.project([root]);
		const inView = (n) => !n.outOfView;
		cache.emojis = cache.emojis.filter(inView);
		cache.spezialNodes = cache.spezialNodes.filter(inView);
		cache.links = cache.unculledNodes.slice(1);
		cache.paths = cache.links.filter((n) => n.pathes.partof && n.pathes.partof.length);
		cache.weights = [];
		const t3 = performance.now();
		if (!ud.view.hypertree.isAnimationRunning() || ud.layerStack && ud.layerStack.layers["labels-force"] && !ud.layerStack.layers["labels-force"].args.hideOnDrag || ud.layerStack && ud.layerStack.layers["labels"] && !ud.layerStack.layers["labels"].args.hideOnDrag) doLabelStuff(ud, cache);
		if (!ud.view.hypertree.isAnimationRunning() || ud.layerStack && ud.layerStack.layers["cells"] && !ud.layerStack.layers["cells"].args.hideOnDrag) doVoronoiStuff(ud, cache);
		doImageStuff(ud, cache);
		if (cache.centerNode) ud.view.hypertree.update.centernode(cache.centerNode);
		ud.cacheMeta = {
			minWeight: path.map((n) => ud.args.model.filter.culling.weightFilter ? n.precalc.cullingWeight / ud.view.hypertree.state.magic : 0),
			Δ: [
				t1 - t0,
				t2 - t1,
				t3 - t2,
				performance.now() - t3
			]
		};
		const sig = updateSignature(ud);
		if (sig === null) fullUpdates.delete(cache);
		else fullUpdates.set(cache, {
			sig,
			data: ud.args.data
		});
	}
	var fullUpdates = /* @__PURE__ */ new WeakMap();
	function updateSignature(ud) {
		if (ud.view.hypertree.isAnimationRunning()) return null;
		const s = ud.args.transformation.state;
		const wf = ud.args.model.filter.culling.weightFilter;
		const st = ud.view.hypertree.state;
		const paths = st.pathes.filter((p) => p.type !== "HoverPath").map((p) => p.type + ":" + (p.head ? p.head.mergeId : "")).join(",");
		return `${s.P.re}|${s.P.im}|${s.θ}|${s.λ}|${wf ? st.magic : ""}|${paths}`;
	}
	/** The light update of a 'style' frame; false: the full cacheUpdate is needed. */
	function cacheUpdateStyle(ud, cache) {
		const last = fullUpdates.get(cache), sig = updateSignature(ud);
		if (!last || sig === null || last.sig !== sig || last.data !== ud.args.data || !cache.unculledNodes) return false;
		const t0 = performance.now();
		doLabelStuff(ud, cache);
		cache.paths = cache.links.filter((n) => n.pathes.partof && n.pathes.partof.length);
		ud.cacheMeta = {
			minWeight: ud.cacheMeta ? ud.cacheMeta.minWeight : [],
			Δ: [
				0,
				0,
				0,
				performance.now() - t0
			]
		};
		return true;
	}
	/**
	* The path the selection starts from: the ancestors of the center node (the nearest
	* node of the last frame; the root before the first) that lie within the culling
	* radius, from the highest one down to the center. path[0] is the start node of the
	* DFS and the branch point whose weight the others are compared with.
	*
	* The whole chain root → center is laid out and transformed top-down first, so every
	* node is placed from a parent that has the current λ. Before, the chain was walked
	* upward from the center and each node laid out from its stale parent: after a wheel
	* step at depth 40 (old λ on the parent, new λ on the link) the center landed beyond
	* the culling radius, the path was empty, nothing was selected, the root became the
	* center and kept the path empty. The tree was gone until a reload.
	*
	* The path is never empty: when the center is outside the radius (also after a large
	* jump of P), the nearest node of the chain starts, else the nearest of the last
	* visible nodes (their chains laid out the same way), else the root. The start node is
	* always drawn (abortfilter), so the selection refills as nodes come into the radius.
	*/
	function pathToLastVisible(ud, cache) {
		if (!ud.args.data) return [];
		const R = ud.args.model.filter.culling.radius;
		const placed = /* @__PURE__ */ new Set();
		const place = (n) => n.ancestors().reverse().forEach((a) => {
			if (placed.has(a)) return;
			placed.add(a);
			peocessNodeTransformation(ud, cache, a);
		});
		const nearest = (ns) => ns.reduce((a, n) => !a || n.cachep.r < a.cachep.r ? n : a, null);
		const center = cache.centerNode || ud.args.data;
		place(center);
		let start = center;
		if (start.cachep.r >= R) start = nearest(center.ancestors());
		if (start.cachep.r >= R && cache.unculledNodes && cache.unculledNodes.length) {
			cache.unculledNodes.forEach(place);
			start = nearest(cache.unculledNodes);
		}
		if (start.cachep.r >= R) start = ud.args.data;
		const path = [];
		for (let n = start; n && n.cachep.r < R; n = n.parent) path.push(n);
		if (!path.length) path.push(start);
		return path.reverse();
	}
	/**
	* Lays out n (its position and its children's wedges) unless the stored layout is
	* still valid: computed by the same layout instance (ht.layout), with the same λ, and from the
	* parent's current position (setZ creates a new position object on every layout,
	* so a relaid parent invalidates its children). Panning doesn't change λ, so while
	* dragging the layout isn't recomputed (phase 3).
	*/
	function layoutNode(ht, n, λ) {
		const type = ht.layout;
		const L = n.layout;
		const basis = n.parent && n.parent.layout ? n.parent.layout.z : null;
		if (L && L.z && L.λ === λ && L.basis === basis && L.type === type) return;
		type.place(n, λ, true);
		const L2 = n.layout;
		L2.λ = λ;
		L2.basis = n.parent && n.parent.layout ? n.parent.layout.z : null;
		L2.type = type;
	}
	function peocessNodeTransformation(ud, cache, n) {
		n.cache = n.cache || {
			re: 0,
			im: 0
		};
		n.cacheDisk = void 0;
		n.outOfView = void 0;
		layoutNode(ud.view.hypertree, n, ud.args.transformation.state.λ);
		CassignC(n.cache, ud.args.transform(n));
		n.cachep = CktoCp(n.cache);
	}
	function peocessNode(ud, cache, n, focusR, minWeight, factor = 1) {
		n.strCache = `${n.cache.re} ${n.cache.im}`;
		n.transformStrCache = ` translate(${n.strCache})`;
		n.transformStrCacheZ = ` translate(${n.layout.zStrCache})`;
		n.isOutλ = n.cachep.r >= focusR;
		n.isOut99 = n.cachep.r >= ud.args.model.filter.culling.radius;
		n.isOutWeight = n.precalc.cullingWeight * factor <= minWeight;
		n.distScale = ud.args.transformation.transformDist(n.cache);
		n.dampedDistScale = n.distScale * (.5 / n.distScale + .5);
		n.diskDistScale = n.distScale;
		n.dampedDiskDistScale = n.dampedDistScale;
		n.scaleStrText = ` scale(${n.dampedDistScale})`;
		n.isOut = !(!(n.isOut99 || n.isOutWeight) || !n.isOutλ || n.parent && !n.parent.isOutλ);
		n.hasOutPeriChildren = n.hasOutWeightChildren = n.hasOutChildren = false;
		if (n.parent && n.isOut99) n.parent.hasOutPeriChildren = true;
		if (n.parent && n.isOutWeight) n.parent.hasOutWeightChildren = true;
		if (n.parent && n.isOut) n.parent.hasOutChildren = true;
		if (!cache.centerNode || cache.centerNode.cachep.r > n.cachep.r) cache.centerNode = n;
		if (n.precalc.icon && !n.isOut) cache.emojis.push(n);
	}
	function doVoronoiStuff(ud, cache) {
		cache.voronoiDiagram = ud.voronoiLayout(cache.unculledNodes.filter((n) => n.precalc.clickable));
		cache.cells = cache.voronoiDiagram.polygons();
	}
	function doLabelStuff(ud, cache) {
		cache.labels = selectLabels(ud, cache, 25);
		cache.labelsByMax = {};
	}
	function doImageStuff(ud, cache) {
		cache.images = cache.unculledNodes.filter((e) => e.precalc.imageHref);
	}
	/**
	* The labels of a label layer with the layer option maxLabels (the default limit
	* gives cache.labels). Computed once per update and limit.
	*/
	function labelsFor(ud, max) {
		const cache = ud.cache;
		if (max === void 0 || max === null || max === 25) return cache.labels;
		if (!cache.labelsByMax) cache.labelsByMax = {};
		return cache.labelsByMax[max] || (cache.labelsByMax[max] = selectLabels(ud, cache, max));
	}
	/**
	* The labels of a label layer, at most maxLabels, as its options ask:
	*   hoverLabel:      the node under the mouse (n.hovered): always, it counts
	*   hoverPathLabels: the nodes on the path from it to the root, nearest first, together
	*                    with the hover label at most half of maxLabels (the ones near the
	*                    root are left out first)
	*   rootLabel:       the root (when visible): always, first, also with labelOnHover;
	*                    it counts like the hover label
	*   rootLabelHighlight: with rootLabel, the root also when it is filtered out or out of
	*                    view (labels-force keeps its label in the view)
	*   the rest of the limit: the labels by weight and distance from the view's center (labelsFor)
	* only visible nodes with a label. Nodes with precalc.labelOnHover show their label only
	* on the hover path.
	*/
	function labelsWithHover(ud, args) {
		const shown = (n) => n.precalc.label && !n.outOfView;
		const unculled = ud.cache.unculledNodes;
		const r = !args.rootLabel ? void 0 : args.rootLabelHighlight ? ud.view.hypertree.data : unculled.find((n) => !n.parent);
		const root = r && (args.rootLabelHighlight ? !!r.precalc.label : shown(r)) ? [r] : [];
		if (!args.hoverLabel && !args.hoverPathLabels && !root.length) return labelsFor(ud, args.maxLabels);
		const max = args.maxLabels === void 0 || args.maxLabels === null ? 25 : args.maxLabels;
		const hover = args.hoverLabel ? unculled.filter((n) => n.hovered && shown(n) && !root.includes(n)) : [];
		const onPath = !args.hoverPathLabels ? [] : unculled.filter((n) => !hover.includes(n) && !root.includes(n) && n.pathes && n.pathes.isPartOfAnyHoverPath && shown(n));
		const rings = ud.args.model.filter.labels.rings;
		const path = (rings ? withinRings(ud, onPath, rings) : onPath).sort((a, b) => b.depth - a.depth).slice(0, Math.max(0, Math.min(max - hover.length - root.length, Math.floor(max / 2) - hover.length)));
		const taken = /* @__PURE__ */ new Set([
			...root,
			...hover,
			...path
		]);
		const rest = Math.max(0, max - taken.size);
		let base = rest ? labelsFor(ud, rest) : [];
		const twice = base.filter((n) => taken.has(n)).length;
		if (twice) base = labelsFor(ud, rest + twice);
		return base.filter((n) => !taken.has(n)).slice(0, rest).concat(root, hover, path);
	}
	/**
	* filter.labels.rings (experimental): of the given nodes at most max[i] in ring i of the
	* distance from the center of the view (n.cachep.r, in the disk), the ones with the
	* highest label weight first. The order of the result is that of the input.
	*/
	function withinRings(ud, nodes, rings) {
		const count = rings.max.map(() => 0), keep = /* @__PURE__ */ new Set();
		const byWeight = [...nodes].sort((a, b) => labelWeight(ud, b) - labelWeight(ud, a));
		for (const n of byWeight) {
			const r = n.cachep ? n.cachep.r : 0;
			let i = 0;
			while (i < rings.bounds.length && r >= rings.bounds[i]) i++;
			const m = i < rings.max.length ? rings.max[i] : Infinity;
			if (count[i] < m) {
				count[i]++;
				keep.add(n);
			}
		}
		return nodes.filter((n) => keep.has(n));
	}
	/**
	* The weight of a node when choosing labels (label layers, labels-placed priority):
	* filter.labels.score (e.g. a felt importance), else (or when it gives undefined, null
	* or NaN) the subtree weight precalc.cullingWeight.
	*/
	function labelWeight(ud, n) {
		const labelScore = ud.args.model.filter.labels.score;
		const s = labelScore ? labelScore(n) : void 0;
		return s === void 0 || s === null || isNaN(s) ? n.precalc.cullingWeight || 1 : s;
	}
	/**
	* The score of a node when choosing labels and when placed labels compete for room:
	* its weight (labelWeight) times its display scale (1 at the center, 0 at the rim) to
	* the power filter.labels.centerDistance. By default squared: heavy nodes near the center
	* first; 0: the weight alone.
	*/
	function labelPriority(ud, n) {
		const p = ud.args.model.filter.labels.centerDistance;
		const rel = ud.args.model.filter.relatedness;
		const m = n;
		const ρ = !rel || !rel.labels || m.relatedness === void 0 ? 1 : rel.ancestors && m.relDown === 0 && m.relUp > 0 ? relatednessFactor(rel, m.relUp, 1) : m.relatedness;
		const w = labelWeight(ud, n) * ρ;
		return p === 2 ? w * n.distScale * n.distScale : p === 0 ? w : w * Math.pow(n.distScale, p);
	}
	function selectLabels(ud, cache, max) {
		const candidates = cache.unculledNodes.filter((n) => n.precalc.label && !n.outOfView && !n.precalc.labelOnHover);
		const root = candidates.find((n) => !n.parent);
		const others = candidates.filter((n) => n !== root);
		const score = (n) => labelPriority(ud, n);
		if (others.length > max) others.sort((a, b) => score(b) - score(a));
		const n = Math.max(0, root ? max - 1 : max);
		const nearest = others.length > n ? others.slice(0, n) : others;
		return root ? [root, ...nearest] : nearest;
	}
	var _LabelLayer;
	var LabelLayer = class {
		constructor(view, name, args) {
			this.needs = [
				"data",
				"transform",
				"style"
			];
			this.update = {
				parent: () => this.attach(),
				data: () => {
					this.d3updatePattern.update.data();
					if (this.args.background) this.d3updatePattern.addTextBackgroundRects(paddingLeftRight, paddingTopBottom, .05, this.name, this.args.background);
				},
				transformation: () => this.d3updatePattern.update.transformation(),
				style: () => this.update.data()
			};
			this.view = view;
			this.args = args;
			this.name = name;
		}
		/**
		* Option asImage: the bitmaps of these nodes' texts made before they are drawn
		* (prepareTextImages; Hypertree api.prepareImages). onProgress(0..1). Resolved with
		* the bitmaps' URLs (WebGL makes its textures of them before the tree is shown).
		*/
		async prepareImages(nodes, onProgress) {
			const group = this.args.asImage && this.view.parent && this.view.parent.node();
			if (!group) return [];
			const linux = navigator.platform.includes("inux"), byClass = /* @__PURE__ */ new Map();
			for (const d of nodes) {
				const text = this.args.text(d);
				if (!text) continue;
				const c = this.args.className + (linux && this.args.kind === "emoji" && d.precalc.icon ? " caption-icon" : "");
				if (!byClass.has(c)) byClass.set(c, []);
				byClass.get(c).push(text);
			}
			const classes = [...byClass];
			for (let i = 0; i < classes.length; i++) await prepareTextImages(group, classes[i][0], classes[i][1], this.args.kind === "emoji", (done, total) => {
				if (onProgress) onProgress((i + (total ? done / total : 1)) / classes.length);
			});
			const hrefs = /* @__PURE__ */ new Set();
			for (const [className, texts] of classes) for (const text of new Set(texts)) {
				const image = textImage(group, className, text, this.args.kind === "emoji");
				if (image) hrefs.add(image.href);
			}
			return [...hrefs];
		}
		place(d, i, v) {
			const emoji = this.args.kind === "emoji", delta = this.args.delta(d, i, v);
			const f = offsetFactor(this.view, d) * (emoji ? 1 : captionFactor(this.view.hypertree, d));
			const k = emoji ? sizeAt(this.view, this.args.scale, d) * 2 : labelSizeAt(this.view, d);
			return {
				x: d.cache.re + delta.re * f,
				y: d.cache.im + delta.im * f,
				k
			};
		}
		transform(d, i, v) {
			const p = this.place(d, i, v);
			return ` translate(${p.x} ${p.y}) scale(${p.k})`;
		}
		items() {
			return typeof this.args.data === "function" ? this.args.data(this) || [] : layerData(this.view, this.args.data);
		}
		canDrawGL() {
			return !!this.args.asImage;
		}
		drawGL(gl) {
			const b = gl.batch, g = this.d3updatePattern.group, className = this.args.className;
			const linux = navigator.platform.includes("inux");
			this.items().forEach((d, i, v) => {
				const image = textImage(g, className + (linux && this.args.kind === "emoji" && d.precalc.icon ? " caption-icon" : ""), this.args.text(d), this.args.kind === "emoji");
				if (!image) return;
				const p = this.place(d, i, v);
				b.sprite(image.href, p.x + p.k * image.x, p.y + p.k * image.y, p.k * image.w, p.k * image.h);
			});
			return false;
		}
		attach() {
			const $this = this;
			const offset = (d, i, v) => this.transform(d, i, v);
			const data = () => this.items();
			if (this.args.asImage) {
				const className = this.args.className;
				const linux = navigator.platform.includes("inux");
				const setImage = (el, d, font) => {
					const image = textImage(el.parentNode, className + (linux && $this.args.kind === "emoji" && d.precalc.icon ? " caption-icon" : ""), $this.args.text(d), $this.args.kind === "emoji");
					if (!image) return;
					el.__font = font;
					setAttr(el, "href", image.href);
					setAttr(el, "x", image.x);
					setAttr(el, "y", image.y);
					setAttr(el, "width", image.w);
					setAttr(el, "height", image.h);
				};
				this.d3updatePattern = new D3UpdatePattern({
					parent: this.view.parent,
					layer: this,
					data,
					name: this.name,
					className: this.args.className,
					elementType: "image",
					create: (s) => {
						const font = fontKey(s.node() && s.node().parentNode);
						return s.each(function(d) {
							setImage(this, d, font);
						});
					},
					updateColor: (s) => s,
					updateTransform: (s) => {
						const first = s.node(), font = first ? fontKey(first.parentNode) : "";
						return s.each(function(d) {
							if (this.__font !== font) setImage(this, d, font);
						}).call((s) => attrs(s, "transform", offset));
					}
				});
				return;
			}
			this.d3updatePattern = new D3UpdatePattern({
				parent: this.view.parent,
				layer: this,
				data,
				name: this.name,
				className: this.args.className,
				elementType: "text",
				create: (s) => s.classed("P", (d) => d.name == "P").classed("caption-icon", (d) => this.args.kind === "emoji" && d.precalc.icon && navigator.platform.includes("inux")).attr("text-anchor", this.args.kind === "emoji" ? "middle" : null).attr("dominant-baseline", this.args.kind === "emoji" ? "central" : null).style("stroke", (d) => d.pathes && d.pathes.labelcolor).style("fill", (d) => this.args.color(d)).call((s) => setLabelText(s, this.args.text)),
				updateColor: (s) => s.each(function(d) {
					setStyle(this, "stroke", d.pathes && d.pathes.labelcolor);
					setStyle(this, "fill", $this.args.color(d));
				}).call(markHoveredLabel, this),
				updateTransform: (s) => attrs(s, "transform", offset).call(markHoveredLabel, this)
			});
		}
	};
	_LabelLayer = LabelLayer;
	_LabelLayer.text = {
		defaults: (ctx) => ({
			invisible: false,
			hideOnDrag: false,
			className: "caption",
			kind: "text",
			data: (layer) => labelsWithHover(ctx.unitdisk, layer.args),
			text: (d) => d.precalc.label,
			delta: (d) => labelOffset(ctx, d, "labelslen"),
			color: () => void 0,
			background: false,
			maxLabels: 25,
			hoverLabel: false,
			hoverPathLabels: false,
			rootLabel: false,
			asImage: false
		}),
		create: (ctx, name, args) => new _LabelLayer(ctx, name, args)
	};
	_LabelLayer.emoji = {
		defaults: (ctx) => ({
			invisible: false,
			hideOnDrag: false,
			className: "caption",
			kind: "emoji",
			data: "emojis",
			text: (d) => d.precalc.icon,
			delta: () => ({
				re: 0,
				im: 0
			}),
			color: () => void 0,
			background: false,
			scale: 1,
			asImage: true
		}),
		create: (ctx, name, args) => new _LabelLayer(ctx, name, args)
	};
	var bitmaps = /* @__PURE__ */ new Map();
	var pending = /* @__PURE__ */ new Set();
	var bitmapKey = (family, text, centered) => family + "\0" + text + (centered ? "\0c" : "");
	var PX = () => 48 * (window.devicePixelRatio || 1);
	var classFonts = /* @__PURE__ */ new Map();
	function classFont(group, className) {
		const svg = group.ownerSVGElement;
		const key = className + "\0" + (svg && svg.style.fontSize || "");
		let f = classFonts.get(key);
		if (f) return f;
		const probe = document.createElementNS("http://www.w3.org/2000/svg", "text");
		probe.setAttribute("class", className);
		probe.textContent = "M";
		group.appendChild(probe);
		const bb = probe.getBBox();
		const family = getComputedStyle(probe).fontFamily;
		group.removeChild(probe);
		if (!bb.width || !bb.height || !family) return void 0;
		const px = PX();
		const ctx = document.createElement("canvas").getContext("2d");
		ctx.font = `${px}px ${family}`;
		const m = ctx.measureText("M");
		const ascent = m.fontBoundingBoxAscent || px * .9, descent = m.fontBoundingBoxDescent || px * .25;
		classFonts.set(key, f = {
			family,
			unit: bb.height / (ascent + descent),
			ascent,
			descent,
			y: bb.y
		});
		return f;
	}
	/**
	* centered: the bitmap holds only the ink of the text and is centered on the origin
	* (the emojis: their middle exactly on the node). Otherwise it covers the text's box
	* at the text's own position (labels).
	*/
	function fontKey(group) {
		const svg = group && group.ownerSVGElement;
		return svg && svg.style.fontSize || "";
	}
	function drawText(font, text, centered) {
		const px = PX();
		const canvas = document.createElement("canvas");
		const ctx = canvas.getContext("2d");
		ctx.font = `${px}px ${font.family}`;
		const m = ctx.measureText(text);
		const { ascent, descent } = font;
		if (centered) {
			const left = m.actualBoundingBoxLeft || 0, right = m.actualBoundingBoxRight || m.width;
			const up = m.actualBoundingBoxAscent || ascent, down = m.actualBoundingBoxDescent || descent;
			const pad = 1, inkW = left + right, inkH = up + down;
			canvas.width = Math.max(1, Math.ceil(inkW + 2));
			canvas.height = Math.max(1, Math.ceil(inkH + 2));
			ctx.font = `${px}px ${font.family}`;
			ctx.textBaseline = "alphabetic";
			ctx.fillText(text, pad + left, pad + up);
			return canvas;
		}
		canvas.width = Math.max(1, Math.ceil(m.width));
		canvas.height = Math.max(1, Math.ceil(ascent + descent));
		ctx.font = `${px}px ${font.family}`;
		ctx.textBaseline = "alphabetic";
		const inkLeft = m.actualBoundingBoxLeft || 0, inkWidth = (m.actualBoundingBoxRight || m.width) + inkLeft;
		ctx.fillText(text, (canvas.width - inkWidth) / 2 + inkLeft, ascent);
		return canvas;
	}
	function textImage(group, className, text, centered = false) {
		const font = classFont(group, className);
		if (!font) return void 0;
		const key = bitmapKey(font.family, text, centered);
		let b = bitmaps.get(key);
		if (!b) {
			const canvas = drawText(font, text, centered);
			bitmaps.set(key, b = {
				href: canvas.toDataURL(),
				width: canvas.width,
				height: canvas.height
			});
		}
		const w = b.width * font.unit, h = b.height * font.unit;
		return centered ? {
			href: b.href,
			x: -w / 2,
			y: -h / 2,
			w,
			h
		} : {
			href: b.href,
			x: 0,
			y: font.y,
			w,
			h
		};
	}
	/**
	* Makes the bitmaps of texts before they are drawn (textImage then finds them): drawn
	* a few at a time between tasks, encoded asynchronously (canvas.toBlob, a blob URL).
	* group: an element of the layer's svg (the class's font); onProgress(done, total).
	* Resolved when all are there (also when the svg is not rendered: nothing to prepare).
	*/
	async function prepareTextImages(group, className, texts, centered, onProgress) {
		const font = classFont(group, className);
		const todo = font ? [...new Set(texts)].filter((t) => t && !bitmaps.has(bitmapKey(font.family, t, centered)) && !pending.has(bitmapKey(font.family, t, centered))) : [];
		let done = 0;
		if (onProgress) onProgress(0, todo.length);
		const encoded = [];
		let slice = performance.now();
		for (const text of todo) {
			const key = bitmapKey(font.family, text, centered);
			pending.add(key);
			const canvas = drawText(font, text, centered);
			encoded.push(new Promise((ok) => canvas.toBlob((blob) => {
				pending.delete(key);
				if (blob && !bitmaps.has(key)) bitmaps.set(key, {
					href: URL.createObjectURL(blob),
					width: canvas.width,
					height: canvas.height
				});
				done++;
				if (onProgress) onProgress(done, todo.length);
				ok();
			})));
			if (performance.now() - slice > 50) {
				await new Promise((ok) => setTimeout(ok, 0));
				slice = performance.now();
			}
		}
		await Promise.all(encoded);
	}
	/**
	* Sets the text of label elements. A '\n' in the text gives several lines (tspans
	* below each other, 1.2 em apart); the first line stays where a one-line label is.
	*/
	function setLabelText(s, text) {
		return s.each(function(d) {
			const t = text(d);
			if (this.__labelText === t && this.__labelText !== void 0) return;
			this.__labelText = t;
			const lines = typeof t === "string" ? t.split("\n") : [t];
			if (lines.length === 1) {
				this.textContent = t === void 0 || t === null ? "" : t;
				return;
			}
			this.textContent = "";
			lines.forEach((line, i) => {
				const span = document.createElementNS("http://www.w3.org/2000/svg", "tspan");
				span.setAttribute("x", "0");
				if (i > 0) span.setAttribute("dy", "1.2em");
				span.textContent = line;
				this.appendChild(span);
			});
		});
	}
	/**
	* The label of the hovered node stands out (all label layers): class caption-hovered
	* on its text (an opaque halo, CSS) and an opaque box with a border behind it
	* (rect.caption-hover, in the label's group just before the text, with the text's
	* transform). Called with the layer's text elements on every style and transform
	* update; a label can be hovered by pointing at the label itself
	* (interaction-layer-2.ts: labelNodeAt).
	*
	* layer: the label layer (its name: the measured width precalc.<name>len), for the box
	* without measuring in the DOM (hoveredBox).
	* marked: which labels are drawn so (default the hovered node's; a layer can add more,
	* e.g. the root's with rootLabelHighlight); each gets its own box.
	*/
	function markHoveredLabel(s, layer, marked = (d) => !!(d && d.hovered)) {
		s.each(function(d) {
			setClass(this, "caption-hovered", !!d && marked(d));
		});
		const first = s.node();
		const group = first && first.parentNode;
		if (!group) return;
		const texts = [];
		s.each(function(d) {
			if (d && marked(d)) texts.push(this);
		});
		for (const r of [...group.querySelectorAll(":scope > rect.caption-hover")]) if (!texts.includes(r.__for)) r.remove();
		for (const text of texts) {
			let rect = text.__hoverRect;
			if (!rect || rect.parentNode !== group) {
				rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
				rect.setAttribute("class", "caption-hover");
				rect.__for = text;
				text.__hoverRect = rect;
			}
			if (rect.nextSibling !== text) group.insertBefore(rect, text);
			boxFor(rect, text, layer);
		}
	}
	function boxFor(rect, text, layer) {
		let background = rect.previousElementSibling;
		if (background && !background.classList.contains("caption-background")) background = null;
		if (background) for (const a of [
			"x",
			"y",
			"width",
			"height",
			"rx",
			"ry"
		]) rect.setAttribute(a, background.getAttribute(a) || "0");
		else {
			const b = hoveredBox(text, layer);
			if (!b) {
				rect.setAttribute("width", "0");
				return;
			}
			if (rect.dataset.box !== b.key) {
				const pad = b.height * .25;
				rect.setAttribute("x", String(b.x - pad));
				rect.setAttribute("y", String(b.y - pad * .5));
				rect.setAttribute("width", String(b.width + 2 * pad));
				rect.setAttribute("height", String(b.height + pad));
				rect.setAttribute("rx", String(pad));
				rect.removeAttribute("ry");
				rect.dataset.box = b.key;
			}
		}
		const t = text.getAttribute("transform");
		if (t) rect.setAttribute("transform", t);
		else rect.removeAttribute("transform");
	}
	var boxes = /* @__PURE__ */ new WeakMap();
	function hoveredBox(text, layer) {
		const d = text.__data__;
		const w = layer && d && d.precalc && d.precalc[layer.name + "len"];
		const m = layer && captionBox(layer.view.hypertree);
		if (w && m && text.__labelText === d.precalc.label) {
			const lines = text.childElementCount || 1;
			const height = m.height + (lines - 1) * m.line;
			const x = text.getAttribute("text-anchor") === "middle" ? -w / 2 : 0;
			return {
				key: `${w}\0${lines}\0${m.center}\0${m.height}`,
				x,
				y: m.center - m.height / 2,
				width: w,
				height
			};
		}
		const svg = text.ownerSVGElement;
		const key = `${text.textContent}\0${text.getAttribute("class")}\0${svg ? svg.style.fontSize : ""}`;
		const known = boxes.get(text);
		if (known && known.key === key) return known.width ? known : null;
		const b = text.getBBox();
		const box = {
			key,
			x: b.x,
			y: b.y,
			width: b.width,
			height: b.height
		};
		boxes.set(text, box);
		return box.width ? box : null;
	}
	var FOLLOW = 70;
	var MAX_SPEED = .001;
	var MAX_DT = 50;
	var IDLE_DT = 16;
	var SNAP = 5e-4;
	var ease = (g) => g * g * (3 - 2 * g);
	var LabelTransitions = class {
		/**
		* duration: ms of growing and shrinking (0: none)
		* redraw:   draws the layer (called on animation frames while anything moves)
		* active:   false while the layer is invisible: no frames
		* busy:     true while the view moves (dragging, pinching, the wheel, an animation):
		*           the hypertree draws every frame anyway, no frames of our own (they ran
		*           the relaxation and the join a second time per frame, and after the
		*           interaction's end the hypertree draws a frame that continues here)
		* instant:  labels without animation (e.g. the hovered node's, layer option
		*           hoverTransition false): full size and in place at once, gone at once
		*/
		constructor(duration, redraw, active, busy = () => false, instant = () => false) {
			this.duration = duration;
			this.redraw = redraw;
			this.active = active;
			this.busy = busy;
			this.instant = instant;
			this.states = /* @__PURE__ */ new Map();
			this.last = 0;
			this.dt = 0;
			this.frame = 0;
			this.moving = false;
		}
		get animated() {
			return this.duration() > 0;
		}
		/**
		* Starts a frame: the shown labels grow, the others shrink. A shrinking label is
		* dropped when it reaches 0 or its node is no longer visible (its position is no
		* longer updated). Returns the labels to draw: the shown ones (their order), then
		* the shrinking ones.
		*/
		advance(shown, visible) {
			const now = performance.now();
			const gap = this.last ? now - this.last : 0;
			this.dt = gap > MAX_DT ? IDLE_DT : gap;
			this.last = now;
			this.moving = false;
			const step = this.animated ? this.dt / this.duration() : 1;
			const isShown = new Set(shown);
			for (const n of shown) {
				const instant = this.instant(n);
				const s = this.states.get(n);
				if (s) {
					s.show = true;
					s.instant = instant;
					if (instant) s.g = 1;
				} else this.states.set(n, {
					g: this.animated && !instant ? 0 : 1,
					show: true,
					instant,
					tx: NaN,
					ty: NaN,
					dx: NaN,
					dy: NaN
				});
			}
			const leaving = [];
			for (const [n, s] of this.states) {
				if (!isShown.has(n)) {
					s.show = false;
					if (s.instant) s.g = 0;
				}
				s.g = Math.max(0, Math.min(1, s.g + (s.show ? step : -step)));
				if (s.show ? s.g < 1 : s.g > 0) this.moving = true;
				if (!s.show) {
					if (s.g <= 0 || !visible(n)) this.states.delete(n);
					else leaving.push(n);
				}
			}
			return leaving.length ? shown.concat(leaving) : shown;
		}
		/** The growth of a label, eased: 0 (not visible) .. 1 (full size). */
		growth(n) {
			const s = this.states.get(n);
			return s ? ease(s.g) : 1;
		}
		/** The offset computed in the last frame (undefined for a new label). */
		target(n) {
			const s = this.states.get(n);
			return s && !isNaN(s.tx) ? {
				dx: s.tx,
				dy: s.ty
			} : void 0;
		}
		/**
		* Sets the computed offset of a label from its node (undefined: keep the last one,
		* e.g. for a shrinking label) and returns the offset to draw, which follows it
		* smoothly (a new label starts at its computed offset).
		*/
		follow(n, tx, ty) {
			const s = this.states.get(n);
			if (!s) return {
				dx: tx || 0,
				dy: ty || 0
			};
			if (tx !== void 0) {
				s.tx = tx;
				s.ty = ty;
			}
			if (isNaN(s.dx) || !this.animated || s.instant) {
				s.dx = s.tx;
				s.dy = s.ty;
			} else {
				const f = 1 - Math.exp(-this.dt / FOLLOW);
				let mx = (s.tx - s.dx) * f, my = (s.ty - s.dy) * f;
				const len = Math.hypot(mx, my), max = MAX_SPEED * this.dt;
				if (len > max) {
					mx *= max / len;
					my *= max / len;
				}
				s.dx += mx;
				s.dy += my;
				if (Math.abs(s.tx - s.dx) + Math.abs(s.ty - s.dy) > SNAP) this.moving = true;
				else {
					s.dx = s.tx;
					s.dy = s.ty;
				}
			}
			return {
				dx: s.dx,
				dy: s.dy
			};
		}
		/** Ends a frame: while anything moves, the layer is drawn again on the next frame. */
		finish() {
			if (!this.moving || this.frame || typeof requestAnimationFrame === "undefined") return;
			if (this.busy()) return;
			this.frame = requestAnimationFrame(() => {
				this.frame = 0;
				if (!this.active()) return;
				if (performance.now() - this.last < 8) {
					this.moving = true;
					this.finish();
					return;
				}
				this.redraw();
			});
		}
	};
	var _LabelForceLayer;
	var ITERATIONS_MOVING = 8;
	var ITERATIONS_SETTLED = 40;
	var PULL = .25;
	var INWARD = .25;
	var MARGIN$1 = .004;
	var LabelForceLayer = class {
		constructor(view, name, args) {
			this.needs = [
				"data",
				"transform",
				"style"
			];
			this.drawn = [];
			this.transitions = new LabelTransitions(() => this.args.transition, () => this.update.data(), () => !!this.d3updatePattern && !this.args.invisible, () => this.view.hypertree.isAnimationRunning(), (n) => this.args.hoverTransition === false && !!n.hovered);
			this.update = {
				parent: () => this.attach(),
				force: () => {
					if (this.args.invisible) return;
					if (this.view.hypertree.isAnimationRunning() && this.args.hideOnDrag) return;
					this.relax(this.view.hypertree.isAnimationRunning() ? ITERATIONS_MOVING : ITERATIONS_SETTLED);
				},
				data: () => {
					this.update.force();
					this.d3updatePattern.update.data();
					this.d3updatePattern2.update.data();
					if (this.args.background) this.d3updatePattern.addTextBackgroundRects(paddingLeftRight, paddingTopBottom, .05, this.name);
				},
				transformation: () => {
					this.update.force();
					this.d3updatePattern.update.transformation();
					this.d3updatePattern2.update.transformation();
				},
				style: () => {
					if (this.args.hoverLabel || this.args.hoverPathLabels) {
						this.update.data();
						return;
					}
					this.d3updatePattern.update.style();
					this.d3updatePattern2.update.style();
				}
			};
			this.view = view;
			this.args = args;
			this.name = name;
		}
		growth(n) {
			return this.transitions.growth(n);
		}
		pinned(n) {
			return !!(this.args.rootLabel && this.args.rootLabelHighlight && n && !n.parent);
		}
		size(n) {
			if (this.pinned(n)) return captionFactor(this.view.hypertree, n) * (this.view.hypertree ? this.view.hypertree.growth : 1) * this.growth(n);
			return labelSizeAt(this.view, n) * this.growth(n);
		}
		keepInView(n) {
			const proj = this.view.projection, fp = n.forcepoints;
			const { w, h } = this.box(n), mid = proj.toView({
				re: 0,
				im: 0
			});
			const inside = () => [
				[-1, -1],
				[1, -1],
				[-1, 1],
				[1, 1]
			].every(([sx, sy]) => proj.rim({
				re: fp.x + sx * w / 2,
				im: fp.y + sy * h / 2
			}) < .97);
			for (let i = 0; i < 40 && !inside(); i++) {
				fp.x += (mid.re - fp.x) * .08;
				fp.y += (mid.im - fp.y) * .08;
			}
		}
		box(n) {
			const k = this.size(n);
			const ch = captionHeight(this.view);
			const { w, h } = labelSize(n, this.name + "len", ch, k);
			const fp = n.forcepoints;
			return {
				x: fp.x,
				y: fp.y,
				w: w + paddingsFor(ch).lr * k / 2,
				h
			};
		}
		gap(n) {
			return .012 * this.size(n);
		}
		data() {
			return layerData(this.view, this.args.data, this);
		}
		relax(iterations) {
			const visible = new Set(this.view.cache.unculledNodes || []);
			const proj = this.view.projection;
			for (const n of this.data()) if (this.pinned(n) && !visible.has(n)) {
				const t = this.view.unitdisk.args.transformation;
				n.cache = proj.toView(t.transformPoint(n.layout.z));
			}
			const labels = this.drawn = this.transitions.advance(this.data(), (n) => visible.has(n) && !n.outOfView || this.pinned(n));
			const rest = /* @__PURE__ */ new Map();
			for (const n of labels) {
				const k = this.size(n);
				const { w, h } = labelSize(n, this.name + "len", captionHeight(this.view), k);
				const r = restCenter(n, w, h, this.gap(n), proj);
				rest.set(n, {
					x: r.re,
					y: r.im
				});
				const t = this.transitions.target(n);
				n.forcepoints = t ? {
					x: n.cache.re + t.dx,
					y: n.cache.im + t.dy
				} : {
					x: r.re,
					y: r.im
				};
			}
			const grown = labels.map((n) => this.growth(n));
			for (let it = 0; it < iterations; it++) {
				for (const n of labels) {
					const r = rest.get(n), fp = n.forcepoints;
					fp.x += (r.x - fp.x) * PULL;
					fp.y += (r.y - fp.y) * PULL;
				}
				const boxes = labels.map((n) => this.box(n));
				for (let i = 0; i < labels.length; i++) for (let j = i + 1; j < labels.length; j++) {
					const a = boxes[i], b = boxes[j];
					const o = overlap(a, b, MARGIN$1 * Math.min(grown[i], grown[j]));
					if (o.x <= 0 || o.y <= 0) continue;
					const alongX = o.x < o.y;
					const s = alongX ? o.x : o.y;
					const sign = alongX ? Math.sign(a.x - b.x || 1) : Math.sign(a.y - b.y || 1);
					const da = alongX ? {
						re: sign,
						im: 0
					} : {
						re: 0,
						im: sign
					};
					const ua = outward(labels[i], proj), ub = outward(labels[j], proj);
					const wa = da.re * ua.re + da.im * ua.im < 0 ? INWARD : 1;
					const wb = -da.re * ub.re - da.im * ub.im < 0 ? INWARD : 1;
					const sa = s * wa / (wa + wb), sb = s * wb / (wa + wb);
					const fa = labels[i].forcepoints, fb = labels[j].forcepoints;
					fa.x += da.re * sa;
					fa.y += da.im * sa;
					fb.x -= da.re * sb;
					fb.y -= da.im * sb;
					a.x = fa.x;
					a.y = fa.y;
					b.x = fb.x;
					b.y = fb.y;
				}
			}
			for (const n of labels) {
				const o = this.transitions.follow(n, n.forcepoints.x - n.cache.re, n.forcepoints.y - n.cache.im);
				n.forcepoints = {
					x: n.cache.re + o.dx,
					y: n.cache.im + o.dy
				};
				if (this.pinned(n)) this.keepInView(n);
			}
			this.transitions.finish();
		}
		labellen(d) {
			return d.precalc[this.name + "len"] || 0;
		}
		showsLine(d) {
			const mode = this.args.leaderLines;
			if (mode === "never" || !d.forcepoints) return false;
			if (mode === "always") return true;
			return distanceToBox({
				re: d.cache.re,
				im: d.cache.im
			}, this.box(d)) > this.gap(d) * 1.8;
		}
		attach() {
			const T = this;
			const marked = (d) => !!(d && d.hovered) || this.pinned(d);
			function calctransform(d, i, v) {
				if (!d.forcepoints) return ` translate(${d.cache.re} ${d.cache.im})`;
				const k = T.size(d);
				return ` translate(${(d.forcepoints.x || 0) - T.labellen(d) / 2 * k} ${d.forcepoints.y || 0}) scale(${k})`;
			}
			this.d3updatePattern = new D3UpdatePattern({
				parent: this.view.parent,
				layer: this,
				data: () => this.drawn,
				name: this.name,
				className: this.args.className,
				elementType: "text",
				create: (s) => s.classed("P", (d) => d.name == "P").style("fill", (d) => d.pathes && d.pathes.labelcolor || this.args.color(d)).call((s) => setLabelText(s, this.args.text)),
				updateColor: (s) => s.each(function(d) {
					setStyle(this, "fill", d.pathes && d.pathes.labelcolor || T.args.color(d));
				}).call(markHoveredLabel, T, marked),
				updateTransform: (s) => attrs(s, "transform", calctransform).call((s) => setLabelText(s, this.args.text)).call(markHoveredLabel, T, marked)
			});
			const lineEnd = (d) => {
				const b = this.box(d);
				return {
					x: Math.max(b.x - b.w / 2, Math.min(b.x + b.w / 2, d.cache.re)),
					y: Math.max(b.y - b.h / 2, Math.min(b.y + b.h / 2, d.cache.im))
				};
			};
			this.d3updatePattern2 = new D3UpdatePattern({
				parent: this.view.parent,
				layer: this,
				data: () => this.drawn,
				name: "label-link",
				className: "label-link",
				elementType: "line",
				create: (s) => {},
				updateColor: (s) => {},
				updateTransform: (s) => {
					styles(s, "display", (d) => this.showsLine(d) ? null : "none");
					styles(s, "opacity", (d) => {
						const g = this.growth(d);
						return g < 1 ? g : null;
					});
					attrs(s, "x1", (d) => d.forcepoints ? lineEnd(d).x : d.cache.re);
					attrs(s, "y1", (d) => d.forcepoints ? lineEnd(d).y : d.cache.im);
					attrs(s, "x2", (d) => d.cache.re);
					return attrs(s, "y2", (d) => d.cache.im);
				}
			});
		}
	};
	_LabelForceLayer = LabelForceLayer;
	_LabelForceLayer.type = {
		defaults: (ctx) => ({
			invisible: true,
			hideOnDrag: true,
			className: "caption caption-label",
			data: (layer) => labelsWithHover(ctx.unitdisk, layer.args),
			text: (d) => d.precalc.label,
			color: (d) => void 0,
			background: (n) => !n.parent,
			maxLabels: 25,
			hoverLabel: false,
			hoverPathLabels: false,
			rootLabel: false,
			rootLabelHighlight: false,
			leaderLines: "auto",
			transition: 250,
			hoverTransition: true
		}),
		create: (ctx, name, args) => new _LabelForceLayer(ctx, name, args)
	};
	var _LabelPlacementLayer;
	var MARGIN = .004;
	var LabelPlacementLayer = class {
		constructor(view, name, args) {
			this.needs = [
				"data",
				"transform",
				"style"
			];
			this.placed = [];
			this.drawn = [];
			this.boxes = /* @__PURE__ */ new Map();
			this.last = /* @__PURE__ */ new Map();
			this.transitions = new LabelTransitions(() => this.args.transition, () => this.update.data(), () => !!this.d3updatePattern && !this.args.invisible, () => this.view.hypertree.isAnimationRunning());
			this.update = {
				parent: () => this.attach(),
				data: () => {
					if (!this.args.invisible) this.place();
					this.redraw(true);
				},
				transformation: () => {
					if (this.args.invisible) return;
					if (this.place()) this.redraw(true);
					else this.redraw(false);
				},
				style: () => {
					if (this.args.hoverLabel || this.args.hoverPathLabels) {
						this.update.data();
						return;
					}
					this.d3updatePattern.update.style();
					this.d3updatePattern2.update.style();
				}
			};
			this.view = view;
			this.args = args;
			this.name = name;
		}
		size(n) {
			return labelSizeAt(this.view, n);
		}
		gap(n) {
			return .012 * this.size(n);
		}
		data() {
			return layerData(this.view, this.args.data, this);
		}
		drawnBox(n) {
			const b = this.boxes.get(n), g = this.transitions.growth(n);
			return b && {
				x: b.x,
				y: b.y,
				w: b.w * g,
				h: b.h * g
			};
		}
		priority(n) {
			if (n.hovered) return 0xaa87bee538000;
			if (n.pathes && n.pathes.isPartOfAnyHoverPath) return 0x71afd498d0000 + (1e3 - n.depth);
			if (!n.parent) return 0x38d7ea4c68000;
			return labelPriority(this.view.unitdisk, n);
		}
		candidates(n, w, h) {
			const gap = this.gap(n), proj = this.view.projection;
			const rest = restCenter(n, w, h, gap, proj);
			const list = [{
				id: "rest",
				c: rest
			}];
			for (let i = 0; i < 8; i++) {
				const a = -Math.PI / 2 + i * Math.PI / 4;
				list.push({
					id: "d" + i,
					c: besideNode(n, {
						re: Math.cos(a),
						im: Math.sin(a)
					}, w, h, gap)
				});
			}
			const u = outward(n, proj);
			for (const turn of [
				0,
				.45,
				-.45
			]) for (const far of [
				1,
				1.8,
				2.6
			]) {
				const v = {
					re: u.re * Math.cos(turn) - u.im * Math.sin(turn),
					im: u.re * Math.sin(turn) + u.im * Math.cos(turn)
				};
				list.push({
					id: `o${turn}:${far}`,
					c: besideNode(n, v, w, h, gap + (far - 1) * (h + w * .3))
				});
			}
			const d = (c) => Math.hypot(c.re - rest.re, c.im - rest.im);
			return list.sort((a, b) => d(a.c) - d(b.c));
		}
		/** Places the labels; returns true if the set of drawn labels changed. */
		place() {
			const labels = this.data().slice().sort((a, b) => this.priority(b) - this.priority(a));
			const captionHeight$1 = captionHeight(this.view);
			const boxes = [];
			const placed = [];
			const last = /* @__PURE__ */ new Map();
			for (const n of labels) {
				const k = this.size(n);
				const { w, h } = labelSize(n, this.name + "len", captionHeight$1, k);
				if (!w) continue;
				const W = w + paddingsFor(captionHeight$1).lr * k / 2;
				const cands = this.candidates(n, W, h);
				const prev = this.last.get(n);
				if (prev) {
					const i = cands.findIndex((c) => c.id === prev);
					if (i > 0) cands.unshift(cands.splice(i, 1)[0]);
				}
				for (const cand of cands) {
					const b = {
						x: cand.c.re,
						y: cand.c.im,
						w: W,
						h
					};
					if (boxes.some((o) => overlapping(o, b, MARGIN))) continue;
					boxes.push(b);
					placed.push(n);
					n.placedLabel = b;
					last.set(n, cand.id);
					break;
				}
			}
			this.last = last;
			this.placed = placed;
			const visible = new Set(this.view.cache.unculledNodes || []);
			const drawn = this.transitions.advance(placed, (n) => visible.has(n) && !n.outOfView);
			const isPlaced = new Set(placed);
			const drawnBoxes = /* @__PURE__ */ new Map();
			for (const n of drawn) {
				const b = isPlaced.has(n) ? n.placedLabel : this.boxes.get(n);
				if (!b) continue;
				const o = isPlaced.has(n) ? this.transitions.follow(n, b.x - n.cache.re, b.y - n.cache.im) : this.transitions.follow(n);
				drawnBoxes.set(n, {
					x: n.cache.re + o.dx,
					y: n.cache.im + o.dy,
					w: b.w,
					h: b.h
				});
			}
			const prev = this.drawn;
			this.drawn = drawn.filter((n) => drawnBoxes.has(n));
			this.boxes = drawnBoxes;
			this.transitions.finish();
			return prev.length !== this.drawn.length || prev.some((n, i) => n !== this.drawn[i]);
		}
		redraw(dataChanged) {
			if (dataChanged) {
				this.d3updatePattern.update.data();
				this.d3updatePattern2.update.data();
				if (this.args.background) this.d3updatePattern.addTextBackgroundRects(paddingLeftRight, paddingTopBottom, .05, this.name, this.args.background);
			} else {
				this.d3updatePattern.update.transformation();
				this.d3updatePattern2.update.transformation();
			}
		}
		showsLine(d) {
			const mode = this.args.leaderLines;
			const b = this.drawnBox(d);
			if (mode === "never" || !b) return false;
			if (mode === "always") return true;
			return distanceToBox({
				re: d.cache.re,
				im: d.cache.im
			}, b) > this.gap(d) * 1.8;
		}
		attach() {
			const transform = (d) => {
				const b = this.boxes.get(d), k = this.size(d) * this.transitions.growth(d);
				const w = (d.precalc[this.name + "len"] || 0) * k;
				return b ? ` translate(${b.x - w / 2} ${b.y}) scale(${k})` : ` translate(${d.cache.re} ${d.cache.im})`;
			};
			this.d3updatePattern = new D3UpdatePattern({
				parent: this.view.parent,
				layer: this,
				data: () => this.drawn,
				name: this.name,
				className: this.args.className,
				elementType: "text",
				create: (s) => s.style("fill", (d) => d.pathes && d.pathes.labelcolor).call((s) => setLabelText(s, this.args.text)),
				updateColor: (s) => s.each(function(d) {
					setStyle(this, "fill", d.pathes && d.pathes.labelcolor);
				}).call(markHoveredLabel, this),
				updateTransform: (s) => attrs(s, "transform", transform).call((s) => setLabelText(s, this.args.text)).call(markHoveredLabel, this)
			});
			const lineEnd = (d) => {
				const b = this.drawnBox(d);
				return {
					x: Math.max(b.x - b.w / 2, Math.min(b.x + b.w / 2, d.cache.re)),
					y: Math.max(b.y - b.h / 2, Math.min(b.y + b.h / 2, d.cache.im))
				};
			};
			this.d3updatePattern2 = new D3UpdatePattern({
				parent: this.view.parent,
				layer: this,
				data: () => this.drawn,
				name: this.name + "-link",
				className: "label-link",
				elementType: "line",
				create: (s) => {},
				updateColor: (s) => {},
				updateTransform: (s) => {
					styles(s, "display", (d) => this.showsLine(d) ? null : "none");
					styles(s, "opacity", (d) => {
						const g = this.transitions.growth(d);
						return g < 1 ? g : null;
					});
					attrs(s, "x1", (d) => lineEnd(d).x);
					attrs(s, "y1", (d) => lineEnd(d).y);
					attrs(s, "x2", (d) => d.cache.re);
					return attrs(s, "y2", (d) => d.cache.im);
				}
			});
		}
	};
	_LabelPlacementLayer = LabelPlacementLayer;
	_LabelPlacementLayer.type = {
		defaults: (ctx) => ({
			invisible: true,
			hideOnDrag: false,
			className: "caption caption-label",
			data: (layer) => labelsWithHover(ctx.unitdisk, layer.args),
			text: (d) => d.precalc.label,
			background: false,
			maxLabels: 25,
			hoverLabel: false,
			hoverPathLabels: false,
			rootLabel: false,
			leaderLines: "auto",
			transition: 250
		}),
		create: (ctx, name, args) => new _LabelPlacementLayer(ctx, name, args)
	};
	var _EmojiBackgroundLayer;
	var EmojiBackgroundLayer = class {
		constructor(view, name, args) {
			this.needs = ["data", "transform"];
			this.update = {
				parent: () => this.attach(),
				data: () => this.d3updatePattern.update.data(),
				transformation: () => this.d3updatePattern.update.transformation(),
				style: () => this.d3updatePattern.update.style()
			};
			this.view = view;
			this.args = args;
			this.name = name;
		}
		emojiArgs() {
			const layer = this.view.layerstack.layers && this.view.layerstack.layers[this.args.emojiLayer];
			return layer ? layer.args : {};
		}
		radius(group, d) {
			const e = this.emojiArgs();
			const linux = navigator.platform.includes("inux");
			const text = e.text ? e.text(d) : d.precalc.icon;
			const image = text ? textImage(group, (e.className || "caption") + (linux ? " caption-icon" : ""), text, true) : void 0;
			return (image ? Math.max(image.w, image.h) / 2 : .025) * this.args.padding;
		}
		drawGL(gl) {
			const b = gl.batch, g = this.d3updatePattern.group, scale = this.emojiArgs().scale;
			for (const d of layerData(this.view, this.args.data, this)) {
				const paint = gl.styles.paint(g, "circle", this.args.className, this.args.fill(d), this.args.stroke(d));
				const k = sizeAt(this.view, scale, d) * 2, sw = widthOf(paint.width, 1);
				b.disk(d.cache.re, d.cache.im, this.radius(g, d) * k, paint.fill, paint.stroke, paint.px ? sw : sw * k, paint.px);
			}
			return false;
		}
		transform(d) {
			const k = sizeAt(this.view, this.emojiArgs().scale, d) * 2;
			return `translate(${d.cache.re} ${d.cache.im}) scale(${k})`;
		}
		attach() {
			const $this = this;
			this.d3updatePattern = new D3UpdatePattern({
				parent: this.view.parent,
				layer: this,
				data: () => layerData(this.view, this.args.data, this),
				name: this.name,
				className: this.args.className,
				elementType: "circle",
				create: (s) => s.each(function(d) {
					this.__font = fontKey(this.parentNode);
					setAttr(this, "r", $this.radius(this.parentNode, d));
				}).style("fill", (d) => this.args.fill(d)).style("stroke", (d) => this.args.stroke(d)),
				updateColor: (s) => s,
				updateTransform: (s) => {
					const first = s.node(), font = first ? fontKey(first.parentNode) : "";
					return s.each(function(d) {
						if (this.__font !== font) {
							this.__font = font;
							setAttr(this, "r", $this.radius(this.parentNode, d));
						}
					}).call((s) => attrs(s, "transform", (d) => this.transform(d)));
				}
			});
		}
	};
	_EmojiBackgroundLayer = EmojiBackgroundLayer;
	_EmojiBackgroundLayer.type = {
		defaults: () => ({
			invisible: true,
			hideOnDrag: false,
			className: "emoji-background",
			data: "emojis",
			emojiLayer: "emojis",
			padding: 1.2,
			fill: (n) => void 0,
			stroke: (n) => void 0
		}),
		create: (ctx, name, args) => new _EmojiBackgroundLayer(ctx, name, args)
	};
	var ONE = {
		re: 1,
		im: 0
	};
	var rotate$1 = (z, g) => ({
		re: z.re * g.re - z.im * g.im,
		im: z.re * g.im + z.im * g.re
	});
	var unrotate$1 = (z, g) => ({
		re: z.re * g.re + z.im * g.im,
		im: z.im * g.re - z.re * g.im
	});
	function toHalfPlane(z, g = ONE) {
		z = unrotate$1(z, g);
		const d = (1 - z.re) * (1 - z.re) + z.im * z.im;
		return {
			re: -2 * z.im / d,
			im: (1 - z.re * z.re - z.im * z.im) / d
		};
	}
	function toView(z, g = ONE) {
		const w = toHalfPlane(z, g);
		return {
			re: w.re,
			im: w.im - 1
		};
	}
	var viewY = (imw) => imw - 1;
	/**
	* The image of the disk circle |z − c| = r in the view: a Möbius map takes circles to
	* circles, so it is the circle through the images of three of its points. null when it
	* goes through the point at infinity (a straight line in the view).
	*/
	function circleToView(c, r, g = ONE) {
		const [a, b, d] = [
			0,
			2 * Math.PI / 3,
			4 * Math.PI / 3
		].map((a) => toView({
			re: c.re + r * Math.cos(a),
			im: c.im + r * Math.sin(a)
		}, g));
		const den = 2 * (a.re * (b.im - d.im) + b.re * (d.im - a.im) + d.re * (a.im - b.im));
		if (!isFinite(den) || Math.abs(den) < 1e-12) return null;
		const a2 = a.re * a.re + a.im * a.im, b2 = b.re * b.re + b.im * b.im, d2 = d.re * d.re + d.im * d.im;
		const cx = (a2 * (b.im - d.im) + b2 * (d.im - a.im) + d2 * (a.im - b.im)) / den;
		const cy = (a2 * (d.re - b.re) + b2 * (a.re - d.re) + d2 * (b.re - a.re)) / den;
		const rad = Math.hypot(a.re - cx, a.im - cy);
		return isFinite(rad) ? {
			cx,
			cy,
			r: rad
		} : null;
	}
	/** The direction that goes to infinity: the middle of the gap of the root wedge. */
	function infinityOf(rootWedge) {
		const a = rootWedge ? rootWedge.orientation + Math.PI : Math.PI / 2;
		return {
			re: Math.cos(a),
			im: Math.sin(a)
		};
	}
	/** A point of the view (pointer position) back into the disk: z = (w − i) / (w + i). */
	function viewToDisk(p, g = ONE) {
		const wr = p.re, wi = p.im + 1;
		const nr = wr, ni = wi - 1;
		const dr = wr, di = wi + 1;
		const d = dr * dr + di * di;
		return rotate$1({
			re: (nr * dr + ni * di) / d,
			im: (ni * dr - nr * di) / d
		}, g);
	}
	/** Local scale of the map |dw/dz| = 2 / |1 − z|²: sizes in the view. */
	function viewScale(z, g = ONE) {
		z = unrotate$1(z, g);
		return 2 / ((1 - z.re) * (1 - z.re) + z.im * z.im);
	}
	var maxHeight = 3;
	var maxDrawnHeight = 1e6;
	/**
	* Maps the visible nodes of a frame into the view (call after culling): keeps the disk
	* position in n.cacheDisk (interaction), sets n.cache and the derived strings to the
	* view position and multiplies the distance scale with the scale of the map (capped).
	* Every node is mapped (a link needs both ends in the view coordinates); nodes far
	* below the view (toward infinity) get n.outOfView.
	*/
	function mapToView(nodes, g = ONE) {
		for (const n of nodes) {
			const z = {
				re: n.cache.re,
				im: n.cache.im
			};
			const w = toHalfPlane(z, g);
			if (!(w.im < maxDrawnHeight)) {
				w.im = maxDrawnHeight;
				if (!isFinite(w.re)) w.re = 0;
			}
			n.outOfView = w.im > maxHeight;
			n.cacheDisk = z;
			n.cache = {
				re: w.re,
				im: viewY(w.im)
			};
			n.cachep = CktoCp(n.cache);
			n.distScale = Math.min(n.distScale * viewScale(z, g) / 2, 1);
			n.dampedDistScale = n.distScale * (.5 / n.distScale + .5);
			n.strCache = `${n.cache.re} ${n.cache.im}`;
			n.transformStrCache = ` translate(${n.strCache})`;
			n.scaleStrText = ` scale(${n.dampedDistScale})`;
		}
		return nodes;
	}
	/** The disk position of a node (n.cache holds the view position in the half-plane view). */
	var diskPos = (n) => n.cacheDisk || n.cache;
	var _InteractionLayer;
	var NODE_HIT_PX = 8;
	var InteractionLayer2 = class InteractionLayer2 {
		constructor(view, name, args) {
			this.needs = [];
			this.wheelSettleTimer = void 0;
			this.update = {
				parent: () => this.updateParent(),
				data: () => {},
				transformation: () => {},
				style: () => {}
			};
			this.holdTimer = null;
			this.held = false;
			this.pointerQueue = [];
			this.flushPointers = () => {
				const queue = this.pointerQueue;
				this.pointerQueue = [];
				let update = false;
				for (const e of queue) update = this[e.name](e.pid, e.m) || update;
				if (update) this.view.hypertree.frames.request("transform");
			};
			this.panStart = null;
			this.pinchInitDist = null;
			this.pinchInitλp = null;
			this.nopinch = null;
			this.pinchcenter = null;
			this.pinchPreservingNode = null;
			this.moved = false;
			this.toDisk = (p) => this.view.projection.toDisk(p);
			this.toViewPos = (z) => this.view.projection.toView(z);
			this.mousePosAsC = (e) => ArrtoC(pointer(e, this.view.parent.node()));
			this.nodeAt = (v, cellToo = true, labelsToo = true) => {
				const q = this.view.cache.voronoiDiagram && this.view.cache.voronoiDiagram.find(v.re, v.im);
				const cell = q ? q.data : void 0;
				if (cell && cell.cache && this.screenDistance(v, cell.cache) <= NODE_HIT_PX) return cell;
				return labelsToo && this.labelNodeAt(v) || (cellToo ? cell : void 0);
			};
			this.findUnculledNodeByCell = (m) => {
				let best = void 0, bestD = Infinity;
				for (const n of this.view.cache.unculledNodes) {
					const z = diskPos(n);
					const dx = z.re - m.re, dy = z.im - m.im;
					const d = dx * dx + dy * dy;
					if (d < bestD) {
						bestD = d;
						best = n;
					}
				}
				return best;
			};
			this.view = view;
			this.args = args;
			this.name = name;
			this.mousedown = false;
		}
		get interaction() {
			return this.view.model.interaction;
		}
		get pointerRadius() {
			return this.view.model.navigation.bounds.pointerRadius;
		}
		get traces() {
			return this.view.hypertree.state.traces;
		}
		set traces(t) {
			this.view.hypertree.state.traces = t;
		}
		get transformation() {
			return this.view.unitdisk.args.transformation;
		}
		updateParent() {
			const mousehandlers = (de) => de.on("wheel", (e) => this.fireMouseWheelEvent(e)).on("mousedown", (e) => this.fireMouseDown(e)).on("mousemove", (e) => this.fireMouseMove(e)).on("mouseup", (e) => this.fireMouseUp(e)).on("mouseout", (e) => {
				if (this.mousehover) this.view.hypertree.highlighting.clear();
			}).on("touchstart", (e) => this.fireTouchEvent(e, "onPointerStart")).on("touchmove", (e) => this.fireTouchEvent(e, "onPointerMove")).on("touchend", (e) => this.fireTouchEvent(e, "onPointerEnd")).on("touchcancel", (e) => this.fireTouchEvent(e, "onPointerEnd"));
			this.view.parent.append("circle").attr("class", "mouse-circle").attr("r", 5).call(mousehandlers);
			this.view.parent.append("circle").attr("class", "mouse-circle-cursor").attr("r", this.pointerRadius).call(mousehandlers);
		}
		fireMouseDown(e) {
			if (InteractionLayer2.browserButton(e)) return;
			this.mousedown = true;
			this.fireMouseEvent(e, "onPointerStart");
		}
		fireMouseMove(e) {
			if (this.mousedown) this.fireMouseEvent(e, "onPointerMove");
			else if (this.mousehover && !this.view.hypertree.isInitializing && !this.view.hypertree.isAnimationRunning()) {
				const p = this.mousePosAsC(e), m = this.toDisk(p);
				this.view.hypertree.highlighting.offer(this.nodeAt(p, m.re * m.re + m.im * m.im <= 1, false));
			}
		}
		get mousehover() {
			return this.interaction.highlight.node === "mousehover";
		}
		startHoldTimer(m) {
			this.cancelHoldTimer();
			this.held = false;
			const hold = this.interaction.hold;
			if (!hold.onHold) return;
			this.holdTimer = setTimeout(() => {
				this.holdTimer = null;
				if (this.traces.length !== 1 || !this.nopinch) return;
				const v = this.toViewPos(m);
				this.held = true;
				hold.onHold(this.nodeAt(v), v, this);
			}, hold.duration);
		}
		cancelHoldTimer() {
			if (this.holdTimer) clearTimeout(this.holdTimer);
			this.holdTimer = null;
		}
		fireMouseUp(e) {
			if (InteractionLayer2.browserButton(e)) return;
			this.mousedown = false;
			this.fireMouseEvent(e, "onPointerEnd");
		}
		fireMouseEvent(e, eventName) {
			e.stopPropagation();
			e.preventDefault();
			this.enqueuePointerEvent(eventName, "mouse", this.toDisk(this.mousePosAsC(e)));
		}
		enqueuePointerEvent(name, pid, m) {
			const last = this.pointerQueue[this.pointerQueue.length - 1];
			if (name === "onPointerMove" && last && last.name === name && last.pid === pid) last.m = m;
			else this.pointerQueue.push({
				name,
				pid,
				m
			});
			this.view.hypertree.frames.beforeFrame(this.flushPointers);
		}
		fireMouseWheelEvent(e) {
			e.stopPropagation();
			e.preventDefault();
			this.view.hypertree.stopAnimation();
			const mΔ = e.deltaY;
			const oldλp = this.transformation.state.λ;
			const Δsens = this.interaction.wheelFactor;
			const newλp = this.view.hypertree.clampλ(mΔ >= 0 ? oldλp / Δsens : oldλp * Δsens);
			if (newλp !== oldλp) {
				const m = this.toDisk(this.mousePosAsC(e));
				const ud = this.view.unitdisk;
				ud.isWheeling = true;
				clearTimeout(this.wheelSettleTimer);
				this.wheelSettleTimer = setTimeout(() => {
					ud.isWheeling = false;
					this.view.hypertree.frames.request("transform");
				}, InteractionLayer2.wheelSettle);
				this.view.hypertree.frames.beforeFrame(() => {
					const t = this.transformation;
					const preservingNode = this.findUnculledNodeByCell(m);
					t.onDragλ(newλp);
					this.view.hypertree.updateLayoutPath_(preservingNode);
					t.state.P = compose(t.state, shift(t.state, {
						re: 0,
						im: 0
					}, diskPos(preservingNode))).P;
					this.view.hypertree.frames.request("transform");
				});
			}
		}
		fireTouchEvent(e, eventName) {
			e.stopPropagation();
			e.preventDefault();
			const changedTouches = e.changedTouches;
			for (let i = 0; i < changedTouches.length; ++i) this.enqueuePointerEvent(eventName, changedTouches[i].identifier, this.toDisk(this.mousePosAsC(changedTouches[i])));
		}
		onPointerStart(pid, m) {
			if (CktoCp(m).r >= 1) return false;
			this.traces.push({
				id: pid,
				points: [m]
			});
			if (this.traces.length === 1) {
				this.view.hypertree.stopAnimation();
				this.dST = clone(this.transformation.state);
				this.view.unitdisk.isDraging = true;
				this.panStart = m;
				this.moved = false;
				this.nopinch = true;
				this.startHoldTimer(m);
			} else if (this.traces.length === 2) {
				this.cancelHoldTimer();
				const t0 = this.traces[0];
				const t0e = t0.points[t0.points.length - 1];
				this.pinchcenter = CmulR(CaddC(t0e, m), .5);
				this.view.unitdisk.pinchcenter = this.pinchcenter;
				this.pinchPreservingNode = this.findUnculledNodeByCell(this.pinchcenter);
				this.pinchInitDist = this.dist(t0e, m);
				this.pinchInitλp = this.transformation.state.λ;
				this.nopinch = false;
			}
			return false;
		}
		onPointerMove(pid, m) {
			const trace = this.findTrace(pid);
			if (!trace) return false;
			trace.points.push(m);
			if (!this.moved && this.dist(this.panStart, m) >= .006) {
				this.moved = true;
				this.cancelHoldTimer();
			}
			if (this.traces.length === 1) {
				const t = this.transformation;
				t.state.P = compose(this.dST, shift(this.dST, this.panStart, maxR(m, this.pointerRadius))).P;
			} else if (this.traces.length === 2) {
				const t0 = this.traces[0];
				const t0e = t0.points[t0.points.length - 1];
				const t1 = this.traces[1];
				const t1e = t1.points[t1.points.length - 1];
				const f = this.dist(t0e, t1e) / this.pinchInitDist;
				const newλp = this.view.hypertree.clampλ(this.pinchInitλp * f);
				const pinchcenter2 = maxR(CmulR(CaddC(t0e, t1e), .5), this.pointerRadius);
				const t = this.transformation;
				t.onDragλ(newλp);
				this.view.hypertree.updateLayoutPath_(this.pinchPreservingNode);
				t.state.P = compose(t.state, shift(t.state, {
					re: 0,
					im: 0
				}, diskPos(this.pinchPreservingNode))).P;
				t.state.P = compose(t.state, shift(t.state, this.pinchcenter, pinchcenter2)).P;
				this.pinchcenter = CmulR(CaddC(this.pinchcenter, pinchcenter2), .5);
				this.view.unitdisk.pinchcenter = this.pinchcenter;
			}
			return true;
		}
		onPointerEnd(pid, m) {
			this.traces = this.traces.filter((e) => e.id !== pid);
			this.pinchcenter = void 0;
			this.view.unitdisk.pinchcenter = this.pinchcenter;
			this.pinchPreservingNode = void 0;
			if (this.traces.length === 0) {
				this.dST = void 0;
				this.view.unitdisk.isDraging = false;
				this.cancelHoldTimer();
				if (this.held) {
					this.held = false;
					return false;
				}
				if (!this.moved && this.dist(this.panStart, m) < .006 && this.nopinch) {
					if (CktoCp(m).r < 1) {
						this.click(m);
						return false;
					}
				}
			} else if (this.traces.length === 1) {
				const otherPoints = this.traces[0].points;
				this.panStart = otherPoints[otherPoints.length - 1];
				this.dST = clone(this.transformation.state);
				this.view.unitdisk.isDraging = true;
			}
			return true;
		}
		ripple(n, m, ok, useClip = true) {
			const cells = this.view.unitdisk.layerStack.layers["cells"];
			if (useClip && cells && !cells.args.invisible) {
				const rippleClip = this.view.parent.append("clipPath").attr("id", `cell-clip-${n.mergeId}`).html(`<use xlink:href="#cell-${n.mergeId}"></use>`);
				const rippleCircle = this.view.parent.insert("g", ":first-child").attr("class", "ripple-world").attr("clip-path", `url(#cell-clip-${n.mergeId})`).append("circle").attr("class", "ripple-circle").attr("r", .1).attr("cx", m.re).attr("cy", m.im).attr("transform-origin", `${m.re}  ${m.im}`).on("animationend", () => {
					rippleCircle.remove();
					rippleClip.remove();
					ok();
				});
			} else {
				const rippleCircle = this.view.parent.insert("g", ":first-child").attr("class", "ripple-world").append("circle").attr("class", "ripple-circle").attr("r", .1).attr("cx", m.re).attr("cy", m.im).attr("transform-origin", `${m.re}  ${m.im}`).on("animationend", () => {
					rippleCircle.remove();
					ok();
				});
			}
		}
		click(m) {
			const v = this.toViewPos(m);
			const n = this.nodeAt(v);
			if (!this.view.hypertree.isAnimationRunning()) {
				const click = this.interaction.click, a = click.action;
				if (n && a.type === "select") this.view.hypertree.api.toggleSelection(n);
				if (n && a.type === "goto") this.view.hypertree.api.gotoNode(n);
				if (n && a.type === "link" && n.data && typeof n.data[a.field] === "string") {
					if (a.newWindow) window.open(n.data[a.field], "_blank", "noopener");
					else window.location.assign(n.data[a.field]);
				}
				click.onClick(n, v, this);
			}
		}
		findTrace(pid) {
			return this.traces.find((e) => e.id === pid);
		}
		screenDistance(a, b) {
			const plane = this.view.parent && this.view.parent.node && this.view.parent.node();
			const ctm = plane && plane.getScreenCTM && plane.getScreenCTM();
			const scale = ctm ? Math.hypot(ctm.a, ctm.b) : 1;
			return Math.hypot(a.re - b.re, a.im - b.im) * scale;
		}
		labelNodeAt(v) {
			const plane = this.view.parent && this.view.parent.node && this.view.parent.node();
			const stack = plane && plane.parentNode;
			const ctm = plane && plane.getScreenCTM && plane.getScreenCTM();
			if (!stack || !ctm) return void 0;
			const x = ctm.a * v.re + ctm.c * v.im + ctm.e;
			const y = ctm.b * v.re + ctm.d * v.im + ctm.f;
			const PAD = 2;
			let hit = void 0;
			const texts = stack.querySelectorAll("[id=\"labels\"] text, [id=\"labels-force\"] text, [id=\"labels-placed\"] text");
			for (let i = 0; i < texts.length; i++) {
				const t = texts[i];
				if (!t.__data__) continue;
				const r = t.getBoundingClientRect();
				if (r.width < 2 || r.height < 2) continue;
				if (x >= r.left - PAD && x <= r.right + PAD && y >= r.top - PAD && y <= r.bottom + PAD) hit = t.__data__;
			}
			return hit;
		}
		dist(a, b) {
			const diff = CsubC(a, b);
			return Math.sqrt(diff.re * diff.re + diff.im * diff.im);
		}
	};
	_InteractionLayer = InteractionLayer2;
	_InteractionLayer.type = {
		defaults: () => ({}),
		create: (ctx, name, args) => new _InteractionLayer(ctx, name, args)
	};
	_InteractionLayer.wheelSettle = 150;
	_InteractionLayer.browserButton = (e) => e.button === 3 || e.button === 4;
	var _TraceLayer;
	var TraceLayer = class {
		constructor(view, name, args) {
			this.needs = ["data", "transform"];
			this.update = {
				parent: () => this.attach(),
				data: () => this.d3updatePattern.update.data(),
				transformation: () => this.d3updatePattern.update.transformation(),
				style: () => this.d3updatePattern.update.style()
			};
			this.view = view;
			this.args = args;
			this.name = name;
		}
		attach() {
			this.d3updatePattern = new D3UpdatePattern({
				parent: this.view.parent,
				layer: this,
				data: () => layerData(this.view, this.args.data, this),
				name: this.name,
				className: "trace-polyline",
				elementType: "polyline",
				create: (s) => {},
				updateColor: (s) => {},
				updateTransform: (s) => attrs(s, "points", (d) => d.points.map((e) => `${e.re}, ${e.im}`).join(" "))
			});
		}
	};
	_TraceLayer = TraceLayer;
	_TraceLayer.type = {
		defaults: (ctx) => ({
			invisible: true,
			hideOnDrag: true,
			data: () => ctx.hypertree.state.traces
		}),
		create: (ctx, name, args) => new _TraceLayer(ctx, name, args)
	};
	function _typeof$1(o) {
		"@babel/helpers - typeof";
		return _typeof$1 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
			return typeof o;
		} : function(o) {
			return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
		}, _typeof$1(o);
	}
	function toPrimitive$1(t, r) {
		if ("object" != _typeof$1(t) || !t) return t;
		var e = t[Symbol.toPrimitive];
		if (void 0 !== e) {
			var i = e.call(t, r || "default");
			if ("object" != _typeof$1(i)) return i;
			throw new TypeError("@@toPrimitive must return a primitive value.");
		}
		return ("string" === r ? String : Number)(t);
	}
	function toPropertyKey$1(t) {
		var i = toPrimitive$1(t, "string");
		return "symbol" == _typeof$1(i) ? i : i + "";
	}
	function _defineProperty$1(e, r, t) {
		return (r = toPropertyKey$1(r)) in e ? Object.defineProperty(e, r, {
			value: t,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = t, e;
	}
	function ownKeys$1(e, r) {
		var t = Object.keys(e);
		if (Object.getOwnPropertySymbols) {
			var o = Object.getOwnPropertySymbols(e);
			r && (o = o.filter(function(r) {
				return Object.getOwnPropertyDescriptor(e, r).enumerable;
			})), t.push.apply(t, o);
		}
		return t;
	}
	function _objectSpread2$1(e) {
		for (var r = 1; r < arguments.length; r++) {
			var t = null != arguments[r] ? arguments[r] : {};
			r % 2 ? ownKeys$1(Object(t), !0).forEach(function(r) {
				_defineProperty$1(e, r, t[r]);
			}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$1(Object(t)).forEach(function(r) {
				Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
			});
		}
		return e;
	}
	var _HighlightMarkerLayer;
	var HighlightMarkerLayer = class {
		constructor(view, name, args) {
			this.needs = [
				"data",
				"transform",
				"style"
			];
			this.update = {
				parent: () => this.attach(),
				data: () => this.draw(),
				transformation: () => this.draw(),
				style: () => this.draw()
			};
			this.circle = null;
			this.target = void 0;
			this.from = null;
			this.way = [];
			this.start = 0;
			this.animating = false;
			this.view = view;
			this.args = args;
			this.name = name;
		}
		attach() {
			const g = this.view.parent.append("g").attr("class", this.name).node();
			this.circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
			this.circle.setAttribute("class", this.args.className);
			this.circle.style.display = "none";
			g.appendChild(this.circle);
		}
		hidden() {
			return this.args.invisible || this.args.hideOnDrag && this.view.hypertree.isAnimationRunning();
		}
		ease(t) {
			return 1 - Math.pow(1 - t, 3);
		}
		progress() {
			const d = this.args.duration || 0;
			return d <= 0 ? 1 : Math.min(1, (performance.now() - this.start) / d);
		}
		/** The highlight changed: the way from where the marker is to the new target. */
		retarget(n) {
			const at = this.target && n && this.from ? this.at(this.ease(this.progress())) : null;
			this.target = n;
			if (!n) {
				this.from = null;
				this.way = [];
				return;
			}
			if (!at) {
				this.from = {
					a: n,
					b: n,
					f: 0
				};
				this.way = [n];
				this.start = 0;
				return;
			}
			const first = at.f + treePath(at.a, n).length <= 1 - at.f + treePath(at.b, n).length ? at.a : at.b;
			this.from = at;
			this.way = treePath(first, n);
			this.start = performance.now();
		}
		points() {
			const pos = (n) => n.cache && isFinite(n.cache.re) ? {
				x: n.cache.re,
				y: n.cache.im
			} : null;
			const a = pos(this.from.a), b = pos(this.from.b);
			if (!a || !b) return null;
			const pts = [{
				at: this.from,
				x: a.x + (b.x - a.x) * this.from.f,
				y: a.y + (b.y - a.y) * this.from.f
			}];
			for (const n of this.way) {
				const p = pos(n);
				if (!p) return null;
				pts.push(_objectSpread2$1({ at: {
					a: n,
					b: n,
					f: 0
				} }, p));
			}
			return pts;
		}
		at(s) {
			const pts = this.points();
			if (!pts) return {
				a: this.target,
				b: this.target,
				f: 0
			};
			const len = pts.slice(1).map((p, i) => Math.hypot(p.x - pts[i].x, p.y - pts[i].y));
			let rest = s * len.reduce((x, y) => x + y, 0);
			for (let i = 0; i < len.length; i++) {
				if (rest <= len[i] && len[i] > 0) {
					const q = rest / len[i];
					if (i === 0) {
						const to = this.way[0] === this.from.a ? 0 : 1;
						return {
							a: this.from.a,
							b: this.from.b,
							f: this.from.f + (to - this.from.f) * q
						};
					}
					return {
						a: this.way[i - 1],
						b: this.way[i],
						f: q
					};
				}
				rest -= len[i];
			}
			const last = this.way[this.way.length - 1];
			return {
				a: last,
				b: last,
				f: 0
			};
		}
		draw() {
			const c = this.circle;
			if (!c) return;
			const n = this.view.hypertree.highlighted;
			if (n !== this.target) this.retarget(n);
			if (!this.target || this.hidden()) {
				c.style.display = "none";
				return;
			}
			const at = this.at(this.ease(this.progress()));
			const ca = at.a.cache, cb = at.b.cache;
			if (!ca || !cb || !isFinite(ca.re) || !isFinite(cb.re)) {
				c.style.display = "none";
				return;
			}
			const x = ca.re + (cb.re - ca.re) * at.f, y = ca.im + (cb.im - ca.im) * at.f;
			const k = rimScale(this.view, at.a) + (rimScale(this.view, at.b) - rimScale(this.view, at.a)) * at.f;
			c.setAttribute("cx", String(x));
			c.setAttribute("cy", String(y));
			const r = typeof this.args.r === "function" ? this.args.r(this.view) : this.args.r;
			c.setAttribute("r", String(r * k));
			setStyle(c, "fill", this.args.fill(this.target));
			setStyle(c, "stroke", this.args.stroke(this.target));
			c.style.display = "";
			if (this.progress() < 1) this.animate();
		}
		animate() {
			if (this.animating) return;
			this.animating = true;
			requestAnimationFrame(() => {
				this.animating = false;
				this.draw();
			});
		}
	};
	_HighlightMarkerLayer = HighlightMarkerLayer;
	_HighlightMarkerLayer.type = {
		defaults: () => ({
			invisible: true,
			hideOnDrag: false,
			className: "highlight-marker",
			r: .012,
			duration: 250,
			fill: (n) => void 0,
			stroke: (n) => void 0
		}),
		create: (ctx, name, args) => new _HighlightMarkerLayer(ctx, name, args)
	};
	/** The nodes from u to v along the tree (u first, v last): up to the nearest common ancestor, down to v. */
	function treePath(u, v) {
		const vUp = v.ancestors();
		const inV = new Set(vUp);
		const up = [];
		let a = u;
		while (a && !inV.has(a)) {
			up.push(a);
			a = a.parent;
		}
		if (!a) return [u, v];
		up.push(a);
		const down = vUp.slice(0, vUp.indexOf(a)).reverse();
		return up.concat(down);
	}
	var layerTypes = {
		"background": BackgroundLayer.type,
		"cells": CellLayer.type,
		"focus": FocusLayer.type,
		"nodes": NodeLayer.type,
		"arcs": ArcLayer.links,
		"paths": ArcLayer.paths,
		"stem": StemLayer.type,
		"symbols": SymbolLayer.type,
		"images": ImageLayer.type,
		"labels": LabelLayer.text,
		"emojis": LabelLayer.emoji,
		"emoji-backgrounds": EmojiBackgroundLayer.type,
		"labels-force": LabelForceLayer.type,
		"labels-placed": LabelPlacementLayer.type,
		"interaction": InteractionLayer2.type,
		"traces": TraceLayer.type,
		"highlight-marker": HighlightMarkerLayer.type
	};
	/** The default layer stack, in drawing order (a fresh list on every call). */
	var defaultLayers = () => [
		{
			type: "background",
			name: "background"
		},
		{
			type: "cells",
			name: "cells"
		},
		{
			type: "focus",
			name: "culling-r",
			options: { r: (ctx) => ctx.model.filter.culling.radius }
		},
		{
			type: "focus",
			name: "mouse-r",
			options: { r: (ctx) => ctx.model.navigation.bounds.pointerRadius }
		},
		{
			type: "focus",
			name: "focus-r",
			options: { r: (ctx) => ctx.cache.focusR }
		},
		{
			type: "focus",
			name: "λ",
			options: {
				invisible: false,
				hideOnDrag: false,
				r: (ctx) => ctx.hypertree.state.transformation.state.λ,
				center: (ctx) => ctx.unitdisk.pinchcenter || {
					re: 0,
					im: 0
				}
			}
		},
		{
			type: "focus",
			name: "(0,0)",
			options: {
				invisible: false,
				hideOnDrag: false,
				className: "zerozero-circle",
				r: () => .004
			}
		},
		{
			type: "nodes",
			name: "center-node",
			options: {
				invisible: true,
				hideOnDrag: true,
				className: "center-node",
				r: () => .1,
				data: (layer) => layer.view.cache.centerNode ? [layer.view.cache.centerNode] : []
			}
		},
		{
			type: "paths",
			name: "path-arcs"
		},
		{
			type: "arcs",
			name: "link-arcs"
		},
		{
			type: "stem",
			name: "stem-arc"
		},
		{
			type: "nodes",
			name: "nodes"
		},
		{
			type: "symbols",
			name: "symbols"
		},
		{
			type: "highlight-marker",
			name: "highlight-marker"
		},
		{
			type: "images",
			name: "images"
		},
		{
			type: "emoji-backgrounds",
			name: "emoji-backgrounds"
		},
		{
			type: "emojis",
			name: "emojis"
		},
		{
			type: "labels",
			name: "labels"
		},
		{
			type: "labels-force",
			name: "labels-force"
		},
		{
			type: "labels-placed",
			name: "labels-placed"
		},
		{
			type: "interaction",
			name: "interaction-2"
		},
		{
			type: "traces",
			name: "traces"
		}
	];
	var NS = "http://www.w3.org/2000/svg";
	var SENTINEL = "0.0123457";
	/** A CSS color as RGBA (null: none or transparent; unknown formats: null). */
	function parseColor(c, opacity = 1) {
		if (!c || c === "none" || c === "transparent") return null;
		const m = c.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)/);
		if (!m) return null;
		let a = m[4] === void 0 ? 1 : m[4].endsWith("%") ? parseFloat(m[4]) / 100 : +m[4];
		a *= opacity;
		return a <= 0 ? null : [
			+m[1] / 255,
			+m[2] / 255,
			+m[3] / 255,
			a
		];
	}
	var StyleResolver = class {
		constructor() {
			this.cache = /* @__PURE__ */ new Map();
			this.ids = /* @__PURE__ */ new WeakMap();
			this.n = 0;
		}
		/** Forgets everything (the theme's CSS changed). */
		clear() {
			this.cache.clear();
		}
		/**
		* The paint of an element of this tag and class in group, with these inline styles
		* (null / undefined: none). group: the layer's own group (the theme's selectors).
		*/
		paint(group, tag, classes, fill, stroke, strokeWidth, attrs) {
			let id = this.ids.get(group);
			if (!id) this.ids.set(group, id = "g" + this.n++);
			const k = `${id}|${tag}|${classes}|${fill}|${stroke}|${strokeWidth}` + (attrs ? "|" + JSON.stringify(attrs) : "");
			let p = this.cache.get(k);
			if (p) return p;
			const e = document.createElementNS(NS, tag);
			if (classes) e.setAttribute("class", classes);
			for (const [a, v] of Object.entries(attrs || {})) if (v !== void 0 && a !== "transform") e.setAttribute(a, v);
			e.setAttribute("stroke-width", SENTINEL);
			if (fill !== void 0 && fill !== null && fill !== "") e.style.setProperty("fill", String(fill));
			if (stroke !== void 0 && stroke !== null && stroke !== "") e.style.setProperty("stroke", String(stroke));
			if (strokeWidth !== void 0 && strokeWidth !== null && strokeWidth !== "") e.style.setProperty("stroke-width", String(strokeWidth));
			group.appendChild(e);
			const s = getComputedStyle(e);
			const opacity = +s.opacity || 0;
			const fillUrl = (s.fill.match(/url\(["']?#([^"')]+)["']?\)/) || [])[1] || null;
			const hidden = s.display === "none" || s.visibility === "hidden" && getComputedStyle(group).visibility !== "hidden";
			const sw = parseFloat(s.strokeWidth);
			p = {
				fill: hidden || fillUrl ? null : parseColor(s.fill, opacity * (+s.fillOpacity || 0)),
				fillUrl: hidden ? null : fillUrl,
				fillOpacity: opacity * (+s.fillOpacity || 0),
				stroke: hidden ? null : parseColor(s.stroke, opacity * (+s.strokeOpacity || 0)),
				width: Math.abs(sw - .0123457) < 1e-7 ? null : sw || 0,
				px: s.vectorEffect === "non-scaling-stroke"
			};
			group.removeChild(e);
			this.cache.set(k, p);
			return p;
		}
		/**
		* The opacity of a group and its ancestors up to the svg (the theme's #path-arcs,
		* #stem-path: .3). CSS opacity is not inherited and applies to the group as a whole:
		* in svg the group is drawn first, then laid over the rest once with it, so where two
		* of its elements overlap nothing adds up. The renderer does the same with it
		* (WebGLRenderer.beginGroup / endGroup).
		*/
		groupOpacity(group) {
			let id = this.ids.get(group);
			if (!id) this.ids.set(group, id = "g" + this.n++);
			const k = `opacity|${id}`;
			let o = this.cache.get(k);
			if (o !== void 0) return o;
			o = 1;
			for (let g = group; g && g.tagName.toLowerCase() !== "svg"; g = g.parentElement) o *= +getComputedStyle(g).opacity;
			this.cache.set(k, o);
			return o;
		}
		/** The stops of a gradient in the svg's defs: offset (0..1) and color (× opacity: the element's fill opacity). */
		gradient(svg, id, opacity = 1) {
			const k = `gradient|${id}|${opacity}`;
			let stops = this.cache.get(k);
			if (stops) return stops;
			stops = [...svg.querySelectorAll(`[id="${id}"] stop`)].map((st) => {
				const s = getComputedStyle(st);
				const o = st.getAttribute("offset") || "0";
				return {
					offset: o.endsWith("%") ? parseFloat(o) / 100 : +o,
					color: parseColor(s.stopColor, +s.stopOpacity * opacity)
				};
			});
			this.cache.set(k, stops);
			return stops;
		}
	};
	var cm = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
	var cd = (a, b) => {
		const n = b[0] * b[0] + b[1] * b[1];
		return [(a[0] * b[0] + a[1] * b[1]) / n, (a[1] * b[0] - a[0] * b[1]) / n];
	};
	var ca = (a, b) => [a[0] + b[0], a[1] + b[1]];
	/** The navigation's map z ↦ (θ z + P) / (P̄ θ z + 1) (hyperbolic-math.ts h2e). */
	var mobOf = (P, θ) => {
		const t = [θ.re, θ.im];
		return [
			t,
			[P.re, P.im],
			cm([P.re, -P.im], t),
			[1, 0]
		];
	};
	var mobApply = (m, z) => cd(ca(cm(m[0], z), m[1]), ca(cm(m[2], z), m[3]));
	var mobInverse = (m) => [
		m[3],
		[-m[1][0], -m[1][1]],
		[-m[2][0], -m[2][1]],
		m[0]
	];
	var mobCompose = (f, g) => [
		ca(cm(f[0], g[0]), cm(f[1], g[2])),
		ca(cm(f[0], g[1]), cm(f[1], g[3])),
		ca(cm(f[2], g[0]), cm(f[3], g[2])),
		ca(cm(f[2], g[1]), cm(f[3], g[3]))
	];
	var GLSL_MAP = `
uniform vec2 u_ma; uniform vec2 u_mb; uniform vec2 u_mc; uniform vec2 u_md;
uniform int u_proj;          // 0 the disk, 1 the rectangle (Schwarz–Christoffel), 2 a radial map, 3 stretch
uniform vec2 u_rot;          // the view's turn (view.growth): cos, sin
uniform vec2 u_g;            // the rectangle: the disk direction to its bottom edge; radial: x the map
                             // (0 klein, 1 equal-area, 2 equidistant, 3 gans); stretch: x the aspect A
uniform vec4 u_sc;           // the rectangle's map: k, K, K', a
uniform float u_scale0;      // the sizes' factor (the rectangle: its scale at the center)
vec2 cmul(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }
vec2 cdiv(vec2 a, vec2 b) { float n = dot(b, b); return vec2(a.x * b.x + a.y * b.y, a.y * b.x - a.x * b.y) / n; }
vec2 csqrt(vec2 a) { float r = length(a); float re = sqrt(max(0.0, (r + a.x) * 0.5)), im = sqrt(max(0.0, (r - a.x) * 0.5)); return vec2(re, a.y < 0.0 ? -im : im); }
vec2 mob(vec2 w) { return cdiv(cmul(u_ma, w) + u_mb, cmul(u_mc, w) + u_md); }
float dscale(vec2 z) { return sqrt(max(0.0, 1.0 - dot(z, z))); }
// Carlson's RF(x, y, 1) for complex x, y (geometry/schwarz-christoffel.ts carlsonRF)
vec2 carlsonRF(vec2 x, vec2 y, vec2 z) {
    for (int i = 0; i < 24; i++) {
        vec2 sx = csqrt(x), sy = csqrt(y), sz = csqrt(z);
        vec2 l = cmul(sx, sy) + cmul(sy, sz) + cmul(sz, sx);
        x = (x + l) * 0.25; y = (y + l) * 0.25; z = (z + l) * 0.25;
    }
    vec2 mu = (x + y + z) / 3.0;
    vec2 X = cdiv(mu - x, mu), Y = cdiv(mu - y, mu), Z = -X - Y;
    vec2 XY = cmul(X, Y), E2 = XY - cmul(Z, Z), E3 = cmul(XY, Z);
    vec2 s = vec2(1.0, 0.0) - E2 / 10.0 + E3 / 14.0 + cmul(E2, E2) / 24.0 - 3.0 * cmul(E2, E3) / 44.0;
    return cdiv(s, csqrt(mu));
}
vec2 scmap(vec2 z) {
    float k = u_sc.x, K = u_sc.y, Kp = u_sc.z, a = u_sc.w;
    float d = (1.0 - z.x) * (1.0 - z.x) + z.y * z.y;
    vec2 zt = vec2(-2.0 * a * z.y / d, a * (1.0 - dot(z, z)) / d);
    if (length(zt) > 1e6) return vec2(0.0, Kp / (2.0 * K));
    vec2 z2 = cmul(zt, zt);
    vec2 w = cmul(zt, carlsonRF(vec2(1.0, 0.0) - z2, vec2(1.0, 0.0) - k * k * z2, vec2(1.0, 0.0)));
    return vec2(w.x / K, (w.y - Kp * 0.5) / K);
}
// the radial maps f(r) (projection/euclidean.ts RADIAL) as the factor f(r)/r, and their
// local scale relative to the center √(f′(r)·f(r)/r) / f(0)′
float atanh_(float x) { return 0.5 * log((1.0 + x) / (1.0 - x)); }
float radialK(float r) {
    int m = int(u_g.x + 0.5);
    r = min(r, 0.999999);
    if (m == 0) return 2.0 / (1.0 + r * r);
    if (m == 1) return 2.0 / sqrt(1.0 + 3.0 * r * r);
    if (m == 2) return r < 1e-6 ? 0.5 : tanh(atanh_(r) * 0.5) / r;
    return 0.5 / (1.0 - r * r);
}
float radialScale(float r) {
    int m = int(u_g.x + 0.5);
    r = min(r, 0.999999);
    float q = 1.0 + r * r, p = 1.0 - r * r;
    if (m == 0) return sqrt(p / (q * q * q));
    if (m == 1) return 1.0 / (1.0 + 3.0 * r * r);
    if (m == 2) { float f = tanh(atanh_(r) * 0.5), k = r < 1e-6 ? 0.5 : f / r; return sqrt((1.0 - f * f) / (2.0 * p) * k) / 0.5; }
    return sqrt(q / (p * p * p));
}
vec2 project(vec2 z) {
    vec2 v = z;
    if (u_proj == 1) v = scmap(vec2(z.x * u_g.x + z.y * u_g.y, z.y * u_g.x - z.x * u_g.y));
    else if (u_proj == 2) v = z * radialK(length(z));
    else if (u_proj == 3) v = vec2(z.x * u_g.x, z.y);
    return vec2(v.x * u_rot.x - v.y * u_rot.y, v.x * u_rot.y + v.y * u_rot.x);
}
// the sizes at z (dscale times the map's local scale relative to the center, at most 1:
// projection/mapped.ts project)
float sizeAt(vec2 z) {
    if (u_proj == 2) return min(dscale(z) * radialScale(length(z)), 1.0) * u_scale0;
    return dscale(z) * u_scale0;
}
`;
	var CURVE_VS = `#version 300 es
precision highp float;
uniform mat3 u_m; uniform float u_px;
uniform int u_sizes;
` + GLSL_MAP + `
in vec2 a_a; in vec2 a_b; in vec2 a_c; in float a_sweep; in float a_n; in float a_hw; in vec4 a_color;
out vec2 v_p; out float v_d; out float v_u; out float v_hw; out vec4 v_color;
vec2 turn(vec2 v, float t) { float c = cos(t), s = sin(t); return vec2(v.x * c - v.y * s, v.x * s + v.y * c); }
vec2 curveAt(float t) {
    if (a_sweep != 0.0) return a_c + turn(a_a - a_c, t * a_sweep);
    return mix(mix(a_a, a_c, t), mix(a_c, a_b, t), t);
}
vec2 pointAt(float k) { return project(mob(curveAt(k / a_n))); }
void main() {
    // pair 0: the round start; then the points 0..a_n; the pairs past them: the round end
    int j = gl_VertexID / 2;
    float side = gl_VertexID % 2 == 0 ? -1.0 : 1.0;
    float k = j == 0 ? 0.0 : min(float(j - 1), a_n), cap = j == 0 ? -1.0 : float(j - 1) > a_n ? 1.0 : 0.0;
    vec2 z = mob(curveAt(k / a_n));
    vec2 p = project(z);
    vec2 d = pointAt(min(k + 1.0, a_n)) - pointAt(max(k - 1.0, 0.0));
    float len = length(d);
    vec2 dir = len > 1e-12 ? d / len : vec2(1.0, 0.0), nrm = vec2(-dir.y, dir.x);
    float hw0 = a_hw * (u_sizes == 1 ? sizeAt(z) : 1.0);
    float hw = max(hw0, 0.5 / u_px) + 1.0 / u_px;
    vec2 q = p + nrm * side * hw + dir * cap * hw;
    v_p = q; v_d = side * hw; v_u = cap * hw; v_hw = hw0; v_color = a_color;
    // (the GPU tree: a link whose ends are both below a pixel wide, not drawn: every vertex
    // of the instance at the same place outside, no area)
    bool tiny = u_sizes == 1 && max(sizeAt(mob(a_a)), sizeAt(mob(a_b))) * a_hw * u_px < 0.05;
    gl_Position = tiny ? vec4(2.0, 2.0, 2.0, 1.0) : vec4((u_m * vec3(q, 1.0)).xy, 0.0, 1.0);
}`;
	var GPU_DISK_VS = `#version 300 es
precision highp float;
uniform mat3 u_m; uniform float u_px;
` + GLSL_MAP + `
in vec2 a_corner;
in vec2 a_c; in float a_r; in vec4 a_fill; in vec4 a_stroke; in float a_sw;
out vec2 v_p; out vec2 v_c; out float v_r; out vec4 v_fill; out vec4 v_stroke; out float v_sw;
void main() {
    vec2 z = mob(a_c);
    float s = sizeAt(z);
    vec2 c = project(z);
    float r = a_r * s, sw = a_sw * s;
    float e = r + sw * 0.5 + 1.5 / u_px;
    vec2 p = c + a_corner * e;
    v_p = p; v_c = c; v_r = r; v_fill = a_fill; v_stroke = a_stroke; v_sw = sw;
    gl_Position = r * u_px < 0.1 ? vec4(2.0, 2.0, 2.0, 1.0) : vec4((u_m * vec3(p, 1.0)).xy, 0.0, 1.0);
}`;
	var RADIAL_MAPS = [
		"klein",
		"equal-area",
		"equidistant",
		"gans"
	];
	/** The projection's parameters for the shader, or null when it has no GPU form (then 'filtered'). */
	function gpuProjection(p) {
		let rot = [1, 0], inner = p;
		if (p && p.inner) {
			rot = [p.cos, p.sin];
			inner = p.inner;
		}
		if (!inner) return null;
		if (inner.kind === "poincare") return {
			kind: 0,
			rot,
			g: [1, 0],
			sc: [
				0,
				0,
				0,
				0
			],
			scale0: 1
		};
		if (inner.kind === "schwarz-christoffel" && inner.map && inner.g) return {
			kind: 1,
			rot,
			g: [inner.g.re, inner.g.im],
			sc: [
				inner.map.k,
				inner.map.K,
				inner.map.Kp,
				inner.map.a
			],
			scale0: inner.scale0
		};
		if (RADIAL_MAPS.includes(inner.kind)) return {
			kind: 2,
			rot,
			g: [RADIAL_MAPS.indexOf(inner.kind), 0],
			sc: [
				0,
				0,
				0,
				0
			],
			scale0: 1
		};
		if (inner.kind === "stretch" && inner.aspect > 0) return {
			kind: 3,
			rot,
			g: [inner.aspect, 0],
			sc: [
				0,
				0,
				0,
				0
			],
			scale0: 1
		};
		return null;
	}
	/**
	* The tree on the GPU: the base (every node's position in the view of the last rebase) and
	* the links' and the nodes' instance buffers built from it; a frame draws them with the
	* delta from the base to the current view.
	*/
	var GPUTree = class {
		constructor(r) {
			this.r = r;
			this.base = null;
			this.pos = /* @__PURE__ */ new Map();
			this.builtFor = null;
			this.linksDirty = true;
			this.nodesDirty = true;
			this.links = 0;
			this.disks = 0;
			this.linkVao = null;
			this.diskVao = null;
			this.linkBuf = r.gl.createBuffer();
			this.diskBuf = r.gl.createBuffer();
		}
		/**
		* A frame starts: the base again when another tree or zoom is shown (place: lays the
		* whole tree out at λ first), when the view moved far from the base (the delta moves the
		* center more than .5), or when asked (rebuild: a data frame).
		*/
		prepare(data, λ, P, θ, place, rebuild) {
			const now = mobOf(P, θ), b = this.builtFor;
			const changed = !b || b.data !== data || b.λ !== λ;
			let far = !this.base;
			if (this.base) {
				const d = mobCompose(now, mobInverse(this.base)), o = cd(d[1], d[3]);
				far = Math.hypot(o[0], o[1]) > .5;
			}
			if (!changed && !far && !rebuild) return;
			if (changed) place(λ);
			this.base = now;
			this.pos.clear();
			data.each((n) => {
				const z = n.layout && n.layout.z;
				if (z) this.pos.set(n, mobApply(now, [z.re, z.im]));
			});
			this.builtFor = {
				data,
				λ
			};
			this.linksDirty = this.nodesDirty = true;
		}
		/** The links of this frame (restyle: their colors and widths again, e.g. a style frame). */
		drawLinks(root, style, curvature, restyle, P, θ, proj, clip) {
			if (!this.base) return;
			const gl = this.r.gl;
			if (this.linksDirty || restyle) {
				const out = [];
				root.each((n) => {
					const w = this.pos.get(n), p = n.parent && this.pos.get(n.parent);
					if (!w || !p) return;
					const l = style(n);
					if (!l || !l.color) return;
					const k = geodesicCurve({
						re: w[0],
						im: w[1]
					}, {
						re: p[0],
						im: p[1]
					}, curvature), c = l.color;
					const segments = k[6] === 0 ? 1 : Math.max(2, Math.min(12, Math.round(curveLength(k) * 60)));
					out.push(k[0], k[1], k[2], k[3], k[4], k[5], k[6], segments, l.hw0, c[0], c[1], c[2], c[3]);
				});
				gl.bindBuffer(gl.ARRAY_BUFFER, this.linkBuf);
				gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(out), gl.STATIC_DRAW);
				this.links = out.length / 13;
				this.linksDirty = false;
			}
			if (!this.links) return;
			const p = this.r.useProgram("curve", clip);
			this.uniforms(p, P, θ, proj);
			gl.uniform1i(p.u.u_sizes, 1);
			if (!this.linkVao) {
				this.linkVao = gl.createVertexArray();
				gl.bindVertexArray(this.linkVao);
				this.r.curveAttrs(p, this.linkBuf);
			}
			gl.bindVertexArray(this.linkVao);
			gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 38, this.links);
			gl.bindVertexArray(null);
		}
		/** The nodes' disks of this frame. */
		drawNodes(root, style, restyle, P, θ, proj) {
			if (!this.base) return;
			const gl = this.r.gl;
			if (this.nodesDirty || restyle) {
				const disk = [];
				root.each((n) => {
					const w = this.pos.get(n);
					if (!w) return;
					const d = style(n);
					if (!d || !d.fill && !d.stroke) return;
					const f = d.fill || [
						0,
						0,
						0,
						0
					], s = d.stroke || [
						0,
						0,
						0,
						0
					];
					disk.push(w[0], w[1], d.r0, f[0], f[1], f[2], f[3], s[0], s[1], s[2], s[3], d.stroke ? d.sw0 : 0);
				});
				gl.bindBuffer(gl.ARRAY_BUFFER, this.diskBuf);
				gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(disk), gl.STATIC_DRAW);
				this.disks = disk.length / 12;
				this.nodesDirty = false;
			}
			if (!this.disks) return;
			const p = this.r.useProgram("gdisk", null);
			this.uniforms(p, P, θ, proj);
			if (!this.diskVao) this.diskVao = this.r.instanceVao(p, this.diskBuf, [
				[
					"a_c",
					2,
					0
				],
				[
					"a_r",
					1,
					8
				],
				[
					"a_fill",
					4,
					12
				],
				[
					"a_stroke",
					4,
					28
				],
				[
					"a_sw",
					1,
					44
				]
			], 48);
			gl.bindVertexArray(this.diskVao);
			gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.disks);
			gl.bindVertexArray(null);
		}
		uniforms(p, P, θ, proj) {
			const gl = this.r.gl, d = mobCompose(mobOf(P, θ), mobInverse(this.base));
			gl.uniform2f(p.u.u_ma, d[0][0], d[0][1]);
			gl.uniform2f(p.u.u_mb, d[1][0], d[1][1]);
			gl.uniform2f(p.u.u_mc, d[2][0], d[2][1]);
			gl.uniform2f(p.u.u_md, d[3][0], d[3][1]);
			gl.uniform1i(p.u.u_proj, proj.kind);
			gl.uniform2f(p.u.u_rot, proj.rot[0], proj.rot[1]);
			gl.uniform2f(p.u.u_g, proj.g[0], proj.g[1]);
			gl.uniform4f(p.u.u_sc, proj.sc[0], proj.sc[1], proj.sc[2], proj.sc[3]);
			gl.uniform1f(p.u.u_scale0, proj.scale0);
		}
		destroy() {
			const gl = this.r.gl;
			gl.deleteBuffer(this.linkBuf);
			gl.deleteBuffer(this.diskBuf);
		}
	};
	var VS_HEAD = `#version 300 es
precision highp float;
uniform mat3 u_m;          // view units -> clip space
uniform float u_px;        // device pixels per view unit
`;
	var SEGMENT_VS = VS_HEAD + `
in vec2 a_corner;
in vec2 a_p0; in vec2 a_p1; in float a_hw; in vec4 a_color;
out vec2 v_p; out vec2 v_p0; out vec2 v_p1; out float v_hw; out vec4 v_color;
void main() {
    vec2 d = a_p1 - a_p0; float len = length(d);
    vec2 dir = len > 1e-12 ? d / len : vec2(1.0, 0.0), nrm = vec2(-dir.y, dir.x);
    float hw = max(a_hw, 0.5 / u_px) + 1.0 / u_px;
    vec2 p = (a_corner.x < 0.0 ? a_p0 - dir * hw : a_p1 + dir * hw) + nrm * a_corner.y * hw;
    v_p = p; v_p0 = a_p0; v_p1 = a_p1; v_hw = a_hw; v_color = a_color;
    gl_Position = vec4((u_m * vec3(p, 1.0)).xy, 0.0, 1.0);
}`;
	var SEGMENT_FS = "#version 300 es\nprecision highp float;\nuniform float u_px;\nout vec4 o;\n\nuniform int u_clipKind;    // 0 none, 1 circle (u_clip.x = r), 2 rect (u_clip = x0, y0, x1, y1)\nuniform vec4 u_clip;\nuniform vec2 u_clipRot;    // the clip shape's rotation (cos, sin)\nbool outside(vec2 p) {\n    if (u_clipKind == 0) return false;\n    vec2 q = vec2(p.x * u_clipRot.x + p.y * u_clipRot.y, -p.x * u_clipRot.y + p.y * u_clipRot.x);\n    if (u_clipKind == 1) return dot(q, q) > u_clip.x * u_clip.x;\n    return q.x < u_clip.x || q.y < u_clip.y || q.x > u_clip.z || q.y > u_clip.w;\n}\n\nin vec2 v_p; in vec2 v_p0; in vec2 v_p1; in float v_hw; in vec4 v_color;\nvoid main() {\n    if (outside(v_p)) discard;\n    vec2 pa = v_p - v_p0, ba = v_p1 - v_p0;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-24), 0.0, 1.0);\n    float dpx = length(pa - ba * h) * u_px, hwpx = v_hw * u_px;\n    float a = clamp(max(hwpx, 0.5) - dpx + 0.5, 0.0, 1.0) * min(1.0, hwpx * 2.0);\n    if (a <= 0.0) discard;\n    o = vec4(v_color.rgb * v_color.a, v_color.a) * a;\n}";
	var CURVE_FS = "#version 300 es\nprecision highp float;\nuniform float u_px;\nout vec4 o;\n\nuniform int u_clipKind;    // 0 none, 1 circle (u_clip.x = r), 2 rect (u_clip = x0, y0, x1, y1)\nuniform vec4 u_clip;\nuniform vec2 u_clipRot;    // the clip shape's rotation (cos, sin)\nbool outside(vec2 p) {\n    if (u_clipKind == 0) return false;\n    vec2 q = vec2(p.x * u_clipRot.x + p.y * u_clipRot.y, -p.x * u_clipRot.y + p.y * u_clipRot.x);\n    if (u_clipKind == 1) return dot(q, q) > u_clip.x * u_clip.x;\n    return q.x < u_clip.x || q.y < u_clip.y || q.x > u_clip.z || q.y > u_clip.w;\n}\n\nin vec2 v_p; in float v_d; in float v_u; in float v_hw; in vec4 v_color;\nvoid main() {\n    if (outside(v_p)) discard;\n    float dpx = length(vec2(v_u, v_d)) * u_px, hwpx = v_hw * u_px;     // (v_u: the round ends)\n    float a = clamp(max(hwpx, 0.5) - dpx + 0.5, 0.0, 1.0) * min(1.0, hwpx * 2.0);\n    if (a <= 0.0) discard;\n    o = vec4(v_color.rgb * v_color.a, v_color.a) * a;\n}";
	var COMPOSITE_VS = `#version 300 es
precision highp float;
in vec2 a_corner;
out vec2 v_uv;
void main() { v_uv = a_corner * 0.5 + 0.5; gl_Position = vec4(a_corner, 0.0, 1.0); }`;
	var COMPOSITE_FS = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_tex; uniform float u_opacity;
out vec4 o;
void main() { o = texture(u_tex, v_uv) * u_opacity; }`;
	var DISK_VS = VS_HEAD + `
in vec2 a_corner;
in vec2 a_c; in float a_r; in vec4 a_fill; in vec4 a_stroke; in float a_sw;
out vec2 v_p; out vec2 v_c; out float v_r; out vec4 v_fill; out vec4 v_stroke; out float v_sw;
void main() {
    float e = a_r + a_sw * 0.5 + 1.5 / u_px;
    vec2 p = a_c + a_corner * e;
    v_p = p; v_c = a_c; v_r = a_r; v_fill = a_fill; v_stroke = a_stroke; v_sw = a_sw;
    gl_Position = vec4((u_m * vec3(p, 1.0)).xy, 0.0, 1.0);
}`;
	var DISK_FS = "#version 300 es\nprecision highp float;\nuniform float u_px;\nout vec4 o;\n\nuniform int u_clipKind;    // 0 none, 1 circle (u_clip.x = r), 2 rect (u_clip = x0, y0, x1, y1)\nuniform vec4 u_clip;\nuniform vec2 u_clipRot;    // the clip shape's rotation (cos, sin)\nbool outside(vec2 p) {\n    if (u_clipKind == 0) return false;\n    vec2 q = vec2(p.x * u_clipRot.x + p.y * u_clipRot.y, -p.x * u_clipRot.y + p.y * u_clipRot.x);\n    if (u_clipKind == 1) return dot(q, q) > u_clip.x * u_clip.x;\n    return q.x < u_clip.x || q.y < u_clip.y || q.x > u_clip.z || q.y > u_clip.w;\n}\n\nin vec2 v_p; in vec2 v_c; in float v_r; in vec4 v_fill; in vec4 v_stroke; in float v_sw;\nvoid main() {\n    if (outside(v_p)) discard;\n    float d = length(v_p - v_c) * u_px, r = v_r * u_px, sw = v_sw * u_px;\n    float fa = clamp(r - d + 0.5, 0.0, 1.0) * v_fill.a;\n    float sa = sw > 0.0 ? clamp(max(sw * 0.5, 0.5) - abs(d - r) + 0.5, 0.0, 1.0) * min(1.0, sw) * v_stroke.a : 0.0;\n    vec4 f = vec4(v_fill.rgb * fa, fa), s = vec4(v_stroke.rgb * sa, sa);\n    o = s + f * (1.0 - sa);\n    if (o.a <= 0.0) discard;\n}";
	var POLY_VS = VS_HEAD + `
in vec2 a_p; in vec4 a_color;
out vec2 v_p; out vec4 v_color;
void main() { v_p = a_p; v_color = a_color; gl_Position = vec4((u_m * vec3(a_p, 1.0)).xy, 0.0, 1.0); }`;
	var POLY_FS = "#version 300 es\nprecision highp float;\nuniform float u_px;\nout vec4 o;\n\nuniform int u_clipKind;    // 0 none, 1 circle (u_clip.x = r), 2 rect (u_clip = x0, y0, x1, y1)\nuniform vec4 u_clip;\nuniform vec2 u_clipRot;    // the clip shape's rotation (cos, sin)\nbool outside(vec2 p) {\n    if (u_clipKind == 0) return false;\n    vec2 q = vec2(p.x * u_clipRot.x + p.y * u_clipRot.y, -p.x * u_clipRot.y + p.y * u_clipRot.x);\n    if (u_clipKind == 1) return dot(q, q) > u_clip.x * u_clip.x;\n    return q.x < u_clip.x || q.y < u_clip.y || q.x > u_clip.z || q.y > u_clip.w;\n}\n\nin vec2 v_p; in vec4 v_color;\nvoid main() { if (outside(v_p)) discard; o = vec4(v_color.rgb * v_color.a, v_color.a); }";
	var GRAD_VS = VS_HEAD + `
in vec2 a_corner;
uniform vec3 u_disk;       // center x, y, radius
out vec2 v_p;
void main() { v_p = u_disk.xy + a_corner * (u_disk.z + 1.5 / u_px); gl_Position = vec4((u_m * vec3(v_p, 1.0)).xy, 0.0, 1.0); }`;
	var GRAD_FS = "#version 300 es\nprecision highp float;\nuniform float u_px;\nout vec4 o;\n\nuniform int u_clipKind;    // 0 none, 1 circle (u_clip.x = r), 2 rect (u_clip = x0, y0, x1, y1)\nuniform vec4 u_clip;\nuniform vec2 u_clipRot;    // the clip shape's rotation (cos, sin)\nbool outside(vec2 p) {\n    if (u_clipKind == 0) return false;\n    vec2 q = vec2(p.x * u_clipRot.x + p.y * u_clipRot.y, -p.x * u_clipRot.y + p.y * u_clipRot.x);\n    if (u_clipKind == 1) return dot(q, q) > u_clip.x * u_clip.x;\n    return q.x < u_clip.x || q.y < u_clip.y || q.x > u_clip.z || q.y > u_clip.w;\n}\n\nin vec2 v_p;\nuniform vec3 u_disk;\nuniform int u_n; uniform float u_off[6]; uniform vec4 u_col[6];\nvoid main() {\n    float d = length(v_p - u_disk.xy), t = d / u_disk.z;\n    vec4 c = u_col[0];\n    for (int i = 1; i < 6; i++) { if (i >= u_n) break; if (t > u_off[i - 1]) c = mix(u_col[i - 1], u_col[i], clamp((t - u_off[i - 1]) / max(u_off[i] - u_off[i - 1], 1e-6), 0.0, 1.0)); }\n    float a = clamp((u_disk.z - d) * u_px + 0.5, 0.0, 1.0) * c.a;\n    if (a <= 0.0) discard;\n    o = vec4(c.rgb * a, a);\n}";
	var SPRITE_VS = VS_HEAD + `
in vec2 a_corner;
in vec4 a_rect;            // x, y, w, h (view units)
out vec2 v_uv; out vec2 v_p;
void main() {
    vec2 uv = a_corner * 0.5 + 0.5;
    v_uv = uv; v_p = a_rect.xy + uv * a_rect.zw;
    gl_Position = vec4((u_m * vec3(v_p, 1.0)).xy, 0.0, 1.0);
}`;
	var SPRITE_FS = "#version 300 es\nprecision highp float;\nuniform float u_px;\nout vec4 o;\n\nuniform int u_clipKind;    // 0 none, 1 circle (u_clip.x = r), 2 rect (u_clip = x0, y0, x1, y1)\nuniform vec4 u_clip;\nuniform vec2 u_clipRot;    // the clip shape's rotation (cos, sin)\nbool outside(vec2 p) {\n    if (u_clipKind == 0) return false;\n    vec2 q = vec2(p.x * u_clipRot.x + p.y * u_clipRot.y, -p.x * u_clipRot.y + p.y * u_clipRot.x);\n    if (u_clipKind == 1) return dot(q, q) > u_clip.x * u_clip.x;\n    return q.x < u_clip.x || q.y < u_clip.y || q.x > u_clip.z || q.y > u_clip.w;\n}\n\nin vec2 v_uv; in vec2 v_p;\nuniform sampler2D u_tex;\nvoid main() { if (outside(v_p)) discard; o = texture(u_tex, v_uv); if (o.a <= 0.0) discard; }";
	/** What a layer draws into, in view units (GLBatch.px: view units per css pixel). */
	var GLBatch = class {
		constructor() {
			this.polys = [];
			this.segs = [];
			this.curves = [];
			this.disks = [];
			this.grads = [];
			this.sprites = /* @__PURE__ */ new Map();
			this.unitPerPx = 1;
		}
		clear() {
			this.polys.length = 0;
			this.segs.length = 0;
			this.curves.length = 0;
			this.disks.length = 0;
			this.grads.length = 0;
			this.sprites.clear();
		}
		/** Nothing to draw (a group with an opacity then needs no texture: layerstack.ts). */
		get empty() {
			return !this.polys.length && !this.segs.length && !this.curves.length && !this.disks.length && !this.grads.length && !this.sprites.size;
		}
		/** A convex polygon (x0, y0, x1, y1, …). */
		polygon(pts, c) {
			if (!c || pts.length < 6) return;
			const n = pts.length / 2;
			for (let i = 1; i < n - 1; i++) this.polys.push(pts[0], pts[1], c[0], c[1], c[2], c[3], pts[2 * i], pts[2 * i + 1], c[0], c[1], c[2], c[3], pts[2 * i + 2], pts[2 * i + 3], c[0], c[1], c[2], c[3]);
		}
		/** A polyline (x0, y0, x1, y1, …) of this width (px: in css pixels, else view units). */
		polyline(pts, width, px, c, closed = false) {
			if (!c || !(width > 0) || pts.length < 4) return;
			const hw = (px ? width * this.unitPerPx : width) / 2;
			const n = pts.length / 2;
			for (let i = 0; i < n - 1; i++) this.segs.push(pts[2 * i], pts[2 * i + 1], pts[2 * i + 2], pts[2 * i + 3], hw, c[0], c[1], c[2], c[3]);
			if (closed) this.segs.push(pts[2 * n - 2], pts[2 * n - 1], pts[0], pts[1], hw, c[0], c[1], c[2], c[3]);
		}
		/**
		* A curve (path-points.ts Curve: a line, a quadratic, a circular arc) of this width
		* (px: in css pixels, else view units): one instance, the strip computed in the vertex
		* shader with a point every ~6 px of its length (1 to CURVE_SEGMENTS).
		*/
		curve(k, width, px, c) {
			if (!c || !(width > 0)) return;
			const hw = (px ? width * this.unitPerPx : width) / 2;
			const n = k[6] === 0 && k[4] === (k[0] + k[2]) / 2 && k[5] === (k[1] + k[3]) / 2 ? 1 : Math.max(1, Math.min(16, Math.round(curveLength(k) / this.unitPerPx / 6)));
			this.curves.push(k[0], k[1], k[2], k[3], k[4], k[5], k[6], n, hw, c[0], c[1], c[2], c[3]);
		}
		/** A disk with radius r (view units) and a stroke (width sw, px: in css pixels). */
		disk(x, y, r, fill, stroke, sw, px = false) {
			if (!(r > 0) || !fill && !stroke) return;
			const f = fill || [
				0,
				0,
				0,
				0
			], s = stroke || [
				0,
				0,
				0,
				0
			];
			this.disks.push(x, y, r, f[0], f[1], f[2], f[3], s[0], s[1], s[2], s[3], stroke ? px ? sw * this.unitPerPx : sw : 0);
		}
		/** A disk filled with a radial gradient (stops: offset 0..1 of the radius). */
		gradientDisk(x, y, r, stops) {
			if (r > 0 && stops.length) this.grads.push({
				x,
				y,
				r,
				stops: stops.slice(0, 6)
			});
		}
		/** An image at x, y (top left) with w, h (view units). */
		sprite(href, x, y, w, h) {
			if (!href || !(w > 0) || !(h > 0)) return;
			let list = this.sprites.get(href);
			if (!list) this.sprites.set(href, list = []);
			list.push(x, y, w, h);
		}
	};
	/** One canvas, one context: the frame's layers drawn in order. */
	var WebGLRenderer = class WebGLRenderer {
		/** null when WebGL2 is not available (the caller uses the svg layers then). */
		static create(container, before) {
			const canvas = document.createElement("canvas");
			const gl = canvas.getContext("webgl2", {
				premultipliedAlpha: true,
				antialias: false,
				alpha: true,
				preserveDrawingBuffer: false
			});
			if (!gl) return null;
			return new WebGLRenderer(container, before, canvas, gl);
		}
		constructor(container, before, canvas, gl) {
			this.styles = new StyleResolver();
			this.batch = new GLBatch();
			this.progs = {};
			this.vaos = {};
			this.m = /* @__PURE__ */ new Float32Array(9);
			this.px = 1;
			this.textures = /* @__PURE__ */ new Map();
			this.sized = false;
			this.groupOpacity = null;
			this.fbo = null;
			this.fboTex = null;
			this.fboSize = [0, 0];
			this.resize = null;
			this.onNeedsFrame = () => {};
			this.canvas = canvas;
			this.gl = gl;
			canvas.className = "hypertree-webgl";
			Object.assign(canvas.style, {
				position: "absolute",
				left: "0",
				top: "0",
				width: "100%",
				height: "100%",
				pointerEvents: "none"
			});
			container.insertBefore(canvas, before);
			const svg = before;
			if (svg.style && !svg.style.position && getComputedStyle(svg).position === "static") svg.style.position = "relative";
			if (typeof ResizeObserver !== "undefined") {
				this.resize = new ResizeObserver(() => {
					this.sized = false;
					this.onNeedsFrame();
				});
				this.resize.observe(canvas);
			}
			this.progs.seg = this.program(SEGMENT_VS, SEGMENT_FS);
			this.progs.disk = this.program(DISK_VS, DISK_FS);
			this.progs.poly = this.program(POLY_VS, POLY_FS);
			this.progs.grad = this.program(GRAD_VS, GRAD_FS);
			this.progs.sprite = this.program(SPRITE_VS, SPRITE_FS);
			this.progs.curve = this.program(CURVE_VS, CURVE_FS);
			this.progs.gdisk = this.program(GPU_DISK_VS, DISK_FS);
			this.progs.composite = this.program(COMPOSITE_VS, COMPOSITE_FS);
			this.corner = gl.createBuffer();
			gl.bindBuffer(gl.ARRAY_BUFFER, this.corner);
			gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
				-1,
				-1,
				1,
				-1,
				-1,
				1,
				1,
				1
			]), gl.STATIC_DRAW);
			this.buf = gl.createBuffer();
			gl.enable(gl.BLEND);
			gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
			new MutationObserver(() => {
				setTimeout(() => {
					this.styles.clear();
					this.onNeedsFrame();
				}, 60);
			}).observe(document.head, {
				childList: true,
				subtree: true,
				attributes: true,
				attributeFilter: [
					"href",
					"disabled",
					"media"
				]
			});
		}
		destroy() {
			if (this.resize) this.resize.disconnect();
			const lose = this.gl.getExtension("WEBGL_lose_context");
			if (lose) lose.loseContext();
			this.canvas.remove();
		}
		program(vs, fs) {
			const gl = this.gl;
			const sh = (type, src) => {
				const s = gl.createShader(type);
				gl.shaderSource(s, src);
				gl.compileShader(s);
				if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error("d3-hypertree webgl: " + gl.getShaderInfoLog(s));
				return s;
			};
			const p = gl.createProgram();
			gl.attachShader(p, sh(gl.VERTEX_SHADER, vs));
			gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
			gl.linkProgram(p);
			if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error("d3-hypertree webgl: " + gl.getProgramInfoLog(p));
			const u = {}, a = {};
			for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
				const n = gl.getActiveUniform(p, i).name.replace(/\[0\]$/, "");
				u[n] = gl.getUniformLocation(p, n);
			}
			for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES); i++) {
				const n = gl.getActiveAttrib(p, i).name;
				a[n] = gl.getAttribLocation(p, n);
			}
			return {
				p,
				u,
				a
			};
		}
		/**
		* A frame starts: the canvas sized to its element, the matrix from the plane's
		* coordinates (group: an element in the plane, e.g. a layer's group) to the canvas,
		* cleared. Returns false when there is nothing to draw on (no size).
		*/
		begin(group) {
			const gl = this.gl, c = this.canvas;
			const dpr = window.devicePixelRatio || 1;
			if (!this.sized) {
				const w = Math.max(1, Math.round(c.clientWidth * dpr)), h = Math.max(1, Math.round(c.clientHeight * dpr));
				if (c.width !== w || c.height !== h) {
					c.width = w;
					c.height = h;
				}
				this.sized = true;
				const ctm = group.getScreenCTM(), r = c.getBoundingClientRect();
				if (!ctm || !r.width || !r.height) {
					this.sized = false;
					return false;
				}
				const W = r.width, H = r.height;
				const a = ctm.a, b = ctm.b, cc = ctm.c, d = ctm.d, e = ctm.e - r.left, f = ctm.f - r.top;
				this.m.set([
					2 * a / W,
					-2 * b / H,
					0,
					2 * cc / W,
					-2 * d / H,
					0,
					2 * e / W - 1,
					1 - 2 * f / H,
					1
				]);
				const unitPx = Math.sqrt(Math.abs(a * d - b * cc));
				this.px = unitPx * dpr;
				this.batch.unitPerPx = 1 / unitPx;
			}
			gl.viewport(0, 0, c.width, c.height);
			gl.clearColor(0, 0, 0, 0);
			gl.clear(gl.COLOR_BUFFER_BIT);
			return true;
		}
		/**
		* A group with an opacity below 1 (StyleResolver.groupOpacity) starts: what is drawn
		* until endGroup goes into a texture of the canvas's size, which endGroup lays over the
		* canvas once with the opacity, as svg composites a group with CSS opacity. Overlapping
		* elements in it (the round ends of a path's links at a node) do not add up then: drawn
		* one by one with .3 each they made darker spots (2026-12-01). Opacity 1, or a group
		* already open: drawn directly (false).
		*/
		beginGroup(opacity) {
			if (!(opacity < 1) || this.groupOpacity !== null) return false;
			const gl = this.gl, w = this.canvas.width, h = this.canvas.height;
			if (!this.fbo || this.fboSize[0] !== w || this.fboSize[1] !== h) {
				if (!this.fbo) {
					this.fbo = gl.createFramebuffer();
					this.fboTex = gl.createTexture();
				}
				gl.bindTexture(gl.TEXTURE_2D, this.fboTex);
				gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
				for (const [p, v] of [
					[gl.TEXTURE_MIN_FILTER, gl.NEAREST],
					[gl.TEXTURE_MAG_FILTER, gl.NEAREST],
					[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
					[gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]
				]) gl.texParameteri(gl.TEXTURE_2D, p, v);
				gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
				gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.fboTex, 0);
				this.fboSize = [w, h];
			}
			gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
			gl.viewport(0, 0, w, h);
			gl.clearColor(0, 0, 0, 0);
			gl.clear(gl.COLOR_BUFFER_BIT);
			this.groupOpacity = opacity;
			return true;
		}
		/** The group of beginGroup laid over the canvas with its opacity. */
		endGroup() {
			if (this.groupOpacity === null) return;
			const gl = this.gl, p = this.progs.composite, o = this.groupOpacity;
			this.groupOpacity = null;
			gl.bindFramebuffer(gl.FRAMEBUFFER, null);
			gl.viewport(0, 0, this.canvas.width, this.canvas.height);
			gl.useProgram(p.p);
			gl.activeTexture(gl.TEXTURE0);
			gl.bindTexture(gl.TEXTURE_2D, this.fboTex);
			gl.uniform1i(p.u.u_tex, 0);
			gl.uniform1f(p.u.u_opacity, o);
			gl.bindVertexArray(this.vao("composite", p, () => this.cornerAttr(p, 0)));
			gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
			gl.bindVertexArray(null);
		}
		/** The batch drawn (a layer's) and emptied; clip: the plane's clip shape for it. */
		flush(clip) {
			const gl = this.gl, b = this.batch;
			if (b.polys.length) this.draw("poly", b.polys, 6, clip, (p) => {
				this.attr(p, "a_p", 2, 24, 0, 0);
				this.attr(p, "a_color", 4, 24, 8, 0);
			}, () => gl.drawArrays(gl.TRIANGLES, 0, b.polys.length / 6));
			if (b.segs.length) this.draw("seg", b.segs, 9, clip, (p) => {
				this.cornerAttr(p);
				this.attr(p, "a_p0", 2, 36, 0, 1);
				this.attr(p, "a_p1", 2, 36, 8, 1);
				this.attr(p, "a_hw", 1, 36, 16, 1);
				this.attr(p, "a_color", 4, 36, 20, 1);
			}, () => gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, b.segs.length / 9));
			if (b.curves.length) this.draw("curve", b.curves, 13, clip, (p) => this.curveAttrs(p, this.buf), () => {
				this.identityMap(this.progs.curve);
				gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 38, b.curves.length / 13);
			});
			if (b.disks.length) this.draw("disk", b.disks, 12, clip, (p) => {
				this.cornerAttr(p);
				this.attr(p, "a_c", 2, 48, 0, 1);
				this.attr(p, "a_r", 1, 48, 8, 1);
				this.attr(p, "a_fill", 4, 48, 12, 1);
				this.attr(p, "a_stroke", 4, 48, 28, 1);
				this.attr(p, "a_sw", 1, 48, 44, 1);
			}, () => gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, b.disks.length / 12));
			for (const g of b.grads) {
				const p = this.use("grad", clip);
				gl.uniform3f(p.u.u_disk, g.x, g.y, g.r);
				gl.uniform1i(p.u.u_n, g.stops.length);
				gl.uniform1fv(p.u.u_off, new Float32Array([
					...g.stops.map((s) => s.offset),
					0,
					0,
					0,
					0,
					0,
					0
				].slice(0, 6)));
				gl.uniform4fv(p.u.u_col, new Float32Array([...g.stops.flatMap((s) => s.color || [
					0,
					0,
					0,
					0
				]), ...new Array(24).fill(0)].slice(0, 24)));
				gl.bindVertexArray(this.vao("grad", p, () => this.cornerAttr(p, 0)));
				gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
			}
			for (const [href, rects] of b.sprites) {
				const t = this.texture(href);
				if (!t) continue;
				gl.activeTexture(gl.TEXTURE0);
				gl.bindTexture(gl.TEXTURE_2D, t);
				this.draw("sprite", rects, 4, clip, (p) => {
					this.cornerAttr(p);
					this.attr(p, "a_rect", 4, 16, 0, 1);
				}, () => gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, rects.length / 4));
			}
			b.clear();
		}
		/** A vertex array for static instance data: the corner quad and attrs ([name, floats, byte offset]) of buf. */
		instanceVao(p, buf, attrs, stride) {
			const gl = this.gl, v = gl.createVertexArray();
			gl.bindVertexArray(v);
			this.cornerAttr(p);
			gl.bindBuffer(gl.ARRAY_BUFFER, buf);
			for (const [name, size, offset] of attrs) {
				const loc = p.a[name];
				if (loc === void 0 || loc < 0) continue;
				gl.enableVertexAttribArray(loc);
				gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride, offset);
				gl.vertexAttribDivisor(loc, 1);
			}
			gl.bindVertexArray(null);
			return v;
		}
		/** The curve program's instance attributes in buf (CURVE_STRIDE floats per curve). */
		curveAttrs(p, buf) {
			const gl = this.gl, s = 52;
			for (const [name, size, offset] of [
				[
					"a_a",
					2,
					0
				],
				[
					"a_b",
					2,
					8
				],
				[
					"a_c",
					2,
					16
				],
				[
					"a_sweep",
					1,
					24
				],
				[
					"a_n",
					1,
					28
				],
				[
					"a_hw",
					1,
					32
				],
				[
					"a_color",
					4,
					36
				]
			]) {
				const loc = p.a[name];
				if (loc === void 0 || loc < 0) continue;
				gl.bindBuffer(gl.ARRAY_BUFFER, buf);
				gl.enableVertexAttribArray(loc);
				gl.vertexAttribPointer(loc, size, gl.FLOAT, false, s, offset);
				gl.vertexAttribDivisor(loc, 1);
			}
		}
		identityMap(p) {
			const gl = this.gl;
			gl.uniform2f(p.u.u_ma, 1, 0);
			gl.uniform2f(p.u.u_mb, 0, 0);
			gl.uniform2f(p.u.u_mc, 0, 0);
			gl.uniform2f(p.u.u_md, 1, 0);
			gl.uniform1i(p.u.u_proj, 0);
			gl.uniform2f(p.u.u_rot, 1, 0);
			gl.uniform1f(p.u.u_scale0, 1);
			gl.uniform1i(p.u.u_sizes, 0);
		}
		/** A program in use with the frame's matrix, pixel scale and a clip shape. */
		useProgram(name, clip) {
			return this.use(name, clip);
		}
		use(name, clip) {
			const gl = this.gl, p = this.progs[name];
			gl.useProgram(p.p);
			gl.uniformMatrix3fv(p.u.u_m, false, this.m);
			gl.uniform1f(p.u.u_px, this.px);
			gl.uniform1i(p.u.u_clipKind, clip ? clip.kind : 0);
			if (clip) {
				gl.uniform4f(p.u.u_clip, ...clip.shape);
				gl.uniform2f(p.u.u_clipRot, clip.cos, clip.sin);
			} else gl.uniform2f(p.u.u_clipRot, 1, 0);
			if (p.u.u_tex) gl.uniform1i(p.u.u_tex, 0);
			return p;
		}
		draw(name, data, stride, clip, attrs, call) {
			const gl = this.gl, p = this.use(name, clip);
			gl.bindVertexArray(this.vao(name, p, () => attrs(p)));
			gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
			gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STREAM_DRAW);
			call();
			gl.bindVertexArray(null);
		}
		vao(name, p, setup) {
			let v = this.vaos[name];
			if (v) return v;
			const gl = this.gl;
			v = this.vaos[name] = gl.createVertexArray();
			gl.bindVertexArray(v);
			setup();
			return v;
		}
		cornerAttr(p, divisor = 0) {
			const gl = this.gl, loc = p.a.a_corner;
			if (loc === void 0 || loc < 0) return;
			gl.bindBuffer(gl.ARRAY_BUFFER, this.corner);
			gl.enableVertexAttribArray(loc);
			gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
			gl.vertexAttribDivisor(loc, divisor);
		}
		attr(p, name, size, stride, offset, divisor) {
			const gl = this.gl, loc = p.a[name];
			if (loc === void 0 || loc < 0) return;
			gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
			gl.enableVertexAttribArray(loc);
			gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride, offset);
			gl.vertexAttribDivisor(loc, divisor);
		}
		/** How many images (emojis as sprites) are still loading: not drawn yet (e.g. for a test before a screenshot). */
		get pendingImages() {
			let n = 0;
			for (const t of this.textures.values()) if (!t.ready) n++;
			return n;
		}
		/**
		* Makes the textures of these images now (Hypertree api.prepareImages: behind a loading
		* screen, while the tree is hidden), so the first frames that show them neither decode
		* nor upload. onProgress(0..1); resolved when all are there (a failed image counts as
		* done).
		*/
		preload(hrefs, onProgress) {
			const todo = hrefs.filter((h) => !this.textures.has(h));
			if (!todo.length) {
				if (onProgress) onProgress(1);
				return Promise.resolve();
			}
			let done = 0;
			return Promise.all(todo.map((h) => this.load(h).then(() => {
				done++;
				if (onProgress) onProgress(done / todo.length);
			}))).then(() => {});
		}
		texture(href) {
			const t = this.textures.get(href);
			if (t) return t.ready ? t.tex : null;
			this.load(href).then(() => this.onNeedsFrame());
			return null;
		}
		load(href) {
			const t = {
				tex: null,
				ready: false
			};
			this.textures.set(href, t);
			return new Promise((ok) => {
				const img = new Image();
				img.onerror = () => {
					t.ready = true;
					ok();
				};
				img.onload = () => {
					const gl = this.gl, tex = gl.createTexture();
					gl.bindTexture(gl.TEXTURE_2D, tex);
					gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
					gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
					gl.generateMipmap(gl.TEXTURE_2D);
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
					t.tex = tex;
					t.ready = true;
					ok();
				};
				img.src = href;
			});
		}
	};
	/**
	* The clip shape of the plane (the svg's clipPath: a circle, or a rect, maybe rotated by
	* a transform), in view units.
	*/
	function clipShapeOf(svg, id) {
		const shape = svg.querySelector(`[id="${id}"] > circle, [id="${id}"] > rect`);
		if (!shape) return null;
		const rot = +(((shape.getAttribute("transform") || "").match(/rotate\(\s*(-?[\d.e+-]+)/) || [])[1] || 0) * Math.PI / 180;
		const cos = Math.cos(rot), sin = Math.sin(rot);
		const n = (a) => +(shape.getAttribute(a) || 0);
		if (shape.tagName === "circle") return {
			kind: 1,
			shape: [
				n("r"),
				0,
				0,
				0
			],
			cos,
			sin
		};
		return {
			kind: 2,
			shape: [
				n("x"),
				n("y"),
				n("x") + n("width"),
				n("y") + n("height")
			],
			cos,
			sin
		};
	}
	var LayerStack = class {
		constructor(args) {
			this.gl = null;
			this.glLayers = [];
			this.gpuTree = null;
			this.update = {
				parent: () => this.updateLayers(),
				data: () => this.frame("data"),
				pathes: () => this.frame("style")
			};
			this.args = args;
			this.mainSvgGroup = this.args.parent.append("g");
			this.updateLayers();
		}
		context() {
			const ud = this.args.unitdisk;
			return {
				parent: this.mainSvgGroup,
				layerstack: this,
				unitdisk: ud,
				hypertree: ud.view.hypertree,
				model: ud.args.model,
				cache: ud.cache,
				projection: ud.args.projection
			};
		}
		/**
		* A layer from a spec: the type's defaults, the spec's options, the model's
		* layerOptions[name]. A string is the name of a default layer (its spec).
		*/
		createLayer(spec, layerOptions) {
			const ctx = this.context();
			if (typeof spec === "string") {
				const name = spec;
				spec = defaultLayers().find((s) => s.name === name);
				if (!spec) {
					console.warn(`d3-hypertree: no default layer ${name}`);
					return;
				}
			}
			if (typeof spec === "function") {
				const layer = spec(ctx, this.args.unitdisk);
				const options = layerOptions[layer.name];
				if (options && options.removed) return void 0;
				if (options) mergeInto(layer.args, options);
				return layer;
			}
			const name = spec.name || spec.type;
			const type = layerTypes[spec.type];
			if (!type) {
				console.warn(`d3-hypertree: unknown layer type ${spec.type} (layer ${name})`);
				return;
			}
			const options = layerOptions[name];
			if (spec.removed || options && options.removed) return void 0;
			const args = mergeInto({}, type.defaults(ctx));
			if (spec.data !== void 0) args.data = spec.data;
			mergeInto(args, spec.options);
			mergeInto(args, options);
			return type.create(ctx, name, args);
		}
		updateLayers() {
			this.layers = {};
			const model = this.args.unitdisk.args.model;
			const layerOptions = model.layers.options || {};
			for (const spec of model.layers.stack) {
				const layer = this.createLayer(spec, layerOptions);
				if (layer) this.layers[layer.name] = layer;
			}
			this.mainSvgGroup.selectAll("*").remove();
			this.planes = {};
			for (const plane of planes) {
				const g = this.mainSvgGroup.append("g").attr("class", `plane plane-${plane}`);
				if (compositing.mode === "planes" && compositedPlanes.includes(plane)) g.style("will-change", "transform");
				this.planes[plane] = g;
			}
			for (var l in this.layers) {
				const layer = this.layers[l];
				layer.view.parent = this.planes[planeOf(layer)];
				layer.update.parent();
			}
			this.setupGL();
			this.showTree(!this.args.unitdisk.view.hypertree.treeHidden);
		}
		/**
		* view.renderer 'webgl': one canvas under the svg, the layers that can draw themselves
		* there (ILayer.drawGL) drawn by it, the others stay in the svg above. Without WebGL2
		* the svg draws everything (a warning).
		*/
		setupGL() {
			const ud = this.args.unitdisk, svg = ud.view.parent, container = svg && svg.parentElement;
			const old = container && container.querySelector(":scope > canvas.hypertree-webgl");
			if (old) {
				const r = old.__renderer;
				if (r) r.destroy();
				else old.remove();
			}
			this.gl = null;
			this.glLayers = [];
			this.gpuTree = null;
			if (ud.args.model.view.renderer !== "webgl" || !container) return;
			const gl = WebGLRenderer.create(container, svg);
			if (!gl) {
				console.warn("d3-hypertree: no WebGL2, view.renderer webgl falls back to svg");
				return;
			}
			gl.canvas.__renderer = gl;
			gl.onNeedsFrame = () => ud.view.hypertree.frames.request("style");
			this.gl = gl;
			this.glLayers = Object.values(this.layers).filter((l) => typeof l.drawGL === "function" && (!l.canDrawGL || l.canDrawGL()));
		}
		drawGL(reason, timings, names) {
			const gl = this.gl, ud = this.args.unitdisk, ht = ud.view.hypertree;
			if (!gl.begin(this.mainSvgGroup.node())) return;
			const svg = ud.view.parent;
			const clip = clipShapeOf(svg, "circle-clip" + ud.args.model.view.clipRadius);
			const group = (g, draw) => {
				const o = g ? gl.styles.groupOpacity(g) : 1;
				if (!(o < 1)) {
					draw();
					return;
				}
				gl.flush(clip);
				draw();
				composite(o, clip);
			};
			const composite = (o, c) => {
				const own = o < 1 && !gl.batch.empty && gl.beginGroup(o);
				gl.flush(c);
				if (own) gl.endGroup();
			};
			const ctx = {
				batch: gl.batch,
				styles: gl.styles,
				svg,
				reason,
				gpu: null,
				group
			};
			const proj = ud.args.model.view.webgl.nodes === "all" && ht.data ? gpuProjection(ud.args.projection) : null;
			if (proj) {
				const s = ud.args.transformation.state;
				if (!this.gpuTree) this.gpuTree = new GPUTree(gl);
				this.gpuTree.prepare(ht.data, s.λ, s.P, s.θ, (λ) => ht.layout.place(ht.data, λ), reason === "data");
				ctx.gpu = {
					tree: this.gpuTree,
					root: ht.data,
					P: s.P,
					θ: s.θ,
					proj,
					clip
				};
			}
			const animating = ht.isAnimationRunning(), treeHidden = ht.treeHidden;
			for (const layer of this.glLayers) {
				if (layer.args.invisible || animating && layer.args.hideOnDrag) continue;
				if (treeHidden && planeOf(layer) !== "disk") continue;
				const t0 = performance.now();
				const g = layer.d3updatePattern && layer.d3updatePattern.group;
				const clipped = layer.drawGL(ctx);
				composite(g ? gl.styles.groupOpacity(g) : 1, clipped ? clip : null);
				timings.push(performance.now() - t0);
				names.push(layer.name);
			}
		}
		/**
		* The tree shown or hidden, the disk always shown: every plane but the disk's (the
		* content and the overlay with the mouse capture: a hidden tree is not dragged).
		* Hypertree api.startAfter: nothing of the tree until the application says so.
		*/
		showTree(on) {
			for (const plane of planes) if (plane !== "disk" && this.planes[plane]) this.planes[plane].style("visibility", on ? null : "hidden");
			if (this.gl) this.args.unitdisk.view.hypertree.frames.request("style");
		}
		/**
		* Draws the frame: every layer that needs the reason ('data': the visible set may
		* have changed, 'transform': positions changed, 'style': the hover and selection
		* state changed). A layer declares its needs (default: data and transform).
		*/
		frame(reason) {
			const timings = [], names = [];
			const gl = this.gl ? new Set(this.glLayers) : null;
			for (var l in this.layers) {
				const layer = this.layers[l];
				if (gl && gl.has(layer)) continue;
				if (!(layer.needs || ["data", "transform"]).includes(reason)) continue;
				const t0 = performance.now();
				if (reason === "style") layer.update.style();
				else layer.update.data();
				timings.push(performance.now() - t0);
				names.push(layer.name);
			}
			if (gl) this.drawGL(reason, timings, names);
			this.d3meta = {
				Δ: timings,
				names
			};
		}
	};
	var PoincareProjection = class {
		constructor() {
			this.kind = "poincare";
			this.followsSize = false;
		}
		project(nodes) {
			return nodes;
		}
		toDisk(view) {
			return view;
		}
		toView(disk) {
			return disk;
		}
		geodesic(a, b, curvature) {
			const arc = diskArc(a, b, curvature);
			return arc ? arcPath(a, b, arc.c, arc.r) : line(a, b);
		}
		circle(center, r) {
			return {
				cx: center.re,
				cy: center.im,
				r
			};
		}
		outward(view) {
			const r = Math.hypot(view.re, view.im);
			return r > 1e-9 ? {
				re: view.re / r,
				im: view.im / r
			} : {
				re: 0,
				im: -1
			};
		}
		rim(view) {
			return Math.hypot(view.re, view.im);
		}
		viewBox(width, height, diskSize) {
			return {
				viewBox: "0 0 1000 1000",
				transform: `translate(500,500) scale(${500 * diskSize})`
			};
		}
		clip(clipPath, clipRadius) {
			clipPath.append("circle").attr("r", clipRadius);
		}
		voronoiExtent() {
			return [[-2, -2], [2, 2]];
		}
		background() {
			return {
				elementType: "circle",
				className: "background-circle",
				create: (s) => s.attr("r", 1).attr("fill", "url(#exampleGradient)")
			};
		}
		overviewClamp(P) {
			return P;
		}
	};
	var CayleyProjection = class {
		constructor(rootWedge) {
			this.kind = "cayley";
			this.followsSize = true;
			this.g = infinityOf(rootWedge);
		}
		project(nodes) {
			return mapToView(nodes, this.g);
		}
		toDisk(view) {
			return viewToDisk(view, this.g);
		}
		toView(disk) {
			return toView(disk, this.g);
		}
		geodesic(a, b, curvature) {
			if (curvature === 0) return line(a, b);
			if (curvature !== 1) return quadThrough(a, b, this.toView(diskArcMiddle(this.toDisk(a), this.toDisk(b), curvature)));
			const x1 = a.re, y1 = a.im - -1, x2 = b.re, y2 = b.im - -1;
			if (Math.abs(x1 - x2) < 1e-9 * (1 + Math.abs(x1))) return line(a, b);
			const c = (x1 * x1 + y1 * y1 - x2 * x2 - y2 * y2) / (2 * (x1 - x2));
			const r = Math.hypot(x1 - c, y1);
			return `M ${x1} ${a.im} A ${r} ${r}, 0, 0, ${x1 < x2 ? 0 : 1}, ${x2} ${b.im}`;
		}
		circle(center, r) {
			return r > 0 && Math.hypot(center.re, center.im) + r < 1 ? circleToView(center, r, this.g) : null;
		}
		outward(view) {
			return {
				re: 0,
				im: -1
			};
		}
		rim(view) {
			return Math.max(0, -view.im);
		}
		viewBox(width, height, diskSize) {
			const aspect = width > 0 && height > 0 ? width / height : 1.6;
			const w = Math.round(1e3 * aspect);
			return {
				viewBox: `0 0 ${w} 1000`,
				transform: `translate(${w / 2},500) scale(480)`
			};
		}
		clip(clipPath, clipRadius) {
			clipPath.append("rect").attr("x", -20).attr("y", -1).attr("width", 40).attr("height", 3);
		}
		voronoiExtent() {
			return [[-20, -1], [20, 2]];
		}
		background() {
			return {
				elementType: "g",
				className: "background-halfplane",
				create: (s) => s.each(function() {
					halfPlaneGrid(this);
				})
			};
		}
		overviewClamp(P) {
			const r = Math.hypot(P.re, P.im), max = .85 / 2.85;
			return r > max ? {
				re: P.re * max / r,
				im: P.im * max / r
			} : P;
		}
	};
	function halfPlaneGrid(g) {
		const NS = "http://www.w3.org/2000/svg";
		const add = (tag, attrs, text) => {
			const e = document.createElementNS(NS, tag);
			for (const k in attrs) e.setAttribute(k, String(attrs[k]));
			if (text !== void 0) e.textContent = text;
			g.appendChild(e);
			return e;
		};
		const top = -1, bottom = 2, X = 20, line = "rgba(128,128,128,.22)", axis = "rgba(128,128,128,.55)";
		const ink = "rgba(128,128,128,.85)", font = {
			"font-size": .028,
			"font-family": "sans-serif"
		};
		const num = (v) => v === 0 ? "0" : (v < 0 ? "−" : "") + Math.abs(v);
		add("rect", {
			x: -20,
			y: top,
			width: 40,
			height: 3,
			fill: "rgba(128,128,128,.07)",
			"class": "background-halfplane-area"
		});
		for (let x = -20; x <= X; x += .5) add("line", {
			x1: x,
			y1: top,
			x2: x,
			y2: bottom,
			stroke: x === 0 ? axis : line,
			"stroke-width": x % 1 ? .0015 : .0025,
			"class": "halfplane-grid"
		});
		for (let h = 0; h <= 3; h += .5) add("line", {
			x1: -20,
			y1: top + h,
			x2: X,
			y2: top + h,
			stroke: h === 0 ? axis : line,
			"stroke-width": h === 0 ? .004 : h % 1 ? .0015 : .0025,
			"class": "halfplane-grid"
		});
		for (let x = -20; x <= X; x++) if (Math.abs(x) > 1) add("text", _objectSpread2$1(_objectSpread2$1({
			x: x + .01,
			y: -.965,
			fill: ink
		}, font), {}, { "class": "halfplane-grid-label" }), num(x));
		for (let h = 2; h <= 3; h++) add("text", _objectSpread2$1(_objectSpread2$1({
			x: .01,
			y: top + h - .01,
			fill: ink
		}, font), {}, { "class": "halfplane-grid-label" }), `${num(-h)}i`);
		for (const [x, h, label] of [
			[
				0,
				0,
				"(0,0)"
			],
			[
				0,
				1,
				"(0,−1)  disk center"
			],
			[
				1,
				0,
				"(1,0)"
			],
			[
				-1,
				0,
				"(−1,0)"
			]
		]) {
			add("circle", {
				cx: x,
				cy: top + h,
				r: .006,
				fill: ink,
				"class": "halfplane-grid-point"
			});
			add("text", _objectSpread2$1(_objectSpread2$1({
				x: x + .012,
				y: top + h + (h === 0 ? .035 : -.012),
				fill: ink
			}, font), {}, {
				"font-weight": "bold",
				"class": "halfplane-grid-label"
			}), label);
		}
	}
	var cmul = (a, b) => ({
		re: a.re * b.re - a.im * b.im,
		im: a.re * b.im + a.im * b.re
	});
	var cdiv = (a, b) => {
		const d = b.re * b.re + b.im * b.im;
		return {
			re: (a.re * b.re + a.im * b.im) / d,
			im: (a.im * b.re - a.re * b.im) / d
		};
	};
	var cabs = (a) => Math.hypot(a.re, a.im);
	/** the principal square root (Re ≥ 0) */
	var csqrt$1 = (a) => {
		const r = cabs(a);
		const re = Math.sqrt(Math.max(0, (r + a.re) / 2)), im = Math.sqrt(Math.max(0, (r - a.re) / 2));
		return {
			re,
			im: a.im < 0 ? -im : im
		};
	};
	var csin = (a) => ({
		re: Math.sin(a.re) * Math.cosh(a.im),
		im: Math.cos(a.re) * Math.sinh(a.im)
	});
	var ccos = (a) => ({
		re: Math.cos(a.re) * Math.cosh(a.im),
		im: -Math.sin(a.re) * Math.sinh(a.im)
	});
	/** The complete elliptic integral of the first kind K(k), by the arithmetic-geometric mean. */
	function ellipticK(k) {
		let a = 1, b = Math.sqrt(1 - k * k);
		for (let i = 0; i < 40 && Math.abs(a - b) > 1e-15 * a; i++) {
			const m = (a + b) / 2;
			b = Math.sqrt(a * b);
			a = m;
		}
		return Math.PI / (2 * a);
	}
	/**
	* Carlson's symmetric integral RF(x, y, z) for complex arguments off the negative real
	* axis (the duplication theorem until the arguments agree, then the Taylor series).
	*/
	function carlsonRF(x, y, z) {
		for (let i = 0; i < 60; i++) {
			const mu = {
				re: (x.re + y.re + z.re) / 3,
				im: (x.im + y.im + z.im) / 3
			};
			const m = cabs(mu);
			if (Math.max(cabs({
				re: x.re - mu.re,
				im: x.im - mu.im
			}), cabs({
				re: y.re - mu.re,
				im: y.im - mu.im
			}), cabs({
				re: z.re - mu.re,
				im: z.im - mu.im
			})) <= 2e-4 * m) {
				const X = cdiv({
					re: mu.re - x.re,
					im: mu.im - x.im
				}, mu), Y = cdiv({
					re: mu.re - y.re,
					im: mu.im - y.im
				}, mu);
				const Z = {
					re: -X.re - Y.re,
					im: -X.im - Y.im
				};
				const XY = cmul(X, Y), E2 = {
					re: XY.re - Z.re * Z.re + Z.im * Z.im,
					im: XY.im - 2 * Z.re * Z.im
				};
				const E3 = cmul(XY, Z);
				const E22 = cmul(E2, E2), E23 = cmul(E2, E3);
				return cdiv({
					re: 1 - E2.re / 10 + E3.re / 14 + E22.re / 24 - 3 * E23.re / 44,
					im: -E2.im / 10 + E3.im / 14 + E22.im / 24 - 3 * E23.im / 44
				}, csqrt$1(mu));
			}
			const sx = csqrt$1(x), sy = csqrt$1(y), sz = csqrt$1(z);
			const l = {
				re: 0,
				im: 0
			};
			for (const p of [
				cmul(sx, sy),
				cmul(sy, sz),
				cmul(sz, sx)
			]) {
				l.re += p.re;
				l.im += p.im;
			}
			x = {
				re: (x.re + l.re) / 4,
				im: (x.im + l.im) / 4
			};
			y = {
				re: (y.re + l.re) / 4,
				im: (y.im + l.im) / 4
			};
			z = {
				re: (z.re + l.re) / 4,
				im: (z.im + l.im) / 4
			};
		}
		return cdiv({
			re: 1,
			im: 0
		}, csqrt$1({
			re: (x.re + y.re + z.re) / 3,
			im: (x.im + y.im + z.im) / 3
		}));
	}
	var THETA_TERMS = 8;
	/** The map of the disk onto the rectangle of an aspect ratio (width : height). */
	var RectangleMap = class {
		constructor(aspect) {
			this.aspect = aspect;
			const q = Math.exp(-Math.PI * 2 / aspect);
			let t2 = 0, t3 = 1;
			for (let n = 0; n < THETA_TERMS; n++) {
				t2 += Math.pow(q, (n + .5) * (n + .5));
				if (n > 0) t3 += Math.pow(q, n * n);
			}
			t2 *= 2;
			t3 = 1 + 2 * (t3 - 1);
			this.q = q;
			this.t2 = t2;
			this.t3 = t3;
			this.k = t2 / t3 * (t2 / t3);
			this.K = ellipticK(this.k);
			this.Kp = ellipticK(Math.sqrt(1 - this.k * this.k));
			this.a = 1 / Math.sqrt(this.k);
		}
		/** The half-plane point of a disk point: ζ = i·a·(1 + z) / (1 − z). */
		zeta(z) {
			const d = (1 - z.re) * (1 - z.re) + z.im * z.im;
			return {
				re: -2 * this.a * z.im / d,
				im: this.a * (1 - z.re * z.re - z.im * z.im) / d
			};
		}
		/** A disk point into the rectangle: x ∈ [−1, 1], y ∈ ±K'/2K (y grows toward the edge that z = 1 maps to). */
		map(z) {
			const zt = this.zeta(z);
			if (!isFinite(zt.re) || !isFinite(zt.im) || cabs(zt) > 1e8) return {
				re: 0,
				im: this.Kp / (2 * this.K)
			};
			const z2 = cmul(zt, zt), k2 = this.k * this.k;
			const w = cmul(zt, carlsonRF({
				re: 1 - z2.re,
				im: -z2.im
			}, {
				re: 1 - k2 * z2.re,
				im: -k2 * z2.im
			}, {
				re: 1,
				im: 0
			}));
			return {
				re: w.re / this.K,
				im: (w.im - this.Kp / 2) / this.K
			};
		}
		/** A rectangle point back into the disk: ζ = sn(w, k) by the theta series, z = (ζ − i·a) / (ζ + i·a). */
		unmap(v) {
			const w = {
				re: v.re * this.K,
				im: v.im * this.K + this.Kp / 2
			};
			const u = {
				re: Math.PI * w.re / (2 * this.K),
				im: Math.PI * w.im / (2 * this.K)
			};
			const q = this.q;
			const t1 = {
				re: 0,
				im: 0
			}, t4 = {
				re: 1,
				im: 0
			};
			for (let n = 0; n < THETA_TERMS; n++) {
				const s = csin({
					re: (2 * n + 1) * u.re,
					im: (2 * n + 1) * u.im
				}), f = (n % 2 ? -2 : 2) * Math.pow(q, (n + .5) * (n + .5));
				t1.re += f * s.re;
				t1.im += f * s.im;
				if (n > 0) {
					const c = ccos({
						re: 2 * n * u.re,
						im: 2 * n * u.im
					}), g = (n % 2 ? -2 : 2) * Math.pow(q, n * n);
					t4.re += g * c.re;
					t4.im += g * c.im;
				}
			}
			const zt = cdiv(t1, t4);
			zt.re *= this.t3 / this.t2;
			zt.im *= this.t3 / this.t2;
			return cdiv({
				re: zt.re,
				im: zt.im - this.a
			}, {
				re: zt.re,
				im: zt.im + this.a
			});
		}
		/** The local scale |dw/dz| / K of the map at a disk point (view units per disk unit). */
		scale(z) {
			const zt = this.zeta(z);
			const d = (1 - z.re) * (1 - z.re) + z.im * z.im;
			const z2 = cmul(zt, zt), k2 = this.k * this.k;
			const f = cmul({
				re: 1 - z2.re,
				im: -z2.im
			}, {
				re: 1 - k2 * z2.re,
				im: -k2 * z2.im
			});
			const s = 2 * this.a / d / Math.sqrt(cabs(f)) / this.K;
			return isFinite(s) ? s : 0;
		}
		/** The height of the rectangle in view units (its width is 2). */
		get height() {
			return this.Kp / this.K;
		}
	};
	var rotate = (z, g) => ({
		re: z.re * g.re - z.im * g.im,
		im: z.re * g.im + z.im * g.re
	});
	var unrotate = (z, g) => ({
		re: z.re * g.re + z.im * g.im,
		im: z.im * g.re - z.re * g.im
	});
	var SchwarzChristoffelProjection = class {
		constructor(rootWedge, aspect = 1.6) {
			this.kind = "schwarz-christoffel";
			this.followsSize = true;
			this.g = infinityOf(rootWedge);
			this.setAspect(aspect);
		}
		/** The map for an aspect ratio (width : height) of the drawn box. */
		setAspect(aspect) {
			const a = Math.max(.2, Math.min(5, aspect || 1.6));
			if (this.map && this.map.aspect === a) return;
			this.map = new RectangleMap(a);
			this.scale0 = this.map.scale({
				re: 0,
				im: 0
			});
		}
		/** The rectangle: width 2, this height (view units). */
		get height() {
			return this.map.height;
		}
		toView(disk) {
			const v = this.map.map(unrotate(disk, this.g));
			return {
				re: v.re,
				im: v.im,
				disk: {
					re: disk.re,
					im: disk.im
				}
			};
		}
		toDisk(view) {
			return rotate(this.map.unmap(view), this.g);
		}
		project(nodes) {
			for (const n of nodes) {
				const z = {
					re: n.cache.re,
					im: n.cache.im
				};
				const zr = unrotate(z, this.g);
				const v = this.map.map(zr);
				n.cacheDisk = z;
				n.outOfView = false;
				n.cache = {
					re: v.re,
					im: v.im,
					disk: z
				};
				n.cachep = CktoCp(n.cache);
				n.distScale = n.distScale * this.scale0;
				n.dampedDistScale = n.distScale * (.5 / n.distScale + .5);
				n.strCache = `${n.cache.re} ${n.cache.im}`;
				n.transformStrCache = ` translate(${n.strCache})`;
				n.scaleStrText = ` scale(${n.dampedDistScale})`;
			}
			return nodes;
		}
		diskOf(v) {
			return v.disk || this.toDisk(v);
		}
		geodesic(a, b, curvature) {
			if (curvature === 0) return line(a, b);
			return quadThrough(a, b, this.toView(diskArcMiddle(this.diskOf(a), this.diskOf(b), curvature)));
		}
		circle(center, r) {
			if (!(r > 0) || r > .5) return null;
			const v = this.toView(center);
			return {
				cx: v.re,
				cy: v.im,
				r: r * this.map.scale(unrotate(center, this.g))
			};
		}
		outward(view) {
			const r = Math.hypot(view.re, view.im);
			return r > 1e-9 ? {
				re: view.re / r,
				im: view.im / r
			} : {
				re: 0,
				im: -1
			};
		}
		rim(view) {
			if (view.disk) return Math.hypot(view.disk.re, view.disk.im);
			return Math.min(1, Math.max(Math.abs(view.re), Math.abs(view.im) * 2 / this.height));
		}
		viewBox(width, height, diskSize) {
			const aspect = width > 0 && height > 0 ? width / height : 1.6;
			this.setAspect(aspect);
			const w = Math.round(1e3 * aspect);
			return {
				viewBox: `0 0 ${w} 1000`,
				transform: `translate(${w / 2},500) scale(${500 * aspect * (diskSize || 1)})`
			};
		}
		clip(clipPath, clipRadius) {
			clipPath.append("rect").attr("x", -1.01).attr("y", -3).attr("width", 2.02).attr("height", 6);
		}
		voronoiExtent() {
			return [[-2, -3], [2, 3]];
		}
		background() {
			return {
				elementType: "rect",
				className: "background-rectangle",
				create: (s) => s.attr("x", -1).attr("y", -3).attr("width", 2).attr("height", 6).attr("fill", "rgba(128,128,128,.07)")
			};
		}
		overviewClamp(P) {
			return P;
		}
	};
	var EPS = 1e-9;
	var GlatzhoferProjection = class {
		constructor(rootWedge, aspect = 1.6) {
			this.kind = "glatzhofer";
			this.followsSize = true;
			this.g = infinityOf(rootWedge);
			this.setAspect(aspect);
		}
		setAspect(aspect) {
			this.A = Math.max(.2, Math.min(5, aspect || 1.6));
		}
		/** The rectangle: height 2 (y ∈ ±1), this width (x ∈ ±A). */
		get width() {
			return 2 * this.A;
		}
		get aspect() {
			return this.A;
		}
		halfPlane(z) {
			const w = toHalfPlane(z, this.g);
			if (!isFinite(w.im) || w.im > 0xe8d4a51000) return {
				re: 0,
				im: 0xe8d4a51000
			};
			if (!isFinite(w.re)) w.re = 0;
			return w;
		}
		compress(w) {
			const A = this.A, s = 1 + w.im;
			const X = A / 2 * Math.tanh(2 * w.re / (A * s * s)), Y = w.im / s;
			return {
				re: 2 * X,
				im: 2 * Y - 1
			};
		}
		/** The local scale of the view per disk unit, 1 at the center (√det of the map times the Cayley scale). */
		scale(z, w) {
			const s = 1 + w.im, u = 2 * w.re / (this.A * s * s);
			return 2 * viewScale(z, this.g) / (Math.cosh(u) * s * s);
		}
		toView(disk) {
			const v = this.compress(this.halfPlane(disk));
			return {
				re: v.re,
				im: v.im,
				disk: {
					re: disk.re,
					im: disk.im
				}
			};
		}
		toDisk(view) {
			const A = this.A;
			const Y = Math.min(.999999999, Math.max(EPS, (view.im + 1) / 2));
			const y = Y / (1 - Y), s = 1 + y;
			const t = Math.max(-.999999999, Math.min(.999999999, view.re / A));
			return viewToDisk({
				re: A * s * s / 2 * Math.atanh(t),
				im: y - 1
			}, this.g);
		}
		project(nodes) {
			for (const n of nodes) {
				const z = {
					re: n.cache.re,
					im: n.cache.im
				};
				const w = this.halfPlane(z), v = this.compress(w);
				n.cacheDisk = z;
				n.outOfView = false;
				n.cache = {
					re: v.re,
					im: v.im,
					disk: z
				};
				n.cachep = CktoCp(n.cache);
				n.distScale = Math.min(n.distScale * this.scale(z, w), 1);
				n.dampedDistScale = n.distScale * (.5 / n.distScale + .5);
				n.strCache = `${n.cache.re} ${n.cache.im}`;
				n.transformStrCache = ` translate(${n.strCache})`;
				n.scaleStrText = ` scale(${n.dampedDistScale})`;
			}
			return nodes;
		}
		diskOf(v) {
			return v.disk || this.toDisk(v);
		}
		geodesic(a, b, curvature) {
			if (curvature === 0) return line(a, b);
			return quadThrough(a, b, this.toView(diskArcMiddle(this.diskOf(a), this.diskOf(b), curvature)));
		}
		circle(center, r) {
			if (!(r > 0) || r > .5) return null;
			const v = this.toView(center);
			return {
				cx: v.re,
				cy: v.im,
				r: r * this.scale(center, this.halfPlane(center))
			};
		}
		outward(view) {
			return {
				re: 0,
				im: -1
			};
		}
		rim(view) {
			if (view.disk) return Math.hypot(view.disk.re, view.disk.im);
			return Math.min(1, Math.max(Math.abs(view.re) / this.A, Math.abs(view.im)));
		}
		viewBox(width, height, diskSize) {
			const aspect = width > 0 && height > 0 ? width / height : 1.6;
			this.setAspect(aspect);
			const w = Math.round(1e3 * aspect);
			return {
				viewBox: `0 0 ${w} 1000`,
				transform: `translate(${w / 2},500) scale(${500 * (diskSize || 1)})`
			};
		}
		clip(clipPath, clipRadius) {
			clipPath.append("rect").attr("x", -6).attr("y", -1.01).attr("width", 12).attr("height", 2.02);
		}
		voronoiExtent() {
			return [[-6, -1.5], [6, 1.5]];
		}
		background() {
			return {
				elementType: "rect",
				className: "background-rectangle",
				create: (s) => s.attr("x", -6).attr("y", -1).attr("width", 12).attr("height", 2).attr("fill", "rgba(128,128,128,.07)")
			};
		}
		overviewClamp(P) {
			return P;
		}
	};
	var S$1 = 2 / Math.PI;
	var MIN_R = 1e-12;
	var MAX_R$1 = 0xe8d4a51000;
	var BandProjection = class {
		constructor(rootWedge) {
			this.kind = "band";
			this.growth = "right";
			this.followsSize = true;
			this.A = 1.6;
			this.g = infinityOf(rootWedge);
			this.scale0 = this.scaleOf({
				re: 0,
				im: 0
			});
		}
		/** The strip: height 2 (y ∈ ±1); this much of its length is drawn (x ∈ ±aspect). */
		get aspect() {
			return this.A;
		}
		halfPlane(z) {
			const w = toHalfPlane(z, this.g);
			if (!isFinite(w.re) || !isFinite(w.im)) return {
				re: 0,
				im: MAX_R$1
			};
			return w;
		}
		band(w) {
			const r = Math.min(MAX_R$1, Math.max(MIN_R, Math.hypot(w.re, w.im)));
			const φ = Math.atan2(w.im, w.re);
			return {
				re: -S$1 * Math.log(r),
				im: -S$1 * (φ - Math.PI / 2)
			};
		}
		/** The local scale of the view per disk unit: the log's 1/|w| times the Cayley scale. */
		scaleOf(z) {
			const w = this.halfPlane(z);
			return S$1 * viewScale(z, this.g) / Math.max(MIN_R, Math.hypot(w.re, w.im));
		}
		toView(disk) {
			const v = this.band(this.halfPlane(disk));
			return {
				re: v.re,
				im: v.im,
				disk: {
					re: disk.re,
					im: disk.im
				}
			};
		}
		toDisk(view) {
			const r = Math.exp(-view.re / S$1);
			const φ = Math.min(Math.PI - 1e-9, Math.max(1e-9, Math.PI / 2 - view.im / S$1));
			const w = {
				re: r * Math.cos(φ),
				im: r * Math.sin(φ)
			};
			return viewToDisk({
				re: w.re,
				im: w.im - 1
			}, this.g);
		}
		project(nodes) {
			for (const n of nodes) {
				const z = {
					re: n.cache.re,
					im: n.cache.im
				};
				const v = this.band(this.halfPlane(z));
				n.cacheDisk = z;
				n.outOfView = Math.abs(v.re) > this.A + 1;
				n.cache = {
					re: v.re,
					im: v.im,
					disk: z
				};
				n.cachep = CktoCp(n.cache);
				n.distScale = Math.min(n.distScale * this.scaleOf(z) / this.scale0, 1);
				n.dampedDistScale = n.distScale * (.5 / n.distScale + .5);
				n.strCache = `${n.cache.re} ${n.cache.im}`;
				n.transformStrCache = ` translate(${n.strCache})`;
				n.scaleStrText = ` scale(${n.dampedDistScale})`;
			}
			return nodes;
		}
		diskOf(v) {
			return v.disk || this.toDisk(v);
		}
		geodesic(a, b, curvature) {
			if (curvature === 0) return line(a, b);
			return quadThrough(a, b, this.toView(diskArcMiddle(this.diskOf(a), this.diskOf(b), curvature)));
		}
		circle(center, r) {
			if (!(r > 0) || r > .5) return null;
			const v = this.toView(center);
			return {
				cx: v.re,
				cy: v.im,
				r: r * this.scaleOf(center)
			};
		}
		outward(view) {
			return {
				re: 0,
				im: view.im < 0 ? -1 : 1
			};
		}
		rim(view) {
			if (view.disk) return Math.hypot(view.disk.re, view.disk.im);
			return Math.min(1, Math.abs(view.im));
		}
		viewBox(width, height, diskSize) {
			const aspect = width > 0 && height > 0 ? width / height : 1.6;
			this.A = Math.max(.2, Math.min(5, aspect));
			const w = Math.round(1e3 * aspect);
			return {
				viewBox: `0 0 ${w} 1000`,
				transform: `translate(${w / 2},500) scale(${500 * (diskSize || 1)})`
			};
		}
		clip(clipPath, clipRadius) {
			clipPath.append("rect").attr("x", -20).attr("y", -1.01).attr("width", 40).attr("height", 2.02);
		}
		voronoiExtent() {
			return [[-20, -1.5], [20, 1.5]];
		}
		background() {
			return {
				elementType: "rect",
				className: "background-band",
				create: (s) => s.attr("x", -20).attr("y", -1).attr("width", 40).attr("height", 2).attr("fill", "rgba(128,128,128,.07)")
			};
		}
		overviewClamp(P) {
			return P;
		}
	};
	var S = 2 / Math.PI;
	var C0 = Math.log(1 + Math.SQRT2);
	var HALF_BAND_END = S * C0;
	var MAX_RE = 30;
	var csqrt = (z) => {
		const r = Math.hypot(z.re, z.im), re = Math.sqrt(Math.max(0, (r + z.re) / 2)), im = Math.sqrt(Math.max(0, (r - z.re) / 2));
		return {
			re,
			im: z.im < 0 ? -im : im
		};
	};
	/** arccosh w for Im w > 0: Re ≥ 0, 0 < Im < π. */
	function acosh(w) {
		const s = csqrt({
			re: w.re * w.re - w.im * w.im - 1,
			im: 2 * w.re * w.im
		});
		let a = {
			re: w.re + s.re,
			im: w.im + s.im
		};
		if (Math.hypot(a.re, a.im) < 1) a = {
			re: w.re - s.re,
			im: w.im - s.im
		};
		return {
			re: Math.min(MAX_RE, Math.log(Math.hypot(a.re, a.im))),
			im: Math.atan2(a.im, a.re)
		};
	}
	var HalfBandProjection = class {
		constructor(rootWedge) {
			this.kind = "half-band";
			this.growth = "right";
			this.followsSize = true;
			this.A = 1.6;
			this.g = infinityOf(rootWedge);
			this.scale0 = this.scaleOf({
				re: 0,
				im: 0
			});
		}
		/** The aspect ratio of the drawn box: it shows x from end − 2·aspect to the closed end. */
		get aspect() {
			return this.A;
		}
		/** The view x of the closed rim end. */
		get end() {
			return HALF_BAND_END;
		}
		/** The view x of the left edge of the drawn box. */
		get left() {
			return HALF_BAND_END - 2 * this.A;
		}
		halfPlane(z) {
			const w = toHalfPlane(z, this.g);
			if (!isFinite(w.re) || !isFinite(w.im)) return {
				re: 0,
				im: 0xe8d4a51000
			};
			return w;
		}
		strip(w) {
			const ξ = acosh(w);
			return {
				re: -S * (ξ.re - C0),
				im: -S * (ξ.im - Math.PI / 2)
			};
		}
		/** The local scale of the view per disk unit: |dξ/dw| = 1/|√(w² − 1)| times the Cayley scale. */
		scaleOf(z) {
			const w = this.halfPlane(z);
			const d = Math.hypot(w.re * w.re - w.im * w.im - 1, 2 * w.re * w.im);
			return S * viewScale(z, this.g) / Math.max(1e-12, Math.sqrt(d));
		}
		toView(disk) {
			const v = this.strip(this.halfPlane(disk));
			return {
				re: v.re,
				im: v.im,
				disk: {
					re: disk.re,
					im: disk.im
				}
			};
		}
		toDisk(view) {
			const x = Math.max(0, -view.re / S + C0), y = Math.min(Math.PI - 1e-9, Math.max(1e-9, Math.PI / 2 - view.im / S));
			const w = {
				re: Math.cosh(x) * Math.cos(y),
				im: Math.sinh(x) * Math.sin(y)
			};
			return viewToDisk({
				re: w.re,
				im: Math.max(1e-12, w.im) - 1
			}, this.g);
		}
		project(nodes) {
			for (const n of nodes) {
				const z = {
					re: n.cache.re,
					im: n.cache.im
				};
				const v = this.strip(this.halfPlane(z));
				n.cacheDisk = z;
				n.outOfView = v.re < this.left - 1;
				n.cache = {
					re: v.re,
					im: v.im,
					disk: z
				};
				n.cachep = CktoCp(n.cache);
				n.distScale = Math.min(n.distScale * this.scaleOf(z) / this.scale0, 1);
				n.dampedDistScale = n.distScale * (.5 / n.distScale + .5);
				n.strCache = `${n.cache.re} ${n.cache.im}`;
				n.transformStrCache = ` translate(${n.strCache})`;
				n.scaleStrText = ` scale(${n.dampedDistScale})`;
			}
			return nodes;
		}
		diskOf(v) {
			return v.disk || this.toDisk(v);
		}
		geodesic(a, b, curvature) {
			if (curvature === 0) return line(a, b);
			return quadThrough(a, b, this.toView(diskArcMiddle(this.diskOf(a), this.diskOf(b), curvature)));
		}
		circle(center, r) {
			if (!(r > 0) || r > .5) return null;
			const v = this.toView(center);
			return {
				cx: v.re,
				cy: v.im,
				r: r * this.scaleOf(center)
			};
		}
		outward(view) {
			return HALF_BAND_END - view.re < 1 - Math.abs(view.im) ? {
				re: 1,
				im: 0
			} : {
				re: 0,
				im: view.im < 0 ? -1 : 1
			};
		}
		rim(view) {
			if (view.disk) return Math.hypot(view.disk.re, view.disk.im);
			return Math.min(1, Math.max(Math.abs(view.im), 1 - (HALF_BAND_END - view.re)));
		}
		viewBox(width, height, diskSize) {
			const aspect = width > 0 && height > 0 ? width / height : 1.6;
			this.A = Math.max(.2, Math.min(5, aspect));
			const w = Math.round(1e3 * aspect), k = 500 * (diskSize || 1);
			return {
				viewBox: `0 0 ${w} 1000`,
				transform: `translate(${w - k * HALF_BAND_END - (1e3 - 2 * k) / 2},500) scale(${k})`
			};
		}
		clip(clipPath, clipRadius) {
			clipPath.append("rect").attr("x", -20).attr("y", -1.01).attr("width", 20 + HALF_BAND_END + .01).attr("height", 2.02);
		}
		voronoiExtent() {
			return [[-20, -1.5], [HALF_BAND_END + .5, 1.5]];
		}
		background() {
			return {
				elementType: "rect",
				className: "background-band",
				create: (s) => s.attr("x", -20).attr("y", -1).attr("width", 20 + HALF_BAND_END).attr("height", 2).attr("fill", "rgba(128,128,128,.07)")
			};
		}
		overviewClamp(P) {
			return P;
		}
	};
	var MappedProjection = class {
		constructor(rootWedge) {
			this.followsSize = false;
			this.A = 1;
			this.g = infinityOf(rootWedge);
		}
		/** Whether a view position is in the picture (else the node gets outOfView). */
		inView(v) {
			return true;
		}
		get aspect() {
			return this.A;
		}
		toView(disk) {
			const v = this.map(disk);
			return {
				re: v.re,
				im: v.im,
				disk: {
					re: disk.re,
					im: disk.im
				}
			};
		}
		toDisk(view) {
			return this.unmap(view);
		}
		project(nodes) {
			const s0 = this.scaleAt({
				re: 0,
				im: 0
			});
			for (const n of nodes) {
				const z = {
					re: n.cache.re,
					im: n.cache.im
				};
				const v = this.map(z);
				n.cacheDisk = z;
				n.outOfView = !this.inView(v);
				n.cache = {
					re: v.re,
					im: v.im,
					disk: z
				};
				n.cachep = CktoCp(n.cache);
				const s = this.scaleAt(z);
				n.distScale = Math.max(1e-6, Math.min(n.distScale * (isFinite(s) ? s : 0) / s0, 1));
				n.dampedDistScale = n.distScale * (.5 / n.distScale + .5);
				n.strCache = `${n.cache.re} ${n.cache.im}`;
				n.transformStrCache = ` translate(${n.strCache})`;
				n.scaleStrText = ` scale(${n.dampedDistScale})`;
			}
			return nodes;
		}
		diskOf(v) {
			return v.disk || this.unmap(v);
		}
		geodesic(a, b, curvature) {
			if (curvature === 0) return line(a, b);
			return quadThrough(a, b, this.map(diskArcMiddle(this.diskOf(a), this.diskOf(b), curvature)));
		}
		circle(center, r) {
			if (!(r > 0) || r > .5) return null;
			const v = this.map(center), s = this.scaleAt(center);
			return isFinite(v.re) && isFinite(s) ? {
				cx: v.re,
				cy: v.im,
				r: r * s
			} : null;
		}
		outward(view) {
			const r = Math.hypot(view.re, view.im);
			return r > 1e-9 ? {
				re: view.re / r,
				im: view.im / r
			} : {
				re: 0,
				im: -1
			};
		}
		rim(view) {
			if (view.disk) return Math.hypot(view.disk.re, view.disk.im);
			return Math.min(1, Math.hypot(view.re, view.im));
		}
		viewBox(width, height, diskSize) {
			return {
				viewBox: "0 0 1000 1000",
				transform: `translate(500,500) scale(${500 * diskSize})`
			};
		}
		clip(clipPath, clipRadius) {
			clipPath.append("circle").attr("r", clipRadius);
		}
		voronoiExtent() {
			return [[-2, -2], [2, 2]];
		}
		background() {
			return {
				elementType: "circle",
				className: "background-circle",
				create: (s) => s.attr("r", 1).attr("fill", "url(#exampleGradient)")
			};
		}
		overviewClamp(P) {
			return P;
		}
	};
	/** The box of a wide projection: y ∈ ±1 fills the height, x ∈ ±aspect the width. */
	function wideViewBox(self, width, height, diskSize) {
		const aspect = width > 0 && height > 0 ? width / height : 1.6;
		self.A = Math.max(.2, Math.min(5, aspect));
		const w = Math.round(1e3 * aspect);
		return {
			viewBox: `0 0 ${w} 1000`,
			transform: `translate(${w / 2},500) scale(${500 * (diskSize || 1)})`
		};
	}
	var MAX_R = 1 - 1e-12;
	var RADIAL = {
		"klein": {
			f: (r) => 2 * r / (1 + r * r),
			inv: (f) => f < 1e-12 ? f / 2 : (1 - Math.sqrt(Math.max(0, 1 - f * f))) / f,
			df: (r) => 2 * (1 - r * r) / ((1 + r * r) * (1 + r * r)),
			f0: 2
		},
		"equal-area": {
			f: (r) => 2 * r / Math.sqrt(1 + 3 * r * r),
			inv: (f) => Math.sqrt(f * f / Math.max(1e-12, 4 - 3 * f * f)),
			df: (r) => 2 / Math.pow(1 + 3 * r * r, 1.5),
			f0: 2
		},
		"equidistant": {
			f: (r) => Math.tanh(Math.atanh(Math.min(r, MAX_R)) / 2),
			inv: (f) => Math.tanh(2 * Math.atanh(Math.min(f, MAX_R))),
			df: (r) => {
				const f = Math.tanh(Math.atanh(Math.min(r, MAX_R)) / 2);
				return (1 - f * f) / (2 * (1 - r * r));
			},
			f0: .5
		},
		"gans": {
			f: (r) => 2 * r / (1 - r * r) / 4,
			inv: (f) => {
				const F = 4 * f;
				return F < 1e-12 ? F / 2 : (Math.sqrt(1 + F * F) - 1) / F;
			},
			df: (r) => 2 * (1 + r * r) / ((1 - r * r) * (1 - r * r)) / 4,
			f0: .5
		}
	};
	var RadialProjection = class extends MappedProjection {
		constructor(kind, rootWedge) {
			super(rootWedge);
			this.kind = kind;
			this.R = RADIAL[kind];
		}
		map(z) {
			const r = Math.min(Math.hypot(z.re, z.im), MAX_R);
			if (r < 1e-15) return {
				re: z.re * this.R.f0,
				im: z.im * this.R.f0
			};
			const k = this.R.f(r) / r;
			return {
				re: z.re * k,
				im: z.im * k
			};
		}
		unmap(v) {
			const f = Math.hypot(v.re, v.im);
			if (f < 1e-15) return {
				re: v.re / this.R.f0,
				im: v.im / this.R.f0
			};
			const k = Math.min(this.R.inv(f), MAX_R) / f;
			return {
				re: v.re * k,
				im: v.im * k
			};
		}
		scaleAt(z) {
			const r = Math.min(Math.hypot(z.re, z.im), MAX_R);
			if (r < 1e-9) return this.R.f0;
			return Math.sqrt(this.R.df(r) * this.R.f(r) / r);
		}
		inView(v) {
			return this.kind !== "gans" || Math.max(Math.abs(v.re), Math.abs(v.im)) < 1.3;
		}
		geodesic(a, b, curvature) {
			if (this.kind === "klein") return `M ${a.re} ${a.im} L ${b.re} ${b.im}`;
			return super.geodesic(a, b, curvature);
		}
		clip(clipPath, clipRadius) {
			if (this.kind === "gans") clipPath.append("rect").attr("x", -1.02).attr("y", -1.02).attr("width", 2.04).attr("height", 2.04);
			else super.clip(clipPath, clipRadius);
		}
		background() {
			if (this.kind !== "gans") return super.background();
			return {
				elementType: "rect",
				className: "background-rectangle",
				create: (s) => s.attr("x", -1).attr("y", -1).attr("width", 2).attr("height", 2).attr("fill", "rgba(128,128,128,.07)")
			};
		}
	};
	/** The disk stretched affinely to an ellipse that fills a wide box. */
	var StretchProjection = class extends MappedProjection {
		constructor(..._args) {
			super(..._args);
			this.kind = "stretch";
			this.followsSize = true;
		}
		map(z) {
			return {
				re: this.A * z.re,
				im: z.im
			};
		}
		unmap(v) {
			return {
				re: v.re / this.A,
				im: v.im
			};
		}
		scaleAt(z) {
			return Math.sqrt(this.A);
		}
		outward(view) {
			const x = view.re / this.A, r = Math.hypot(x, view.im);
			return r > 1e-9 ? {
				re: x / r,
				im: view.im / r
			} : {
				re: 0,
				im: -1
			};
		}
		viewBox(width, height, diskSize) {
			return wideViewBox(this, width, height, diskSize);
		}
		clip(clipPath, clipRadius) {
			clipPath.append("ellipse").attr("rx", 5 * clipRadius).attr("ry", clipRadius);
		}
		voronoiExtent() {
			return [[-6, -2], [6, 2]];
		}
		background() {
			return {
				elementType: "rect",
				className: "background-rectangle",
				create: (s) => s.attr("x", -6).attr("y", -1).attr("width", 12).attr("height", 2).attr("fill", "rgba(128,128,128,.07)")
			};
		}
	};
	var SQ2 = 2 * Math.SQRT2;
	function diskToSquare(u, v) {
		const a = 2 + u * u - v * v, b = 2 - u * u + v * v;
		return {
			re: .5 * Math.sqrt(Math.max(0, a + SQ2 * u)) - .5 * Math.sqrt(Math.max(0, a - SQ2 * u)),
			im: .5 * Math.sqrt(Math.max(0, b + SQ2 * v)) - .5 * Math.sqrt(Math.max(0, b - SQ2 * v))
		};
	}
	var squareToDisk = (x, y) => ({
		re: x * Math.sqrt(1 - y * y / 2),
		im: y * Math.sqrt(1 - x * x / 2)
	});
	/** The disk onto the box by the elliptic grid map (the rim on all four edges), stretched to the aspect ratio. */
	var SquircleProjection = class extends MappedProjection {
		constructor(..._args2) {
			super(..._args2);
			this.kind = "squircle";
			this.followsSize = true;
		}
		map(z) {
			const r = Math.hypot(z.re, z.im), k = r > MAX_R ? MAX_R / r : 1;
			const s = diskToSquare(z.re * k, z.im * k);
			return {
				re: this.A * s.re,
				im: s.im
			};
		}
		unmap(v) {
			return squareToDisk(Math.max(-.999999999999, Math.min(MAX_R, v.re / this.A)), Math.max(-.999999999999, Math.min(MAX_R, v.im)));
		}
		scaleAt(z) {
			const s = this.map(z), x = s.re / this.A, y = s.im;
			const px = Math.sqrt(Math.max(1e-12, 1 - y * y / 2)), py = Math.sqrt(Math.max(1e-12, 1 - x * x / 2));
			const det = Math.abs(px * py - x * y / (2 * px) * (x * y / (2 * py)));
			return Math.sqrt(this.A / Math.max(1e-12, det));
		}
		viewBox(width, height, diskSize) {
			return wideViewBox(this, width, height, diskSize);
		}
		clip(clipPath, clipRadius) {
			clipPath.append("rect").attr("x", -6).attr("y", -1.01).attr("width", 12).attr("height", 2.02);
		}
		voronoiExtent() {
			return [[-6, -1.5], [6, 1.5]];
		}
		background() {
			return {
				elementType: "rect",
				className: "background-rectangle",
				create: (s) => s.attr("x", -6).attr("y", -1).attr("width", 12).attr("height", 2).attr("fill", "rgba(128,128,128,.07)")
			};
		}
	};
	/** A conformal wedge: ζ = (−1/w)^α of the Cayley half-plane, the gap at the apex (bottom middle). */
	var SectorProjection = class extends MappedProjection {
		constructor(..._args3) {
			super(..._args3);
			this.kind = "sector";
			this.followsSize = true;
			this.alpha = 2 / 3;
			this.rot = -Math.PI / 2 - this.alpha * Math.PI / 2;
		}
		wp(z) {
			const w = toHalfPlane(z, this.g);
			if (!isFinite(w.re) || !isFinite(w.im)) return {
				re: 0,
				im: 0
			};
			const d = w.re * w.re + w.im * w.im;
			return d < 1e-300 ? {
				re: 0,
				im: 1e150
			} : {
				re: -w.re / d,
				im: w.im / d
			};
		}
		map(z) {
			const p = this.wp(z), ρ = Math.pow(Math.hypot(p.re, p.im), this.alpha), θ = this.alpha * Math.atan2(p.im, p.re) + this.rot;
			return {
				re: ρ * Math.cos(θ),
				im: ρ * Math.sin(θ) + 1
			};
		}
		unmap(v) {
			const x = v.re, y = v.im - 1, ρ = Math.hypot(x, y);
			const θ = Math.min(this.alpha * Math.PI - 1e-9, Math.max(1e-9, Math.atan2(y, x) - this.rot));
			const R = Math.pow(ρ, 1 / this.alpha), φ = θ / this.alpha;
			const p = {
				re: R * Math.cos(φ),
				im: R * Math.sin(φ)
			};
			const d = p.re * p.re + p.im * p.im;
			const w = d < 1e-300 ? {
				re: 0,
				im: 0xe8d4a51000
			} : {
				re: -p.re / d,
				im: p.im / d
			};
			return viewToDisk({
				re: w.re,
				im: w.im - 1
			}, this.g);
		}
		scaleAt(z) {
			const p = this.wp(z);
			return this.alpha * Math.pow(Math.hypot(p.re, p.im), this.alpha + 1) * viewScale(z, this.g);
		}
		inView(v) {
			return Math.abs(v.re) < this.A + .5 && v.im > -1.5;
		}
		outward(view) {
			const x = view.re, y = view.im - 1, r = Math.hypot(x, y);
			return r > 1e-9 ? {
				re: x / r,
				im: y / r
			} : {
				re: 0,
				im: -1
			};
		}
		viewBox(width, height, diskSize) {
			return wideViewBox(this, width, height, diskSize);
		}
		clip(clipPath, clipRadius) {
			clipPath.append("rect").attr("x", -6).attr("y", -1.01).attr("width", 12).attr("height", 2.02);
		}
		voronoiExtent() {
			return [[-8, -3], [8, 1.5]];
		}
		background() {
			const a = this.alpha * Math.PI / 2, L = 20;
			const d = `M 0 1 L ${-20 * Math.sin(a)} ${1 - L * Math.cos(a)} L ${L * Math.sin(a)} ${1 - L * Math.cos(a)} Z`;
			return {
				elementType: "path",
				className: "background-rectangle",
				create: (s) => s.attr("d", d).attr("fill", "rgba(128,128,128,.07)")
			};
		}
	};
	var ANGLE = {
		right: 0,
		down: Math.PI / 2,
		left: Math.PI,
		up: -Math.PI / 2
	};
	/** The rotation (radians, one of 0, ±π/2, π) that turns a view growing `from` into one growing `to`. */
	function rotationBetween(from, to) {
		let r = ANGLE[to] - ANGLE[from];
		while (r > Math.PI) r -= 2 * Math.PI;
		while (r <= -Math.PI) r += 2 * Math.PI;
		return Math.abs(r) < 1e-9 ? 0 : r;
	}
	var OrientedProjection = class {
		constructor(inner, growth) {
			this.transformAttr = () => `rotate(${Math.round(this.rotation * 180 / Math.PI)})`;
			this.inner = inner;
			this.growth = growth;
			this.rotation = rotationBetween(inner.growth || "up", growth);
			this.cos = Math.round(Math.cos(this.rotation));
			this.sin = Math.round(Math.sin(this.rotation));
			this.quarter = this.cos === 0;
		}
		get kind() {
			return this.inner.kind;
		}
		get followsSize() {
			return this.inner.followsSize;
		}
		rot(v) {
			return {
				re: v.re * this.cos - v.im * this.sin,
				im: v.re * this.sin + v.im * this.cos
			};
		}
		unrot(v) {
			return {
				re: v.re * this.cos + v.im * this.sin,
				im: -v.re * this.sin + v.im * this.cos
			};
		}
		rotPos(v) {
			const r = this.rot(v);
			if (v.disk) r.disk = v.disk;
			return r;
		}
		unrotPos(v) {
			const r = this.unrot(v);
			if (v.disk) r.disk = v.disk;
			return r;
		}
		project(nodes) {
			this.inner.project(nodes);
			for (const n of nodes) {
				if (!n.cacheDisk) n.cacheDisk = {
					re: n.cache.re,
					im: n.cache.im
				};
				n.cache = this.rotPos(n.cache);
				n.cachep = CktoCp(n.cache);
				n.strCache = `${n.cache.re} ${n.cache.im}`;
				n.transformStrCache = ` translate(${n.strCache})`;
			}
			return nodes;
		}
		toDisk(view) {
			return this.inner.toDisk(this.unrot(view));
		}
		toView(disk) {
			return this.rotPos(this.inner.toView(disk));
		}
		geodesic(a, b, curvature) {
			return rotatePath(this.inner.geodesic(this.unrotPos(a), this.unrotPos(b), curvature), this.cos, this.sin);
		}
		circle(center, r) {
			const c = this.inner.circle(center, r);
			if (!c) return c;
			const p = this.rot({
				re: c.cx,
				im: c.cy
			});
			return {
				cx: p.re,
				cy: p.im,
				r: c.r
			};
		}
		outward(view) {
			return this.rot(this.inner.outward(this.unrot(view)));
		}
		rim(view) {
			return this.inner.rim(this.unrotPos(view));
		}
		viewBox(width, height, diskSize) {
			const v = this.inner.viewBox(this.quarter ? height : width, this.quarter ? width : height, diskSize);
			const box = /^0 0 (\S+) (\S+)$/.exec(v.viewBox);
			const tr = /translate\(\s*([^,\s]+)\s*,\s*([^)\s]+)\s*\)\s*scale\(\s*([^)]+)\)/.exec(v.transform);
			if (!box || !tr) return v;
			const W = +box[1], H = +box[2], tx = +tr[1], ty = +tr[2], k = tr[3];
			const W2 = this.quarter ? H : W, H2 = this.quarter ? W : H;
			const c = this.rot({
				re: tx - W / 2,
				im: ty - H / 2
			});
			return {
				viewBox: `0 0 ${W2} ${H2}`,
				transform: `translate(${c.re + W2 / 2},${c.im + H2 / 2}) scale(${k})`
			};
		}
		clip(clipPath, clipRadius) {
			const before = new Set(clipPath.node().childNodes);
			this.inner.clip(clipPath, clipRadius);
			for (const e of clipPath.node().childNodes) if (!before.has(e) && e.setAttribute) e.setAttribute("transform", this.transformAttr());
		}
		voronoiExtent() {
			const [[x0, y0], [x1, y1]] = this.inner.voronoiExtent();
			const ps = [
				this.rot({
					re: x0,
					im: y0
				}),
				this.rot({
					re: x1,
					im: y0
				}),
				this.rot({
					re: x0,
					im: y1
				}),
				this.rot({
					re: x1,
					im: y1
				})
			];
			return [[Math.min(...ps.map((p) => p.re)), Math.min(...ps.map((p) => p.im))], [Math.max(...ps.map((p) => p.re)), Math.max(...ps.map((p) => p.im))]];
		}
		background() {
			const b = this.inner.background();
			return {
				elementType: b.elementType,
				className: b.className,
				create: (s) => {
					b.create(s);
					s.attr("transform", this.transformAttr());
				}
			};
		}
		overviewClamp(P) {
			return this.inner.overviewClamp(P);
		}
	};
	/**
	* An svg path with its coordinates rotated: absolute M, L, Q (every number pair) and A
	* (its radii, the x-axis rotation and the flags kept, its end point rotated); other
	* commands pass through unchanged.
	*/
	function rotatePath(d, cos, sin) {
		const tokens = d.match(/[MLQAZ]|-?\d*\.?\d+(?:e[-+]?\d+)?/gi);
		if (!tokens) return d;
		const out = [];
		const rot = (x, y) => `${x * cos - y * sin} ${x * sin + y * cos}`;
		let i = 0;
		while (i < tokens.length) {
			const t = tokens[i++];
			if (t === "A") {
				const n = tokens.slice(i, i + 7).map(Number);
				i += 7;
				out.push(`A ${n[0]} ${n[1]}, ${n[2]}, ${n[3]}, ${n[4]}, ${rot(n[5], n[6])}`);
			} else if (t === "M" || t === "L" || t === "Q") {
				const pairs = [];
				while (i + 1 < tokens.length + 1 && /^[-\d.]/.test(tokens[i] || "")) {
					pairs.push(rot(+tokens[i], +tokens[i + 1]));
					i += 2;
				}
				out.push(`${t} ${pairs.join(t === "Q" ? ", " : " L ")}`);
			} else out.push(t);
		}
		return out.join(" ");
	}
	var PROJECTION_NAMES = [
		"poincare",
		"cayley",
		"schwarz-christoffel",
		"glatzhofer",
		"band",
		"half-band",
		"klein",
		"equal-area",
		"equidistant",
		"gans",
		"stretch",
		"squircle",
		"sector"
	];
	registerTypedFamily("view.projection", {
		base: [],
		types: () => Object.fromEntries(PROJECTION_NAMES.map((k) => [k, {}])),
		isTypeValue: (v) => typeof v === "string" || typeof v === "object" && v !== null && "kind" in v && !("type" in v)
	});
	/**
	* The projection of view.projection: a ProjectionName or an own Projection; with
	* view.growth turned so that the tree grows in that screen direction (oriented.ts).
	*/
	function createProjection(view, rootWedge, growth) {
		const inner = baseProjection(view, rootWedge);
		return growth && rotationBetween(inner.growth || "up", growth) ? new OrientedProjection(inner, growth) : inner;
	}
	function baseProjection(view, rootWedge) {
		if (view && typeof view === "object") return view;
		switch (view) {
			case "cayley": return new CayleyProjection(rootWedge);
			case "schwarz-christoffel": return new SchwarzChristoffelProjection(rootWedge);
			case "glatzhofer": return new GlatzhoferProjection(rootWedge);
			case "band": return new BandProjection(rootWedge);
			case "half-band": return new HalfBandProjection(rootWedge);
			case "klein":
			case "equal-area":
			case "equidistant":
			case "gans": return new RadialProjection(view, rootWedge);
			case "stretch": return new StretchProjection(rootWedge);
			case "squircle": return new SquircleProjection(rootWedge);
			case "sector": return new SectorProjection(rootWedge);
		}
		return new PoincareProjection();
	}
	/**
	* The projections whose view center is the disk's center and that map the whole disk
	* bijectively: navigation.bounds.keepTreeInView applies its disk rules there (not in the
	* half-plane, whose focus is no visible point, nor in own projections).
	*/
	var KEEP_IN_VIEW_KINDS = /* @__PURE__ */ new Set([
		"poincare",
		"schwarz-christoffel",
		"glatzhofer",
		"band",
		"half-band",
		"klein",
		"equal-area",
		"equidistant",
		"gans",
		"stretch",
		"squircle",
		"sector"
	]);
	var COS_TIP = Math.cos(Math.PI / 3);
	var BISECTION_STEPS = 8;
	var CENTER_EPS = 1e-4;
	var STEM_PROBE = .02;
	/** The tree ends at n, seen from the center: a leaf (parent given, no visible child) with its parent behind it. */
	function isTip(n, parent, hasVisibleChild) {
		const r = Math.hypot(n.re, n.im);
		if (r < CENTER_EPS || !parent || hasVisibleChild) return false;
		const ax = n.re / r, ay = n.im / r;
		const dx = parent.re - n.re, dy = parent.im - n.im, d = Math.hypot(dx, dy);
		return d < 1e-9 || (dx * ax + dy * ay) / d >= COS_TIP;
	}
	/**
	* How far the view is from invalid, in disk units (≥ 0 valid): a tip's distance
	* beyond the Thales circle of center–root*; 1 for a node that is no tip.
	*/
	function viewMargin(n, parent, hasVisibleChild, root) {
		if (!isTip(n, parent, hasVisibleChild)) return 1;
		const r = Math.hypot(root.re, root.im);
		if (r < 1e-6) return 1;
		const mx = root.re / r / 2, my = root.im / r / 2;
		return Math.hypot(n.re - mx, n.im - my) - .5;
	}
	/**
	* The root rule's margin (radians, ≥ 0 valid): the angle between the direction from
	* the root to the center and the stem's direction, minus half the stem gap
	* (2π − rootWedge.angle). 1 with the root in the center.
	*/
	function rootMargin(rootPos, stemDir, wedgeAngle) {
		const r = Math.hypot(rootPos.re, rootPos.im);
		if (r < CENTER_EPS) return 1;
		const cos = (-rootPos.re * stemDir.re - rootPos.im * stemDir.im) / r;
		return Math.acos(Math.max(-1, Math.min(1, cos))) - (2 * Math.PI - wedgeAngle) / 2;
	}
	function stemDirection(ud, rootPos) {
		const o = ud.args.model.layout.rootWedge.orientation + Math.PI;
		const p = ud.args.transformation.transformPoint({
			re: STEM_PROBE * Math.cos(o),
			im: STEM_PROBE * Math.sin(o)
		});
		const dx = p.re - rootPos.re, dy = p.im - rootPos.im, d = Math.hypot(dx, dy);
		return d < 1e-9 ? null : {
			re: dx / d,
			im: dy / d
		};
	}
	function currentRootMargin(ud) {
		const root = ud.args.data;
		const stem = stemDirection(ud, diskPos(root));
		return stem ? rootMargin(diskPos(root), stem, ud.args.model.layout.rootWedge.angle) : 1;
	}
	function visible(ud) {
		const root = ud.args.data;
		const set = new Set(ud.cache.unculledNodes.filter((n) => !n.isOut));
		if (root) set.add(root);
		return {
			nodes: [...set],
			parent: (n) => n.parent && set.has(n.parent) ? n.parent : null,
			hasChild: (n) => !!n.children && n.children.some((c) => set.has(c))
		};
	}
	function nearestTo(nodes, pos) {
		let best = null, bestPos = null, d0 = Infinity;
		for (const n of nodes) {
			const p = pos(n), d = Math.hypot(p.re, p.im);
			if (d < d0) {
				d0 = d;
				best = n;
				bestPos = p;
			}
		}
		return best ? {
			n: best,
			p: bestPos
		} : null;
	}
	function currentTipMargin(ud) {
		const root = ud.args.data;
		const v = visible(ud);
		const near = nearestTo(v.nodes, diskPos);
		if (!near) return 1;
		const parent = v.parent(near.n);
		return viewMargin(near.p, parent ? diskPos(parent) : null, v.hasChild(near.n), diskPos(root));
	}
	/**
	* After an interaction set the transformation and the filter ran: corrects P if the
	* view is invalid. Returns true if P changed (the filter has to run again). force: also
	* without an interaction (after a change of the configuration: hypertree.ts applyEffects,
	* so the view is valid at once, not corrected by a jump at the next drag).
	*/
	function keepTreeInView(ud, force = false) {
		if (!ud.args.model.navigation.bounds.keepTreeInView || !KEEP_IN_VIEW_KINDS.has(ud.args.projection.kind)) return false;
		const layout = ud.view && ud.view.hypertree && ud.view.hypertree.layout;
		if (layout && !layout.spreadsInWedges) return false;
		if (!force && !ud.isDraging && !ud.isWheeling) return false;
		const root = ud.args.data;
		if (!root || !root.cache) return false;
		const rootViolated = currentRootMargin(ud) < -.01;
		if (!rootViolated && currentTipMargin(ud) >= -.001) return false;
		const v = visible(ud);
		const state = ud.args.transformation.state;
		const P0 = {
			re: state.P.re,
			im: state.P.im
		};
		const wedge = ud.args.model.layout.rootWedge.angle;
		let from, dx, dy;
		const rootNow = diskPos(root);
		if (rootViolated) {
			const stem = stemDirection(ud, rootNow);
			from = {
				re: rootNow.re,
				im: rootNow.im
			};
			dx = stem.re;
			dy = stem.im;
		} else {
			const near = nearestTo(v.nodes, diskPos);
			from = {
				re: near.p.re,
				im: near.p.im
			};
			const rr = Math.hypot(rootNow.re, rootNow.im);
			dx = -rootNow.re / rr;
			dy = -rootNow.im / rr;
		}
		const marginAt = (s) => {
			state.P.re = P0.re;
			state.P.im = P0.im;
			const to = maxR({
				re: from.re + s * dx,
				im: from.im + s * dy
			}, .95);
			const t = compose(state, shift(state, from, to));
			state.P.re = t.P.re;
			state.P.im = t.P.im;
			const positions = /* @__PURE__ */ new Map();
			const pos = (n) => {
				let p = positions.get(n);
				if (!p) positions.set(n, p = ud.args.transform(n));
				return p;
			};
			if (rootViolated) {
				const stem = stemDirection(ud, pos(root));
				return stem ? rootMargin(pos(root), stem, wedge) : 1;
			}
			const nearest = nearestTo(v.nodes, pos);
			const parent = v.parent(nearest.n);
			return viewMargin(nearest.p, parent ? pos(parent) : null, v.hasChild(nearest.n), pos(root));
		};
		let lo = 0, hi = Math.max(.01, Math.hypot(from.re, from.im) / 2), found = false;
		for (let i = 0; i < 20 && !found; i++) if (marginAt(hi) >= 0) found = true;
		else {
			lo = hi;
			hi *= 1.3;
		}
		if (!found) {
			state.P.re = P0.re;
			state.P.im = P0.im;
			return false;
		}
		for (let i = 0; i < BISECTION_STEPS; i++) {
			const m = (lo + hi) / 2;
			if (marginAt(m) >= 0) hi = m;
			else lo = m;
		}
		marginAt(hi);
		return state.P.re !== P0.re || state.P.im !== P0.im;
	}
	var UnitDisk = class {
		constructor(view, args) {
			this.api = { setTransform: (t, tn) => this.mainsvg.attr("transform", t) };
			this.update = {
				parent: () => this.updateParent(),
				cache: () => cacheUpdate(this, this.cache),
				data: () => this.frame("data"),
				layout: () => this.frame("data"),
				transformation: () => this.frame("transform"),
				pathes: () => this.frame("style")
			};
			this.view = view;
			this.args = args;
			this.cache = args.transformation.cache;
			this.update.parent();
		}
		/**
		* A frame. 'data' and 'transform': the filter selects the visible nodes (the
		* frame cache), then the layers draw them; 'style': the hover and selection state
		* changed, the filter runs (the paths are part of the visible set) and only the
		* layers that show the state draw. keepInView (default: a transform frame): the
		* view corrected when an interaction left the tree behind.
		*/
		frame(reason, keepInView = reason === "transform") {
			this.view.hypertree.frames.covered(reason);
			if (reason !== "style" || !cacheUpdateStyle(this, this.cache)) {
				cacheUpdate(this, this.cache);
				if (keepInView && keepTreeInView(this)) cacheUpdate(this, this.cache);
			}
			this.layerStack.frame(reason);
		}
		updateParent() {
			this.mainsvg = select$1(this.view.parent).append("g").attr("class", this.view.className).attr("transform", this.view.position);
			const projection = this.args.projection, clipRadius = this.args.model.view.clipRadius;
			const clip = this.mainsvg.append("clipPath").attr("id", "circle-clip" + clipRadius);
			projection.clip(clip, clipRadius);
			this.voronoiLayout = voronoiLayout((d) => d.cache.re, (d) => d.cache.im, projection.voronoiExtent());
			this.layerStack = new LayerStack({
				parent: this.mainsvg,
				unitdisk: this
			});
		}
	};
	var pathId = (pathType, n) => `btn-path-${pathType}` + (pathType === "SelectionPath" ? `-${n.mergeId}` : "");
	function addIfNotIn(arr, newE, side) {
		if (!arr) return [newE];
		if (!arr.includes(newE)) arr[side](newE);
		return arr;
	}
	/** Selects or deselects n according to interaction.selection.mode, then redraws. */
	function select$2(ht, n, selected) {
		const mode = ht.args.interaction.selection.mode;
		if (!n || mode === "none") return;
		if (selected === ht.state.selections.includes(n)) return;
		if (selected) {
			if (mode === "single") for (const s of [...ht.state.selections]) setSelected(ht, s, false);
			setSelected(ht, n, true);
			const max = ht.args.interaction.selection.max;
			while (mode === "multi" && ht.state.selections.length > max) setSelected(ht, ht.state.selections[0], false);
		} else setSelected(ht, n, false);
		ht.update.pathes();
	}
	/** The single place that changes the selection state of a node. */
	function setSelected(ht, n, selected) {
		const selections = ht.state.selections;
		if (selected === selections.includes(n)) return;
		if (selected) {
			selections.push(n);
			addPath(ht, "SelectionPath", n);
		} else {
			ht.state.selections = selections.filter((e) => e !== n);
			removePath(ht, "SelectionPath", n);
		}
		n.selected = selected;
		if (ht.args.interaction.selection.onChange) ht.args.interaction.selection.onChange(n, selected);
	}
	/** Deselects every node and redraws. */
	function clearSelection(ht) {
		for (const s of [...ht.state.selections]) setSelected(ht, s, false);
		ht.update.pathes();
	}
	/**
	* The head of a path type (one per type: an existing one is removed first; the
	* hover path has the hovered node as its head, n.hovered follows).
	*/
	function setPathHead(ht, path, n) {
		const pt = path ? path.type : "HoverPath";
		const oldPathId = pathId(pt, n);
		const oldPath = ht.state.pathes.find((e) => e.id === oldPathId);
		if (oldPath) {
			removePath(ht, pt, oldPath.head);
			if (pt === "HoverPath") oldPath.head.hovered = false;
		}
		if (n) {
			addPath(ht, pt, n);
			if (pt === "HoverPath") n.hovered = true;
		}
	}
	/** Marks the nodes whose name or label contains the query with a Query path (all others are cleared). */
	function selectQuery(ht, query) {
		const lq = query ? query.toLowerCase() : null;
		ht.data.each((n) => {
			n.pathes.partof = [];
			n.pathes.headof = void 0;
			n.pathes.labelcolor = void 0;
			n.pathes.finalcolor = void 0;
			n.pathes.isPartOfAnyQuery = false;
		});
		ht.state.pathes = [];
		ht.data.each((n) => {
			if (n.data) {
				if (n.data.name.toLowerCase().includes(lq)) addPath(ht, "Query", n);
				if (n.precalc && n.precalc.label) {
					if (n.precalc.label.toLowerCase().includes(lq)) addPath(ht, "Query", n);
				}
			}
		});
		ht.update.pathes();
	}
	function addPath(ht, pathType, n) {
		const plidx = stringhash(n.precalc.label);
		const color = {
			"HoverPath": "none",
			"Query": googlePalette(15)
		}[pathType] || googlePalette(plidx) || googlePalette(1);
		const newpath = {
			type: pathType,
			id: pathId(pathType, n),
			icon: { "HoverPath": "mouse" }[pathType] || "place",
			head: n,
			headName: n.precalc.label,
			ancestors: n.ancestors(),
			color
		};
		ht.state.pathes.push(newpath);
		n.pathes.headof = newpath;
		if (pathType !== "HoverPath") n.pathes.finalcolor = n.pathes.labelcolor = newpath.color;
		n.ancestors().forEach((pn) => {
			pn.pathes.partof = addIfNotIn(pn.pathes.partof, newpath, pathType === "HoverPath" ? "push" : "unshift");
			if (pathType !== "HoverPath") pn.pathes.finalcolor = newpath.color;
			pn.pathes[`isPartOfAny${pathType}`] = true;
		});
		return newpath;
	}
	function removePath(ht, pathType, n) {
		const id = pathId(pathType, n);
		ht.state.pathes = ht.state.pathes.filter((e) => e.id !== id);
		n.pathes.headof = void 0;
		if (pathType !== "HoverPath") n.pathes.labelcolor = void 0;
		n.ancestors().forEach((pn) => {
			pn.pathes.partof = pn.pathes.partof.filter((e) => e.id !== id);
			pn.pathes.finalcolor = pn.pathes.partof.length > 0 ? pn.pathes.partof[0].color : void 0;
			if (pn.pathes.finalcolor === "none") pn.pathes.finalcolor = void 0;
			const nodeFlagName = `isPartOfAny${pathType}`;
			pn.pathes[nodeFlagName] = pn.pathes.partof.some((e) => e.type === pathType);
		});
	}
	var Highlight = class {
		constructor(ht) {
			this.ht = ht;
			this.node = void 0;
			this.candidate = void 0;
			this.candidateAt = 0;
			this.settling = false;
			this.lent = null;
		}
		/**
		* A source offers n. inFrame: called from inside a frame (after the filter): the
		* frame's layers draw the new state, no redraw here.
		*/
		offer(n, inFrame = false) {
			if (this.ht.args.interaction.highlight.update === "settled") {
				this.candidate = n;
				this.candidateAt = performance.now();
				this.settle();
				return;
			}
			this.set(n, !inFrame);
			if (inFrame) this.requestFrame();
		}
		/** No node (the mouse left the tree): at once, also with 'settled'. */
		clear() {
			this.candidate = void 0;
			this.set(void 0);
		}
		/**
		* Highlights n: when it changes the label fallback and the callback
		* highlight.onChange, then the hover path (n.hovered). redraw: a style frame.
		*/
		set(n, redraw = true) {
			const h = this.ht.args.interaction.highlight;
			if (n !== this.node) {
				this.node = n;
				this.lendLabel(n);
				if (h.onChange) h.onChange(n);
			} else if (!n || this.ht.state.pathes.some((p) => p.type === "HoverPath" && p.head === n)) return;
			setPathHead(this.ht, void 0, n);
			if (redraw) this.ht.update.pathes();
		}
		requestFrame() {
			if (this.ht.isAnimationRunning()) return;
			this.ht.frames.request("style");
		}
		settle() {
			if (this.settling) return;
			this.settling = true;
			let busyAt = 0;
			const tick = () => {
				const now = performance.now();
				if (this.ht.isInitializing || this.ht.isAnimationRunning()) busyAt = now;
				const rest = this.ht.args.interaction.highlight.delay || 0;
				if (busyAt === now || now - Math.max(this.candidateAt, busyAt) < rest) {
					requestAnimationFrame(tick);
					return;
				}
				this.settling = false;
				this.set(this.candidate);
			};
			requestAnimationFrame(tick);
		}
		lendLabel(n) {
			if (this.lent) {
				Object.assign(this.lent.n.precalc, this.lent.saved);
				this.lent = null;
			}
			if (!n || !n.precalc || n.precalc.label || this.ht.args.interaction.highlight.labelFallback !== "ancestor") return;
			let a = n.parent;
			while (a && !(a.precalc && a.precalc.label)) a = a.parent;
			if (!a) return;
			const widths = Object.keys(a.precalc).filter((k) => k.endsWith("len") && k !== "emojislen");
			const saved = {};
			for (const k of [
				"label",
				"labelOnHover",
				...widths
			]) saved[k] = n.precalc[k];
			n.precalc.label = a.precalc.label;
			n.precalc.labelOnHover = true;
			for (const k of widths) n.precalc[k] = a.precalc[k];
			this.lent = {
				n,
				saved
			};
		}
	};
	var strength = {
		style: 1,
		transform: 2,
		data: 3
	};
	var FrameScheduler = class {
		/** draw: the frame (view/unitdisk.ts frame); keepInView: a transform was asked for */
		constructor(draw) {
			this.draw = draw;
			this.reason = null;
			this.keepInView = false;
			this.tasks = /* @__PURE__ */ new Set();
			this.scheduled = false;
			this.running = false;
		}
		/** A frame at the next animation frame, at least for this reason. */
		request(reason) {
			if (!this.reason || strength[reason] > strength[this.reason]) this.reason = reason;
			if (reason === "transform") this.keepInView = true;
			this.schedule();
		}
		/**
		* Work for the next animation frame, before its frame is drawn (it may request one).
		* The same function once per animation frame.
		*/
		beforeFrame(task) {
			this.tasks.add(task);
			this.schedule();
		}
		/** A frame is being drawn now: what was asked for before and it draws is done. */
		covered(reason) {
			if (this.reason && strength[this.reason] <= strength[reason]) {
				if (reason === "transform" || this.reason !== "transform") {
					this.reason = null;
					this.keepInView = false;
				}
			}
		}
		schedule() {
			if (this.scheduled || this.running || typeof requestAnimationFrame === "undefined") return;
			this.scheduled = true;
			requestAnimationFrame(() => this.run());
		}
		run() {
			this.scheduled = false;
			this.running = true;
			const tasks = [...this.tasks];
			this.tasks.clear();
			try {
				for (const task of tasks) task();
			} finally {
				this.running = false;
			}
			const reason = this.reason, keepInView = this.keepInView;
			this.reason = null;
			this.keepInView = false;
			if (reason) this.draw(reason, keepInView);
			if (this.tasks.size || this.reason) this.schedule();
		}
	};
	/** The label line height before the first measure (a tree without an SVG yet). */
	var CAPTION_HEIGHT_START = .04;
	function createState() {
		return {
			transformation: new HyperbolicTransformation({
				P: {
					re: 0,
					im: 0
				},
				θ: {
					re: 1,
					im: 0
				},
				λ: .1
			}),
			selections: [],
			pathes: [],
			traces: [],
			magic: 20,
			zoomBounds: null,
			captionHeight: CAPTION_HEIGHT_START
		};
	}
	/** The click actions and the defaults of their members (interaction.click.action). */
	var clickActionTypes = {
		select: {},
		goto: {},
		link: {
			field: "href",
			newWindow: false
		},
		none: {}
	};
	registerTypedFamily("interaction.click.action", {
		base: [],
		types: () => clickActionTypes,
		isTypeValue: (v) => typeof v === "string"
	});
	/** The start types and the defaults of their members (navigation.start). */
	var startTypes = {
		fit: {
			size: .97,
			position: null
		},
		overview: {},
		view: {
			P: {
				re: 0,
				im: 0
			},
			λ: .3
		}
	};
	registerTypedFamily("navigation.start", {
		base: [],
		types: () => startTypes,
		isTypeValue: (v) => typeof v === "string"
	});
	var π$1 = Math.PI;
	var isLeaf$2 = (n) => !n.children || !n.children.length;
	/**
	* The core defaults (everything but the layers; those come from the layer classes,
	* layers/index.ts). A fresh object on every call (configure changes the resolved model
	* in place). The state (the view, the selections) is ht.state (state/model-state.ts).
	*/
	var coreDefaults = () => ({
		data: { initBFS: (ht, n) => {
			n.precalc.imageHref = void 0;
			n.precalc.icon = void 0;
			n.precalc.clickable = true;
			n.precalc.cell = true;
		} },
		lang: {
			loader: (ok) => ok(),
			initBFS: (ht, n) => {
				n.precalc.label = ht.langMap && n.data ? ht.langMap[n.data.name] : void 0;
			}
		},
		layout: {
			type: "berge",
			weight: (n) => isLeaf$2(n) ? 1 : 0,
			childOrder: "data",
			rootWedge: {
				orientation: 3 * π$1 / 2,
				angle: 3 * π$1 / 2
			}
		},
		navigation: {
			transformation: { type: "hyperbolic" },
			start: { type: "fit" },
			zoom: {
				min: 1 / 40,
				max: .65,
				minFill: null
			},
			bounds: {
				keepTreeInView: true,
				pointerRadius: .9
			}
		},
		filter: {
			culling: {
				radius: .99,
				weightFilter: {
					alpha: 1.05,
					weight: (n) => isLeaf$2(n) ? 1 : n.height * n.height,
					visibleNodes: {
						min: 150,
						max: 500
					}
				}
			},
			focus: {
				extension: 1.6,
				maxRadius: .85
			},
			labels: {
				score: null,
				centerDistance: 2,
				rings: null
			},
			relatedness: null
		},
		view: {
			projection: { type: "poincare" },
			growth: null,
			diskSize: .96,
			renderer: "svg",
			webgl: { nodes: "filtered" },
			clipRadius: 1
		},
		draw: {
			node: {
				radius: (ud, d) => {
					return ud.args.model.draw.link.width(d) / (d.distScale > 1e-9 ? d.distScale : 1) * (isLeaf$2(d) ? 1.5 : .5);
				},
				scale: (d) => d.distScale
			},
			link: {
				width: (d) => .025 * d.distScale * d.precalc.weightScale,
				curvature: 1
			},
			caption: {
				font: "Roboto",
				size: "12px",
				ratio: 1.25,
				shrinkAtRim: "damped"
			},
			stem: { range: null }
		},
		layers: {
			stack: [],
			options: {}
		},
		interaction: {
			highlight: {
				node: "mousehover",
				update: "live",
				delay: 0,
				labelFallback: "none",
				onChange: (n) => {}
			},
			selection: {
				mode: "multi",
				max: 10,
				onChange: () => {}
			},
			hold: {
				duration: 500,
				onHold: null
			},
			wheelFactor: 1.175,
			animation: {
				duration: 750,
				easing: sigmoid01
			},
			click: {
				action: { type: "none" },
				onClick: (n, m) => {}
			},
			onCenterNodeChange: (n) => {}
		}
	});
	/** The effects an effect brings along (transitively): e.g. a new layout reaches elsewhere, so the zoom bounds. */
	var implies = {
		data: [],
		tree: ["layers", "start"],
		lang: [],
		layout: [
			"bounds",
			"start",
			"frame"
		],
		bounds: ["frame"],
		layers: ["frame"],
		labels: ["frame"],
		start: [],
		frame: [],
		style: [],
		none: []
	};
	/** The order the effects are applied in, the strongest first (configure returns the strongest). */
	var effectOrder = [
		"data",
		"tree",
		"lang",
		"layout",
		"layers",
		"labels",
		"bounds",
		"start",
		"frame",
		"style",
		"none"
	];
	var affects = {
		"data": "data",
		"data.initBFS": "tree",
		"data.iconmap": "tree",
		"lang": "lang",
		"layout": "layout",
		"layout.rootWedge": "tree",
		"filter": "frame",
		"filter.culling.weightFilter": "layout",
		"filter.culling.weightFilter.visibleNodes": "frame",
		"filter.culling.weightFilter.alpha": "frame",
		"filter.culling.weightFilter.weight": "layout",
		"filter.labels.score": "frame",
		"filter.labels.centerDistance": "frame",
		"filter.labels.rings": "frame",
		"filter.relatedness": "frame",
		"view": "layers",
		"layers": "layers",
		"draw": "frame",
		"draw.caption.font": "labels",
		"draw.caption.size": "none",
		"draw.caption.ratio": "none",
		"draw.link.curvature": "layers",
		"navigation": "none",
		"navigation.start": "start",
		"navigation.transformation": "layers",
		"interaction": "none",
		"navigation.bounds.pointerRadius": "layers",
		"navigation.zoom": "bounds"
	};
	/** The effect of a changed option path (e.g. 'draw.caption.font'), without what it implies. */
	function effectOf(path) {
		if (/(^|\.)inactive(\.|$)/.test(path)) return "none";
		let best = "frame", bestLen = -1;
		for (const prefix in affects) if ((path === prefix || path.startsWith(prefix + ".")) && prefix.length > bestLen) {
			best = affects[prefix];
			bestLen = prefix.length;
		}
		return best;
	}
	/** Effects with everything they imply, in the order they are applied (effectOrder). */
	function closeEffects(effects) {
		const all = /* @__PURE__ */ new Set();
		const add = (e) => {
			if (all.has(e)) return;
			all.add(e);
			for (const x of implies[e]) add(x);
		};
		effects.forEach(add);
		return effectOrder.filter((e) => all.has(e));
	}
	var nodeValues = {
		weight: (n) => n.precalc.visWeight || 1,
		depth: (n) => n.depth,
		height: (n) => n.height,
		value: (n) => n.data && typeof n.data.value === "number" ? n.data.value : NaN
	};
	var dataValues = /* @__PURE__ */ new Map();
	var dataValue = (key) => {
		if (!dataValues.has(key)) dataValues.set(key, (n) => n.data && typeof n.data[key] === "number" ? n.data[key] : NaN);
		return dataValues.get(key);
	};
	var extents = /* @__PURE__ */ new Map();
	function extentOf(value, n, scale) {
		let root = n;
		while (root.parent) root = root.parent;
		if (!extents.has(scale)) extents.set(scale, /* @__PURE__ */ new WeakMap());
		const perScale = extents.get(scale);
		let perRoot = perScale.get(value);
		if (!perRoot) perScale.set(value, perRoot = /* @__PURE__ */ new WeakMap());
		let e = perRoot.get(root);
		if (!e) {
			const ok = (v) => isFinite(v) && (scale !== "log" || v > 0);
			const [lo, hi] = extent(root.descendants(), (d) => {
				const v = value(d);
				return ok(v) ? v : void 0;
			});
			e = [lo === void 0 ? 1 : lo, hi === void 0 ? 2 : hi];
			if (e[0] === e[1]) e = [e[0], e[0] * 2 || 1];
			perRoot.set(root, e);
		}
		return e;
	}
	function unit(value, n, scale, v) {
		const domain = extentOf(value, n, scale);
		return (scale === "log" ? log() : scale === "linear" ? linear() : sqrt$1()).domain(domain).range([0, 1]).clamp(true)(scale === "log" ? Math.max(v, domain[0]) : v);
	}
	/** A color per node: the value over the tree's range (linear, sqrt or log scale) into a d3 color interpolator. */
	function colorBy(value, interpolator = viridis, opacity = 1, scale = "sqrt") {
		const cache = /* @__PURE__ */ new WeakMap();
		return (n) => {
			if (!n) return void 0;
			if (cache.has(n)) return cache.get(n);
			const v = value(n);
			let s = void 0;
			if (isFinite(v)) {
				const c = color(interpolator(unit(value, n, scale, v)));
				if (opacity < 1) c.opacity = opacity;
				s = c.formatRgb();
			}
			cache.set(n, s);
			return s;
		};
	}
	/** A size per node: the value over the tree's range (sqrt: area true to the value, or log) into [min, max]. */
	function sizeBy(value, range, scale = "sqrt") {
		const cache = /* @__PURE__ */ new WeakMap();
		return (n) => {
			if (cache.has(n)) return cache.get(n);
			const v = value(n);
			const s = isFinite(v) ? range[0] + (range[1] - range[0]) * unit(value, n, scale, v) : range[0];
			cache.set(n, s);
			return s;
		};
	}
	var toValue = (v, d) => typeof v === "function" ? v : typeof v === "string" && v.startsWith("data.") ? dataValue(v.slice(5)) : typeof v === "string" && nodeValues[v] || d;
	var radiusRange = [.006, .035];
	var widthRange = [.002, .03];
	/**
	* infovis: a value as node radius and link width, a (second) value as color of the
	* links, node disks (every node), voronoi cells and label backgrounds; each color
	* target can have its own value and interpolator (options.colors).
	*/
	function infovisModel(o = {}) {
		const scale = o.scale || "sqrt";
		const value = toValue(o.value, nodeValues.weight);
		const colorValue = toValue(o.colorValue, value);
		const colorOf = (target, opacity = 1) => {
			const c = o.colors && o.colors[target];
			if (c === false) return void 0;
			const spec = c && typeof c === "object" ? c : {
				value: c,
				interpolator: void 0
			};
			return colorBy(toValue(spec.value, colorValue), spec.interpolator || o.interpolator, opacity, scale);
		};
		const cells = colorOf("cells", .25);
		const radius = sizeBy(toValue(o.radiusValue, value), radiusRange, scale);
		const width = sizeBy(toValue(o.widthValue, value), widthRange, scale);
		return {
			layers: { options: {
				"nodes": {
					show: "all",
					fill: colorOf("nodes"),
					hover: "node"
				},
				"link-arcs": { stroke: colorOf("links") },
				"cells": {
					invisible: false,
					fill: cells ? (p) => cells(p && p.data) : void 0
				},
				"labels": { background: colorOf("labels", .25) || false }
			} },
			draw: {
				node: { radius: (ud, n) => radius(n) },
				link: { width: (n) => width(n) * n.distScale },
				caption: { shrinkAtRim: "full" }
			},
			interaction: {
				click: { action: "select" },
				selection: {
					mode: "multi",
					max: 5
				}
			}
		};
	}
	/**
	* infovis with emojis: emoji size bound to the value, labels without background,
	* links and disks colored by the (color) value.
	*/
	function infovisEmojiModel(o = {}) {
		const scale = o.scale || "sqrt";
		const value = toValue(o.value, nodeValues.weight);
		const color = colorBy(toValue(o.colorValue, value), o.interpolator, 1, scale);
		const width = sizeBy(value, widthRange, scale);
		return {
			layers: { options: {
				"nodes": { fill: color },
				"link-arcs": { stroke: color },
				"path-arcs": { hover: "none" },
				"emojis": {
					invisible: false,
					scale: sizeBy(value, [.7, 1.8], scale)
				},
				"images": { invisible: false },
				"labels": { background: false }
			} },
			draw: {
				link: {
					width: (n) => width(n) * n.distScale,
					curvature: 0
				},
				caption: { shrinkAtRim: "none" }
			},
			interaction: {
				click: { action: "select" },
				selection: { mode: "single" }
			}
		};
	}
	/** The complete defaults: the core options and the default layer stack (a fresh object). */
	function defaults() {
		const d = coreDefaults();
		d.layers.stack = defaultLayers();
		return d;
	}
	var presets = {
		/** the defaults (every option, for reading them; as an overlay it changes nothing) */
		"defaults": () => defaults(),
		"infovis": (o) => infovisModel(o),
		"infovis.emoji": (o) => infovisEmojiModel(o),
		"highlight.cell": () => highlightCell(),
		"highlight.marker": (o) => highlightMarker(o),
		"renderer.svg": () => ({ view: { renderer: "svg" } }),
		"renderer.webgl.filtered": () => ({ view: {
			renderer: "webgl",
			webgl: { nodes: "filtered" }
		} }),
		"renderer.webgl.all": () => ({ view: {
			renderer: "webgl",
			webgl: { nodes: "all" }
		} })
	};
	/** The highlighted node shown by its voronoi cell (the theme's .hovered.cell), no marker. */
	function highlightCell() {
		return { layers: { options: {
			"cells": {
				invisible: false,
				hover: true
			},
			"highlight-marker": { invisible: true }
		} } };
	}
	/**
	* The highlighted node shown by a marker on it (layer highlight-marker), size times the
	* label font high in the center of the disk; it moves along the tree to the next
	* highlighted node. The cells do not show it (they keep their own colors).
	*/
	function highlightMarker(o = {}) {
		const size = o.size || 3;
		return { layers: { options: {
			"cells": { hover: false },
			"highlight-marker": {
				invisible: false,
				duration: o.duration === void 0 ? 250 : o.duration,
				r: (ctx) => size / 2 * ctx.hypertree.state.captionHeight / ctx.model.draw.caption.ratio
			}
		} } };
	}
	var isPlain = (v) => v !== null && typeof v === "object" && !Array.isArray(v) && (Object.getPrototypeOf(v) === Object.prototype || Object.getPrototypeOf(v) === null);
	var copy = (v) => isPlain(v) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, copy(x)])) : v;
	/** The source recorded for an option nobody set. */
	var DEFAULTS = "defaults";
	/**
	* Fills model.layers.options with the defaults of every layer of model.layers.stack
	* (the type's defaults, then the spec's data and options) wherever no overlay set a
	* value, and records them in prov as 'defaults'. Run again after the model changed: a
	* default from before is replaced by the one of now (e.g. the arcs' curvature follows
	* draw.link.curvature), a value an entry set stays.
	*/
	function completeLayerOptions(model, prov, ctx) {
		const layers = model.layers;
		if (!layers || !Array.isArray(layers.stack)) return;
		if (!isPlain(layers.options)) layers.options = {};
		const set = /* @__PURE__ */ new Set();
		for (const [p, source] of Object.entries(prov)) {
			if (source === "defaults" || !p.startsWith("layers.options.")) continue;
			for (let q = p; q.length > 14; q = q.slice(0, q.lastIndexOf("."))) set.add(q);
		}
		const fill = (target, fresh, path) => {
			for (const k of Object.keys(fresh)) {
				const p = `${path}.${k}`, v = fresh[k];
				if (v === void 0) continue;
				if (isPlain(v) && isPlain(target[k]) && set.has(p)) {
					fill(target[k], v, p);
					continue;
				}
				if (set.has(p)) continue;
				target[k] = copy(v);
				prov[p] = DEFAULTS;
			}
		};
		for (let spec of layers.stack) {
			if (typeof spec === "string") {
				const name = spec;
				spec = defaultLayers().find((s) => s.name === name);
			}
			if (!spec || typeof spec === "function") continue;
			const s = spec;
			const type = layerTypes[s.type];
			if (!type) continue;
			const name = s.name || s.type;
			const fresh = Object.assign({}, type.defaults(ctx));
			if (s.data !== void 0) fresh.data = s.data;
			for (const [k, v] of Object.entries(s.options || {})) if (v !== void 0) fresh[k] = isPlain(v) && isPlain(fresh[k]) ? Object.assign(copy(fresh[k]), copy(v)) : v;
			if (!isPlain(layers.options[name])) {
				if (layers.options[name] !== void 0) continue;
				layers.options[name] = {};
			}
			fill(layers.options[name], fresh, `layers.options.${name}`);
		}
	}
	function sumUp(root, value, target) {
		root.eachAfter((node) => {
			let sum = +value(node) || 0;
			const children = node.children;
			var i = children && children.length;
			while (--i >= 0) sum += children[i].precalc[target];
			node.precalc[target] = sum;
		});
	}
	function computeWeights(root, model, layout) {
		sumUp(root, model.layout.weight, "layoutWeight");
		root.each((n) => {
			n.precalc.angleWeight = void 0;
			n.precalc.fanRun = void 0;
			n.precalc.linkFactor = void 0;
		});
		layout.prepare(root);
		sumUp(root, model.filter.culling.weightFilter ? model.filter.culling.weightFilter.weight : ((n) => 1), "cullingWeight");
		sumUp(root, model.layout.weight, "visWeight");
		root.each((n) => n.precalc.weightScale = (Math.log2(n.precalc.visWeight) || 1) / (Math.log2(root.precalc.visWeight || root.children.length) || 1));
	}
	var dataOrder = /* @__PURE__ */ new WeakMap();
	/**
	* Orders the children of every node by layout.childOrder: 'data' as given, 'balanced'
	* (balanceChildren), 'alternating' as given on odd heights, reversed on even heights
	* (n.height: the distance to the deepest leaf; the old rule of the Tree of Life, whose
	* branches then alternate from level to level). Called after data.initBFS and when the
	* option changes.
	*/
	function orderChildren(root, mode) {
		root.each((n) => {
			if (!n.children || n.children.length < 2) return;
			let order = dataOrder.get(n);
			if (!order) dataOrder.set(n, order = n.children.slice());
			const next = mode === "alternating" && n.height % 2 === 0 ? order.slice().reverse() : order;
			n.children.splice(0, n.children.length, ...next);
		});
		if (mode === "balanced") balanceChildren(root);
	}
	var weight = (c) => (c.precalc.angleWeight !== void 0 ? c.precalc.angleWeight : c.precalc.layoutWeight) || 0;
	/** Orders the children of every node of the tree (weights: precalc.angleWeight, the
	*  part of the wedge; precalc.layoutWeight without it). */
	function balanceChildren(root) {
		const lean = /* @__PURE__ */ new Map();
		const todo = [root];
		while (todo.length) {
			const n = todo.pop();
			if (!n.children || !n.children.length) continue;
			if (n.children.length > 1) {
				const s = balancedSides(n.children, n.depth % 2 === 0);
				const before = lean.get(n) || 0;
				const turn = (l, r) => (l.reduce((a, c) => a + weight(c), 0) - r.reduce((a, c) => a + weight(c), 0)) / s.total;
				const t = turn(s.left, s.right);
				const swap = before * t > 0;
				const left = swap ? s.right : s.left, right = swap ? s.left : s.right;
				n.children = [
					...[...left].reverse(),
					s.heaviest,
					...right
				];
				if (s.total) lean.set(s.heaviest, before + (swap ? -t : t));
			} else lean.set(n.children[0], lean.get(n) || 0);
			for (const c of n.children) todo.push(c);
		}
	}
	/** The heaviest child and the others on its sides, each side from the middle out. */
	function balancedSides(children, firstLeft) {
		const sorted = children.map((c, i) => ({
			c,
			i
		})).sort((a, b) => weight(b.c) - weight(a.c) || a.i - b.i).map((x) => x.c);
		const left = [], right = [];
		let wl = 0, wr = 0;
		for (const c of sorted.slice(1)) if (wl < wr || wl === wr && firstLeft) {
			left.push(c);
			wl += weight(c);
		} else {
			right.push(c);
			wr += weight(c);
		}
		return {
			heaviest: sorted[0],
			left,
			right,
			total: wl + wr + weight(sorted[0])
		};
	}
	var π$2 = Math.PI;
	var unitVectors = [
		{
			re: 1,
			im: 0
		},
		{
			re: 0,
			im: 1
		},
		{
			re: -1,
			im: 0
		},
		{
			re: 0,
			im: -1
		}
	];
	function setZ(container, z) {
		console.assert(z, "set Z to null!");
		if (!z) return;
		z = maxR(z, .99999999);
		container.layout = container.layout || {};
		container.layout.z = z;
		container.layout.zStrCache = `${z.re} ${z.im}`;
		container.layout.zp = CktoCp(z);
	}
	function layoutUnitVectors(root) {
		const some = [{
			re: 0,
			im: 0
		}].concat(unitVectors);
		let i = 0;
		dfs(root, (n) => {
			const a = i % some.length;
			setZ(n, {
				re: some[a].re * .99,
				im: some[a].im * .99
			});
			i++;
		});
		return root;
	}
	function layoutUnitLines(root, λ, noRecursion = false) {
		setZ(root, {
			re: 0,
			im: 0
		});
		if (root.children) for (let i = 0; i < root.children.length; i++) layoutPath(root.children[i], unitVectors[i], root.children[i].height);
		function layoutPath(pathBegin, target, depth = 30) {
			let i = 0;
			const pa = 1 / depth;
			const rt = (r) => pa + r * (1 - pa);
			dfs(pathBegin, (n) => {
				const r = i / depth;
				setZ(n, {
					re: rt(r) * target.re,
					im: rt(r) * target.im
				});
				i++;
			});
		}
		return root;
	}
	var SPIRAL_DEFAULTS = {
		nodesPerTurn: 24,
		zoom: false
	};
	function layoutSpiral(root, λ = .3, o = SPIRAL_DEFAULTS) {
		const flatNodes = dfsFlat(root);
		const nrN = flatNodes.length;
		const nrRounds = Math.floor(nrN / Math.max(1, o.nodesPerTurn));
		for (let i = 0; i < nrN; i++) {
			const a = i / nrN * 2 * Math.PI * (nrRounds + 1);
			const r = o.zoom ? Math.tanh(λ * Math.sqrt(i)) : Math.pow(2, i / nrN) - 1;
			setZ(flatNodes[i], {
				re: r * Math.cos(a),
				im: r * Math.sin(a)
			});
		}
		return root;
	}
	var BUCHHEIM_DEFAULTS = {
		cousinSeparation: 2,
		depthDivides: true
	};
	function layoutBuchheim(n, λ, noRecursion = false, o = BUCHHEIM_DEFAULTS) {
		const root = n.ancestors().pop();
		if (!noRecursion || !n.layout || n.layout.tidyθ === void 0) tidyAngles(root, o);
		const a = Math.atanh(Math.min(Math.max(λ, 1e-9), .999999));
		const place = (m) => {
			const θ = m.layout.tidyθ, r = Math.tanh(m.depth * a);
			setZ(m, {
				re: r * Math.cos(θ),
				im: r * Math.sin(θ)
			});
		};
		if (noRecursion) place(n);
		else n.each(place);
		return n;
	}
	function tidyAngles(root, o) {
		const w = root.layout && root.layout.wedge;
		const α = w ? w.α : -π$2;
		const width = w ? ((w.Ω - w.α) % (2 * π$2) + 2 * π$2) % (2 * π$2) || 2 * π$2 : 2 * π$2;
		tree().size([1, 1]).separation((p, q) => (p.parent === q.parent ? 1 : o.cousinSeparation) / (o.depthDivides ? Math.max(1, p.depth) : 1))(root);
		root.each((m) => {
			m.layout = m.layout || {};
			m.layout.tidyθ = α + m.x * width;
		});
	}
	function wedgeTranslate(w, P) {
		const t = makeT(P, one$1);
		const pα = {
			re: Math.cos(w.α),
			im: Math.sin(w.α)
		};
		const pΩ = {
			re: Math.cos(w.Ω),
			im: Math.sin(w.Ω)
		};
		w.α = CktoCp(h2e(t, pα)).θ;
		w.Ω = CktoCp(h2e(t, pΩ)).θ;
	}
	var BERGE_DEFAULTS = {
		rootLinkLength: .5,
		linkDecay: 1,
		fanStep: .15
	};
	function layoutBergé(n, λ, noRecursion = false, o = BERGE_DEFAULTS) {
		const FAN_STEP = o.fanStep;
		let count = 0;
		function layoutNode(n) {
			const wedge = {
				Ω: n.layout.wedge.Ω,
				α: n.layout.wedge.α
			};
			const L = n.layout.wedge.L;
			if (n.parent) {
				const angleWidth = πify(wedge.Ω - wedge.α);
				const bisectionAngle = wedge.α + angleWidth / 2;
				let deflen = n.precalc.linkFactor !== void 0 ? n.precalc.linkFactor : 1;
				if (n.precalc.linkFactor === void 0 && !n.parent.parent) deflen = o.rootLinkLength;
				const decay = o.linkDecay === 1 ? 1 : Math.pow(o.linkDecay, n.depth - 1);
				const nz1 = CptoCk({
					θ: bisectionAngle,
					r: Math.min(.999, λ * decay * (deflen + L || 1))
				});
				setZ(n, h2e(makeT(n.parent.layout.z, one$1), nz1));
				if (n.children && n.children.length) {
					wedgeTranslate(wedge, n.parent.layout.z);
					wedgeTranslate(wedge, Cneg(n.layout.z));
				}
			}
			if (!n.children || !n.children.length) {
				count++;
				return;
			}
			let angleWidth = πify(wedge.Ω - wedge.α);
			let currentAngle = wedge.α;
			const cl = n.children || [];
			const cllen = cl.length;
			let linecount = 0;
			let liner = 0;
			let resetCount = 0;
			let anglesum = 0;
			const weight = (c) => c.precalc.angleWeight !== void 0 ? c.precalc.angleWeight : c.precalc.layoutWeight;
			const parentWeight = (n.children || []).reduce((a, ccn) => a + weight(ccn), 0);
			const rowcount = cllen / Math.log(cllen) / 2;
			const fanRun = n.precalc.fanRun;
			let leafIndex = 0;
			cl.forEach((cn, i) => {
				const angleWeight = parentWeight ? weight(cn) / parentWeight : 1 / cllen;
				anglesum += angleWeight;
				const angleOffset = angleWidth * angleWeight;
				const α = currentAngle;
				currentAngle += angleOffset;
				const Ω = πify(currentAngle);
				if (fanRun !== void 0) {
					const w = {
						α,
						Ω,
						L: !cn.children || !cn.children.length ? FAN_STEP * (leafIndex++ % fanRun) : 0
					};
					cn.layout = cn.layout || { wedge: w };
					cn.layout.wedge = w;
					return;
				}
				const w = {
					α,
					Ω,
					L: liner
				};
				cn.layout = cn.layout || { wedge: w };
				cn.layout.wedge = w;
				linecount++;
				if (cn.height === 0) liner += .1;
				if (linecount >= rowcount) {
					linecount = 0;
					liner = 0;
					resetCount++;
				}
			});
			if (!noRecursion) for (let cn of n.children || []) layoutNode(cn);
			count++;
		}
		layoutNode(n);
	}
	var FAN_DEFAULTS = {
		min: 3,
		divisor: 2
	};
	/** Leaves per run of the staircase of k leaf children (fewer than fan.min: no
	*  compression, each its own angle; the layout as until v1). */
	function fanRun(k, fan = FAN_DEFAULTS) {
		return k < Math.max(2, fan.min) ? 1 : Math.max(1, Math.ceil(k / Math.log(k) / fan.divisor));
	}
	/** The number of runs (columns) of the staircase of k leaf children. */
	function fanColumns(k, fan = FAN_DEFAULTS) {
		return k ? Math.ceil(k / fanRun(k, fan)) : 0;
	}
	/**
	* precalc.angleWeight and precalc.fanRun of every node, bottom-up.
	* multirow: the weight of the leaf children compressed to the columns of their
	* staircase, fanRun the leaves per run (undefined below 3 leaves: the layout as until
	* v1). Otherwise the subtree's layout weight and fanRun 1: one row.
	*/
	function angleWeights(root, ownWeight, multirow = true, fan = FAN_DEFAULTS) {
		root.eachAfter((n) => {
			const children = n.children;
			if (!multirow) {
				n.precalc.angleWeight = n.precalc.layoutWeight;
				n.precalc.fanRun = children && children.length ? 1 : void 0;
				return;
			}
			const own = +ownWeight(n) || 0;
			if (!children || !children.length) {
				n.precalc.angleWeight = own;
				n.precalc.fanRun = void 0;
				return;
			}
			let inner = 0, leaves = 0, k = 0;
			for (const c of children) if (c.children && c.children.length) inner += c.precalc.angleWeight;
			else {
				leaves += c.precalc.angleWeight;
				k++;
			}
			n.precalc.fanRun = k >= Math.max(2, fan.min) ? fanRun(k, fan) : void 0;
			n.precalc.angleWeight = own + inner + (k ? leaves * fanColumns(k, fan) / k : 0);
		});
	}
	var _Layout;
	var _BergeLayout;
	var _BuchheimLayout;
	var _SpiralLayout;
	var _UnitLinesLayout;
	var _UnitVectorsLayout;
	var Layout = class {
		/** options: the resolved layout.* (the base's and the type's members) */
		constructor(options) {
			this.options = options;
			this.spreadsInWedges = false;
		}
		/**
		* Once per tree and when a layout option changes (data/weights.ts, after the layout
		* weights): what place() reads from the nodes (n.precalc).
		*/
		prepare(root) {}
	};
	_Layout = Layout;
	_Layout.defaults = {};
	/**
	* Bergé: each child gets a part of its parent's wedge by its weight, links of one λ;
	* many leaf children in rows (a staircase), links near the root shorter.
	*/
	var BergeLayout = class extends Layout {
		constructor(..._args) {
			super(..._args);
			this.spreadsInWedges = true;
		}
		prepare(root) {
			angleWeights(root, this.options.weight, this.options.multirow !== false, {
				min: this.options.fanMin,
				divisor: this.options.fanRunDivisor
			});
			if (!this.options.rootLinkRamp) return;
			const f0 = this.options.rootLinkLength;
			root.each((n) => {
				if (!n.parent) return;
				const t = n.depth - 1 + n.height > 0 ? (n.depth - 1) / (n.depth - 1 + n.height) : 1;
				n.precalc.linkFactor = f0 + (1 - f0) * t;
			});
		}
		place(n, λ, single = false) {
			layoutBergé(n, λ, single, this.options);
		}
	};
	_BergeLayout = BergeLayout;
	_BergeLayout.type = "berge";
	_BergeLayout.defaults = {
		multirow: true,
		rootLinkLength: BERGE_DEFAULTS.rootLinkLength,
		rootLinkRamp: false,
		linkDecay: BERGE_DEFAULTS.linkDecay,
		fanStep: BERGE_DEFAULTS.fanStep,
		fanMin: FAN_DEFAULTS.min,
		fanRunDivisor: FAN_DEFAULTS.divisor
	};
	/** The tidy tree (Buchheim, d3.tree) in the root wedge: rings of depth × λ. */
	var BuchheimLayout = class extends Layout {
		constructor(..._args2) {
			super(..._args2);
			this.spreadsInWedges = true;
		}
		place(n, λ, single = false) {
			layoutBuchheim(n, λ, single, this.options);
		}
	};
	_BuchheimLayout = BuchheimLayout;
	_BuchheimLayout.type = "buchheim";
	_BuchheimLayout.defaults = {
		cousinSeparation: BUCHHEIM_DEFAULTS.cousinSeparation,
		depthDivides: BUCHHEIM_DEFAULTS.depthDivides
	};
	/**
	* A spiral: fixed, or following the zoom (member zoom). It places the whole tree at
	* once: a single node is placed with the tree when λ changed, else it stays.
	*/
	var SpiralLayout = class extends Layout {
		constructor(..._args3) {
			super(..._args3);
			this.placedAt = null;
		}
		place(n, λ, single = false) {
			if (single && this.placedAt === λ && n.layout && n.layout.z) return;
			layoutSpiral(n.ancestors().pop(), λ, this.options);
			this.placedAt = λ;
		}
	};
	_SpiralLayout = SpiralLayout;
	_SpiralLayout.type = "spiral";
	_SpiralLayout.defaults = {
		nodesPerTurn: SPIRAL_DEFAULTS.nodesPerTurn,
		zoom: SPIRAL_DEFAULTS.zoom
	};
	/** Unit lines. */
	var UnitLinesLayout = class extends Layout {
		place(n, λ, single = false) {
			layoutUnitLines(n, λ, single);
		}
	};
	_UnitLinesLayout = UnitLinesLayout;
	_UnitLinesLayout.type = "unitLines";
	/** Unit vectors. */
	var UnitVectorsLayout = class extends Layout {
		place(n) {
			layoutUnitVectors(n);
		}
	};
	_UnitVectorsLayout = UnitVectorsLayout;
	_UnitVectorsLayout.type = "unitVectors";
	/** An own layout given as a bare function in layout.type. */
	var FunctionLayout = class extends Layout {
		constructor(options, fn) {
			super(options);
			this.fn = fn;
		}
		place(n, λ, single = false) {
			this.fn(n, λ, single);
		}
	};
	/** The registry of layout.type: name -> class. */
	var layoutTypes = {
		berge: BergeLayout,
		buchheim: BuchheimLayout,
		spiral: SpiralLayout,
		unitLines: UnitLinesLayout,
		unitVectors: UnitVectorsLayout
	};
	/** The instance of a resolved layout.* (an unknown name: Bergé, reported by the resolver). */
	function createLayout(options) {
		const t = options.type;
		if (typeof t === "function") return new FunctionLayout(options, t);
		return new (layoutTypes[t] || BergeLayout)(options);
	}
	registerTypedFamily("layout", {
		base: [
			"weight",
			"childOrder",
			"rootWedge"
		],
		types: () => Object.fromEntries(Object.entries(layoutTypes).map(([k, C]) => [k, C.defaults])),
		isTypeValue: (v) => typeof v === "string" || typeof v === "function"
	});
	function reachAt(ht, λ) {
		ht.state.transformation.state.λ = λ;
		ht.updateLayoutPath_(ht.data);
		cacheUpdate(ht.unitdisk, ht.unitdisk.cache);
		return (ht.state.transformation.cache.unculledNodes || []).reduce((m, n) => Math.max(m, n.layout && n.layout.zp ? n.layout.zp.r : 0), 0);
	}
	/**
	* navigation.zoom.minFill: the lower λ bound at which the visible tree, with the root in
	* the middle, still reaches zoom.minFill of the disk radius (the radius grows with λ, so a
	* bisection). Zooming out further would leave the tree a small spot in the middle. A
	* tree that never reaches it (small, or bounded by zoom.max) must reach minFill of
	* its largest reach (at the upper bound) instead, so the zoom keeps a range.
	* The upper bound is zoom.max as configured: in layoutBergé a link whose parent is in
	* the middle is λ long (a normal link; leaves among many siblings get an extra length
	* L, staggered outward, and are not the measure: bounding those made the normal links
	* a third as long), so zoom.max is the longest normal link in the middle. (Until
	* 2026-11-29 also zoom.maxLinkLength, which only replaced the upper bound.)
	*/
	function applyλBounds(ht) {
		if (!ht.data) return;
		const zoom = ht.args.navigation.zoom;
		const configured = [zoom.min, zoom.max];
		const fill = zoom.minFill;
		if (!fill) {
			const [lo, hi] = configured;
			ht.state.zoomBounds = lo > hi ? [hi, hi] : configured;
			return;
		}
		const max = configured[1];
		const λstart = ht.state.transformation.state.λ;
		const magic = ht.state.magic;
		ht.state.magic = 20;
		const reachMax = reachAt(ht, max);
		const target = reachMax >= fill ? fill : fill * reachMax;
		let λ = max;
		if (reachMax > target) {
			let lo = 1e-5, hi = max;
			for (let i = 0; i < 40; i++) {
				const mid = Math.sqrt(lo * hi);
				if (reachAt(ht, mid) >= target) hi = mid;
				else lo = mid;
			}
			λ = hi;
		}
		ht.state.zoomBounds = [λ, max];
		ht.state.magic = magic;
		ht.state.transformation.state.λ = λstart;
		ht.updateLayoutPath_(ht.data);
	}
	/**
	* The start zoom: the largest λ at which the outermost visible node stays within
	* the size of start fit of the disk radius (within the λ bounds; a start view zooms up
	* to this before its animation: fit's default size), the start position (start fit's
	* position), and the filter settled for the first frame.
	*/
	function findInitλ(ht) {
		const s = ht.args.navigation.start;
		const initSize = s.type === "fit" ? s.size : startTypes.fit.size;
		let fitting = void 0, tooLarge = void 0;
		ht.findingInitλ = true;
		for (let i = 0; i < 50; i++) {
			const λ = .02 + sigmoid(i / 50) * .75;
			if (reachAt(ht, λ) > initSize) {
				tooLarge = λ;
				break;
			}
			fitting = λ;
		}
		if (fitting !== void 0 && tooLarge !== void 0) {
			let lo = fitting, hi = tooLarge;
			for (let i = 0; i < 12; i++) {
				const mid = (lo + hi) / 2;
				if (reachAt(ht, mid) <= initSize) lo = mid;
				else hi = mid;
			}
			reachAt(ht, lo);
		}
		ht.findingInitλ = false;
		const fitλ = ht.state.transformation.state.λ;
		const startλ = ht.clampλ(fitλ);
		if (startλ !== fitλ) {
			ht.state.transformation.state.λ = startλ;
			ht.updateLayoutPath_(ht.data);
			cacheUpdate(ht.unitdisk, ht.unitdisk.cache);
		}
		const start = s.type === "fit" ? s.position : null;
		if (start) {
			ht.state.transformation.state.P = {
				re: start.re,
				im: start.im
			};
			cacheUpdate(ht.unitdisk, ht.unitdisk.cache);
		}
		if (ht.args.filter.culling.weightFilter) settleMagic(ht.unitdisk, ht.unitdisk.cache);
	}
	var globelhtid = 0;
	function setLangloader(ht, ok, err, ll) {
		ht.args.lang.loader = ll;
		ll((langMap, t1, dl) => {
			if (ht.args.lang.loader !== ll) return;
			ht.langMap = Object.assign({}, ht.args.lang.map || {}, langMap || {});
			ht.updateLang_(dl);
			ht.update.data();
			if (ht.data) {
				ht.isInitializing = false;
				ok();
			}
		});
	}
	function setDataloader(ht, ok, err, dl) {
		ht.args.data.loader = dl;
		const t0 = performance.now();
		ht.resetData();
		ht.args.data.loader((d3h, t1, dl) => {
			if (!d3h) {
				ht.isInitializing = false;
				err(/* @__PURE__ */ new Error("d3-hypertree: the dataloader delivered no data"));
				return;
			}
			ht.initData(d3h, t0, t1, dl);
			if (ht.langMap) {
				ht.update.data();
				ht.isInitializing = false;
				ok();
			}
		});
	}
	function loadModel(ht, model) {
		return new Promise((ok, err) => {
			ht.isInitializing = true;
			const stack = Array.isArray(model) ? model : [{
				name: "app",
				overlay: model
			}];
			const resolved = resolveModel(defaults(), stack.map((o) => ({
				name: o.name,
				overlay: o.overlay
			})));
			ht.args = resolved.model;
			ht.provenance = resolved.provenance;
			completeLayerOptions(ht.args, ht.provenance, ht.layerContext());
			ht.useTransformation();
			ht.projection = createProjection(ht.args.view.projection.type, ht.args.layout.rootWedge, ht.args.view.growth);
			ht.update.view.parent();
			ht.api.setDataloader(ok, err, ht.args.data.loader);
			ht.api.setLangloader(ok, err, ht.args.lang.loader);
		});
	}
	function resetData(ht) {
		ht.unitdisk.args.data = void 0;
		ht.data = void 0;
		ht.langMap = void 0;
		ht.startView_ = null;
		ht.state.transformation.state.λ = .001;
		ht.state.transformation.state.P.re = 0;
		ht.state.transformation.state.P.im = 0;
		ht.state.magic = 20;
		ht.state.transformation.cache.centerNode = void 0;
		ht.state.selections = [];
		ht.state.pathes = [];
		ht.state.traces = [];
		ht.frames.request("data");
	}
	function initData(ht, d3h, t0, t1, dl) {
		var t2 = performance.now();
		var ncount = 1;
		globelhtid++;
		ht.data = hierarchy(d3h).each((n) => {
			n.globelhtid = globelhtid;
			n.mergeId = ncount++;
			n.data = n.data || {};
			n.precalc = {};
			n.pathes = {};
			n.layout = null;
			n.layoutReference = null;
		});
		ht.unitdisk.args.data = ht.data;
		ht.state.transformation.cache.N = ht.data.descendants().length;
		ht.initTree(t0, t1, t2, ncount - 1, dl);
		if (ht.args.navigation.start.type !== "fit") {
			ht.growTo = ht.initλ;
			ht.state.transformation.state.λ = .001;
		}
	}
	/**
	* The loaded tree initialized: the root's wedge, the layout and its weights,
	* data.initBFS, the child order, the icons, the labels, the zoom bounds and the start
	* zoom. After loading (initData), and again without loading for the effect 'tree'
	* (data.initBFS, data.iconmap, layout.rootWedge changed; the caller keeps the view).
	*/
	function initTree(ht, t0 = 0, t1 = 0, t2 = performance.now(), nodecount = ht.data.descendants().length, dl = 0) {
		ht.data.each((n) => {
			n.precalc = {};
			n.layout = null;
		});
		const startAngle = ht.args.layout.rootWedge.orientation;
		const defAngleWidth = ht.args.layout.rootWedge.angle;
		ht.data.layout = { wedge: {
			α: πify(startAngle - defAngleWidth / 2),
			Ω: πify(startAngle + defAngleWidth / 2)
		} };
		setZ(ht.data, {
			re: 0,
			im: 0
		});
		var t3 = performance.now();
		ht.layout = createLayout(ht.args.layout);
		computeWeights(ht.data, ht.args, ht.layout);
		ht.data.each((n) => n.precalc.clickable = true);
		ht.data.each((n) => ht.args.data.initBFS(ht, n));
		orderChildren(ht.data, ht.args.layout.childOrder);
		const iconmap = ht.args.data.iconmap;
		if (iconmap) ht.data.each((n) => {
			const icon = iconmap[n.data.name] !== void 0 ? iconmap[n.data.name] : iconmap[n.data.id];
			if (icon !== void 0) n.precalc.icon = icon;
		});
		ht.modelMeta = {
			Δ: [
				t1 - t0,
				t2 - t1,
				t3 - t2,
				performance.now() - t3
			],
			filesize: dl,
			nodecount
		};
		ht.updateLang_();
		applyλBounds(ht);
		findInitλ(ht);
		ht.initλ = ht.state.transformation.state.λ;
		ht.startView_ = null;
		ht.data.each((n) => n.layoutReference = clone$1(n.layout));
	}
	function updateLang_(ht, dl = 0) {
		const t0 = performance.now();
		if (ht.data) {
			ht.data.each((n) => ht.args.lang.initBFS(ht, n));
			measureLabels(ht);
		}
		if (dl || !ht.langMeta) ht.langMeta = {
			Δ: [performance.now() - t0],
			map: ht.langMap,
			filesize: dl
		};
	}
	function sameValue(a, b) {
		if (a === b) return true;
		if (typeof a === "function" && typeof b === "function") return a.toString() === b.toString();
		if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => sameValue(x, b[i]));
		const plain = (o) => o !== null && typeof o === "object" && Object.getPrototypeOf(o) === Object.prototype;
		if (plain(a) && plain(b)) {
			const keys = /* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(b)]);
			for (const k of keys) if (!sameValue(a[k], b[k])) return false;
			return true;
		}
		return false;
	}
	var valueAt = (o, path) => path.split(".").reduce((v, k) => v === void 0 || v === null ? void 0 : v[k], o);
	function changedPaths(a, b) {
		return [.../* @__PURE__ */ new Set([...pathsOf(a), ...pathsOf(b)])].filter((p) => !sameValue(valueAt(a, p), valueAt(b, p)));
	}
	function layerContext(ht, model) {
		if (model && model !== ht.args) return contextFor(ht, model);
		if (!ht.layerCtx) ht.layerCtx = contextFor(ht, ht.args);
		else bindLayerContext(ht);
		return ht.layerCtx;
	}
	var contextFor = (ht, model) => ({
		hypertree: ht,
		parent: void 0,
		model,
		unitdisk: ht.unitdisk,
		layerstack: ht.unitdisk && ht.unitdisk.layerStack,
		cache: ht.unitdisk && ht.unitdisk.cache,
		projection: ht.projection
	});
	/** The tree's layer context brought up to date: the model, the unit disk, its layer stack and cache, the projection. */
	function bindLayerContext(ht) {
		const c = ht.layerCtx;
		if (!c) return;
		c.model = ht.args;
		c.unitdisk = ht.unitdisk;
		c.layerstack = ht.unitdisk && ht.unitdisk.layerStack;
		c.cache = ht.unitdisk && ht.unitdisk.cache;
		c.projection = ht.projection;
	}
	/** Hypertree.defaultArgs (documented there). */
	function defaultArgs(ht) {
		const model = defaults();
		completeLayerOptions(model, {}, ht.layerContext(model));
		return model;
	}
	/** Hypertree.configure (documented there). */
	function configure(ht, overlay) {
		mergeInto(ht.args, overlay, "configure", ht.provenance);
		completeTyped(ht.args, ht.provenance);
		completeLayerOptions(ht.args, ht.provenance, ht.layerContext());
		const paths = pathsOf(overlay);
		const effect = ht.applyEffects(paths.map(effectOf));
		ht.settleFilter(paths, effect);
		if (ht.data && paths.some((p) => p === "draw.caption.size" || p === "draw.caption.ratio")) sizeCaptions(ht, true);
		if (effect !== "data") ht.validateView(paths);
		return effect;
	}
	/** Hypertree.reconfigure (documented there). */
	function reconfigure(ht, model) {
		const stack = Array.isArray(model) ? model : [{
			name: "app",
			overlay: model
		}];
		const resolved = resolveModel(defaults(), stack.map((o) => ({
			name: o.name,
			overlay: o.overlay
		})));
		const old = ht.args, next = resolved.model;
		completeLayerOptions(next, resolved.provenance, ht.layerContext(next));
		const paths = changedPaths(old, next);
		const anchor = ht.data && ht.state.transformation.cache.centerNode;
		const anchorAt = anchor && diskPos(anchor) ? {
			re: diskPos(anchor).re,
			im: diskPos(anchor).im
		} : null;
		for (const key of Object.keys(old)) delete old[key];
		Object.assign(old, next);
		ht.provenance = resolved.provenance;
		completeLayerOptions(ht.args, ht.provenance, ht.layerContext());
		const effect = ht.applyEffects(paths.map(effectOf));
		ht.settleFilter(paths, effect);
		if (anchor && anchorAt && effect !== "data") ht.keepAt(anchor, anchorAt);
		if (ht.data) sizeCaptions(ht, paths.some((p) => p === "draw.caption.size" || p === "draw.caption.ratio"));
		if (effect !== "data") ht.validateView(paths);
		return effect;
	}
	function settleFilter(ht, paths, effect) {
		if (!ht.data || !ht.unitdisk || effect === "data" || !ht.args.filter.culling.weightFilter) return;
		if (!paths.some((p) => p === "filter" || p.startsWith("filter."))) return;
		settleMagic(ht.unitdisk, ht.unitdisk.cache, 50);
		ht.update.transformation();
	}
	function applyEffects(ht, effects) {
		const strongest = effectOrder.find((e) => effects.includes(e)) || "none";
		const all = closeEffects(effects);
		if (all.includes("data")) {
			ht.applyEffect("data");
			return "data";
		}
		let dirty = false, drew = false;
		for (const e of all) {
			if (e === "none") continue;
			if (e === "style") {
				if (!dirty && !drew) ht.applyEffect("style");
				continue;
			}
			if (e === "layers") {
				ht.applyEffect("layers");
				dirty = false;
				drew = true;
				continue;
			}
			ht.applyEffect(e);
			if (e !== "start") dirty = true;
		}
		if (dirty && ht.data) ht.update.data();
		return strongest;
	}
	function validateView(ht, paths) {
		if (!ht.data || !ht.unitdisk) return;
		if (!closeEffects(paths.map(effectOf)).some((e) => e === "tree" || e === "layout" || e === "bounds" || e === "layers")) return;
		if (keepTreeInView(ht.unitdisk, true)) ht.update.transformation();
	}
	function keepAt(ht, n, at) {
		const state = ht.state.transformation.state;
		ht.updateLayoutPath_(n);
		state.P = compose(state, shift(state, {
			re: 0,
			im: 0
		}, at)).P;
		ht.update.transformation();
	}
	function updateBounds(ht) {
		if (!ht.data) return;
		applyλBounds(ht);
		const state = ht.state.transformation.state;
		const λ = ht.clampλ(state.λ);
		if (λ !== state.λ) {
			state.λ = λ;
			ht.layout.place(ht.data, λ);
		}
	}
	function applyEffect(ht, effect) {
		if (!ht.data) return;
		const state = ht.state.transformation.state;
		switch (effect) {
			case "data": {
				const keep = {
					P: _objectSpread2$1({}, state.P),
					θ: _objectSpread2$1({}, state.θ),
					λ: state.λ
				};
				const restore = () => {
					const s = ht.state.transformation.state;
					if (!ht.data) return;
					s.P = _objectSpread2$1({}, keep.P);
					s.θ = _objectSpread2$1({}, keep.θ);
					s.λ = ht.clampλ(keep.λ);
					ht.growTo = null;
					ht.layout.place(ht.data, s.λ);
					ht.update.data();
				};
				ht.api.setDataloader(restore, () => {}, ht.args.data.loader);
				ht.api.setLangloader(restore, () => {}, ht.args.lang.loader);
				break;
			}
			case "tree": {
				const keep = {
					P: _objectSpread2$1({}, state.P),
					θ: _objectSpread2$1({}, state.θ),
					λ: state.λ
				};
				ht.initTree();
				const s = ht.state.transformation.state;
				s.P = _objectSpread2$1({}, keep.P);
				s.θ = _objectSpread2$1({}, keep.θ);
				s.λ = ht.clampλ(keep.λ);
				ht.growTo = null;
				ht.layout.place(ht.data, s.λ);
				break;
			}
			case "lang":
				ht.api.setLangloader(() => {}, () => {}, ht.args.lang.loader);
				break;
			case "layout":
				ht.layout = createLayout(ht.args.layout);
				computeWeights(ht.data, ht.args, ht.layout);
				orderChildren(ht.data, ht.args.layout.childOrder);
				ht.layout.place(ht.data, state.λ);
				break;
			case "bounds":
				ht.updateBounds();
				break;
			case "labels":
				measureLabels(ht);
				break;
			case "start":
				ht.startView_ = null;
				break;
			case "layers":
				ht.useTransformation();
				ht.projection = createProjection(ht.args.view.projection.type, ht.args.layout.rootWedge, ht.args.view.growth);
				ht.update.view.unitdisk();
				ht.unitdisk.args.data = ht.data;
				ht.update.data();
				break;
			case "frame": break;
			case "style": ht.update.pathes();
		}
	}
	var Transition = class {
		constructor(hypertree) {
			this.frames = [];
			this.lowdetail = true;
			this.cancelled = false;
			this.hypertree = hypertree;
		}
		begin() {
			this.beginTime = performance.now();
		}
		end() {
			this.currentframe = void 0;
			if (this.hypertree.transition === this) this.hypertree.transition = void 0;
		}
		cancel() {
			this.cancelled = true;
		}
	};
	var Frame = class {
		constructor(nr) {
			this.nr = nr;
			this.created = performance.now();
		}
	};
	var Animation = class extends Transition {
		constructor(args) {
			super(args.hypertree);
			if (args.hypertree.transition) {
				console.warn("d3-hypertree: an animation is already running, the new one is ignored");
				return;
			}
			args.hypertree.transition = this;
			this.hypertree.log.push(this.hypertree.transition);
			const frame = () => {
				if (this.cancelled) {
					this.end();
					args.resolve();
					return;
				}
				this.currentframe = new Frame(0);
				this.frames.push(this.currentframe);
				const now = performance.now();
				if (!this.beginTime) {
					this.begin();
					this.endTime = now + args.duration;
				}
				const p01 = (now - this.beginTime) / args.duration;
				if (now > this.endTime) {
					args.frame(1);
					this.end();
					if (args.done) args.done();
					args.resolve();
				} else {
					args.frame(p01);
					args.hypertree.frames.beforeFrame(frame);
				}
				this.currentframe = void 0;
			};
			args.hypertree.frames.beforeFrame(frame);
		}
	};
	/** Hypertree.startView (documented there). */
	function startView(ht) {
		if (ht.startView_) return ht.startView_;
		const s = ht.args.navigation.start;
		const v = s.type === "overview" ? ht.api.overview() : s.type === "view" ? {
			P: s.P,
			λ: s.λ
		} : {
			P: s.type === "fit" && s.position || {
				re: 0,
				im: 0
			},
			λ: ht.initλ
		};
		return ht.startView_ = {
			P: {
				re: v.P.re,
				im: v.P.im
			},
			λ: ht.clampλ(v.λ)
		};
	}
	/**
	* After the start waited (api.startAfter), before the tree is shown: the tree as the
	* start animation begins, a point (λ .001, the sizes grown with it), so its first visible
	* frame is not the full tree.
	*/
	function showStartPoint(ht) {
		if (ht.args.navigation.start.type === "fit" || !ht.data) return;
		ht.growTo = ht.clampλ(ht.startView().λ);
		ht.state.transformation.state.λ = .001;
		ht.update.transformation();
	}
	function playStart(ht) {
		if (ht.args.navigation.start.type === "fit" || !ht.data) return Promise.resolve();
		const v = ht.startView();
		ht.state.transformation.state.λ = v.λ;
		return new Promise((ok, err) => ht.animateUp(ok, err)).then(() => ht.api.goto(v.P, null)).then(() => {});
	}
	function updateLayoutPath_(ht, preservingnode) {
		const t = ht.state.transformation;
		console.assert(!!preservingnode);
		const t0 = performance.now();
		preservingnode.ancestors().reverse().forEach((n) => ht.layout.place(n, t.state.λ, true));
		t.state.P = CmulR(preservingnode.layout.z, -1);
		t.cache.centerNode = preservingnode;
		ht.layoutMeta = { Δ: performance.now() - t0 };
	}
	function detailFrameAfterAnimation(ht) {
		ht.frames.beforeFrame(() => {
			if (!ht.transition && !ht.isAnimationRunning()) ht.frames.request("data");
		});
	}
	/** Hypertree.animateUp (documented there). */
	function animateUp(ht, ok, err) {
		const newλ = ht.state.transformation.state.λ;
		ht.state.transformation.state.λ = .001;
		ht.growTo = ht.clampλ(newλ);
		const grown = (f) => (...a) => {
			ht.growTo = null;
			f(...a);
		};
		ht.animateToλ(grown(ok), grown(err), newλ);
	}
	/** Hypertree.animateToλ (documented there). */
	function animateToλ(ht, ok, err, newλ) {
		newλ = ht.clampλ(newλ);
		const way = ht.state.transformation.state.λ - newλ;
		new Animation({
			name: "animateToλ",
			hypertree: ht,
			duration: ht.args.interaction.animation.duration,
			resolve: ok,
			reject: err,
			done: () => ht.detailFrameAfterAnimation(),
			frame: (progress01) => {
				const waydone01 = 1 - ht.args.interaction.animation.easing(progress01);
				console.assert(waydone01 >= 0 && waydone01 <= 1);
				const waydone = way * waydone01;
				const λ = newλ + waydone;
				ht.state.transformation.state.λ = λ;
				ht.updateLayoutPath_(ht.state.transformation.cache.centerNode);
				ht.frames.request("transform");
			}
		});
	}
	/** Hypertree.animateTo (documented there). */
	function animateTo(ht, resolve, reject, newP, newλ) {
		const state = ht.state.transformation.state;
		const initTS = clone$1(state);
		const way = CsubC(initTS.P, newP);
		const zoom = newλ !== null && newλ !== void 0;
		const targetλ = zoom ? ht.clampλ(newλ) : void 0;
		const wayλ = zoom ? initTS.λ - targetλ : 0;
		new Animation({
			name: "animateTo",
			resolve,
			reject,
			done: () => ht.detailFrameAfterAnimation(),
			hypertree: ht,
			duration: ht.args.interaction.animation.duration,
			frame: (progress01) => {
				const waydone01 = 1 - ht.args.interaction.animation.easing(progress01);
				console.assert(waydone01 >= 0 && waydone01 <= 1);
				if (zoom) {
					state.λ = targetλ + wayλ * waydone01;
					ht.updateLayoutPath_(ht.state.transformation.cache.centerNode);
				}
				const animP = CaddC(newP, CmulR(way, waydone01));
				state.P = {
					re: state.P.re,
					im: state.P.im
				};
				CassignC(state.P, animP);
				ht.frames.request("transform");
			}
		});
	}
	/** Hypertree.stopAnimation (documented there). */
	function stopAnimation(ht) {
		if (ht.transition) {
			ht.transition.cancel();
			ht.transition = void 0;
		}
	}
	/** Hypertree.isAnimationRunning (documented there). */
	function isAnimationRunning(ht) {
		const view = ht.unitdisk && ht.unitdisk.isDraging;
		const wheel = ht.unitdisk && ht.unitdisk.isWheeling;
		const lowdetail = ht.transition ? ht.transition.lowdetail : false;
		return view || wheel || lowdetail;
	}
	var grad = [
		255,
		96,
		36,
		0
	];
	var bubbleSvgDef = `<defs>
        <radialGradient id="exampleGradient">
            <stop offset="58%"  stop-color="rgb(${grad[0]},${grad[0]},${grad[0]})" stop-opacity=".15"/>
            <stop offset="92%"  stop-color="rgb(${grad[1]},${grad[1]},${grad[1]})" stop-opacity=".15"/>
            <stop offset="98%"  stop-color="rgb(${grad[2]},${grad[2]},${grad[2]})" stop-opacity=".15"/>
            <stop offset="100%" stop-color="rgb(${grad[3]},${grad[3]},${grad[3]})" stop-opacity=".15"/>
        </radialGradient>
    </defs>`;
	var hypertreehtml = `<div class="unitdisk-nav">
        <svg width="100%" height="100%" preserveAspectRatio="xMidYMid meet" viewBox="-0 0 1000 1000">
            ${bubbleSvgDef}
        </svg>
    </div>`;
	/**
	* The hypertree: wires the stages (config, data, layout, filter, projection, layers,
	* interaction, animation) and exposes the api.
	*
	* Configuration: the model given to the constructor is an overlay over the defaults
	* (config/schema.ts); args is the resolved model, provenance says where each value
	* came from, configure() changes options at runtime.
	*/
	var Hypertree = class {
		/** the highlighted node (undefined: none) */
		get highlighted() {
			return this.highlighting.node;
		}
		/** The element the tree was created in (the constructor's parent). */
		get element() {
			return this.view_.parent;
		}
		constructor(view, args) {
			this.state = createState();
			this.log = [];
			this.isInitializing = false;
			this.lastCenterNode = void 0;
			this.highlighting = new Highlight(this);
			this.frames = new FrameScheduler((reason, keepInView) => {
				if (this.unitdisk) this.unitdisk.frame(reason, keepInView);
			});
			this.startView_ = null;
			this.startHolds = [];
			this.treeHidden = false;
			this.api = {
				/**
				* A new model (the data included): a new tree. Its navigation starts anew: P and λ
				* of the new tree's start (resetData, findInitλ), and with start overview or view
				* its start animation (startPromise, set anew on every call). Resolved when the
				* tree is initialized (not waiting for the start animation).
				*/
				setModel: (model) => {
					const init = this.loadModel(model);
					this.startHolds = [];
					this.startPromise = init.then(() => this.waitForStart()).then(() => this.playStart());
					this.startPromise.catch(() => {});
					return init;
				},
				/** @internal the loaders by their callbacks (tree/lifecycle.ts); applications: setLanguage, setModel */
				setLangloader: (ok, err, ll) => setLangloader(this, ok, err, ll),
				/** @internal */
				setDataloader: (ok, err, dl) => setDataloader(this, ok, err, dl),
				/**
				* Another language: the loader of the labels (lang.loader, e.g. fromLangFile) set and
				* run. The tree and the view stay; resolved when the labels are drawn.
				*/
				setLanguage: (loader) => new Promise((ok, err) => {
					if (!this.data) {
						this.args.lang.loader = loader;
						ok();
						return;
					}
					setLangloader(this, ok, err, loader);
				}),
				toggleSelection: (n) => select$2(this, n, !this.state.selections.includes(n)),
				select: (n) => select$2(this, n, true),
				deselect: (n) => select$2(this, n, false),
				clearSelection: () => clearSelection(this),
				setPathHead: (pathType, n) => {
					if (!this.isInitializing && !this.isAnimationRunning()) {
						setPathHead(this, pathType, n);
						this.update.pathes();
					}
				},
				selectQuery: (query, prop) => selectQuery(this, query),
				gotoHome: () => new Promise((ok, err) => this.animateTo(ok, err, {
					re: 0,
					im: 0
				}, null)),
				/**
				* The tree waits for this promise before it shows anything and plays its start
				* animation (navigation.start overview or view), e.g. until a loading screen is gone:
				* `ht.api.startAfter(loadingScreenGone)`, right after the constructor or setModel (for
				* that tree). Until then the tree is invisible, its disk stays (it is laid out and measured
				* as usual). A rejected promise counts as done.
				*/
				startAfter: (p) => {
					this.startHolds.push(Promise.resolve(p).catch(() => {}));
					this.setTreeHidden(true);
				},
				/** Animates to the start view (startView(): navigation.start), e.g. for a home button. */
				gotoStart: () => {
					const v = this.startView();
					return new Promise((ok, err) => this.animateTo(ok, err, v.P, v.λ));
				},
				/**
				* Animates a node to the center. Its path from the root is laid out at the current
				* zoom first (the layout is computed lazily, for visible nodes only), so a node that
				* was never visible can be the target (e.g. a search result).
				*/
				gotoNode: (n) => {
					const λ = this.state.transformation.state.λ;
					n.ancestors().reverse().forEach((a) => this.layout.place(a, λ, true));
					return new Promise((ok, err) => this.animateTo(ok, err, CmulR({
						re: n.layout.z.re,
						im: n.layout.z.im
					}, -1), null));
				},
				goto: (p, l) => new Promise((ok, err) => this.animateTo(ok, err, p, l)),
				gotoλ: (l) => new Promise((ok, err) => this.animateToλ(ok, err, l)),
				/**
				* A view with a good overview of the tree structure: { P, λ } with the root
				* at the bottom, the main branchings in the middle, the branches filling the
				* disk (layout/overview.ts). Only computes; the view stays.
				*/
				overview: (o) => {
					const state = this.state.transformation.state;
					const v = overview$1(this.data, (n, λ) => this.layout.place(n, λ), this.args.layout.rootWedge.orientation, state.λ, this.zoomBounds, o);
					this.layout.place(this.data, state.λ);
					v.P = this.projection.overviewClamp(v.P);
					return v;
				},
				/** Animates to api.overview(). */
				gotoOverview: (o) => {
					const v = this.api.overview(o);
					return new Promise((ok, err) => this.animateTo(ok, err, v.P, v.λ));
				},
				/**
				* Makes the bitmaps the layers draw texts with (the emojis: option asImage) for
				* every node of the tree, before they come into view. Made in a frame instead,
				* the first time a node shows up, one takes 100 to 400 ms on a slow phone and stops
				* a drag. E.g. behind a loading screen:
				* `initPromise.then(()=> ht.api.prepareImages(f=> bar(f)))`. onProgress(0..1);
				* resolved when they are there. The page stays responsive meanwhile.
				* With view.renderer 'webgl' also their textures (decoded and uploaded: the last
				* tenth of the progress), which the canvas otherwise makes when they first show.
				*/
				prepareImages: async (onProgress) => {
					const stack = this.data && this.unitdisk && this.unitdisk.layerStack;
					const layers = stack ? Object.values(stack.layers).filter((l) => typeof l.prepareImages === "function") : [];
					const nodes = layers.length ? this.data.descendants() : [];
					const gl = stack && stack.gl, share = gl ? .9 : 1;
					const hrefs = [];
					for (let i = 0; i < layers.length; i++) hrefs.push(...await layers[i].prepareImages(nodes, (f) => {
						if (onProgress) onProgress(share * (i + f) / layers.length);
					}) || []);
					if (gl && hrefs.length) await gl.preload(hrefs, (f) => {
						if (onProgress) onProgress(share + (1 - share) * f);
					});
					if (onProgress) onProgress(1);
				}
			};
			this.layerCtx = null;
			this.findingInitλ = false;
			this.update = {
				view: {
					parent: () => this.updateParent(),
					unitdisk: () => this.updateUnitdiskView()
				},
				data: () => this.unitdisk.update.data(),
				transformation: () => this.unitdisk.update.transformation(),
				pathes: () => this.unitdisk.update.pathes(),
				centernode: (centerNode) => {
					if (this.lastCenterNode && this.lastCenterNode.mergeId == centerNode.mergeId) return;
					this.lastCenterNode = centerNode;
					if (this.args.interaction.highlight.node === "center") this.highlighting.offer(centerNode, true);
					const pathStr = centerNode.ancestors().reduce((a, e) => `${e.precalc.label ? "  " + e.precalc.label + "  " : ""}${a ? "›" : ""}${a}`, "");
					if (this.args.interaction.onCenterNodeChange) this.args.interaction.onCenterNodeChange(centerNode, pathStr);
				}
			};
			this.onResize = null;
			this.transformationSource = null;
			this.growTo = null;
			this.view_ = view;
			this.initPromise = this.api.setModel(args);
			this.initPromise.then(() => sizeCaptions(this), () => {});
			watchCaptionSize(this);
		}
		/**
		* The start view { P, λ }: navigation.start (overview: api.overview(), view: a
		* given { P, λ }), fit: the view the tree started with (its position, the
		* zoom of the initialization). Computed once per tree.
		*/
		startView() {
			return startView(this);
		}
		/** @internal tree/animation.ts */
		playStart() {
			return playStart(this);
		}
		/** @internal the tree invisible until the holds are done, then its first frame of the start */
		async waitForStart() {
			const holds = this.startHolds;
			if (!holds.length) return;
			this.setTreeHidden(true);
			startView(this);
			await Promise.all(holds);
			showStartPoint(this);
			this.setTreeHidden(false);
		}
		/** @internal */
		setTreeHidden(on) {
			this.treeHidden = on;
			if (this.unitdisk && this.unitdisk.layerStack) this.unitdisk.layerStack.showTree(!on);
		}
		/** @internal tree/lifecycle.ts */
		loadModel(model) {
			return loadModel(this, model);
		}
		/** @internal tree/configure.ts */
		layerContext(model) {
			return layerContext(this, model);
		}
		/**
		* The complete defaults for this tree: the library's defaults with every default
		* layer's options (what ht.args is without any overlay). For tools that show what a
		* value would be if nothing set it.
		*/
		defaultArgs() {
			return defaultArgs(this);
		}
		/**
		* Numbers about the tree as it is drawn now, for a status line or a test: the nodes
		* of the data and the visible ones, the view, the node nearest to the center, and
		* the time each layer took for the last frame (ms).
		*/
		stats() {
			const cache = this.unitdisk && this.unitdisk.cache;
			const meta = this.unitdisk && this.unitdisk.layerStack && this.unitdisk.layerStack.d3meta;
			const s = this.state.transformation.state;
			const layerMs = {};
			if (meta) meta.names.forEach((n, i) => {
				layerMs[n] = meta.Δ[i];
			});
			return {
				nodes: this.data ? this.data.descendants().length : 0,
				visible: cache && cache.unculledNodes ? cache.unculledNodes.length : 0,
				λ: s.λ,
				P: {
					re: s.P.re,
					im: s.P.im
				},
				centerNode: cache ? cache.centerNode : void 0,
				layerMs,
				frameMs: Object.values(layerMs).reduce((a, b) => a + b, 0)
			};
		}
		/**
		* Changes options at runtime: the overlay is merged into the model and what the
		* changed options affect is updated (config/schema.ts
		* affects: the data, the layout, the label measures, the layer stack, a frame, the
		* styles). Returns the effect applied.
		*/
		configure(overlay) {
			return configure(this, overlay);
		}
		/**
		* The labels measured again and drawn (the effect 'labels'): after the label line
		* height (ht.state.captionHeight) changed (layers/caption-px.ts sizeCaptions).
		*/
		remeasureLabels() {
			this.applyEffects(["labels"]);
		}
		/**
		* Replaces the configuration: the model is resolved again from the library defaults
		* and the given overlays (like the constructor), and only what the changed options
		* affect is updated. The data, the view (P, θ, λ, clamped to the new zoom bounds),
		* the selection and the weight filter's state stay. For a configuration that also
		* takes options back (an overlay of another view: what the old one set and the new
		* one does not returns to its default), where configure() can only add.
		* Function values count as unchanged when their source text is the same (presets
		* create them anew); returns the strongest effect.
		*/
		reconfigure(model) {
			return reconfigure(this, model);
		}
		/** @internal tree/configure.ts */
		settleFilter(paths, effect) {
			return settleFilter(this, paths, effect);
		}
		/** @internal tree/configure.ts */
		applyEffects(effects) {
			return applyEffects(this, effects);
		}
		/** @internal tree/configure.ts */
		validateView(paths) {
			return validateView(this, paths);
		}
		/** @internal tree/configure.ts */
		keepAt(n, at) {
			return keepAt(this, n, at);
		}
		/** @internal tree/configure.ts */
		updateBounds() {
			return updateBounds(this);
		}
		/** @internal tree/configure.ts */
		applyEffect(effect) {
			return applyEffect(this, effect);
		}
		/** @internal */
		updateParent() {
			this.view_.parent.innerHTML = "";
			this.view_.html = HTML$1.parse(hypertreehtml)();
			this.view_.parent.appendChild(this.view_.html);
			this.updateUnitdiskView();
		}
		viewPosition() {
			const svg = this.view_.html.querySelector(".unitdisk-nav > svg");
			const s = svg.getBoundingClientRect(), p = this.view_.parent.getBoundingClientRect();
			const r = s.width > 0 && s.height > 0 ? s : p;
			const v = this.projection.viewBox(r.width, r.height, this.args.view.diskSize);
			svg.setAttribute("viewBox", v.viewBox);
			if (this.projection.followsSize && !this.onResize) {
				this.onResize = () => {
					if (!this.projection.followsSize || !this.view_.html) return;
					const p = this.viewPosition();
					const g = this.view_.html.querySelector(".unitdisk-nav > svg > .unitDisc");
					if (g) g.setAttribute("transform", p);
					if (this.data && !this.isInitializing) this.update.transformation();
				};
				window.addEventListener("resize", this.onResize);
				if (typeof ResizeObserver !== "undefined") {
					const o = new ResizeObserver(() => this.onResize());
					o.observe(this.view_.parent);
					o.observe(svg);
				}
			}
			return v.transform;
		}
		/** @internal */
		useTransformation() {
			const type = this.args.navigation.transformation.type, src = String(type);
			if (src === this.transformationSource) return;
			const s = this.state.transformation.state;
			this.state.transformation = createTransformation(type, {
				P: _objectSpread2$1({}, s.P),
				θ: _objectSpread2$1({}, s.θ),
				λ: s.λ
			});
			this.transformationSource = src;
		}
		/** @internal */
		updateUnitdiskView() {
			var udparent = this.view_.html.querySelector(".unitdisk-nav > svg");
			udparent.innerHTML = bubbleSvgDef;
			this.unitdisk = new UnitDisk({
				parent: udparent,
				className: "unitDisc",
				position: this.viewPosition(),
				hypertree: this
			}, {
				data: null,
				transformation: this.state.transformation,
				transform: (n) => this.unitdisk.args.transformation.transformPoint(n.layout.z),
				model: this.args,
				projection: this.projection
			});
			bindLayerContext(this);
		}
		/** @internal tree/lifecycle.ts */
		resetData() {
			return resetData(this);
		}
		/** @internal tree/lifecycle.ts */
		initData(d3h, t0, t1, dl) {
			return initData(this, d3h, t0, t1, dl);
		}
		/** @internal tree/lifecycle.ts */
		initTree(t0, t1, t2, nodecount, dl) {
			return initTree(this, t0, t1, t2, nodecount, dl);
		}
		/** @internal tree/lifecycle.ts */
		updateLang_(dl) {
			updateLang_(this, dl);
		}
		/** @internal Measures the labels again (layers/label-measure.ts); applications: remeasureLabels. */
		updateLabelLen_() {
			measureLabels(this);
		}
		/** @internal tree/animation.ts */
		updateLayoutPath_(preservingnode) {
			updateLayoutPath_(this, preservingnode);
		}
		drawDetailFrame() {
			this.update.data();
		}
		/** @internal tree/animation.ts */
		detailFrameAfterAnimation() {
			return detailFrameAfterAnimation(this);
		}
		animateUp(ok, err) {
			animateUp(this, ok, err);
		}
		/**
		* 1, or while the tree zooms up from a point (animateUp) the share of the zoom
		* reached: the size factor of labels, emojis and the highlight marker
		* (layers/label-geometry.ts rimScale).
		*/
		get growth() {
			return this.growTo ? Math.min(1, this.state.transformation.state.λ / this.growTo) : 1;
		}
		/**
		* The zoom bounds in effect [min, max]: navigation.zoom.min and max with minFill
		* applied for the loaded tree (ht.state.zoomBounds; before a tree is
		* loaded the configured ones).
		*/
		get zoomBounds() {
			const zoom = this.args.navigation.zoom;
			return this.state.zoomBounds || [zoom.min, zoom.max];
		}
		/** λ limited to the zoom bounds in effect (zoomBounds, inclusive). */
		clampλ(λ) {
			const [min, max] = this.zoomBounds;
			return Math.min(max, Math.max(min, λ));
		}
		animateToλ(ok, err, newλ) {
			animateToλ(this, ok, err, newλ);
		}
		/** Animates the translation to newP and, if newλ is given, the zoom to newλ. */
		animateTo(resolve, reject, newP, newλ) {
			animateTo(this, resolve, reject, newP, newλ);
		}
		/**
		* Stops a running animation (goto, gotoλ, ...) where it is. Called when a drag,
		* pinch or wheel starts: an animation that kept running fought with the drag, both
		* set the translation, and the tree jumped between both states on every frame
		* (flickering branches; e.g. dragging right after a click that started a goto).
		*/
		stopAnimation() {
			stopAnimation(this);
		}
		isAnimationRunning() {
			return isAnimationRunning(this);
		}
	};
	var _InputFile;
	var InputFile = class {
		static determineFileType(data) {
			try {
				JSON.parse(data);
				return this.json;
			} catch (e) {
				if (data.indexOf("skos") != -1) return this.skos;
				return this.treeML;
			}
		}
	};
	_InputFile = InputFile;
	_InputFile.json = "JSON";
	_InputFile.treeML = "TREEML";
	_InputFile.skos = "SKOS";
	var layers;
	(function(_layers) {
		_layers.CellLayer = CellLayer;
		_layers.ArcLayer = ArcLayer;
		_layers.NodeLayer = NodeLayer;
		_layers.ImageLayer = ImageLayer;
		_layers.SymbolLayer = SymbolLayer;
		_layers.LabelLayer = LabelLayer;
		_layers.LabelForceLayer = LabelForceLayer;
		_layers.LabelPlacementLayer = LabelPlacementLayer;
		_layers.BackgroundLayer = BackgroundLayer;
		_layers.FocusLayer = FocusLayer;
		_layers.InteractionLayer2 = InteractionLayer2;
	})(layers || (layers = {}));
	// \0@oxc-project+runtime@0.156.0/helpers/esm/typeof.js
	function _typeof(o) {
		"@babel/helpers - typeof";
		return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
			return typeof o;
		} : function(o) {
			return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
		}, _typeof(o);
	}
	// \0@oxc-project+runtime@0.156.0/helpers/esm/toPrimitive.js
	function toPrimitive(t, r) {
		if ("object" != _typeof(t) || !t) return t;
		var e = t[Symbol.toPrimitive];
		if (void 0 !== e) {
			var i = e.call(t, r || "default");
			if ("object" != _typeof(i)) return i;
			throw new TypeError("@@toPrimitive must return a primitive value.");
		}
		return ("string" === r ? String : Number)(t);
	}
	// \0@oxc-project+runtime@0.156.0/helpers/esm/toPropertyKey.js
	function toPropertyKey(t) {
		var i = toPrimitive(t, "string");
		return "symbol" == _typeof(i) ? i : i + "";
	}
	// \0@oxc-project+runtime@0.156.0/helpers/esm/defineProperty.js
	function _defineProperty(e, r, t) {
		return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
			value: t,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = t, e;
	}
	// \0@oxc-project+runtime@0.156.0/helpers/esm/objectSpread2.js
	function ownKeys(e, r) {
		var t = Object.keys(e);
		if (Object.getOwnPropertySymbols) {
			var o = Object.getOwnPropertySymbols(e);
			r && (o = o.filter(function(r) {
				return Object.getOwnPropertyDescriptor(e, r).enumerable;
			})), t.push.apply(t, o);
		}
		return t;
	}
	function _objectSpread2(e) {
		for (var r = 1; r < arguments.length; r++) {
			var t = null != arguments[r] ? arguments[r] : {};
			r % 2 ? ownKeys(Object(t), !0).forEach(function(r) {
				_defineProperty(e, r, t[r]);
			}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
				Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
			});
		}
		return e;
	}
	// src/presets.ts
	/**
	* A click on a node: application code (d3-hypertree only reports the click,
	* interaction.click.onClick; its click.action stays 'none'). A node with a branch page
	* (precalc.branchPage: the page's file, the c parameter of otol.html, set by the page's
	* langInitBFS) opens it, in this window with the user's choices (settings.withChoices);
	* with viaAncestor (the main page) also through its nearest ancestor with one. Any other
	* node moves to the center (d3-hypertree api.gotoNode). Until 2026-11-29 the branch preset
	* set click.action 'goto' and the pages' onClick opened the page: both ran; then
	* (2026-11-29/30) click.ts, which the pages passed in: not visible in the presets.
	*/
	var nodeClick = (viaAncestor, atCenter = false) => (n, m, layer) => {
		if (!n) return;
		const ht = layer.view.hypertree;
		const target = viaAncestor ? n.ancestors().find((a) => a.precalc.branchPage) : n;
		const file = target && target.precalc.branchPage;
		const centered = !atCenter || ht.unitdisk && ht.unitdisk.cache.centerNode === n;
		if (file && centered) window.location.href = withChoices(`/otol.html?c=${file}`);
		else ht.api.gotoNode(n);
	};
	var π = Math.PI;
	var LABEL_PX = 13;
	var isLeaf = (n) => !n.children || !n.children.length;
	var innerNodeScale = (d) => d.precalc.weightScale;
	/** The node radius of the pages: c for leaves and the root, scaled by the subtree weight for inner nodes. */
	var nodeInitR = (c) => (ud, d) => c * (d.children && d.parent ? innerNodeScale(d) : 1);
	var EASE_K = 4.5;
	var EASE_C = .38;
	var easeRaw = (t) => Math.tanh(EASE_K * (t - EASE_C));
	var EASE_0 = easeRaw(0);
	var EASE_1 = easeRaw(1);
	var fastStart = (t) => (easeRaw(t) - EASE_0) / (EASE_1 - EASE_0);
	/**
	* The start views set by hand for the old tree files (until 2026-11: a goto chain per
	* file in index.ts); every other tree (the files of the data pipeline, <clade>-16.1)
	* starts at the computed overview (d3-hypertree navigation.start 'overview': the root at the
	* bottom, the main branchings in the middle, the branches filling the disk). The tree
	* zooms up to it at the start, the home button goes back (api.gotoStart).
	*/
	var startViews = {
		"eukaryota": {
			P: {
				re: 0,
				im: .25
			},
			λ: .08
		},
		"metazoa": {
			P: {
				re: 0,
				im: .5
			},
			λ: .07
		},
		"insecta": {
			P: {
				re: 0,
				im: .35
			},
			λ: .15
		},
		"hymenoptera": {
			P: {
				re: 0,
				im: .5
			},
			λ: .15
		},
		"lophotrochozoa": {
			P: {
				re: 0,
				im: .5
			},
			λ: .22
		},
		"araneae": {
			P: {
				re: 0,
				im: .5
			},
			λ: .4
		},
		"embryophyta": {
			P: {
				re: 0,
				im: .65
			},
			λ: .1
		},
		"chondrichthyes": {
			P: {
				re: 0,
				im: .4
			},
			λ: .25
		},
		"tetrapoda": {
			P: {
				re: 0,
				im: .5
			},
			λ: .1
		},
		"vertebrata": {
			P: {
				re: 0,
				im: .5
			},
			λ: .1
		},
		"mammalia": {
			P: {
				re: 0,
				im: .7
			},
			λ: .2
		},
		"laurasiatheria": {
			P: {
				re: .05,
				im: .3
			},
			λ: .32
		},
		"carnivora": {
			P: {
				re: 0,
				im: .5
			},
			λ: .2
		},
		"primates": {
			P: {
				re: 0,
				im: .5
			},
			λ: .22
		},
		"sciuridae": {
			P: {
				re: 0,
				im: .5
			},
			λ: .15
		},
		"metatheria": {
			P: {
				re: 0,
				im: .5
			},
			λ: .15
		},
		"aves": {
			P: {
				re: .03,
				im: .73
			},
			λ: .1
		}
	};
	/**
	* The fill of the voronoi cells, a lambda of the node (the colors: the theme's CSS
	* variables, css/index-browser-light / -dark). A group with its own branch page (a
	* link; the page's langInitBFS: precalc.branchPage) the page's link color; on a branch
	* page a touch lighter where children are filtered out (n.hasOutChildren: hidden by the
	* weight filter or beyond the culling radius). The highlighted node is shown by its
	* cell (d3-hypertree preset highlight.cell: the theme's .hovered.cell). Selected cells
	* keep the theme's fill.
	*/
	var cellFill = (page) => (d) => {
		const n = d.data;
		if (n.selected) return void 0;
		if (n.hovered) return n.precalc.branchPage ? "var(--htol-highlight-link-cell)" : void 0;
		if (n.precalc.branchPage) return page === "main" ? "var(--htol-branch-cell)" : "var(--htol-branch-link-cell)";
		if (page === "branch" && n.hasOutChildren) return "var(--htol-filtered-cell)";
	};
	var linkWidth = (d) => .02 * d.distScale * d.precalc.weightScale * Math.pow(3, d.precalc.weightScale);
	var PATH_EDGE = .0208;
	/** What both pages share. */
	var common = () => ({
		layout: {
			weight: (n) => isLeaf(n) ? 1 : 0,
			childOrder: "balanced",
			rootWedge: { orientation: 3 * π / 2 }
		},
		navigation: { zoom: { minFill: .9 } },
		filter: { labels: {
			score: (n) => n.data.importance === void 0 ? void 0 : Math.expm1(n.data.importance),
			centerDistance: 0
		} },
		draw: {
			stem: { range: .8 },
			node: { radius: (ud, d) => (isLeaf(d) ? .0135 : nodeInitR(.0075)(ud, d)) * (d.hovered ? 1.7 : 1) },
			link: { width: linkWidth },
			caption: { size: (n, css) => `${LABEL_PX * css.var("--htol-label-script", 1)}px` }
		},
		layers: { options: {
			"cells": {
				invisible: false,
				hideOnDrag: false,
				strokeWidth: (n) => void 0,
				fill: cellFill("branch")
			},
			"nodes": { fill: (n) => n.hovered ? "var(--htol-hover)" : void 0 },
			"path-arcs": { strokeWidth: (d) => linkWidth(d) + PATH_EDGE * d.dampedDistScale },
			"labels": { invisible: true },
			"labels-force": {
				invisible: false,
				hideOnDrag: false,
				hoverLabel: true,
				rootLabel: true,
				rootLabelHighlight: true,
				hoverTransition: false,
				background: false,
				color: (n) => n.hovered && n.precalc.branchPage ? "var(--htol-link-label)" : void 0
			},
			"emojis": { scale: .69 },
			"emoji-backgrounds": {
				invisible: false,
				padding: 1.4,
				stroke: () => "none"
			},
			"symbols": { invisible: true }
		} },
		interaction: {
			highlight: { labelFallback: "ancestor" },
			animation: {
				duration: 525,
				easing: fastStart
			}
		}
	});
	/** A branch page: one clade of the Open Tree of Life. */
	var clade = (o = {}) => ({
		layout: _objectSpread2(_objectSpread2({}, o.childOrder ? { childOrder: o.childOrder } : {}), {}, { rootWedge: { angle: 1.8 * π / 2 } }),
		filter: { relatedness: {
			up: [
				1,
				.8,
				.6,
				.4
			],
			beyond: .3,
			min: .05,
			below: [1],
			boost: 2,
			boostRadius: .5,
			reference: "middle",
			named: true,
			culling: true,
			labels: true,
			ancestors: true
		} },
		layers: { options: { "labels-force": { hoverPathLabels: true } } },
		navigation: {
			start: _objectSpread2({}, o.clade && startViews[o.clade] ? _objectSpread2({ type: "view" }, startViews[o.clade]) : { type: "overview" }),
			zoom: { max: .35 }
		},
		interaction: { click: { onClick: nodeClick(false, true) } }
	});
	/**
	* The views of a branch page (?view=, settings.ts): the projection (d3-hypertree
	* view.projection) and what the view needs besides. Composed over clade();
	* until 2026-11-28 conditions in branch(), now clade().
	*/
	var views = {
		disk: () => ({
			view: { projection: { type: "poincare" } },
			draw: { stem: { range: Math.sin(10 * π / 180) } },
			layers: { options: { "stem-arc": { curvature: -1 } } }
		}),
		rect: () => ({
			view: { projection: { type: "schwarz-christoffel" } },
			layers: { options: { "λ": { invisible: true } } },
			navigation: { zoom: { max: .4 } }
		}),
		ball: () => ({ view: { projection: { type: "equal-area" } } }),
		glatzhofer: () => ({ view: { projection: { type: "glatzhofer" } } }),
		band: () => ({ view: { projection: { type: "band" } } }),
		"half-band": () => ({ view: { projection: { type: "half-band" } } })
	};
	/**
	* The rectangle on a phone (over views.rect and phone()): exactly as wide as the
	* screen (its edges are the rim: wider, they were cut off; the disk is a little wider,
	* phone()). Until 2026-11-29 also the emojis back to the disk's size (views.rect made
	* them 30 % larger; no longer).
	*/
	var phoneRect = () => ({ view: { diskSize: 1 } });
	/**
	* The main page: the overview of all branches, a label only for the node under the
	* mouse (every node labelOnHover, the page's langInitBFS; on a phone see phone()).
	*/
	var overview = () => ({
		layout: { rootWedge: { angle: .7 * π / 2 } },
		layers: { options: {
			"labels-force": {
				maxLabels: 25,
				hoverPathLabels: true
			},
			"cells": { fill: cellFill("main") }
		} },
		navigation: {
			start: {
				type: "view",
				P: {
					re: .025,
					im: .755
				},
				λ: .0525
			},
			zoom: { max: .08 }
		},
		interaction: { click: { onClick: nodeClick(true) } }
	});
	/**
	* The phone version: fewer nodes, fewer labels, the disk a little wider than the
	* screen. Nothing can be hovered on a phone: the main page shows the labels of all its
	* branches all the time (the page's langInitBFS drops labelOnHover for them).
	* The cells were off on the phone for a few hours (2026-11-28, the drag −10 %) and are
	* on again (the user's choice). labels-placed instead of labels-force was tried and
	* dropped: the drag +18 %.
	* No mouse: the node nearest to the center is highlighted, as the node under the mouse
	* on the desktop (the hover path, its labels, the label fallback; d3-hypertree
	* interaction.highlight.node); highlight 'live': also while dragging, 'settled': when
	* the view stands still (settings.highlightUpdate, ?highlight=settled). Until
	* 2026-11-29 a preset of its own (centerHighlight); it is one config node.
	*/
	var phone = (page, highlight = "live") => ({
		view: { diskSize: 1.05 },
		layers: { options: {
			"labels-force": { maxLabels: 12 },
			"cells": { strokeWidth: () => ".75px" }
		} },
		interaction: { highlight: {
			node: "center",
			update: highlight
		} }
	});
	/**
	* The number of nodes (d3-hypertree filter.culling.weightFilter.visibleNodes) per renderer,
	* page and device: as many as keep a drag smooth. Measured 2026-12-01 (test/audit-updates.mjs
	* --plain, Mammalia, the first drag; main thread per tree frame, 16.7 ms = 60 fps):
	* svg 750–1000 nodes 28–33 ms; webgl.filtered 1000: 12–13 ms, 1500: 14–16 ms,
	* 2000: 18–19 ms; webgl.all about 0.5 ms more (its filter). The main page has 1071
	* nodes: 1000–1500 shows them all with each renderer (6–7 ms with webgl). Phone (CPU ×4):
	* svg 400 nodes 81–84 ms; webgl 400: 26–27 ms, 700: 34–36 ms, 1000: 46–52 ms.
	*/
	var NODES = {
		"svg": {
			branch: [750, 1e3],
			main: [1e3, 1500],
			phone: [250, 400]
		},
		"webgl.filtered": {
			branch: [1100, 1500],
			main: [1e3, 1500],
			phone: [800, 1e3]
		},
		"webgl.all": {
			branch: [1e3, 1300],
			main: [1e3, 1500],
			phone: [800, 1e3]
		}
	};
	/**
	* The renderers of the pages: the library's preset renderer.<name> and the number of
	* nodes that renderer draws smoothly on the page and device (NODES). The page's presets
	* (overview, clade, phone) set no number of nodes: the renderer's preset does, last.
	*/
	var renderers = Object.fromEntries(Object.keys(NODES).map((r) => [r, (o = {}) => {
		const [min, max] = NODES[r][o.phone ? "phone" : o.page === "main" ? "main" : "branch"];
		return composeOverlays(presets["renderer." + r](), { filter: { culling: { weightFilter: { visibleNodes: {
			min,
			max
		} } } } });
	}]));
	var treeOfLife = {
		common,
		clade,
		overview,
		views,
		phone,
		phoneRect,
		renderers,
		/**
		* The overlay of a page, composed in this order: the highlighted node as its
		* voronoi cell (d3-hypertree preset highlight.cell; until 2026-11-27 the marker, a
		* disk 2.3 label fonts high moving along the tree), common, the page (overview or
		* clade), its view (views; the main page: the disk), the phone version if asked
		* (phone, and phoneRect for the rectangle), the renderer with its number of nodes
		* (renderers; default webgl.filtered). The label size is common's
		* (draw.caption.size: the script's factor from the CSS by the tree element's lang).
		*/
		page: (which, o = {}) => composeOverlays(presets["highlight.cell"](), common(), which === "main" ? overview() : clade(o), views[o.view || "disk"](), o.phone ? phone(which, o.highlight) : {}, o.phone && o.view === "rect" ? phoneRect() : {}, renderers[o.renderer || "webgl.filtered"]({
			page: which,
			phone: o.phone
		}))
	};
	// src/emoji.ts
	var emojimap = {
		"Macaca mulatta": "🐒",
		"Gorilla gorilla": "🦍",
		"Pongo pygmaeus": "🦧",
		"Pan troglodytes": "🐵",
		"Cacajao calvus": "🙈",
		"Alouatta palliata": "🙉",
		"Macaca fuscata": "🙊",
		"Homo sapiens": "🧔🏽",
		"Canis lupus familiaris": "🐕",
		"Canis lupus": "🐺",
		"Vulpes vulpes": "🦊",
		"Procyon lotor": "🦝",
		"Felis catus": "🐈",
		"Panthera leo": "🦁",
		"Panthera tigris": "🐅",
		"Panthera pardus": "🐆",
		"Equus caballus": "🐎",
		"Monodon monoceros": "🦄",
		"Equus burchellii": "🦓",
		"Equus asinus": "🫏",
		"Alces alces": "🫎",
		"Cervus elaphus": "🦌",
		"Bison bison": "🦬",
		"Bos taurus": "🐄",
		"Bos primigenius": "🐂",
		"Bubalus bubalis": "🐃",
		"Sus scrofa domesticus": "🐖",
		"Sus scrofa": "🐗",
		"Ovis aries": "🐏",
		"Ovis orientalis": "🐑",
		"Capra hircus": "🐐",
		"Camelus dromedarius": "🐪",
		"Camelus bactrianus": "🐫",
		"Lama glama": "🦙",
		"Giraffa camelopardalis": "🦒",
		"Loxodonta africana": "🐘",
		"Mammuthus primigenius": "🦣",
		"Ceratotherium simum": "🦏",
		"Hippopotamus amphibius": "🦛",
		"Mus musculus": "🐁",
		"Rattus norvegicus": "🐀",
		"Mesocricetus auratus": "🐹",
		"Oryctolagus cuniculus": "🐇",
		"Sciurus vulgaris": "🐿️",
		"Castor fiber": "🦫",
		"Erinaceus europaeus": "🦔",
		"Pipistrellus pipistrellus": "🦇",
		"Ursus arctos": "🐻",
		"Ursus maritimus": "🐻‍❄️",
		"Phascolarctos cinereus": "🐨",
		"Ailuropoda melanoleuca": "🐼",
		"Bradypus variegatus": "🦥",
		"Lutra lutra": "🦦",
		"Mephitis mephitis": "🦨",
		"Osphranter rufus": "🦘",
		"Meles meles": "🦡",
		"Balaenoptera musculus": "🐳",
		"Physeter catodon": "🐋",
		"Tursiops truncatus": "🐬",
		"Phoca vitulina": "🦭",
		"Meleagris gallopavo": "🦃",
		"Gallus gallus": "🐓",
		"Gallus gallus gallus": "🐣",
		"Passer domesticus": "🐦",
		"Corvus corax": "🐦‍⬛",
		"Aptenodytes forsteri": "🐧",
		"Columba livia": "🕊️",
		"Haliaeetus leucocephalus": "🦅",
		"Anas platyrhynchos": "🦆",
		"Cygnus olor": "🦢",
		"Bubo bubo": "🦉",
		"Raphus cucullatus": "🦤",
		"Phoenicopterus roseus": "🦩",
		"Pavo cristatus": "🦚",
		"Ara macao": "🦜",
		"Anser anser": "🪿",
		"Serinus canaria": "🐤",
		"Crocodylus niloticus": "🐊",
		"Chelonia mydas": "🐢",
		"Iguana iguana": "🦎",
		"Python regius": "🐍",
		"Varanus komodoensis": "🐉",
		"Draco volans": "🐲",
		"Dinosauria": "🦕",
		"Tyrannosaurus": "🦖",
		"Rana temporaria": "🐸",
		"Gadus morhua": "🐟",
		"Amphiprion ocellaris": "🐠",
		"Takifugu rubripes": "🐡",
		"Carcharodon carcharias": "🦈",
		"Salmo salar": "🍣",
		"Octopoda": "🐙",
		"Sepiidae": "🦑",
		"Brachyura": "🦀",
		"Nephrops": "🦞",
		"Crangon": "🦐",
		"Ostrea": "🦪",
		"Charonia": "🐚",
		"Acropora millepora": "🪸",
		"Aurelia aurita": "🪼",
		"Cnidaria": "👻",
		"Spongia officinalis": "🧽",
		"Asterias": "✴️",
		"Cornu aspersum": "🐌",
		"Danaus plexippus": "🦋",
		"Bombyx": "🐛",
		"Formica rufa": "🐜",
		"Apis mellifera": "🐝",
		"Lucanus cervus": "🪲",
		"Coccinella septempunctata": "🐞",
		"Gryllus campestris": "🦗",
		"Blatta": "🪳",
		"Araneus": "🕷️",
		"Argiope": "🕸️",
		"Androctonus": "🦂",
		"Aedes aegypti": "🦟",
		"Musca domestica": "🪰",
		"Lumbricus terrestris complex": "🪱",
		"Caenorhabditis": "〰️",
		"Saccharomyces cerevisiae": "🧬",
		"Plasmodium falciparum": "🦠",
		"Amanita muscaria": "🍄",
		"Agaricus bisporus": "🍄‍🟫",
		"Prunus serrulata": "🌸",
		"Prunus mume": "💮",
		"Nelumbo": "🪷",
		"Magnolia officinalis": "🏵️",
		"Rosa chinensis": "🌹",
		"Rosa multiflora": "🥀",
		"Hibiscus sabdariffa": "🌺",
		"Helianthus annuus": "🌻",
		"Leucanthemum vulgare": "🌼",
		"Tulipa armena": "🌷",
		"Lavandula angustifolia": "🪻",
		"Embryophyta": "🌱",
		"Monstera": "🪴",
		"Picea abies": "🌲",
		"Abies alba": "🎄",
		"Quercus robur": "🌳",
		"Phoenix loureiroi": "🌴",
		"Cocos": "🥥",
		"Opuntia engelmannii": "🌵",
		"Triticum aestivum": "🌾",
		"Polypodium someyae": "🌿",
		"Trifolium subterraneum": "☘️",
		"Trifolium lupinaster": "🍀",
		"Acer saccharum": "🍁",
		"Fagus sylvatica": "🍂",
		"Fagus grandifolia": "🍃",
		"Bryophyta": "🥗",
		"Vitis vinifera": "🍇",
		"Cucumis melo": "🍈",
		"Citrullus lanatus": "🍉",
		"Citrus medica": "🍋",
		"Musa acuminata": "🍌",
		"Ananas comosus": "🍍",
		"Malus coronaria": "🍎",
		"Malus baccata": "🍏",
		"Prunus persica": "🍑",
		"Prunus serotina": "🍒",
		"Fragaria vesca": "🍓",
		"Vaccinium smallii": "🫐",
		"Actinidia deliciosa": "🥝",
		"Solanum peruvianum": "🍅",
		"Olea europaea": "🫒",
		"Persea americana": "🥑",
		"Daucus carota": "🥕",
		"Zea mays": "🌽",
		"Capsicum annuum": "🌶️",
		"Cucumis sativus": "🥒",
		"Brassica rapa": "🥬",
		"Brassica oleracea": "🥦",
		"Allium canadense": "🧄",
		"Allium": "🧅",
		"Arachis hypogaea": "🥜",
		"Phaseolus vulgaris": "🫘",
		"Castanea": "🌰",
		"Zingiber": "🫚",
		"Pisum sativum": "🫛",
		"Ipomoea pes-caprae": "🍠",
		"Phyllostachys aureosulcata": "🎋",
		"Cucurbita pepo": "🎃",
		"Coffea liberica": "☕",
		"Camellia sinensis": "🍵",
		"Humulus lupulus": "🍺",
		"Oryza sativa": "🍚",
		"Saccharum officinarum complex": "🍬",
		"Nicotiana": "🚬",
		Alouatta: "🙉",
		Cacajao: "🙈",
		Macaca: "🙊",
		Delphinidae: "🐬",
		Mysticeti: "🐋",
		Elephas: "🐘",
		Afrotheria: "🐘",
		Hippotigris: "🦓",
		Giraffidae: "🦒",
		Caprinae: "🐐",
		Ovis: "🐏",
		Cervidae: "🦌",
		Camelidae: "🐪",
		Bovinae: "🐂",
		Suina: "🐗",
		Perissodactyla: "🐎",
		Rhinoceros: "🦏",
		Sciuridae: "🐿️",
		Pan: "🐵",
		Gorilla: "🦍",
		Hystricidae: "🐀",
		Castoridae: "🐀️",
		Muridae: "🐁",
		Rodentia: "🐭",
		Rattus: "🐀",
		Cricetidae: "🐹",
		Chiroptera: "🦇",
		Canidae: "🐕",
		Vulpes: "🦊",
		Felidae: "🐅",
		Felis: "🐈",
		Ursidae: "🐻",
		"Ailuropoda": "🐼",
		"Leopardus": "🐆",
		Haplorrhini: "🐒",
		Diprotodontia: "🐨",
		Lagomorpha: "🐇",
		Insectivora: "🦔",
		Macropodidae: "🦘",
		Procyonidae: "🦝",
		Melinae: "🦡",
		Anura: "🐸",
		Salamandroidea: "🐉",
		Passeriformes: "🐦",
		Archosauria: "🐊",
		Theropoda: "🦖",
		Testudines: "🐢",
		Squamata: "🦎",
		Serpentes: "🐍",
		Columbiformes: "🕊",
		Galliformes: "🐓",
		Anatidae: "🦆",
		Accipitridae: "🦅",
		"Sphenisciformes Sharpe": "🐧",
		Meleagridinae: "🦃",
		Strigiformes: "🦉",
		Sphenisciformes: "🐧",
		Tunicata: "〰️",
		Clupeocephala: "🐟",
		Percomorphaceae: "🐠",
		Salmonidae: "🍣",
		Thunnini: "🍣",
		Tetraodontidae: "🐡",
		Selachii: "🦈",
		Cyclostomata: "️️️️️️〰️",
		Gastropoda: "🐌",
		Incirrata: "🐙",
		Platyhelminthes: "〰️",
		Malacostraca: "🦀",
		Copepoda: "🦐",
		Araneae: "🕷️",
		Scorpiones: "🦂",
		Nematoda: "〰️",
		Apoidea: "🐝",
		Myriapoda: "🐛",
		Formicidae: "🐜",
		Hemiptera: "🐞",
		Coleoptera: "🐞",
		Odonata: "🐉",
		Orthoptera: "🦗",
		Lepidoptera: "🦋",
		"Lophotrochozoa": "🐚",
		Clitellata: "〰️",
		"Echinodermata": "✴️",
		Diptera: "🦟",
		Porifera: "🧽",
		Palaeacanthocephala: "〰️",
		Basidiomycota: "🍄",
		Polypodiidae: "🌿",
		Acrogymnospermae: "🌲",
		Solanaceae: "🍅",
		Trifolium: "☘️",
		Papilionoideae: "🍀",
		Magnoliidae: "🏵",
		Cactineae: "🌵",
		Liliaceae: "🌷",
		Rosales: "🌼",
		Hibiscus: "🌺",
		Cucurbitales: "🎃",
		Rosa: "🌹",
		Cannabaceae: "🍺",
		Nicotianoideae: "🚬",
		Heliantheae: "🌻",
		Asteraceae: "🌻",
		Ipomoea: "🍠",
		Sapindaceae: "🍁",
		Hippocastanaceae: "🌰",
		Fragaria: "🍓",
		Citrus: "🍋",
		Pyrus: "🍐",
		Capsicum: "🌶️",
		Triticeae: "🌾",
		Bambusoideae: "🎋",
		Poaceae: "🌽",
		Zea: "🌽",
		Musaceae: "🍌",
		Cucumis: "🥒",
		Citrullus: "🍉",
		Solanum: "🍆🥔",
		Daucus: "🥕",
		Apioideae: "🥕",
		Arecales: "🌴",
		Cocoseae: "🥥",
		Abies: "🎄",
		Bromeliaceae: "🍍",
		Actinidiaceae: "🥝",
		Vitaceae: "🍇",
		Asterids: "🍆",
		Eudicots: "🍆",
		Persea: "🥑",
		Orchidaceae: "🌺",
		Arachis: "🥜",
		Brassicales: "🥦",
		Citreae: "🍋",
		Prunus: "🍑",
		Oryzeae: "🍚",
		Coffeeae: "☕",
		Theaceae: "🍵",
		Saccharinae: "🍬",
		Theobroma: "🍫",
		"tetrapoda": "🦎",
		"vertebrata": "🐟",
		"carnivora": "🐼",
		"mammalia": "🐁",
		"primates": "🐒",
		"laurasiatheria": "🦔",
		"afrotheria": "🐘",
		"xenarthra": "🐘",
		"embryophyta": "🌱",
		"magnoliidae": "🏵️",
		"rosaceae": "🌹",
		"metatheria": "🐨",
		"metazoa": "️️️〰️",
		"eukaryota": "🦠",
		"aves": "🦉",
		"araneae": "🕷️",
		"xenotheriea": "🍄",
		"chondrichthyes": "🦈",
		"hymenoptera": "🐝",
		"lophotrochozoa": "🐙",
		"insecta": "🦗",
		"sciuridae": "🐿️",
		"Path": "🏈",
		"Full Binary Tree": "⚽",
		"High Degree": "🎱",
		"Unitvectors": "🏀",
		"Spiral": "🏐",
		"Lama": "🦙",
		"Hippopotamidae": "🦛",
		"Cygnus": "🦢",
		"Polyplectron": "🦚",
		"Psittaciformes": "🦜",
		"Nephropidae": "🦞",
		"Mangifera": "🥭",
		"Lactuca": "🥬"
	};
	// src/ducd.ts
	var HTML = class {
		static parse(htmlstr) {
			return function() {
				if (navigator.userAgent.includes("Edge") || navigator.userAgent.includes("MSIE")) {
					var div = document.createElement("div");
					div.innerHTML = htmlstr;
					return div.firstChild;
				} else {
					var template = document.createElement("template");
					template.innerHTML = htmlstr;
					return template.content.firstElementChild;
				}
			};
		}
	};
	// node_modules/d3-selection/dist/d3-selection.mjs
	var xhtml = "http://www.w3.org/1999/xhtml";
	var namespaces = {
		svg: "http://www.w3.org/2000/svg",
		xhtml,
		xlink: "http://www.w3.org/1999/xlink",
		xml: "http://www.w3.org/XML/1998/namespace",
		xmlns: "http://www.w3.org/2000/xmlns/"
	};
	function namespace(name) {
		var prefix = name += "", i = prefix.indexOf(":");
		if (i >= 0 && (prefix = name.slice(0, i)) !== "xmlns") name = name.slice(i + 1);
		return namespaces.hasOwnProperty(prefix) ? {
			space: namespaces[prefix],
			local: name
		} : name;
	}
	function creatorInherit(name) {
		return function() {
			var document = this.ownerDocument, uri = this.namespaceURI;
			return uri === xhtml && document.documentElement.namespaceURI === xhtml ? document.createElement(name) : document.createElementNS(uri, name);
		};
	}
	function creatorFixed(fullname) {
		return function() {
			return this.ownerDocument.createElementNS(fullname.space, fullname.local);
		};
	}
	function creator(name) {
		var fullname = namespace(name);
		return (fullname.local ? creatorFixed : creatorInherit)(fullname);
	}
	function none() {}
	function selector(selector) {
		return selector == null ? none : function() {
			return this.querySelector(selector);
		};
	}
	function selection_select(select) {
		if (typeof select !== "function") select = selector(select);
		for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) for (var group = groups[j], n = group.length, subgroup = subgroups[j] = new Array(n), node, subnode, i = 0; i < n; ++i) if ((node = group[i]) && (subnode = select.call(node, node.__data__, i, group))) {
			if ("__data__" in node) subnode.__data__ = node.__data__;
			subgroup[i] = subnode;
		}
		return new Selection(subgroups, this._parents);
	}
	function array(x) {
		return x == null ? [] : Array.isArray(x) ? x : Array.from(x);
	}
	function empty() {
		return [];
	}
	function selectorAll(selector) {
		return selector == null ? empty : function() {
			return this.querySelectorAll(selector);
		};
	}
	function arrayAll(select) {
		return function() {
			return array(select.apply(this, arguments));
		};
	}
	function selection_selectAll(select) {
		if (typeof select === "function") select = arrayAll(select);
		else select = selectorAll(select);
		for (var groups = this._groups, m = groups.length, subgroups = [], parents = [], j = 0; j < m; ++j) for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) if (node = group[i]) {
			subgroups.push(select.call(node, node.__data__, i, group));
			parents.push(node);
		}
		return new Selection(subgroups, parents);
	}
	function matcher(selector) {
		return function() {
			return this.matches(selector);
		};
	}
	function childMatcher(selector) {
		return function(node) {
			return node.matches(selector);
		};
	}
	var find = Array.prototype.find;
	function childFind(match) {
		return function() {
			return find.call(this.children, match);
		};
	}
	function childFirst() {
		return this.firstElementChild;
	}
	function selection_selectChild(match) {
		return this.select(match == null ? childFirst : childFind(typeof match === "function" ? match : childMatcher(match)));
	}
	var filter = Array.prototype.filter;
	function children() {
		return Array.from(this.children);
	}
	function childrenFilter(match) {
		return function() {
			return filter.call(this.children, match);
		};
	}
	function selection_selectChildren(match) {
		return this.selectAll(match == null ? children : childrenFilter(typeof match === "function" ? match : childMatcher(match)));
	}
	function selection_filter(match) {
		if (typeof match !== "function") match = matcher(match);
		for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) for (var group = groups[j], n = group.length, subgroup = subgroups[j] = [], node, i = 0; i < n; ++i) if ((node = group[i]) && match.call(node, node.__data__, i, group)) subgroup.push(node);
		return new Selection(subgroups, this._parents);
	}
	function sparse(update) {
		return new Array(update.length);
	}
	function selection_enter() {
		return new Selection(this._enter || this._groups.map(sparse), this._parents);
	}
	function EnterNode(parent, datum) {
		this.ownerDocument = parent.ownerDocument;
		this.namespaceURI = parent.namespaceURI;
		this._next = null;
		this._parent = parent;
		this.__data__ = datum;
	}
	EnterNode.prototype = {
		constructor: EnterNode,
		appendChild: function(child) {
			return this._parent.insertBefore(child, this._next);
		},
		insertBefore: function(child, next) {
			return this._parent.insertBefore(child, next);
		},
		querySelector: function(selector) {
			return this._parent.querySelector(selector);
		},
		querySelectorAll: function(selector) {
			return this._parent.querySelectorAll(selector);
		}
	};
	function constant(x) {
		return function() {
			return x;
		};
	}
	function bindIndex(parent, group, enter, update, exit, data) {
		var i = 0, node, groupLength = group.length, dataLength = data.length;
		for (; i < dataLength; ++i) if (node = group[i]) {
			node.__data__ = data[i];
			update[i] = node;
		} else enter[i] = new EnterNode(parent, data[i]);
		for (; i < groupLength; ++i) if (node = group[i]) exit[i] = node;
	}
	function bindKey(parent, group, enter, update, exit, data, key) {
		var i, node, nodeByKeyValue = /* @__PURE__ */ new Map(), groupLength = group.length, dataLength = data.length, keyValues = new Array(groupLength), keyValue;
		for (i = 0; i < groupLength; ++i) if (node = group[i]) {
			keyValues[i] = keyValue = key.call(node, node.__data__, i, group) + "";
			if (nodeByKeyValue.has(keyValue)) exit[i] = node;
			else nodeByKeyValue.set(keyValue, node);
		}
		for (i = 0; i < dataLength; ++i) {
			keyValue = key.call(parent, data[i], i, data) + "";
			if (node = nodeByKeyValue.get(keyValue)) {
				update[i] = node;
				node.__data__ = data[i];
				nodeByKeyValue.delete(keyValue);
			} else enter[i] = new EnterNode(parent, data[i]);
		}
		for (i = 0; i < groupLength; ++i) if ((node = group[i]) && nodeByKeyValue.get(keyValues[i]) === node) exit[i] = node;
	}
	function datum(node) {
		return node.__data__;
	}
	function selection_data(value, key) {
		if (!arguments.length) return Array.from(this, datum);
		var bind = key ? bindKey : bindIndex, parents = this._parents, groups = this._groups;
		if (typeof value !== "function") value = constant(value);
		for (var m = groups.length, update = new Array(m), enter = new Array(m), exit = new Array(m), j = 0; j < m; ++j) {
			var parent = parents[j], group = groups[j], groupLength = group.length, data = arraylike(value.call(parent, parent && parent.__data__, j, parents)), dataLength = data.length, enterGroup = enter[j] = new Array(dataLength), updateGroup = update[j] = new Array(dataLength);
			bind(parent, group, enterGroup, updateGroup, exit[j] = new Array(groupLength), data, key);
			for (var i0 = 0, i1 = 0, previous, next; i0 < dataLength; ++i0) if (previous = enterGroup[i0]) {
				if (i0 >= i1) i1 = i0 + 1;
				while (!(next = updateGroup[i1]) && ++i1 < dataLength);
				previous._next = next || null;
			}
		}
		update = new Selection(update, parents);
		update._enter = enter;
		update._exit = exit;
		return update;
	}
	function arraylike(data) {
		return typeof data === "object" && "length" in data ? data : Array.from(data);
	}
	function selection_exit() {
		return new Selection(this._exit || this._groups.map(sparse), this._parents);
	}
	function selection_join(onenter, onupdate, onexit) {
		var enter = this.enter(), update = this, exit = this.exit();
		if (typeof onenter === "function") {
			enter = onenter(enter);
			if (enter) enter = enter.selection();
		} else enter = enter.append(onenter + "");
		if (onupdate != null) {
			update = onupdate(update);
			if (update) update = update.selection();
		}
		if (onexit == null) exit.remove();
		else onexit(exit);
		return enter && update ? enter.merge(update).order() : update;
	}
	function selection_merge(context) {
		var selection = context.selection ? context.selection() : context;
		for (var groups0 = this._groups, groups1 = selection._groups, m0 = groups0.length, m1 = groups1.length, m = Math.min(m0, m1), merges = new Array(m0), j = 0; j < m; ++j) for (var group0 = groups0[j], group1 = groups1[j], n = group0.length, merge = merges[j] = new Array(n), node, i = 0; i < n; ++i) if (node = group0[i] || group1[i]) merge[i] = node;
		for (; j < m0; ++j) merges[j] = groups0[j];
		return new Selection(merges, this._parents);
	}
	function selection_order() {
		for (var groups = this._groups, j = -1, m = groups.length; ++j < m;) for (var group = groups[j], i = group.length - 1, next = group[i], node; --i >= 0;) if (node = group[i]) {
			if (next && node.compareDocumentPosition(next) ^ 4) next.parentNode.insertBefore(node, next);
			next = node;
		}
		return this;
	}
	function selection_sort(compare) {
		if (!compare) compare = ascending;
		function compareNode(a, b) {
			return a && b ? compare(a.__data__, b.__data__) : !a - !b;
		}
		for (var groups = this._groups, m = groups.length, sortgroups = new Array(m), j = 0; j < m; ++j) {
			for (var group = groups[j], n = group.length, sortgroup = sortgroups[j] = new Array(n), node, i = 0; i < n; ++i) if (node = group[i]) sortgroup[i] = node;
			sortgroup.sort(compareNode);
		}
		return new Selection(sortgroups, this._parents).order();
	}
	function ascending(a, b) {
		return a < b ? -1 : a > b ? 1 : a >= b ? 0 : NaN;
	}
	function selection_call() {
		var callback = arguments[0];
		arguments[0] = this;
		callback.apply(null, arguments);
		return this;
	}
	function selection_nodes() {
		return Array.from(this);
	}
	function selection_node() {
		for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) for (var group = groups[j], i = 0, n = group.length; i < n; ++i) {
			var node = group[i];
			if (node) return node;
		}
		return null;
	}
	function selection_size() {
		let size = 0;
		for (const node of this) ++size;
		return size;
	}
	function selection_empty() {
		return !this.node();
	}
	function selection_each(callback) {
		for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) if (node = group[i]) callback.call(node, node.__data__, i, group);
		return this;
	}
	function attrRemove(name) {
		return function() {
			this.removeAttribute(name);
		};
	}
	function attrRemoveNS(fullname) {
		return function() {
			this.removeAttributeNS(fullname.space, fullname.local);
		};
	}
	function attrConstant(name, value) {
		return function() {
			this.setAttribute(name, value);
		};
	}
	function attrConstantNS(fullname, value) {
		return function() {
			this.setAttributeNS(fullname.space, fullname.local, value);
		};
	}
	function attrFunction(name, value) {
		return function() {
			var v = value.apply(this, arguments);
			if (v == null) this.removeAttribute(name);
			else this.setAttribute(name, v);
		};
	}
	function attrFunctionNS(fullname, value) {
		return function() {
			var v = value.apply(this, arguments);
			if (v == null) this.removeAttributeNS(fullname.space, fullname.local);
			else this.setAttributeNS(fullname.space, fullname.local, v);
		};
	}
	function selection_attr(name, value) {
		var fullname = namespace(name);
		if (arguments.length < 2) {
			var node = this.node();
			return fullname.local ? node.getAttributeNS(fullname.space, fullname.local) : node.getAttribute(fullname);
		}
		return this.each((value == null ? fullname.local ? attrRemoveNS : attrRemove : typeof value === "function" ? fullname.local ? attrFunctionNS : attrFunction : fullname.local ? attrConstantNS : attrConstant)(fullname, value));
	}
	function defaultView(node) {
		return node.ownerDocument && node.ownerDocument.defaultView || node.document && node || node.defaultView;
	}
	function styleRemove(name) {
		return function() {
			this.style.removeProperty(name);
		};
	}
	function styleConstant(name, value, priority) {
		return function() {
			this.style.setProperty(name, value, priority);
		};
	}
	function styleFunction(name, value, priority) {
		return function() {
			var v = value.apply(this, arguments);
			if (v == null) this.style.removeProperty(name);
			else this.style.setProperty(name, v, priority);
		};
	}
	function selection_style(name, value, priority) {
		return arguments.length > 1 ? this.each((value == null ? styleRemove : typeof value === "function" ? styleFunction : styleConstant)(name, value, priority == null ? "" : priority)) : styleValue(this.node(), name);
	}
	function styleValue(node, name) {
		return node.style.getPropertyValue(name) || defaultView(node).getComputedStyle(node, null).getPropertyValue(name);
	}
	function propertyRemove(name) {
		return function() {
			delete this[name];
		};
	}
	function propertyConstant(name, value) {
		return function() {
			this[name] = value;
		};
	}
	function propertyFunction(name, value) {
		return function() {
			var v = value.apply(this, arguments);
			if (v == null) delete this[name];
			else this[name] = v;
		};
	}
	function selection_property(name, value) {
		return arguments.length > 1 ? this.each((value == null ? propertyRemove : typeof value === "function" ? propertyFunction : propertyConstant)(name, value)) : this.node()[name];
	}
	function classArray(string) {
		return string.trim().split(/^|\s+/);
	}
	function classList(node) {
		return node.classList || new ClassList(node);
	}
	function ClassList(node) {
		this._node = node;
		this._names = classArray(node.getAttribute("class") || "");
	}
	ClassList.prototype = {
		add: function(name) {
			if (this._names.indexOf(name) < 0) {
				this._names.push(name);
				this._node.setAttribute("class", this._names.join(" "));
			}
		},
		remove: function(name) {
			var i = this._names.indexOf(name);
			if (i >= 0) {
				this._names.splice(i, 1);
				this._node.setAttribute("class", this._names.join(" "));
			}
		},
		contains: function(name) {
			return this._names.indexOf(name) >= 0;
		}
	};
	function classedAdd(node, names) {
		var list = classList(node), i = -1, n = names.length;
		while (++i < n) list.add(names[i]);
	}
	function classedRemove(node, names) {
		var list = classList(node), i = -1, n = names.length;
		while (++i < n) list.remove(names[i]);
	}
	function classedTrue(names) {
		return function() {
			classedAdd(this, names);
		};
	}
	function classedFalse(names) {
		return function() {
			classedRemove(this, names);
		};
	}
	function classedFunction(names, value) {
		return function() {
			(value.apply(this, arguments) ? classedAdd : classedRemove)(this, names);
		};
	}
	function selection_classed(name, value) {
		var names = classArray(name + "");
		if (arguments.length < 2) {
			var list = classList(this.node()), i = -1, n = names.length;
			while (++i < n) if (!list.contains(names[i])) return false;
			return true;
		}
		return this.each((typeof value === "function" ? classedFunction : value ? classedTrue : classedFalse)(names, value));
	}
	function textRemove() {
		this.textContent = "";
	}
	function textConstant(value) {
		return function() {
			this.textContent = value;
		};
	}
	function textFunction(value) {
		return function() {
			var v = value.apply(this, arguments);
			this.textContent = v == null ? "" : v;
		};
	}
	function selection_text(value) {
		return arguments.length ? this.each(value == null ? textRemove : (typeof value === "function" ? textFunction : textConstant)(value)) : this.node().textContent;
	}
	function htmlRemove() {
		this.innerHTML = "";
	}
	function htmlConstant(value) {
		return function() {
			this.innerHTML = value;
		};
	}
	function htmlFunction(value) {
		return function() {
			var v = value.apply(this, arguments);
			this.innerHTML = v == null ? "" : v;
		};
	}
	function selection_html(value) {
		return arguments.length ? this.each(value == null ? htmlRemove : (typeof value === "function" ? htmlFunction : htmlConstant)(value)) : this.node().innerHTML;
	}
	function raise() {
		if (this.nextSibling) this.parentNode.appendChild(this);
	}
	function selection_raise() {
		return this.each(raise);
	}
	function lower() {
		if (this.previousSibling) this.parentNode.insertBefore(this, this.parentNode.firstChild);
	}
	function selection_lower() {
		return this.each(lower);
	}
	function selection_append(name) {
		var create = typeof name === "function" ? name : creator(name);
		return this.select(function() {
			return this.appendChild(create.apply(this, arguments));
		});
	}
	function constantNull() {
		return null;
	}
	function selection_insert(name, before) {
		var create = typeof name === "function" ? name : creator(name), select = before == null ? constantNull : typeof before === "function" ? before : selector(before);
		return this.select(function() {
			return this.insertBefore(create.apply(this, arguments), select.apply(this, arguments) || null);
		});
	}
	function remove() {
		var parent = this.parentNode;
		if (parent) parent.removeChild(this);
	}
	function selection_remove() {
		return this.each(remove);
	}
	function selection_cloneShallow() {
		var clone = this.cloneNode(false), parent = this.parentNode;
		return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
	}
	function selection_cloneDeep() {
		var clone = this.cloneNode(true), parent = this.parentNode;
		return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
	}
	function selection_clone(deep) {
		return this.select(deep ? selection_cloneDeep : selection_cloneShallow);
	}
	function selection_datum(value) {
		return arguments.length ? this.property("__data__", value) : this.node().__data__;
	}
	function contextListener(listener) {
		return function(event) {
			listener.call(this, event, this.__data__);
		};
	}
	function parseTypenames(typenames) {
		return typenames.trim().split(/^|\s+/).map(function(t) {
			var name = "", i = t.indexOf(".");
			if (i >= 0) name = t.slice(i + 1), t = t.slice(0, i);
			return {
				type: t,
				name
			};
		});
	}
	function onRemove(typename) {
		return function() {
			var on = this.__on;
			if (!on) return;
			for (var j = 0, i = -1, m = on.length, o; j < m; ++j) if (o = on[j], (!typename.type || o.type === typename.type) && o.name === typename.name) this.removeEventListener(o.type, o.listener, o.options);
			else on[++i] = o;
			if (++i) on.length = i;
			else delete this.__on;
		};
	}
	function onAdd(typename, value, options) {
		return function() {
			var on = this.__on, o, listener = contextListener(value);
			if (on) {
				for (var j = 0, m = on.length; j < m; ++j) if ((o = on[j]).type === typename.type && o.name === typename.name) {
					this.removeEventListener(o.type, o.listener, o.options);
					this.addEventListener(o.type, o.listener = listener, o.options = options);
					o.value = value;
					return;
				}
			}
			this.addEventListener(typename.type, listener, options);
			o = {
				type: typename.type,
				name: typename.name,
				value,
				listener,
				options
			};
			if (!on) this.__on = [o];
			else on.push(o);
		};
	}
	function selection_on(typename, value, options) {
		var typenames = parseTypenames(typename + ""), i, n = typenames.length, t;
		if (arguments.length < 2) {
			var on = this.node().__on;
			if (on) {
				for (var j = 0, m = on.length, o; j < m; ++j) for (i = 0, o = on[j]; i < n; ++i) if ((t = typenames[i]).type === o.type && t.name === o.name) return o.value;
			}
			return;
		}
		on = value ? onAdd : onRemove;
		for (i = 0; i < n; ++i) this.each(on(typenames[i], value, options));
		return this;
	}
	function dispatchEvent(node, type, params) {
		var window = defaultView(node), event = window.CustomEvent;
		if (typeof event === "function") event = new event(type, params);
		else {
			event = window.document.createEvent("Event");
			if (params) event.initEvent(type, params.bubbles, params.cancelable), event.detail = params.detail;
			else event.initEvent(type, false, false);
		}
		node.dispatchEvent(event);
	}
	function dispatchConstant(type, params) {
		return function() {
			return dispatchEvent(this, type, params);
		};
	}
	function dispatchFunction(type, params) {
		return function() {
			return dispatchEvent(this, type, params.apply(this, arguments));
		};
	}
	function selection_dispatch(type, params) {
		return this.each((typeof params === "function" ? dispatchFunction : dispatchConstant)(type, params));
	}
	function* selection_iterator() {
		for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) if (node = group[i]) yield node;
	}
	var root = [null];
	function Selection(groups, parents) {
		this._groups = groups;
		this._parents = parents;
	}
	function selection() {
		return new Selection([[document.documentElement]], root);
	}
	function selection_selection() {
		return this;
	}
	Selection.prototype = selection.prototype = {
		constructor: Selection,
		select: selection_select,
		selectAll: selection_selectAll,
		selectChild: selection_selectChild,
		selectChildren: selection_selectChildren,
		filter: selection_filter,
		data: selection_data,
		enter: selection_enter,
		exit: selection_exit,
		join: selection_join,
		merge: selection_merge,
		selection: selection_selection,
		order: selection_order,
		sort: selection_sort,
		call: selection_call,
		nodes: selection_nodes,
		node: selection_node,
		size: selection_size,
		empty: selection_empty,
		each: selection_each,
		attr: selection_attr,
		style: selection_style,
		property: selection_property,
		classed: selection_classed,
		text: selection_text,
		html: selection_html,
		raise: selection_raise,
		lower: selection_lower,
		append: selection_append,
		insert: selection_insert,
		remove: selection_remove,
		clone: selection_clone,
		datum: selection_datum,
		on: selection_on,
		dispatch: selection_dispatch,
		[Symbol.iterator]: selection_iterator
	};
	function select(selector) {
		return typeof selector === "string" ? new Selection([[document.querySelector(selector)]], [document.documentElement]) : new Selection([[selector]], root);
	}
	var nextId = 0;
	function local$1() {
		return new Local();
	}
	function Local() {
		this._ = "@" + (++nextId).toString(36);
	}
	Local.prototype = local$1.prototype = {
		constructor: Local,
		get: function(node) {
			var id = this._;
			while (!(id in node)) if (!(node = node.parentNode)) return;
			return node[id];
		},
		set: function(node, value) {
			return node[this._] = value;
		},
		remove: function(node) {
			return this._ in node && delete node[this._];
		},
		toString: function() {
			return this._;
		}
	};
	function selectAll(selector) {
		return typeof selector === "string" ? new Selection([document.querySelectorAll(selector)], [document.documentElement]) : new Selection([array(selector)], root);
	}
	// src/components/navigation/navigation-sidebar.html.ts
	var htmlnavheader = `<li>
        <div class="user-view">
            <div class="background"><img src="img/loader_seq.gif"></div>
            <a href="#!user"><img class="circle" src="img/loader_seq.gif"></a>
            <a href="#!name"><span class="name">John Doe</span></a>
            <a href="#!email"><span class="email">jdandturk@gmail.com</span></a>
        </div>
    </li>`;
	var htmlcombo = `<li>
        <div class="input-field">
            <select>
                <option value="1">Positive arc</option>
                <option value="2">Negative arc</option>
                <option value="2">Line</option>
            </select>
            <label>Line style</label>
        </div>
    </li>`;
	var htmlnav = `<ul id="slide-out" class="side-nav">
        <li class="no-padding">
            ${htmlnavheader}
            <li><div class="divider"></div></li>
            <ul class="collapsible collapsible-accordion">
                <li>
                    <a class="waves-effect" style="padding: 0 16px;" href="#!">
                        <i class="material-icons">file_upload</i>Upload skos || json || d3json || d3csv
                    </a>
                </li>
                <li>
                    <a class="collapsible-header waves-effect">
                        <i class="material-icons">code-setting</i>UnitDisk&lt;N&gt;
                    </a>
                    <div class="collapsible-body">
                        <ul>
                            <li><a class="waves-effect">Data source</a></li>
                            <li><a class="waves-effect">Renderer</a></li>
                            <li><a class="waves-effect">Layout</a></li>
                            <li><a class="waves-effect">Weight</a></li>
                        </ul>
                    </div>
                </li>

                <li>
                    <a class="collapsible-header waves-effect">
                        <i class="material-icons">toll</i>LayerStack&lt;N&gt;
                    </a>
                    <div class="collapsible-body">
                        <ul>
                            <li><div style="height:1.3em;"></div></li>
                            ${htmlcombo}
                            ${htmlcombo}
                            <li>
        <div class="input-field-bool">
            <input type="checkbox" class="filled-in" id="filled-in-box" checked="checked" />
            <label for="filled-in-box">Filled in</label>
        </div>
    </li>
                            <li><div style="height:.5em;"></div></li>
                        </ul>
                    </div>
                </li>

                <li>
                    <a class="collapsible-header waves-effect">
                        <i class="material-icons">layers</i>Layers
                    </a>
                    <div class="collapsible-body">
                        <ul>                            
                            <li><a class="waves-effect">Background</a></li>
                            <li><a class="waves-effect">Cells</a></li>
                            <li><a class="waves-effect">Links</a></li>
                            <li><a class="waves-effect">Nodes</a></li>
                            <li><a class="waves-effect">Captions</a></li>
                        </ul>
                    </div>
                </li>
            </ul>
        </li>
    </ul>

    <button id="navlink"
            class="btn btn-small waves-effect waves-orange"
            data-activates="slide-out">
        <i class="material-icons">menu</i>
    </button>`;
	/*!
	* Materialize v1.0.0 (http://materializecss.com)
	* Copyright 2014-2017 Materialize
	* MIT License (https://raw.githubusercontent.com/Dogfalo/materialize/master/LICENSE)
	*/
	/*! cash-dom 1.3.5, https://github.com/kenwheeler/cash @license MIT */
	/**
	* Get time in ms
	* @license https://raw.github.com/jashkenas/underscore/master/LICENSE
	* @type {function}
	* @return {number}
	*/
	/**
	* Returns a function, that, when invoked, will only be triggered at most once
	* during a given window of time. Normally, the throttled function will run
	* as much as it can, without ever going more than once per `wait` duration;
	* but if you'd like to disable the execution on the leading edge, pass
	* `{leading: false}`. To disable execution on the trailing edge, ditto.
	* @license https://raw.github.com/jashkenas/underscore/master/LICENSE
	* @param {function} func
	* @param {number} wait
	* @param {Object=} options
	* @returns {Function}
	*/
	/*!
	* Waves v0.6.4
	* http://fian.my.id/Waves
	*
	* Copyright 2014 Alfiana E. Sibuea and other contributors
	* Released under the MIT license
	* https://github.com/fians/Waves/blob/master/LICENSE
	*/
	// src/components/overlay/strings.ts
	var import_materialize = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module, this$1) => {
		var _get = function get(object, property, receiver) {
			if (object === null) object = Function.prototype;
			var desc = Object.getOwnPropertyDescriptor(object, property);
			if (desc === void 0) {
				var parent = Object.getPrototypeOf(object);
				if (parent === null) return;
				else return get(parent, property, receiver);
			} else if ("value" in desc) return desc.value;
			else {
				var getter = desc.get;
				if (getter === void 0) return;
				return getter.call(receiver);
			}
		};
		var _createClass = function() {
			function defineProperties(target, props) {
				for (var i = 0; i < props.length; i++) {
					var descriptor = props[i];
					descriptor.enumerable = descriptor.enumerable || false;
					descriptor.configurable = true;
					if ("value" in descriptor) descriptor.writable = true;
					Object.defineProperty(target, descriptor.key, descriptor);
				}
			}
			return function(Constructor, protoProps, staticProps) {
				if (protoProps) defineProperties(Constructor.prototype, protoProps);
				if (staticProps) defineProperties(Constructor, staticProps);
				return Constructor;
			};
		}();
		function _possibleConstructorReturn(self, call) {
			if (!self) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
			return call && (typeof call === "object" || typeof call === "function") ? call : self;
		}
		function _inherits(subClass, superClass) {
			if (typeof superClass !== "function" && superClass !== null) throw new TypeError("Super expression must either be null or a function, not " + typeof superClass);
			subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: {
				value: subClass,
				enumerable: false,
				writable: true,
				configurable: true
			} });
			if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass;
		}
		function _classCallCheck(instance, Constructor) {
			if (!(instance instanceof Constructor)) throw new TypeError("Cannot call a class as a function");
		}
		(function(factory) {
			window.cash = factory();
		})(function() {
			var doc = document, win = window, ArrayProto = Array.prototype, slice = ArrayProto.slice, filter = ArrayProto.filter, push = ArrayProto.push;
			var noop = function() {}, isFunction = function(item) {
				return typeof item === typeof noop && item.call;
			}, isString = function(item) {
				return typeof item === "string";
			};
			var idMatch = /^#[\w-]*$/, classMatch = /^\.[\w-]*$/, htmlMatch = /<.+>/, singlet = /^\w+$/;
			function find(selector, context) {
				context = context || doc;
				return classMatch.test(selector) ? context.getElementsByClassName(selector.slice(1)) : singlet.test(selector) ? context.getElementsByTagName(selector) : context.querySelectorAll(selector);
			}
			var frag;
			function parseHTML(str) {
				if (!frag) {
					frag = doc.implementation.createHTMLDocument(null);
					var base = frag.createElement("base");
					base.href = doc.location.href;
					frag.head.appendChild(base);
				}
				frag.body.innerHTML = str;
				return frag.body.childNodes;
			}
			function onReady(fn) {
				if (doc.readyState !== "loading") fn();
				else doc.addEventListener("DOMContentLoaded", fn);
			}
			function Init(selector, context) {
				if (!selector) return this;
				if (selector.cash && selector !== win) return selector;
				var elems = selector, i = 0, length;
				if (isString(selector)) elems = idMatch.test(selector) ? doc.getElementById(selector.slice(1)) : htmlMatch.test(selector) ? parseHTML(selector) : find(selector, context);
				else if (isFunction(selector)) {
					onReady(selector);
					return this;
				}
				if (!elems) return this;
				if (elems.nodeType || elems === win) {
					this[0] = elems;
					this.length = 1;
				} else {
					length = this.length = elems.length;
					for (; i < length; i++) this[i] = elems[i];
				}
				return this;
			}
			function cash(selector, context) {
				return new Init(selector, context);
			}
			var fn = cash.fn = cash.prototype = Init.prototype = {
				cash: true,
				length: 0,
				push,
				splice: ArrayProto.splice,
				map: ArrayProto.map,
				init: Init
			};
			Object.defineProperty(fn, "constructor", { value: cash });
			cash.parseHTML = parseHTML;
			cash.noop = noop;
			cash.isFunction = isFunction;
			cash.isString = isString;
			cash.extend = fn.extend = function(target) {
				target = target || {};
				var args = slice.call(arguments), length = args.length, i = 1;
				if (args.length === 1) {
					target = this;
					i = 0;
				}
				for (; i < length; i++) {
					if (!args[i]) continue;
					for (var key in args[i]) if (args[i].hasOwnProperty(key)) target[key] = args[i][key];
				}
				return target;
			};
			function each(collection, callback) {
				var l = collection.length, i = 0;
				for (; i < l; i++) if (callback.call(collection[i], collection[i], i, collection) === false) break;
			}
			function matches(el, selector) {
				var m = el && (el.matches || el.webkitMatchesSelector || el.mozMatchesSelector || el.msMatchesSelector || el.oMatchesSelector);
				return !!m && m.call(el, selector);
			}
			function getCompareFunction(selector) {
				return isString(selector) ? matches : selector.cash ? function(el) {
					return selector.is(el);
				} : function(el, selector) {
					return el === selector;
				};
			}
			function unique(collection) {
				return cash(slice.call(collection).filter(function(item, index, self) {
					return self.indexOf(item) === index;
				}));
			}
			cash.extend({
				merge: function(first, second) {
					var len = +second.length, i = first.length, j = 0;
					for (; j < len; i++, j++) first[i] = second[j];
					first.length = i;
					return first;
				},
				each,
				matches,
				unique,
				isArray: Array.isArray,
				isNumeric: function(n) {
					return !isNaN(parseFloat(n)) && isFinite(n);
				}
			});
			var uid = cash.uid = "_cash" + Date.now();
			function getDataCache(node) {
				return node[uid] = node[uid] || {};
			}
			function setData(node, key, value) {
				return getDataCache(node)[key] = value;
			}
			function getData(node, key) {
				var c = getDataCache(node);
				if (c[key] === void 0) c[key] = node.dataset ? node.dataset[key] : cash(node).attr("data-" + key);
				return c[key];
			}
			function removeData(node, key) {
				var c = getDataCache(node);
				if (c) delete c[key];
				else if (node.dataset) delete node.dataset[key];
				else cash(node).removeAttr("data-" + name);
			}
			fn.extend({
				data: function(name, value) {
					if (isString(name)) return value === void 0 ? getData(this[0], name) : this.each(function(v) {
						return setData(v, name, value);
					});
					for (var key in name) this.data(key, name[key]);
					return this;
				},
				removeData: function(key) {
					return this.each(function(v) {
						return removeData(v, key);
					});
				}
			});
			var notWhiteMatch = /\S+/g;
			function getClasses(c) {
				return isString(c) && c.match(notWhiteMatch);
			}
			function hasClass(v, c) {
				return v.classList ? v.classList.contains(c) : new RegExp("(^| )" + c + "( |$)", "gi").test(v.className);
			}
			function addClass(v, c, spacedName) {
				if (v.classList) v.classList.add(c);
				else if (spacedName.indexOf(" " + c + " ")) v.className += " " + c;
			}
			function removeClass(v, c) {
				if (v.classList) v.classList.remove(c);
				else v.className = v.className.replace(c, "");
			}
			fn.extend({
				addClass: function(c) {
					var classes = getClasses(c);
					return classes ? this.each(function(v) {
						var spacedName = " " + v.className + " ";
						each(classes, function(c) {
							addClass(v, c, spacedName);
						});
					}) : this;
				},
				attr: function(name, value) {
					if (!name) return;
					if (isString(name)) {
						if (value === void 0) return this[0] ? this[0].getAttribute ? this[0].getAttribute(name) : this[0][name] : void 0;
						return this.each(function(v) {
							if (v.setAttribute) v.setAttribute(name, value);
							else v[name] = value;
						});
					}
					for (var key in name) this.attr(key, name[key]);
					return this;
				},
				hasClass: function(c) {
					var check = false, classes = getClasses(c);
					if (classes && classes.length) this.each(function(v) {
						check = hasClass(v, classes[0]);
						return !check;
					});
					return check;
				},
				prop: function(name, value) {
					if (isString(name)) return value === void 0 ? this[0][name] : this.each(function(v) {
						v[name] = value;
					});
					for (var key in name) this.prop(key, name[key]);
					return this;
				},
				removeAttr: function(name) {
					return this.each(function(v) {
						if (v.removeAttribute) v.removeAttribute(name);
						else delete v[name];
					});
				},
				removeClass: function(c) {
					if (!arguments.length) return this.attr("class", "");
					var classes = getClasses(c);
					return classes ? this.each(function(v) {
						each(classes, function(c) {
							removeClass(v, c);
						});
					}) : this;
				},
				removeProp: function(name) {
					return this.each(function(v) {
						delete v[name];
					});
				},
				toggleClass: function(c, state) {
					if (state !== void 0) return this[state ? "addClass" : "removeClass"](c);
					var classes = getClasses(c);
					return classes ? this.each(function(v) {
						var spacedName = " " + v.className + " ";
						each(classes, function(c) {
							if (hasClass(v, c)) removeClass(v, c);
							else addClass(v, c, spacedName);
						});
					}) : this;
				}
			});
			fn.extend({
				add: function(selector, context) {
					return unique(cash.merge(this, cash(selector, context)));
				},
				each: function(callback) {
					each(this, callback);
					return this;
				},
				eq: function(index) {
					return cash(this.get(index));
				},
				filter: function(selector) {
					if (!selector) return this;
					var comparator = isFunction(selector) ? selector : getCompareFunction(selector);
					return cash(filter.call(this, function(e) {
						return comparator(e, selector);
					}));
				},
				first: function() {
					return this.eq(0);
				},
				get: function(index) {
					if (index === void 0) return slice.call(this);
					return index < 0 ? this[index + this.length] : this[index];
				},
				index: function(elem) {
					var child = elem ? cash(elem)[0] : this[0], collection = elem ? this : cash(child).parent().children();
					return slice.call(collection).indexOf(child);
				},
				last: function() {
					return this.eq(-1);
				}
			});
			var camelCase = function() {
				var camelRegex = /(?:^\w|[A-Z]|\b\w)/g, whiteSpace = /[\s-_]+/g;
				return function(str) {
					return str.replace(camelRegex, function(letter, index) {
						return letter[index === 0 ? "toLowerCase" : "toUpperCase"]();
					}).replace(whiteSpace, "");
				};
			}();
			var getPrefixedProp = function() {
				var cache = {}, style = document.createElement("div").style;
				return function(prop) {
					prop = camelCase(prop);
					if (cache[prop]) return cache[prop];
					var ucProp = prop.charAt(0).toUpperCase() + prop.slice(1);
					each((prop + " " + [
						"webkit",
						"moz",
						"ms",
						"o"
					].join(ucProp + " ") + ucProp).split(" "), function(p) {
						if (p in style) {
							cache[p] = prop = cache[prop] = p;
							return false;
						}
					});
					return cache[prop];
				};
			}();
			cash.prefixedProp = getPrefixedProp;
			cash.camelCase = camelCase;
			fn.extend({ css: function(prop, value) {
				if (isString(prop)) {
					prop = getPrefixedProp(prop);
					return arguments.length > 1 ? this.each(function(v) {
						return v.style[prop] = value;
					}) : win.getComputedStyle(this[0])[prop];
				}
				for (var key in prop) this.css(key, prop[key]);
				return this;
			} });
			function compute(el, prop) {
				return parseInt(win.getComputedStyle(el[0], null)[prop], 10) || 0;
			}
			each(["Width", "Height"], function(v) {
				var lower = v.toLowerCase();
				fn[lower] = function() {
					return this[0].getBoundingClientRect()[lower];
				};
				fn["inner" + v] = function() {
					return this[0]["client" + v];
				};
				fn["outer" + v] = function(margins) {
					return this[0]["offset" + v] + (margins ? compute(this, "margin" + (v === "Width" ? "Left" : "Top")) + compute(this, "margin" + (v === "Width" ? "Right" : "Bottom")) : 0);
				};
			});
			function registerEvent(node, eventName, callback) {
				var eventCache = getData(node, "_cashEvents") || setData(node, "_cashEvents", {});
				eventCache[eventName] = eventCache[eventName] || [];
				eventCache[eventName].push(callback);
				node.addEventListener(eventName, callback);
			}
			function removeEvent(node, eventName, callback) {
				var events = getData(node, "_cashEvents"), eventCache = events && events[eventName], index;
				if (!eventCache) return;
				if (callback) {
					node.removeEventListener(eventName, callback);
					index = eventCache.indexOf(callback);
					if (index >= 0) eventCache.splice(index, 1);
				} else {
					each(eventCache, function(event) {
						node.removeEventListener(eventName, event);
					});
					eventCache = [];
				}
			}
			fn.extend({
				off: function(eventName, callback) {
					return this.each(function(v) {
						return removeEvent(v, eventName, callback);
					});
				},
				on: function(eventName, delegate, callback, runOnce) {
					var originalCallback;
					if (!isString(eventName)) {
						for (var key in eventName) this.on(key, delegate, eventName[key]);
						return this;
					}
					if (isFunction(delegate)) {
						callback = delegate;
						delegate = null;
					}
					if (eventName === "ready") {
						onReady(callback);
						return this;
					}
					if (delegate) {
						originalCallback = callback;
						callback = function(e) {
							var t = e.target;
							while (!matches(t, delegate)) {
								if (t === this || t === null) return t = false;
								t = t.parentNode;
							}
							if (t) originalCallback.call(t, e);
						};
					}
					return this.each(function(v) {
						var finalCallback = callback;
						if (runOnce) finalCallback = function() {
							callback.apply(this, arguments);
							removeEvent(v, eventName, finalCallback);
						};
						registerEvent(v, eventName, finalCallback);
					});
				},
				one: function(eventName, delegate, callback) {
					return this.on(eventName, delegate, callback, true);
				},
				ready: onReady,
				/**
				* Modified
				* Triggers browser event
				* @param String eventName
				* @param Object data - Add properties to event object
				*/
				trigger: function(eventName, data) {
					if (document.createEvent) {
						var evt = document.createEvent("HTMLEvents");
						evt.initEvent(eventName, true, false);
						evt = this.extend(evt, data);
						return this.each(function(v) {
							return v.dispatchEvent(evt);
						});
					}
				}
			});
			function encode(name, value) {
				return "&" + encodeURIComponent(name) + "=" + encodeURIComponent(value).replace(/%20/g, "+");
			}
			function getSelectMultiple_(el) {
				var values = [];
				each(el.options, function(o) {
					if (o.selected) values.push(o.value);
				});
				return values.length ? values : null;
			}
			function getSelectSingle_(el) {
				var selectedIndex = el.selectedIndex;
				return selectedIndex >= 0 ? el.options[selectedIndex].value : null;
			}
			function getValue(el) {
				var type = el.type;
				if (!type) return null;
				switch (type.toLowerCase()) {
					case "select-one": return getSelectSingle_(el);
					case "select-multiple": return getSelectMultiple_(el);
					case "radio": return el.checked ? el.value : null;
					case "checkbox": return el.checked ? el.value : null;
					default: return el.value ? el.value : null;
				}
			}
			fn.extend({
				serialize: function() {
					var query = "";
					each(this[0].elements || this, function(el) {
						if (el.disabled || el.tagName === "FIELDSET") return;
						var name = el.name;
						switch (el.type.toLowerCase()) {
							case "file":
							case "reset":
							case "submit":
							case "button": break;
							case "select-multiple":
								var values = getValue(el);
								if (values !== null) each(values, function(value) {
									query += encode(name, value);
								});
								break;
							default:
								var value = getValue(el);
								if (value !== null) query += encode(name, value);
						}
					});
					return query.substr(1);
				},
				val: function(value) {
					if (value === void 0) return getValue(this[0]);
					return this.each(function(v) {
						return v.value = value;
					});
				}
			});
			function insertElement(el, child, prepend) {
				if (prepend) {
					var first = el.childNodes[0];
					el.insertBefore(child, first);
				} else el.appendChild(child);
			}
			function insertContent(parent, child, prepend) {
				var str = isString(child);
				if (!str && child.length) {
					each(child, function(v) {
						return insertContent(parent, v, prepend);
					});
					return;
				}
				each(parent, str ? function(v) {
					return v.insertAdjacentHTML(prepend ? "afterbegin" : "beforeend", child);
				} : function(v, i) {
					return insertElement(v, i === 0 ? child : child.cloneNode(true), prepend);
				});
			}
			fn.extend({
				after: function(selector) {
					cash(selector).insertAfter(this);
					return this;
				},
				append: function(content) {
					insertContent(this, content);
					return this;
				},
				appendTo: function(parent) {
					insertContent(cash(parent), this);
					return this;
				},
				before: function(selector) {
					cash(selector).insertBefore(this);
					return this;
				},
				clone: function() {
					return cash(this.map(function(v) {
						return v.cloneNode(true);
					}));
				},
				empty: function() {
					this.html("");
					return this;
				},
				html: function(content) {
					if (content === void 0) return this[0].innerHTML;
					var source = content.nodeType ? content[0].outerHTML : content;
					return this.each(function(v) {
						return v.innerHTML = source;
					});
				},
				insertAfter: function(selector) {
					var _this = this;
					cash(selector).each(function(el, i) {
						var parent = el.parentNode, sibling = el.nextSibling;
						_this.each(function(v) {
							parent.insertBefore(i === 0 ? v : v.cloneNode(true), sibling);
						});
					});
					return this;
				},
				insertBefore: function(selector) {
					var _this2 = this;
					cash(selector).each(function(el, i) {
						var parent = el.parentNode;
						_this2.each(function(v) {
							parent.insertBefore(i === 0 ? v : v.cloneNode(true), el);
						});
					});
					return this;
				},
				prepend: function(content) {
					insertContent(this, content, true);
					return this;
				},
				prependTo: function(parent) {
					insertContent(cash(parent), this, true);
					return this;
				},
				remove: function() {
					return this.each(function(v) {
						if (!!v.parentNode) return v.parentNode.removeChild(v);
					});
				},
				text: function(content) {
					if (content === void 0) return this[0].textContent;
					return this.each(function(v) {
						return v.textContent = content;
					});
				}
			});
			var docEl = doc.documentElement;
			fn.extend({
				position: function() {
					var el = this[0];
					return {
						left: el.offsetLeft,
						top: el.offsetTop
					};
				},
				offset: function() {
					var rect = this[0].getBoundingClientRect();
					return {
						top: rect.top + win.pageYOffset - docEl.clientTop,
						left: rect.left + win.pageXOffset - docEl.clientLeft
					};
				},
				offsetParent: function() {
					return cash(this[0].offsetParent);
				}
			});
			fn.extend({
				children: function(selector) {
					var elems = [];
					this.each(function(el) {
						push.apply(elems, el.children);
					});
					elems = unique(elems);
					return !selector ? elems : elems.filter(function(v) {
						return matches(v, selector);
					});
				},
				closest: function(selector) {
					if (!selector || this.length < 1) return cash();
					if (this.is(selector)) return this.filter(selector);
					return this.parent().closest(selector);
				},
				is: function(selector) {
					if (!selector) return false;
					var match = false, comparator = getCompareFunction(selector);
					this.each(function(el) {
						match = comparator(el, selector);
						return !match;
					});
					return match;
				},
				find: function(selector) {
					if (!selector || selector.nodeType) return cash(selector && this.has(selector).length ? selector : null);
					var elems = [];
					this.each(function(el) {
						push.apply(elems, find(selector, el));
					});
					return unique(elems);
				},
				has: function(selector) {
					var comparator = isString(selector) ? function(el) {
						return find(selector, el).length !== 0;
					} : function(el) {
						return el.contains(selector);
					};
					return this.filter(comparator);
				},
				next: function() {
					return cash(this[0].nextElementSibling);
				},
				not: function(selector) {
					if (!selector) return this;
					var comparator = getCompareFunction(selector);
					return this.filter(function(el) {
						return !comparator(el, selector);
					});
				},
				parent: function() {
					var result = [];
					this.each(function(item) {
						if (item && item.parentNode) result.push(item.parentNode);
					});
					return unique(result);
				},
				parents: function(selector) {
					var last, result = [];
					this.each(function(item) {
						last = item;
						while (last && last.parentNode && last !== doc.body.parentNode) {
							last = last.parentNode;
							if (!selector || selector && matches(last, selector)) result.push(last);
						}
					});
					return unique(result);
				},
				prev: function() {
					return cash(this[0].previousElementSibling);
				},
				siblings: function(selector) {
					var collection = this.parent().children(selector), el = this[0];
					return collection.filter(function(i) {
						return i !== el;
					});
				}
			});
			return cash;
		});
		var Component = function() {
			/**
			* Generic constructor for all components
			* @constructor
			* @param {Element} el
			* @param {Object} options
			*/
			function Component(classDef, el, options) {
				_classCallCheck(this, Component);
				if (!(el instanceof Element)) console.error(Error(el + " is not an HTML Element"));
				var ins = classDef.getInstance(el);
				if (!!ins) ins.destroy();
				this.el = el;
				this.$el = cash(el);
			}
			/**
			* Initializes components
			* @param {class} classDef
			* @param {Element | NodeList | jQuery} els
			* @param {Object} options
			*/
			_createClass(Component, null, [{
				key: "init",
				value: function init(classDef, els, options) {
					var instances = null;
					if (els instanceof Element) instances = new classDef(els, options);
					else if (!!els && (els.jquery || els.cash || els instanceof NodeList)) {
						var instancesArr = [];
						for (var i = 0; i < els.length; i++) instancesArr.push(new classDef(els[i], options));
						instances = instancesArr;
					}
					return instances;
				}
			}]);
			return Component;
		}();
		(function(window) {
			if (window.Package) M = {};
			else window.M = {};
			M.jQueryLoaded = !!window.jQuery;
		})(window);
		if (typeof define === "function" && define.amd) define("M", [], function() {
			return M;
		});
		else if (typeof exports !== "undefined" && !exports.nodeType) {
			if (typeof module !== "undefined" && !module.nodeType && module.exports) exports = module.exports = M;
			exports.default = M;
		}
		M.version = "1.0.0";
		M.keys = {
			TAB: 9,
			ENTER: 13,
			ESC: 27,
			ARROW_UP: 38,
			ARROW_DOWN: 40
		};
		/**
		* TabPress Keydown handler
		*/
		M.tabPressed = false;
		M.keyDown = false;
		var docHandleKeydown = function(e) {
			M.keyDown = true;
			if (e.which === M.keys.TAB || e.which === M.keys.ARROW_DOWN || e.which === M.keys.ARROW_UP) M.tabPressed = true;
		};
		var docHandleKeyup = function(e) {
			M.keyDown = false;
			if (e.which === M.keys.TAB || e.which === M.keys.ARROW_DOWN || e.which === M.keys.ARROW_UP) M.tabPressed = false;
		};
		var docHandleFocus = function(e) {
			if (M.keyDown) document.body.classList.add("keyboard-focused");
		};
		var docHandleBlur = function(e) {
			document.body.classList.remove("keyboard-focused");
		};
		document.addEventListener("keydown", docHandleKeydown, true);
		document.addEventListener("keyup", docHandleKeyup, true);
		document.addEventListener("focus", docHandleFocus, true);
		document.addEventListener("blur", docHandleBlur, true);
		/**
		* Initialize jQuery wrapper for plugin
		* @param {Class} plugin  javascript class
		* @param {string} pluginName  jQuery plugin name
		* @param {string} classRef  Class reference name
		*/
		M.initializeJqueryWrapper = function(plugin, pluginName, classRef) {
			jQuery.fn[pluginName] = function(methodOrOptions) {
				if (plugin.prototype[methodOrOptions]) {
					var params = Array.prototype.slice.call(arguments, 1);
					if (methodOrOptions.slice(0, 3) === "get") {
						var instance = this.first()[0][classRef];
						return instance[methodOrOptions].apply(instance, params);
					}
					return this.each(function() {
						var instance = this[classRef];
						instance[methodOrOptions].apply(instance, params);
					});
				} else if (typeof methodOrOptions === "object" || !methodOrOptions) {
					plugin.init(this, arguments[0]);
					return this;
				}
				jQuery.error("Method " + methodOrOptions + " does not exist on jQuery." + pluginName);
			};
		};
		/**
		* Automatically initialize components
		* @param {Element} context  DOM Element to search within for components
		*/
		M.AutoInit = function(context) {
			var root = !!context ? context : document.body;
			var registry = {
				Autocomplete: root.querySelectorAll(".autocomplete:not(.no-autoinit)"),
				Carousel: root.querySelectorAll(".carousel:not(.no-autoinit)"),
				Chips: root.querySelectorAll(".chips:not(.no-autoinit)"),
				Collapsible: root.querySelectorAll(".collapsible:not(.no-autoinit)"),
				Datepicker: root.querySelectorAll(".datepicker:not(.no-autoinit)"),
				Dropdown: root.querySelectorAll(".dropdown-trigger:not(.no-autoinit)"),
				Materialbox: root.querySelectorAll(".materialboxed:not(.no-autoinit)"),
				Modal: root.querySelectorAll(".modal:not(.no-autoinit)"),
				Parallax: root.querySelectorAll(".parallax:not(.no-autoinit)"),
				Pushpin: root.querySelectorAll(".pushpin:not(.no-autoinit)"),
				ScrollSpy: root.querySelectorAll(".scrollspy:not(.no-autoinit)"),
				FormSelect: root.querySelectorAll("select:not(.no-autoinit)"),
				Sidenav: root.querySelectorAll(".sidenav:not(.no-autoinit)"),
				Tabs: root.querySelectorAll(".tabs:not(.no-autoinit)"),
				TapTarget: root.querySelectorAll(".tap-target:not(.no-autoinit)"),
				Timepicker: root.querySelectorAll(".timepicker:not(.no-autoinit)"),
				Tooltip: root.querySelectorAll(".tooltipped:not(.no-autoinit)"),
				FloatingActionButton: root.querySelectorAll(".fixed-action-btn:not(.no-autoinit)")
			};
			for (var pluginName in registry) M[pluginName].init(registry[pluginName]);
		};
		/**
		* Generate approximated selector string for a jQuery object
		* @param {jQuery} obj  jQuery object to be parsed
		* @returns {string}
		*/
		M.objectSelectorString = function(obj) {
			var tagStr = obj.prop("tagName") || "";
			var idStr = obj.attr("id") || "";
			var classStr = obj.attr("class") || "";
			return (tagStr + idStr + classStr).replace(/\s/g, "");
		};
		M.guid = function() {
			function s4() {
				return Math.floor((1 + Math.random()) * 65536).toString(16).substring(1);
			}
			return function() {
				return s4() + s4() + "-" + s4() + "-" + s4() + "-" + s4() + "-" + s4() + s4() + s4();
			};
		}();
		/**
		* Escapes hash from special characters
		* @param {string} hash  String returned from this.hash
		* @returns {string}
		*/
		M.escapeHash = function(hash) {
			return hash.replace(/(:|\.|\[|\]|,|=|\/)/g, "\\$1");
		};
		M.elementOrParentIsFixed = function(element) {
			var $element = $(element);
			var $checkElements = $element.add($element.parents());
			var isFixed = false;
			$checkElements.each(function() {
				if ($(this).css("position") === "fixed") {
					isFixed = true;
					return false;
				}
			});
			return isFixed;
		};
		/**
		* @typedef {Object} Edges
		* @property {Boolean} top  If the top edge was exceeded
		* @property {Boolean} right  If the right edge was exceeded
		* @property {Boolean} bottom  If the bottom edge was exceeded
		* @property {Boolean} left  If the left edge was exceeded
		*/
		/**
		* @typedef {Object} Bounding
		* @property {Number} left  left offset coordinate
		* @property {Number} top  top offset coordinate
		* @property {Number} width
		* @property {Number} height
		*/
		/**
		* Escapes hash from special characters
		* @param {Element} container  Container element that acts as the boundary
		* @param {Bounding} bounding  element bounding that is being checked
		* @param {Number} offset  offset from edge that counts as exceeding
		* @returns {Edges}
		*/
		M.checkWithinContainer = function(container, bounding, offset) {
			var edges = {
				top: false,
				right: false,
				bottom: false,
				left: false
			};
			var containerRect = container.getBoundingClientRect();
			var containerBottom = container === document.body ? Math.max(containerRect.bottom, window.innerHeight) : containerRect.bottom;
			var scrollLeft = container.scrollLeft;
			var scrollTop = container.scrollTop;
			var scrolledX = bounding.left - scrollLeft;
			var scrolledY = bounding.top - scrollTop;
			if (scrolledX < containerRect.left + offset || scrolledX < offset) edges.left = true;
			if (scrolledX + bounding.width > containerRect.right - offset || scrolledX + bounding.width > window.innerWidth - offset) edges.right = true;
			if (scrolledY < containerRect.top + offset || scrolledY < offset) edges.top = true;
			if (scrolledY + bounding.height > containerBottom - offset || scrolledY + bounding.height > window.innerHeight - offset) edges.bottom = true;
			return edges;
		};
		M.checkPossibleAlignments = function(el, container, bounding, offset) {
			var canAlign = {
				top: true,
				right: true,
				bottom: true,
				left: true,
				spaceOnTop: null,
				spaceOnRight: null,
				spaceOnBottom: null,
				spaceOnLeft: null
			};
			var containerAllowsOverflow = getComputedStyle(container).overflow === "visible";
			var containerRect = container.getBoundingClientRect();
			var containerHeight = Math.min(containerRect.height, window.innerHeight);
			var containerWidth = Math.min(containerRect.width, window.innerWidth);
			var elOffsetRect = el.getBoundingClientRect();
			var scrollLeft = container.scrollLeft;
			var scrollTop = container.scrollTop;
			var scrolledX = bounding.left - scrollLeft;
			var scrolledYTopEdge = bounding.top - scrollTop;
			var scrolledYBottomEdge = bounding.top + elOffsetRect.height - scrollTop;
			canAlign.spaceOnRight = !containerAllowsOverflow ? containerWidth - (scrolledX + bounding.width) : window.innerWidth - (elOffsetRect.left + bounding.width);
			if (canAlign.spaceOnRight < 0) canAlign.left = false;
			canAlign.spaceOnLeft = !containerAllowsOverflow ? scrolledX - bounding.width + elOffsetRect.width : elOffsetRect.right - bounding.width;
			if (canAlign.spaceOnLeft < 0) canAlign.right = false;
			canAlign.spaceOnBottom = !containerAllowsOverflow ? containerHeight - (scrolledYTopEdge + bounding.height + offset) : window.innerHeight - (elOffsetRect.top + bounding.height + offset);
			if (canAlign.spaceOnBottom < 0) canAlign.top = false;
			canAlign.spaceOnTop = !containerAllowsOverflow ? scrolledYBottomEdge - (bounding.height - offset) : elOffsetRect.bottom - (bounding.height + offset);
			if (canAlign.spaceOnTop < 0) canAlign.bottom = false;
			return canAlign;
		};
		M.getOverflowParent = function(element) {
			if (element == null) return null;
			if (element === document.body || getComputedStyle(element).overflow !== "visible") return element;
			return M.getOverflowParent(element.parentElement);
		};
		/**
		* Gets id of component from a trigger
		* @param {Element} trigger  trigger
		* @returns {string}
		*/
		M.getIdFromTrigger = function(trigger) {
			var id = trigger.getAttribute("data-target");
			if (!id) {
				id = trigger.getAttribute("href");
				if (id) id = id.slice(1);
				else id = "";
			}
			return id;
		};
		/**
		* Multi browser support for document scroll top
		* @returns {Number}
		*/
		M.getDocumentScrollTop = function() {
			return window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
		};
		/**
		* Multi browser support for document scroll left
		* @returns {Number}
		*/
		M.getDocumentScrollLeft = function() {
			return window.pageXOffset || document.documentElement.scrollLeft || document.body.scrollLeft || 0;
		};
		/**
		* @typedef {Object} Edges
		* @property {Boolean} top  If the top edge was exceeded
		* @property {Boolean} right  If the right edge was exceeded
		* @property {Boolean} bottom  If the bottom edge was exceeded
		* @property {Boolean} left  If the left edge was exceeded
		*/
		/**
		* @typedef {Object} Bounding
		* @property {Number} left  left offset coordinate
		* @property {Number} top  top offset coordinate
		* @property {Number} width
		* @property {Number} height
		*/
		var getTime = Date.now || function() {
			return (/* @__PURE__ */ new Date()).getTime();
		};
		M.throttle = function(func, wait, options) {
			var context = void 0, args = void 0, result = void 0;
			var timeout = null;
			var previous = 0;
			options || (options = {});
			var later = function() {
				previous = options.leading === false ? 0 : getTime();
				timeout = null;
				result = func.apply(context, args);
				context = args = null;
			};
			return function() {
				var now = getTime();
				if (!previous && options.leading === false) previous = now;
				var remaining = wait - (now - previous);
				context = this;
				args = arguments;
				if (remaining <= 0) {
					clearTimeout(timeout);
					timeout = null;
					previous = now;
					result = func.apply(context, args);
					context = args = null;
				} else if (!timeout && options.trailing !== false) timeout = setTimeout(later, remaining);
				return result;
			};
		};
		var $jscomp = { scope: {} };
		$jscomp.defineProperty = "function" == typeof Object.defineProperties ? Object.defineProperty : function(e, r, p) {
			if (p.get || p.set) throw new TypeError("ES3 does not support getters and setters.");
			e != Array.prototype && e != Object.prototype && (e[r] = p.value);
		};
		$jscomp.getGlobal = function(e) {
			return "undefined" != typeof window && window === e ? e : "undefined" != typeof global && null != global ? global : e;
		};
		$jscomp.global = $jscomp.getGlobal(this$1);
		$jscomp.SYMBOL_PREFIX = "jscomp_symbol_";
		$jscomp.initSymbol = function() {
			$jscomp.initSymbol = function() {};
			$jscomp.global.Symbol || ($jscomp.global.Symbol = $jscomp.Symbol);
		};
		$jscomp.symbolCounter_ = 0;
		$jscomp.Symbol = function(e) {
			return $jscomp.SYMBOL_PREFIX + (e || "") + $jscomp.symbolCounter_++;
		};
		$jscomp.initSymbolIterator = function() {
			$jscomp.initSymbol();
			var e = $jscomp.global.Symbol.iterator;
			e || (e = $jscomp.global.Symbol.iterator = $jscomp.global.Symbol("iterator"));
			"function" != typeof Array.prototype[e] && $jscomp.defineProperty(Array.prototype, e, {
				configurable: !0,
				writable: !0,
				value: function() {
					return $jscomp.arrayIterator(this);
				}
			});
			$jscomp.initSymbolIterator = function() {};
		};
		$jscomp.arrayIterator = function(e) {
			var r = 0;
			return $jscomp.iteratorPrototype(function() {
				return r < e.length ? {
					done: !1,
					value: e[r++]
				} : { done: !0 };
			});
		};
		$jscomp.iteratorPrototype = function(e) {
			$jscomp.initSymbolIterator();
			e = { next: e };
			e[$jscomp.global.Symbol.iterator] = function() {
				return this;
			};
			return e;
		};
		$jscomp.array = $jscomp.array || {};
		$jscomp.iteratorFromArray = function(e, r) {
			$jscomp.initSymbolIterator();
			e instanceof String && (e += "");
			var p = 0, m = { next: function() {
				if (p < e.length) {
					var u = p++;
					return {
						value: r(u, e[u]),
						done: !1
					};
				}
				m.next = function() {
					return {
						done: !0,
						value: void 0
					};
				};
				return m.next();
			} };
			m[Symbol.iterator] = function() {
				return m;
			};
			return m;
		};
		$jscomp.polyfill = function(e, r, p, m) {
			if (r) {
				p = $jscomp.global;
				e = e.split(".");
				for (m = 0; m < e.length - 1; m++) {
					var u = e[m];
					u in p || (p[u] = {});
					p = p[u];
				}
				e = e[e.length - 1];
				m = p[e];
				r = r(m);
				r != m && null != r && $jscomp.defineProperty(p, e, {
					configurable: !0,
					writable: !0,
					value: r
				});
			}
		};
		$jscomp.polyfill("Array.prototype.keys", function(e) {
			return e ? e : function() {
				return $jscomp.iteratorFromArray(this, function(e) {
					return e;
				});
			};
		}, "es6-impl", "es3");
		var $jscomp$this = this$1;
		(function(r) {
			M.anime = r();
		})(function() {
			function e(a) {
				if (!h.col(a)) try {
					return document.querySelectorAll(a);
				} catch (c) {}
			}
			function r(a, c) {
				for (var d = a.length, b = 2 <= arguments.length ? arguments[1] : void 0, f = [], n = 0; n < d; n++) if (n in a) {
					var k = a[n];
					c.call(b, k, n, a) && f.push(k);
				}
				return f;
			}
			function p(a) {
				return a.reduce(function(a, d) {
					return a.concat(h.arr(d) ? p(d) : d);
				}, []);
			}
			function m(a) {
				if (h.arr(a)) return a;
				h.str(a) && (a = e(a) || a);
				return a instanceof NodeList || a instanceof HTMLCollection ? [].slice.call(a) : [a];
			}
			function u(a, c) {
				return a.some(function(a) {
					return a === c;
				});
			}
			function C(a) {
				var c = {}, d;
				for (d in a) c[d] = a[d];
				return c;
			}
			function D(a, c) {
				var d = C(a), b;
				for (b in a) d[b] = c.hasOwnProperty(b) ? c[b] : a[b];
				return d;
			}
			function z(a, c) {
				var d = C(a), b;
				for (b in c) d[b] = h.und(a[b]) ? c[b] : a[b];
				return d;
			}
			function T(a) {
				a = a.replace(/^#?([a-f\d])([a-f\d])([a-f\d])$/i, function(a, c, d, k) {
					return c + c + d + d + k + k;
				});
				var c = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(a);
				a = parseInt(c[1], 16);
				var d = parseInt(c[2], 16), c = parseInt(c[3], 16);
				return "rgba(" + a + "," + d + "," + c + ",1)";
			}
			function U(a) {
				function c(a, c, b) {
					0 > b && (b += 1);
					1 < b && --b;
					return b < 1 / 6 ? a + 6 * (c - a) * b : .5 > b ? c : b < 2 / 3 ? a + (c - a) * (2 / 3 - b) * 6 : a;
				}
				var d = /hsl\((\d+),\s*([\d.]+)%,\s*([\d.]+)%\)/g.exec(a) || /hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*([\d.]+)\)/g.exec(a);
				a = parseInt(d[1]) / 360;
				var b = parseInt(d[2]) / 100, f = parseInt(d[3]) / 100, d = d[4] || 1;
				if (0 == b) f = b = a = f;
				else {
					var n = .5 > f ? f * (1 + b) : f + b - f * b, k = 2 * f - n, f = c(k, n, a + 1 / 3), b = c(k, n, a);
					a = c(k, n, a - 1 / 3);
				}
				return "rgba(" + 255 * f + "," + 255 * b + "," + 255 * a + "," + d + ")";
			}
			function y(a) {
				if (a = /([\+\-]?[0-9#\.]+)(%|px|pt|em|rem|in|cm|mm|ex|ch|pc|vw|vh|vmin|vmax|deg|rad|turn)?$/.exec(a)) return a[2];
			}
			function V(a) {
				if (-1 < a.indexOf("translate") || "perspective" === a) return "px";
				if (-1 < a.indexOf("rotate") || -1 < a.indexOf("skew")) return "deg";
			}
			function I(a, c) {
				return h.fnc(a) ? a(c.target, c.id, c.total) : a;
			}
			function E(a, c) {
				if (c in a.style) return getComputedStyle(a).getPropertyValue(c.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()) || "0";
			}
			function J(a, c) {
				if (h.dom(a) && u(W, c)) return "transform";
				if (h.dom(a) && (a.getAttribute(c) || h.svg(a) && a[c])) return "attribute";
				if (h.dom(a) && "transform" !== c && E(a, c)) return "css";
				if (null != a[c]) return "object";
			}
			function X(a, c) {
				var d = V(c), d = -1 < c.indexOf("scale") ? 1 : 0 + d;
				a = a.style.transform;
				if (!a) return d;
				for (var b = [], f = [], n = [], k = /(\w+)\((.+?)\)/g; b = k.exec(a);) f.push(b[1]), n.push(b[2]);
				a = r(n, function(a, b) {
					return f[b] === c;
				});
				return a.length ? a[0] : d;
			}
			function K(a, c) {
				switch (J(a, c)) {
					case "transform": return X(a, c);
					case "css": return E(a, c);
					case "attribute": return a.getAttribute(c);
				}
				return a[c] || 0;
			}
			function L(a, c) {
				var d = /^(\*=|\+=|-=)/.exec(a);
				if (!d) return a;
				var b = y(a) || 0;
				c = parseFloat(c);
				a = parseFloat(a.replace(d[0], ""));
				switch (d[0][0]) {
					case "+": return c + a + b;
					case "-": return c - a + b;
					case "*": return c * a + b;
				}
			}
			function F(a, c) {
				return Math.sqrt(Math.pow(c.x - a.x, 2) + Math.pow(c.y - a.y, 2));
			}
			function M(a) {
				a = a.points;
				for (var c = 0, d, b = 0; b < a.numberOfItems; b++) {
					var f = a.getItem(b);
					0 < b && (c += F(d, f));
					d = f;
				}
				return c;
			}
			function N(a) {
				if (a.getTotalLength) return a.getTotalLength();
				switch (a.tagName.toLowerCase()) {
					case "circle": return 2 * Math.PI * a.getAttribute("r");
					case "rect": return 2 * a.getAttribute("width") + 2 * a.getAttribute("height");
					case "line": return F({
						x: a.getAttribute("x1"),
						y: a.getAttribute("y1")
					}, {
						x: a.getAttribute("x2"),
						y: a.getAttribute("y2")
					});
					case "polyline": return M(a);
					case "polygon":
						var c = a.points;
						return M(a) + F(c.getItem(c.numberOfItems - 1), c.getItem(0));
				}
			}
			function Y(a, c) {
				function d(b) {
					b = void 0 === b ? 0 : b;
					return a.el.getPointAtLength(1 <= c + b ? c + b : 0);
				}
				var b = d(), f = d(-1), n = d(1);
				switch (a.property) {
					case "x": return b.x;
					case "y": return b.y;
					case "angle": return 180 * Math.atan2(n.y - f.y, n.x - f.x) / Math.PI;
				}
			}
			function O(a, c) {
				var d = /-?\d*\.?\d+/g, b = h.pth(a) ? a.totalLength : a;
				if (h.col(b)) {
					if (h.rgb(b)) {
						var f = /rgb\((\d+,\s*[\d]+,\s*[\d]+)\)/g.exec(b);
						b = f ? "rgba(" + f[1] + ",1)" : b;
					} else b = h.hex(b) ? T(b) : h.hsl(b) ? U(b) : void 0;
				} else f = (f = y(b)) ? b.substr(0, b.length - f.length) : b, b = c && !/\s/g.test(b) ? f + c : f;
				b += "";
				return {
					original: b,
					numbers: b.match(d) ? b.match(d).map(Number) : [0],
					strings: h.str(a) || c ? b.split(d) : []
				};
			}
			function P(a) {
				a = a ? p(h.arr(a) ? a.map(m) : m(a)) : [];
				return r(a, function(a, d, b) {
					return b.indexOf(a) === d;
				});
			}
			function Z(a) {
				var c = P(a);
				return c.map(function(a, b) {
					return {
						target: a,
						id: b,
						total: c.length
					};
				});
			}
			function aa(a, c) {
				var d = C(c);
				if (h.arr(a)) {
					var b = a.length;
					2 !== b || h.obj(a[0]) ? h.fnc(c.duration) || (d.duration = c.duration / b) : a = { value: a };
				}
				return m(a).map(function(a, b) {
					b = b ? 0 : c.delay;
					a = h.obj(a) && !h.pth(a) ? a : { value: a };
					h.und(a.delay) && (a.delay = b);
					return a;
				}).map(function(a) {
					return z(a, d);
				});
			}
			function ba(a, c) {
				var d = {}, b;
				for (b in a) {
					var f = I(a[b], c);
					h.arr(f) && (f = f.map(function(a) {
						return I(a, c);
					}), 1 === f.length && (f = f[0]));
					d[b] = f;
				}
				d.duration = parseFloat(d.duration);
				d.delay = parseFloat(d.delay);
				return d;
			}
			function ca(a) {
				return h.arr(a) ? A.apply(this, a) : Q[a];
			}
			function da(a, c) {
				var d;
				return a.tweens.map(function(b) {
					b = ba(b, c);
					var f = b.value, e = K(c.target, a.name), k = d ? d.to.original : e, k = h.arr(f) ? f[0] : k, w = L(h.arr(f) ? f[1] : f, k), e = y(w) || y(k) || y(e);
					b.from = O(k, e);
					b.to = O(w, e);
					b.start = d ? d.end : a.offset;
					b.end = b.start + b.delay + b.duration;
					b.easing = ca(b.easing);
					b.elasticity = (1e3 - Math.min(Math.max(b.elasticity, 1), 999)) / 1e3;
					b.isPath = h.pth(f);
					b.isColor = h.col(b.from.original);
					b.isColor && (b.round = 1);
					return d = b;
				});
			}
			function ea(a, c) {
				return r(p(a.map(function(a) {
					return c.map(function(b) {
						var c = J(a.target, b.name);
						if (c) {
							var d = da(b, a);
							b = {
								type: c,
								property: b.name,
								animatable: a,
								tweens: d,
								duration: d[d.length - 1].end,
								delay: d[0].delay
							};
						} else b = void 0;
						return b;
					});
				})), function(a) {
					return !h.und(a);
				});
			}
			function R(a, c, d, b) {
				var f = "delay" === a;
				return c.length ? (f ? Math.min : Math.max).apply(Math, c.map(function(b) {
					return b[a];
				})) : f ? b.delay : d.offset + b.delay + b.duration;
			}
			function fa(a) {
				var c = D(ga, a), d = D(S, a), b = Z(a.targets), f = [], e = z(c, d), k;
				for (k in a) e.hasOwnProperty(k) || "targets" === k || f.push({
					name: k,
					offset: e.offset,
					tweens: aa(a[k], d)
				});
				a = ea(b, f);
				return z(c, {
					children: [],
					animatables: b,
					animations: a,
					duration: R("duration", a, c, d),
					delay: R("delay", a, c, d)
				});
			}
			function q(a) {
				function c() {
					return window.Promise && new Promise(function(a) {
						return p = a;
					});
				}
				function d(a) {
					return g.reversed ? g.duration - a : a;
				}
				function b(a) {
					for (var b = 0, c = {}, d = g.animations, f = d.length; b < f;) {
						var e = d[b], k = e.animatable, h = e.tweens, n = h.length - 1, l = h[n];
						n && (l = r(h, function(b) {
							return a < b.end;
						})[0] || l);
						for (var h = Math.min(Math.max(a - l.start - l.delay, 0), l.duration) / l.duration, w = isNaN(h) ? 1 : l.easing(h, l.elasticity), h = l.to.strings, p = l.round, n = [], m = void 0, m = l.to.numbers.length, t = 0; t < m; t++) {
							var x = void 0, x = l.to.numbers[t], q = l.from.numbers[t], x = l.isPath ? Y(l.value, w * x) : q + w * (x - q);
							p && (l.isColor && 2 < t || (x = Math.round(x * p) / p));
							n.push(x);
						}
						if (l = h.length) for (m = h[0], w = 0; w < l; w++) p = h[w + 1], t = n[w], isNaN(t) || (m = p ? m + (t + p) : m + (t + " "));
						else m = n[0];
						ha[e.type](k.target, e.property, m, c, k.id);
						e.currentValue = m;
						b++;
					}
					if (b = Object.keys(c).length) for (d = 0; d < b; d++) H || (H = E(document.body, "transform") ? "transform" : "-webkit-transform"), g.animatables[d].target.style[H] = c[d].join(" ");
					g.currentTime = a;
					g.progress = a / g.duration * 100;
				}
				function f(a) {
					if (g[a]) g[a](g);
				}
				function e() {
					g.remaining && !0 !== g.remaining && g.remaining--;
				}
				function k(a) {
					var k = g.duration, n = g.offset, w = n + g.delay, r = g.currentTime, x = g.reversed, q = d(a);
					if (g.children.length) {
						var u = g.children, v = u.length;
						if (q >= g.currentTime) for (var G = 0; G < v; G++) u[G].seek(q);
						else for (; v--;) u[v].seek(q);
					}
					if (q >= w || !k) g.began || (g.began = !0, f("begin")), f("run");
					if (q > n && q < k) b(q);
					else if (q <= n && 0 !== r && (b(0), x && e()), q >= k && r !== k || !k) b(k), x || e();
					f("update");
					a >= k && (g.remaining ? (t = h, "alternate" === g.direction && (g.reversed = !g.reversed)) : (g.pause(), g.completed || (g.completed = !0, f("complete"), "Promise" in window && (p(), m = c()))), l = 0);
				}
				a = void 0 === a ? {} : a;
				var h, t, l = 0, p = null, m = c(), g = fa(a);
				g.reset = function() {
					var a = g.direction, c = g.loop;
					g.currentTime = 0;
					g.progress = 0;
					g.paused = !0;
					g.began = !1;
					g.completed = !1;
					g.reversed = "reverse" === a;
					g.remaining = "alternate" === a && 1 === c ? 2 : c;
					b(0);
					for (a = g.children.length; a--;) g.children[a].reset();
				};
				g.tick = function(a) {
					h = a;
					t || (t = h);
					k((l + h - t) * q.speed);
				};
				g.seek = function(a) {
					k(d(a));
				};
				g.pause = function() {
					var a = v.indexOf(g);
					-1 < a && v.splice(a, 1);
					g.paused = !0;
				};
				g.play = function() {
					g.paused && (g.paused = !1, t = 0, l = d(g.currentTime), v.push(g), B || ia());
				};
				g.reverse = function() {
					g.reversed = !g.reversed;
					t = 0;
					l = d(g.currentTime);
				};
				g.restart = function() {
					g.pause();
					g.reset();
					g.play();
				};
				g.finished = m;
				g.reset();
				g.autoplay && g.play();
				return g;
			}
			var ga = {
				update: void 0,
				begin: void 0,
				run: void 0,
				complete: void 0,
				loop: 1,
				direction: "normal",
				autoplay: !0,
				offset: 0
			}, S = {
				duration: 1e3,
				delay: 0,
				easing: "easeOutElastic",
				elasticity: 500,
				round: 0
			}, W = "translateX translateY translateZ rotate rotateX rotateY rotateZ scale scaleX scaleY scaleZ skewX skewY perspective".split(" "), H, h = {
				arr: function(a) {
					return Array.isArray(a);
				},
				obj: function(a) {
					return -1 < Object.prototype.toString.call(a).indexOf("Object");
				},
				pth: function(a) {
					return h.obj(a) && a.hasOwnProperty("totalLength");
				},
				svg: function(a) {
					return a instanceof SVGElement;
				},
				dom: function(a) {
					return a.nodeType || h.svg(a);
				},
				str: function(a) {
					return "string" === typeof a;
				},
				fnc: function(a) {
					return "function" === typeof a;
				},
				und: function(a) {
					return "undefined" === typeof a;
				},
				hex: function(a) {
					return /(^#[0-9A-F]{6}$)|(^#[0-9A-F]{3}$)/i.test(a);
				},
				rgb: function(a) {
					return /^rgb/.test(a);
				},
				hsl: function(a) {
					return /^hsl/.test(a);
				},
				col: function(a) {
					return h.hex(a) || h.rgb(a) || h.hsl(a);
				}
			}, A = function() {
				function a(a, d, b) {
					return (((1 - 3 * b + 3 * d) * a + (3 * b - 6 * d)) * a + 3 * d) * a;
				}
				return function(c, d, b, f) {
					if (0 <= c && 1 >= c && 0 <= b && 1 >= b) {
						var e = /* @__PURE__ */ new Float32Array(11);
						if (c !== d || b !== f) for (var k = 0; 11 > k; ++k) e[k] = a(.1 * k, c, b);
						return function(k) {
							if (c === d && b === f) return k;
							if (0 === k) return 0;
							if (1 === k) return 1;
							for (var h = 0, l = 1; 10 !== l && e[l] <= k; ++l) h += .1;
							--l;
							var l = h + (k - e[l]) / (e[l + 1] - e[l]) * .1, n = 3 * (1 - 3 * b + 3 * c) * l * l + 2 * (3 * b - 6 * c) * l + 3 * c;
							if (.001 <= n) {
								for (h = 0; 4 > h; ++h) {
									n = 3 * (1 - 3 * b + 3 * c) * l * l + 2 * (3 * b - 6 * c) * l + 3 * c;
									if (0 === n) break;
									var m = a(l, c, b) - k, l = l - m / n;
								}
								k = l;
							} else if (0 === n) k = l;
							else {
								var l = h, h = h + .1, g = 0;
								do
									m = l + (h - l) / 2, n = a(m, c, b) - k, 0 < n ? h = m : l = m;
								while (1e-7 < Math.abs(n) && 10 > ++g);
								k = m;
							}
							return a(k, d, f);
						};
					}
				};
			}(), Q = function() {
				function a(a, b) {
					return 0 === a || 1 === a ? a : -Math.pow(2, 10 * (a - 1)) * Math.sin(2 * (a - 1 - b / (2 * Math.PI) * Math.asin(1)) * Math.PI / b);
				}
				var c = "Quad Cubic Quart Quint Sine Expo Circ Back Elastic".split(" "), d = {
					In: [
						[
							.55,
							.085,
							.68,
							.53
						],
						[
							.55,
							.055,
							.675,
							.19
						],
						[
							.895,
							.03,
							.685,
							.22
						],
						[
							.755,
							.05,
							.855,
							.06
						],
						[
							.47,
							0,
							.745,
							.715
						],
						[
							.95,
							.05,
							.795,
							.035
						],
						[
							.6,
							.04,
							.98,
							.335
						],
						[
							.6,
							-.28,
							.735,
							.045
						],
						a
					],
					Out: [
						[
							.25,
							.46,
							.45,
							.94
						],
						[
							.215,
							.61,
							.355,
							1
						],
						[
							.165,
							.84,
							.44,
							1
						],
						[
							.23,
							1,
							.32,
							1
						],
						[
							.39,
							.575,
							.565,
							1
						],
						[
							.19,
							1,
							.22,
							1
						],
						[
							.075,
							.82,
							.165,
							1
						],
						[
							.175,
							.885,
							.32,
							1.275
						],
						function(b, c) {
							return 1 - a(1 - b, c);
						}
					],
					InOut: [
						[
							.455,
							.03,
							.515,
							.955
						],
						[
							.645,
							.045,
							.355,
							1
						],
						[
							.77,
							0,
							.175,
							1
						],
						[
							.86,
							0,
							.07,
							1
						],
						[
							.445,
							.05,
							.55,
							.95
						],
						[
							1,
							0,
							0,
							1
						],
						[
							.785,
							.135,
							.15,
							.86
						],
						[
							.68,
							-.55,
							.265,
							1.55
						],
						function(b, c) {
							return .5 > b ? a(2 * b, c) / 2 : 1 - a(-2 * b + 2, c) / 2;
						}
					]
				}, b = { linear: A(.25, .25, .75, .75) }, f = {}, e;
				for (e in d) f.type = e, d[f.type].forEach(function(a) {
					return function(d, f) {
						b["ease" + a.type + c[f]] = h.fnc(d) ? d : A.apply($jscomp$this, d);
					};
				}(f)), f = { type: f.type };
				return b;
			}(), ha = {
				css: function(a, c, d) {
					return a.style[c] = d;
				},
				attribute: function(a, c, d) {
					return a.setAttribute(c, d);
				},
				object: function(a, c, d) {
					return a[c] = d;
				},
				transform: function(a, c, d, b, f) {
					b[f] || (b[f] = []);
					b[f].push(c + "(" + d + ")");
				}
			}, v = [], B = 0, ia = function() {
				function a() {
					B = requestAnimationFrame(c);
				}
				function c(c) {
					var b = v.length;
					if (b) {
						for (var d = 0; d < b;) v[d] && v[d].tick(c), d++;
						a();
					} else cancelAnimationFrame(B), B = 0;
				}
				return a;
			}();
			q.version = "2.2.0";
			q.speed = 1;
			q.running = v;
			q.remove = function(a) {
				a = P(a);
				for (var c = v.length; c--;) for (var d = v[c], b = d.animations, f = b.length; f--;) u(a, b[f].animatable.target) && (b.splice(f, 1), b.length || d.pause());
			};
			q.getValue = K;
			q.path = function(a, c) {
				var d = h.str(a) ? e(a)[0] : a, b = c || 100;
				return function(a) {
					return {
						el: d,
						property: a,
						totalLength: N(d) * (b / 100)
					};
				};
			};
			q.setDashoffset = function(a) {
				var c = N(a);
				a.setAttribute("stroke-dasharray", c);
				return c;
			};
			q.bezier = A;
			q.easings = Q;
			q.timeline = function(a) {
				var c = q(a);
				c.pause();
				c.duration = 0;
				c.add = function(d) {
					c.children.forEach(function(a) {
						a.began = !0;
						a.completed = !0;
					});
					m(d).forEach(function(b) {
						var d = z(b, D(S, a || {}));
						d.targets = d.targets || a.targets;
						b = c.duration;
						var e = d.offset;
						d.autoplay = !1;
						d.direction = c.direction;
						d.offset = h.und(e) ? b : L(e, b);
						c.began = !0;
						c.completed = !0;
						c.seek(d.offset);
						d = q(d);
						d.began = !0;
						d.completed = !0;
						d.duration > b && (c.duration = d.duration);
						c.children.push(d);
					});
					c.seek(0);
					c.reset();
					c.autoplay && c.restart();
					return c;
				};
				return c;
			};
			q.random = function(a, c) {
				return Math.floor(Math.random() * (c - a + 1)) + a;
			};
			return q;
		});
		(function($, anim) {
			"use strict";
			var _defaults = {
				accordion: true,
				onOpenStart: void 0,
				onOpenEnd: void 0,
				onCloseStart: void 0,
				onCloseEnd: void 0,
				inDuration: 300,
				outDuration: 300
			};
			/**
			* @class
			*
			*/
			var Collapsible = function(_Component) {
				_inherits(Collapsible, _Component);
				/**
				* Construct Collapsible instance
				* @constructor
				* @param {Element} el
				* @param {Object} options
				*/
				function Collapsible(el, options) {
					_classCallCheck(this, Collapsible);
					var _this3 = _possibleConstructorReturn(this, (Collapsible.__proto__ || Object.getPrototypeOf(Collapsible)).call(this, Collapsible, el, options));
					_this3.el.M_Collapsible = _this3;
					/**
					* Options for the collapsible
					* @member Collapsible#options
					* @prop {Boolean} [accordion=false] - Type of the collapsible
					* @prop {Function} onOpenStart - Callback function called before collapsible is opened
					* @prop {Function} onOpenEnd - Callback function called after collapsible is opened
					* @prop {Function} onCloseStart - Callback function called before collapsible is closed
					* @prop {Function} onCloseEnd - Callback function called after collapsible is closed
					* @prop {Number} inDuration - Transition in duration in milliseconds.
					* @prop {Number} outDuration - Transition duration in milliseconds.
					*/
					_this3.options = $.extend({}, Collapsible.defaults, options);
					_this3.$headers = _this3.$el.children("li").children(".collapsible-header");
					_this3.$headers.attr("tabindex", 0);
					_this3._setupEventHandlers();
					var $activeBodies = _this3.$el.children("li.active").children(".collapsible-body");
					if (_this3.options.accordion) $activeBodies.first().css("display", "block");
					else $activeBodies.css("display", "block");
					return _this3;
				}
				_createClass(Collapsible, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							this._removeEventHandlers();
							this.el.M_Collapsible = void 0;
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							var _this4 = this;
							this._handleCollapsibleClickBound = this._handleCollapsibleClick.bind(this);
							this._handleCollapsibleKeydownBound = this._handleCollapsibleKeydown.bind(this);
							this.el.addEventListener("click", this._handleCollapsibleClickBound);
							this.$headers.each(function(header) {
								header.addEventListener("keydown", _this4._handleCollapsibleKeydownBound);
							});
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							var _this5 = this;
							this.el.removeEventListener("click", this._handleCollapsibleClickBound);
							this.$headers.each(function(header) {
								header.removeEventListener("keydown", _this5._handleCollapsibleKeydownBound);
							});
						}
					},
					{
						key: "_handleCollapsibleClick",
						value: function _handleCollapsibleClick(e) {
							var $header = $(e.target).closest(".collapsible-header");
							if (e.target && $header.length) {
								var $collapsible = $header.closest(".collapsible");
								if ($collapsible[0] === this.el) {
									var $collapsibleLi = $header.closest("li");
									var $collapsibleLis = $collapsible.children("li");
									var isActive = $collapsibleLi[0].classList.contains("active");
									var index = $collapsibleLis.index($collapsibleLi);
									if (isActive) this.close(index);
									else this.open(index);
								}
							}
						}
					},
					{
						key: "_handleCollapsibleKeydown",
						value: function _handleCollapsibleKeydown(e) {
							if (e.keyCode === 13) this._handleCollapsibleClickBound(e);
						}
					},
					{
						key: "_animateIn",
						value: function _animateIn(index) {
							var _this6 = this;
							var $collapsibleLi = this.$el.children("li").eq(index);
							if ($collapsibleLi.length) {
								var $body = $collapsibleLi.children(".collapsible-body");
								anim.remove($body[0]);
								$body.css({
									display: "block",
									overflow: "hidden",
									height: 0,
									paddingTop: "",
									paddingBottom: ""
								});
								var pTop = $body.css("padding-top");
								var pBottom = $body.css("padding-bottom");
								var finalHeight = $body[0].scrollHeight;
								$body.css({
									paddingTop: 0,
									paddingBottom: 0
								});
								anim({
									targets: $body[0],
									height: finalHeight,
									paddingTop: pTop,
									paddingBottom: pBottom,
									duration: this.options.inDuration,
									easing: "easeInOutCubic",
									complete: function(anim) {
										$body.css({
											overflow: "",
											paddingTop: "",
											paddingBottom: "",
											height: ""
										});
										if (typeof _this6.options.onOpenEnd === "function") _this6.options.onOpenEnd.call(_this6, $collapsibleLi[0]);
									}
								});
							}
						}
					},
					{
						key: "_animateOut",
						value: function _animateOut(index) {
							var _this7 = this;
							var $collapsibleLi = this.$el.children("li").eq(index);
							if ($collapsibleLi.length) {
								var $body = $collapsibleLi.children(".collapsible-body");
								anim.remove($body[0]);
								$body.css("overflow", "hidden");
								anim({
									targets: $body[0],
									height: 0,
									paddingTop: 0,
									paddingBottom: 0,
									duration: this.options.outDuration,
									easing: "easeInOutCubic",
									complete: function() {
										$body.css({
											height: "",
											overflow: "",
											padding: "",
											display: ""
										});
										if (typeof _this7.options.onCloseEnd === "function") _this7.options.onCloseEnd.call(_this7, $collapsibleLi[0]);
									}
								});
							}
						}
					},
					{
						key: "open",
						value: function open(index) {
							var _this8 = this;
							var $collapsibleLi = this.$el.children("li").eq(index);
							if ($collapsibleLi.length && !$collapsibleLi[0].classList.contains("active")) {
								if (typeof this.options.onOpenStart === "function") this.options.onOpenStart.call(this, $collapsibleLi[0]);
								if (this.options.accordion) {
									var $collapsibleLis = this.$el.children("li");
									this.$el.children("li.active").each(function(el) {
										var index = $collapsibleLis.index($(el));
										_this8.close(index);
									});
								}
								$collapsibleLi[0].classList.add("active");
								this._animateIn(index);
							}
						}
					},
					{
						key: "close",
						value: function close(index) {
							var $collapsibleLi = this.$el.children("li").eq(index);
							if ($collapsibleLi.length && $collapsibleLi[0].classList.contains("active")) {
								if (typeof this.options.onCloseStart === "function") this.options.onCloseStart.call(this, $collapsibleLi[0]);
								$collapsibleLi[0].classList.remove("active");
								this._animateOut(index);
							}
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(Collapsible.__proto__ || Object.getPrototypeOf(Collapsible), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_Collapsible;
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return Collapsible;
			}(Component);
			M.Collapsible = Collapsible;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(Collapsible, "collapsible", "M_Collapsible");
		})(cash, M.anime);
		(function($, anim) {
			"use strict";
			var _defaults = {
				alignment: "left",
				autoFocus: true,
				constrainWidth: true,
				container: null,
				coverTrigger: true,
				closeOnClick: true,
				hover: false,
				inDuration: 150,
				outDuration: 250,
				onOpenStart: null,
				onOpenEnd: null,
				onCloseStart: null,
				onCloseEnd: null,
				onItemClick: null
			};
			/**
			* @class
			*/
			var Dropdown = function(_Component2) {
				_inherits(Dropdown, _Component2);
				function Dropdown(el, options) {
					_classCallCheck(this, Dropdown);
					var _this9 = _possibleConstructorReturn(this, (Dropdown.__proto__ || Object.getPrototypeOf(Dropdown)).call(this, Dropdown, el, options));
					_this9.el.M_Dropdown = _this9;
					Dropdown._dropdowns.push(_this9);
					_this9.id = M.getIdFromTrigger(el);
					_this9.dropdownEl = document.getElementById(_this9.id);
					_this9.$dropdownEl = $(_this9.dropdownEl);
					/**
					* Options for the dropdown
					* @member Dropdown#options
					* @prop {String} [alignment='left'] - Edge which the dropdown is aligned to
					* @prop {Boolean} [autoFocus=true] - Automatically focus dropdown el for keyboard
					* @prop {Boolean} [constrainWidth=true] - Constrain width to width of the button
					* @prop {Element} container - Container element to attach dropdown to (optional)
					* @prop {Boolean} [coverTrigger=true] - Place dropdown over trigger
					* @prop {Boolean} [closeOnClick=true] - Close on click of dropdown item
					* @prop {Boolean} [hover=false] - Open dropdown on hover
					* @prop {Number} [inDuration=150] - Duration of open animation in ms
					* @prop {Number} [outDuration=250] - Duration of close animation in ms
					* @prop {Function} onOpenStart - Function called when dropdown starts opening
					* @prop {Function} onOpenEnd - Function called when dropdown finishes opening
					* @prop {Function} onCloseStart - Function called when dropdown starts closing
					* @prop {Function} onCloseEnd - Function called when dropdown finishes closing
					*/
					_this9.options = $.extend({}, Dropdown.defaults, options);
					/**
					* Describes open/close state of dropdown
					* @type {Boolean}
					*/
					_this9.isOpen = false;
					/**
					* Describes if dropdown content is scrollable
					* @type {Boolean}
					*/
					_this9.isScrollable = false;
					/**
					* Describes if touch moving on dropdown content
					* @type {Boolean}
					*/
					_this9.isTouchMoving = false;
					_this9.focusedIndex = -1;
					_this9.filterQuery = [];
					if (!!_this9.options.container) $(_this9.options.container).append(_this9.dropdownEl);
					else _this9.$el.after(_this9.dropdownEl);
					_this9._makeDropdownFocusable();
					_this9._resetFilterQueryBound = _this9._resetFilterQuery.bind(_this9);
					_this9._handleDocumentClickBound = _this9._handleDocumentClick.bind(_this9);
					_this9._handleDocumentTouchmoveBound = _this9._handleDocumentTouchmove.bind(_this9);
					_this9._handleDropdownClickBound = _this9._handleDropdownClick.bind(_this9);
					_this9._handleDropdownKeydownBound = _this9._handleDropdownKeydown.bind(_this9);
					_this9._handleTriggerKeydownBound = _this9._handleTriggerKeydown.bind(_this9);
					_this9._setupEventHandlers();
					return _this9;
				}
				_createClass(Dropdown, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							this._resetDropdownStyles();
							this._removeEventHandlers();
							Dropdown._dropdowns.splice(Dropdown._dropdowns.indexOf(this), 1);
							this.el.M_Dropdown = void 0;
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							this.el.addEventListener("keydown", this._handleTriggerKeydownBound);
							this.dropdownEl.addEventListener("click", this._handleDropdownClickBound);
							if (this.options.hover) {
								this._handleMouseEnterBound = this._handleMouseEnter.bind(this);
								this.el.addEventListener("mouseenter", this._handleMouseEnterBound);
								this._handleMouseLeaveBound = this._handleMouseLeave.bind(this);
								this.el.addEventListener("mouseleave", this._handleMouseLeaveBound);
								this.dropdownEl.addEventListener("mouseleave", this._handleMouseLeaveBound);
							} else {
								this._handleClickBound = this._handleClick.bind(this);
								this.el.addEventListener("click", this._handleClickBound);
							}
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							this.el.removeEventListener("keydown", this._handleTriggerKeydownBound);
							this.dropdownEl.removeEventListener("click", this._handleDropdownClickBound);
							if (this.options.hover) {
								this.el.removeEventListener("mouseenter", this._handleMouseEnterBound);
								this.el.removeEventListener("mouseleave", this._handleMouseLeaveBound);
								this.dropdownEl.removeEventListener("mouseleave", this._handleMouseLeaveBound);
							} else this.el.removeEventListener("click", this._handleClickBound);
						}
					},
					{
						key: "_setupTemporaryEventHandlers",
						value: function _setupTemporaryEventHandlers() {
							document.body.addEventListener("click", this._handleDocumentClickBound, true);
							document.body.addEventListener("touchend", this._handleDocumentClickBound);
							document.body.addEventListener("touchmove", this._handleDocumentTouchmoveBound);
							this.dropdownEl.addEventListener("keydown", this._handleDropdownKeydownBound);
						}
					},
					{
						key: "_removeTemporaryEventHandlers",
						value: function _removeTemporaryEventHandlers() {
							document.body.removeEventListener("click", this._handleDocumentClickBound, true);
							document.body.removeEventListener("touchend", this._handleDocumentClickBound);
							document.body.removeEventListener("touchmove", this._handleDocumentTouchmoveBound);
							this.dropdownEl.removeEventListener("keydown", this._handleDropdownKeydownBound);
						}
					},
					{
						key: "_handleClick",
						value: function _handleClick(e) {
							e.preventDefault();
							this.open();
						}
					},
					{
						key: "_handleMouseEnter",
						value: function _handleMouseEnter() {
							this.open();
						}
					},
					{
						key: "_handleMouseLeave",
						value: function _handleMouseLeave(e) {
							var toEl = e.toElement || e.relatedTarget;
							var leaveToDropdownContent = !!$(toEl).closest(".dropdown-content").length;
							var leaveToActiveDropdownTrigger = false;
							var $closestTrigger = $(toEl).closest(".dropdown-trigger");
							if ($closestTrigger.length && !!$closestTrigger[0].M_Dropdown && $closestTrigger[0].M_Dropdown.isOpen) leaveToActiveDropdownTrigger = true;
							if (!leaveToActiveDropdownTrigger && !leaveToDropdownContent) this.close();
						}
					},
					{
						key: "_handleDocumentClick",
						value: function _handleDocumentClick(e) {
							var _this10 = this;
							var $target = $(e.target);
							if (this.options.closeOnClick && $target.closest(".dropdown-content").length && !this.isTouchMoving) setTimeout(function() {
								_this10.close();
							}, 0);
							else if ($target.closest(".dropdown-trigger").length || !$target.closest(".dropdown-content").length) setTimeout(function() {
								_this10.close();
							}, 0);
							this.isTouchMoving = false;
						}
					},
					{
						key: "_handleTriggerKeydown",
						value: function _handleTriggerKeydown(e) {
							if ((e.which === M.keys.ARROW_DOWN || e.which === M.keys.ENTER) && !this.isOpen) {
								e.preventDefault();
								this.open();
							}
						}
					},
					{
						key: "_handleDocumentTouchmove",
						value: function _handleDocumentTouchmove(e) {
							if ($(e.target).closest(".dropdown-content").length) this.isTouchMoving = true;
						}
					},
					{
						key: "_handleDropdownClick",
						value: function _handleDropdownClick(e) {
							if (typeof this.options.onItemClick === "function") {
								var itemEl = $(e.target).closest("li")[0];
								this.options.onItemClick.call(this, itemEl);
							}
						}
					},
					{
						key: "_handleDropdownKeydown",
						value: function _handleDropdownKeydown(e) {
							if (e.which === M.keys.TAB) {
								e.preventDefault();
								this.close();
							} else if ((e.which === M.keys.ARROW_DOWN || e.which === M.keys.ARROW_UP) && this.isOpen) {
								e.preventDefault();
								var direction = e.which === M.keys.ARROW_DOWN ? 1 : -1;
								var newFocusedIndex = this.focusedIndex;
								var foundNewIndex = false;
								do {
									newFocusedIndex = newFocusedIndex + direction;
									if (!!this.dropdownEl.children[newFocusedIndex] && this.dropdownEl.children[newFocusedIndex].tabIndex !== -1) {
										foundNewIndex = true;
										break;
									}
								} while (newFocusedIndex < this.dropdownEl.children.length && newFocusedIndex >= 0);
								if (foundNewIndex) {
									this.focusedIndex = newFocusedIndex;
									this._focusFocusedItem();
								}
							} else if (e.which === M.keys.ENTER && this.isOpen) {
								var focusedElement = this.dropdownEl.children[this.focusedIndex];
								var $activatableElement = $(focusedElement).find("a, button").first();
								if (!!$activatableElement.length) $activatableElement[0].click();
								else if (!!focusedElement) focusedElement.click();
							} else if (e.which === M.keys.ESC && this.isOpen) {
								e.preventDefault();
								this.close();
							}
							var letter = String.fromCharCode(e.which).toLowerCase();
							if (letter && [
								9,
								13,
								27,
								38,
								40
							].indexOf(e.which) === -1) {
								this.filterQuery.push(letter);
								var string = this.filterQuery.join(""), newOptionEl = $(this.dropdownEl).find("li").filter(function(el) {
									return $(el).text().toLowerCase().indexOf(string) === 0;
								})[0];
								if (newOptionEl) {
									this.focusedIndex = $(newOptionEl).index();
									this._focusFocusedItem();
								}
							}
							this.filterTimeout = setTimeout(this._resetFilterQueryBound, 1e3);
						}
					},
					{
						key: "_resetFilterQuery",
						value: function _resetFilterQuery() {
							this.filterQuery = [];
						}
					},
					{
						key: "_resetDropdownStyles",
						value: function _resetDropdownStyles() {
							this.$dropdownEl.css({
								display: "",
								width: "",
								height: "",
								left: "",
								top: "",
								"transform-origin": "",
								transform: "",
								opacity: ""
							});
						}
					},
					{
						key: "_makeDropdownFocusable",
						value: function _makeDropdownFocusable() {
							this.dropdownEl.tabIndex = 0;
							$(this.dropdownEl).children().each(function(el) {
								if (!el.getAttribute("tabindex")) el.setAttribute("tabindex", 0);
							});
						}
					},
					{
						key: "_focusFocusedItem",
						value: function _focusFocusedItem() {
							if (this.focusedIndex >= 0 && this.focusedIndex < this.dropdownEl.children.length && this.options.autoFocus) this.dropdownEl.children[this.focusedIndex].focus();
						}
					},
					{
						key: "_getDropdownPosition",
						value: function _getDropdownPosition() {
							this.el.offsetParent.getBoundingClientRect();
							var triggerBRect = this.el.getBoundingClientRect();
							var dropdownBRect = this.dropdownEl.getBoundingClientRect();
							var idealHeight = dropdownBRect.height;
							var idealWidth = dropdownBRect.width;
							var idealXPos = triggerBRect.left - dropdownBRect.left;
							var idealYPos = triggerBRect.top - dropdownBRect.top;
							var dropdownBounds = {
								left: idealXPos,
								top: idealYPos,
								height: idealHeight,
								width: idealWidth
							};
							var closestOverflowParent = !!this.dropdownEl.offsetParent ? this.dropdownEl.offsetParent : this.dropdownEl.parentNode;
							var alignments = M.checkPossibleAlignments(this.el, closestOverflowParent, dropdownBounds, this.options.coverTrigger ? 0 : triggerBRect.height);
							var verticalAlignment = "top";
							var horizontalAlignment = this.options.alignment;
							idealYPos += this.options.coverTrigger ? 0 : triggerBRect.height;
							this.isScrollable = false;
							if (!alignments.top) {
								if (alignments.bottom) verticalAlignment = "bottom";
								else {
									this.isScrollable = true;
									if (alignments.spaceOnTop > alignments.spaceOnBottom) {
										verticalAlignment = "bottom";
										idealHeight += alignments.spaceOnTop;
										idealYPos -= alignments.spaceOnTop;
									} else idealHeight += alignments.spaceOnBottom;
								}
							}
							if (!alignments[horizontalAlignment]) {
								var oppositeAlignment = horizontalAlignment === "left" ? "right" : "left";
								if (alignments[oppositeAlignment]) horizontalAlignment = oppositeAlignment;
								else if (alignments.spaceOnLeft > alignments.spaceOnRight) {
									horizontalAlignment = "right";
									idealWidth += alignments.spaceOnLeft;
									idealXPos -= alignments.spaceOnLeft;
								} else {
									horizontalAlignment = "left";
									idealWidth += alignments.spaceOnRight;
								}
							}
							if (verticalAlignment === "bottom") idealYPos = idealYPos - dropdownBRect.height + (this.options.coverTrigger ? triggerBRect.height : 0);
							if (horizontalAlignment === "right") idealXPos = idealXPos - dropdownBRect.width + triggerBRect.width;
							return {
								x: idealXPos,
								y: idealYPos,
								verticalAlignment,
								horizontalAlignment,
								height: idealHeight,
								width: idealWidth
							};
						}
					},
					{
						key: "_animateIn",
						value: function _animateIn() {
							var _this11 = this;
							anim.remove(this.dropdownEl);
							anim({
								targets: this.dropdownEl,
								opacity: {
									value: [0, 1],
									easing: "easeOutQuad"
								},
								scaleX: [.3, 1],
								scaleY: [.3, 1],
								duration: this.options.inDuration,
								easing: "easeOutQuint",
								complete: function(anim) {
									if (_this11.options.autoFocus) _this11.dropdownEl.focus();
									if (typeof _this11.options.onOpenEnd === "function") _this11.options.onOpenEnd.call(_this11, _this11.el);
								}
							});
						}
					},
					{
						key: "_animateOut",
						value: function _animateOut() {
							var _this12 = this;
							anim.remove(this.dropdownEl);
							anim({
								targets: this.dropdownEl,
								opacity: {
									value: 0,
									easing: "easeOutQuint"
								},
								scaleX: .3,
								scaleY: .3,
								duration: this.options.outDuration,
								easing: "easeOutQuint",
								complete: function(anim) {
									_this12._resetDropdownStyles();
									if (typeof _this12.options.onCloseEnd === "function") _this12.options.onCloseEnd.call(_this12, _this12.el);
								}
							});
						}
					},
					{
						key: "_placeDropdown",
						value: function _placeDropdown() {
							var idealWidth = this.options.constrainWidth ? this.el.getBoundingClientRect().width : this.dropdownEl.getBoundingClientRect().width;
							this.dropdownEl.style.width = idealWidth + "px";
							var positionInfo = this._getDropdownPosition();
							this.dropdownEl.style.left = positionInfo.x + "px";
							this.dropdownEl.style.top = positionInfo.y + "px";
							this.dropdownEl.style.height = positionInfo.height + "px";
							this.dropdownEl.style.width = positionInfo.width + "px";
							this.dropdownEl.style.transformOrigin = (positionInfo.horizontalAlignment === "left" ? "0" : "100%") + " " + (positionInfo.verticalAlignment === "top" ? "0" : "100%");
						}
					},
					{
						key: "open",
						value: function open() {
							if (this.isOpen) return;
							this.isOpen = true;
							if (typeof this.options.onOpenStart === "function") this.options.onOpenStart.call(this, this.el);
							this._resetDropdownStyles();
							this.dropdownEl.style.display = "block";
							this._placeDropdown();
							this._animateIn();
							this._setupTemporaryEventHandlers();
						}
					},
					{
						key: "close",
						value: function close() {
							if (!this.isOpen) return;
							this.isOpen = false;
							this.focusedIndex = -1;
							if (typeof this.options.onCloseStart === "function") this.options.onCloseStart.call(this, this.el);
							this._animateOut();
							this._removeTemporaryEventHandlers();
							if (this.options.autoFocus) this.el.focus();
						}
					},
					{
						key: "recalculateDimensions",
						value: function recalculateDimensions() {
							if (this.isOpen) {
								this.$dropdownEl.css({
									width: "",
									height: "",
									left: "",
									top: "",
									"transform-origin": ""
								});
								this._placeDropdown();
							}
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(Dropdown.__proto__ || Object.getPrototypeOf(Dropdown), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_Dropdown;
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return Dropdown;
			}(Component);
			/**
			* @static
			* @memberof Dropdown
			*/
			Dropdown._dropdowns = [];
			M.Dropdown = Dropdown;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(Dropdown, "dropdown", "M_Dropdown");
		})(cash, M.anime);
		(function($, anim) {
			"use strict";
			var _defaults = {
				opacity: .5,
				inDuration: 250,
				outDuration: 250,
				onOpenStart: null,
				onOpenEnd: null,
				onCloseStart: null,
				onCloseEnd: null,
				preventScrolling: true,
				dismissible: true,
				startingTop: "4%",
				endingTop: "10%"
			};
			/**
			* @class
			*
			*/
			var Modal = function(_Component3) {
				_inherits(Modal, _Component3);
				/**
				* Construct Modal instance and set up overlay
				* @constructor
				* @param {Element} el
				* @param {Object} options
				*/
				function Modal(el, options) {
					_classCallCheck(this, Modal);
					var _this13 = _possibleConstructorReturn(this, (Modal.__proto__ || Object.getPrototypeOf(Modal)).call(this, Modal, el, options));
					_this13.el.M_Modal = _this13;
					/**
					* Options for the modal
					* @member Modal#options
					* @prop {Number} [opacity=0.5] - Opacity of the modal overlay
					* @prop {Number} [inDuration=250] - Length in ms of enter transition
					* @prop {Number} [outDuration=250] - Length in ms of exit transition
					* @prop {Function} onOpenStart - Callback function called before modal is opened
					* @prop {Function} onOpenEnd - Callback function called after modal is opened
					* @prop {Function} onCloseStart - Callback function called before modal is closed
					* @prop {Function} onCloseEnd - Callback function called after modal is closed
					* @prop {Boolean} [dismissible=true] - Allow modal to be dismissed by keyboard or overlay click
					* @prop {String} [startingTop='4%'] - startingTop
					* @prop {String} [endingTop='10%'] - endingTop
					*/
					_this13.options = $.extend({}, Modal.defaults, options);
					/**
					* Describes open/close state of modal
					* @type {Boolean}
					*/
					_this13.isOpen = false;
					_this13.id = _this13.$el.attr("id");
					_this13._openingTrigger = void 0;
					_this13.$overlay = $("<div class=\"modal-overlay\"></div>");
					_this13.el.tabIndex = 0;
					_this13._nthModalOpened = 0;
					Modal._count++;
					_this13._setupEventHandlers();
					return _this13;
				}
				_createClass(Modal, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							Modal._count--;
							this._removeEventHandlers();
							this.el.removeAttribute("style");
							this.$overlay.remove();
							this.el.M_Modal = void 0;
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							this._handleOverlayClickBound = this._handleOverlayClick.bind(this);
							this._handleModalCloseClickBound = this._handleModalCloseClick.bind(this);
							if (Modal._count === 1) document.body.addEventListener("click", this._handleTriggerClick);
							this.$overlay[0].addEventListener("click", this._handleOverlayClickBound);
							this.el.addEventListener("click", this._handleModalCloseClickBound);
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							if (Modal._count === 0) document.body.removeEventListener("click", this._handleTriggerClick);
							this.$overlay[0].removeEventListener("click", this._handleOverlayClickBound);
							this.el.removeEventListener("click", this._handleModalCloseClickBound);
						}
					},
					{
						key: "_handleTriggerClick",
						value: function _handleTriggerClick(e) {
							var $trigger = $(e.target).closest(".modal-trigger");
							if ($trigger.length) {
								var modalId = M.getIdFromTrigger($trigger[0]);
								var modalInstance = document.getElementById(modalId).M_Modal;
								if (modalInstance) modalInstance.open($trigger);
								e.preventDefault();
							}
						}
					},
					{
						key: "_handleOverlayClick",
						value: function _handleOverlayClick() {
							if (this.options.dismissible) this.close();
						}
					},
					{
						key: "_handleModalCloseClick",
						value: function _handleModalCloseClick(e) {
							if ($(e.target).closest(".modal-close").length) this.close();
						}
					},
					{
						key: "_handleKeydown",
						value: function _handleKeydown(e) {
							if (e.keyCode === 27 && this.options.dismissible) this.close();
						}
					},
					{
						key: "_handleFocus",
						value: function _handleFocus(e) {
							if (!this.el.contains(e.target) && this._nthModalOpened === Modal._modalsOpen) this.el.focus();
						}
					},
					{
						key: "_animateIn",
						value: function _animateIn() {
							var _this14 = this;
							$.extend(this.el.style, {
								display: "block",
								opacity: 0
							});
							$.extend(this.$overlay[0].style, {
								display: "block",
								opacity: 0
							});
							anim({
								targets: this.$overlay[0],
								opacity: this.options.opacity,
								duration: this.options.inDuration,
								easing: "easeOutQuad"
							});
							var enterAnimOptions = {
								targets: this.el,
								duration: this.options.inDuration,
								easing: "easeOutCubic",
								complete: function() {
									if (typeof _this14.options.onOpenEnd === "function") _this14.options.onOpenEnd.call(_this14, _this14.el, _this14._openingTrigger);
								}
							};
							if (this.el.classList.contains("bottom-sheet")) {
								$.extend(enterAnimOptions, {
									bottom: 0,
									opacity: 1
								});
								anim(enterAnimOptions);
							} else {
								$.extend(enterAnimOptions, {
									top: [this.options.startingTop, this.options.endingTop],
									opacity: 1,
									scaleX: [.8, 1],
									scaleY: [.8, 1]
								});
								anim(enterAnimOptions);
							}
						}
					},
					{
						key: "_animateOut",
						value: function _animateOut() {
							var _this15 = this;
							anim({
								targets: this.$overlay[0],
								opacity: 0,
								duration: this.options.outDuration,
								easing: "easeOutQuart"
							});
							var exitAnimOptions = {
								targets: this.el,
								duration: this.options.outDuration,
								easing: "easeOutCubic",
								complete: function() {
									_this15.el.style.display = "none";
									_this15.$overlay.remove();
									if (typeof _this15.options.onCloseEnd === "function") _this15.options.onCloseEnd.call(_this15, _this15.el);
								}
							};
							if (this.el.classList.contains("bottom-sheet")) {
								$.extend(exitAnimOptions, {
									bottom: "-100%",
									opacity: 0
								});
								anim(exitAnimOptions);
							} else {
								$.extend(exitAnimOptions, {
									top: [this.options.endingTop, this.options.startingTop],
									opacity: 0,
									scaleX: .8,
									scaleY: .8
								});
								anim(exitAnimOptions);
							}
						}
					},
					{
						key: "open",
						value: function open($trigger) {
							if (this.isOpen) return;
							this.isOpen = true;
							Modal._modalsOpen++;
							this._nthModalOpened = Modal._modalsOpen;
							this.$overlay[0].style.zIndex = 1e3 + Modal._modalsOpen * 2;
							this.el.style.zIndex = 1e3 + Modal._modalsOpen * 2 + 1;
							this._openingTrigger = !!$trigger ? $trigger[0] : void 0;
							if (typeof this.options.onOpenStart === "function") this.options.onOpenStart.call(this, this.el, this._openingTrigger);
							if (this.options.preventScrolling) document.body.style.overflow = "hidden";
							this.el.classList.add("open");
							this.el.insertAdjacentElement("afterend", this.$overlay[0]);
							if (this.options.dismissible) {
								this._handleKeydownBound = this._handleKeydown.bind(this);
								this._handleFocusBound = this._handleFocus.bind(this);
								document.addEventListener("keydown", this._handleKeydownBound);
								document.addEventListener("focus", this._handleFocusBound, true);
							}
							anim.remove(this.el);
							anim.remove(this.$overlay[0]);
							this._animateIn();
							this.el.focus();
							return this;
						}
					},
					{
						key: "close",
						value: function close() {
							if (!this.isOpen) return;
							this.isOpen = false;
							Modal._modalsOpen--;
							this._nthModalOpened = 0;
							if (typeof this.options.onCloseStart === "function") this.options.onCloseStart.call(this, this.el);
							this.el.classList.remove("open");
							if (Modal._modalsOpen === 0) document.body.style.overflow = "";
							if (this.options.dismissible) {
								document.removeEventListener("keydown", this._handleKeydownBound);
								document.removeEventListener("focus", this._handleFocusBound, true);
							}
							anim.remove(this.el);
							anim.remove(this.$overlay[0]);
							this._animateOut();
							return this;
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(Modal.__proto__ || Object.getPrototypeOf(Modal), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_Modal;
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return Modal;
			}(Component);
			/**
			* @static
			* @memberof Modal
			*/
			Modal._modalsOpen = 0;
			/**
			* @static
			* @memberof Modal
			*/
			Modal._count = 0;
			M.Modal = Modal;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(Modal, "modal", "M_Modal");
		})(cash, M.anime);
		(function($, anim) {
			"use strict";
			var _defaults = {
				inDuration: 275,
				outDuration: 200,
				onOpenStart: null,
				onOpenEnd: null,
				onCloseStart: null,
				onCloseEnd: null
			};
			/**
			* @class
			*
			*/
			var Materialbox = function(_Component4) {
				_inherits(Materialbox, _Component4);
				/**
				* Construct Materialbox instance
				* @constructor
				* @param {Element} el
				* @param {Object} options
				*/
				function Materialbox(el, options) {
					_classCallCheck(this, Materialbox);
					var _this16 = _possibleConstructorReturn(this, (Materialbox.__proto__ || Object.getPrototypeOf(Materialbox)).call(this, Materialbox, el, options));
					_this16.el.M_Materialbox = _this16;
					/**
					* Options for the modal
					* @member Materialbox#options
					* @prop {Number} [inDuration=275] - Length in ms of enter transition
					* @prop {Number} [outDuration=200] - Length in ms of exit transition
					* @prop {Function} onOpenStart - Callback function called before materialbox is opened
					* @prop {Function} onOpenEnd - Callback function called after materialbox is opened
					* @prop {Function} onCloseStart - Callback function called before materialbox is closed
					* @prop {Function} onCloseEnd - Callback function called after materialbox is closed
					*/
					_this16.options = $.extend({}, Materialbox.defaults, options);
					_this16.overlayActive = false;
					_this16.doneAnimating = true;
					_this16.placeholder = $("<div></div>").addClass("material-placeholder");
					_this16.originalWidth = 0;
					_this16.originalHeight = 0;
					_this16.originInlineStyles = _this16.$el.attr("style");
					_this16.caption = _this16.el.getAttribute("data-caption") || "";
					_this16.$el.before(_this16.placeholder);
					_this16.placeholder.append(_this16.$el);
					_this16._setupEventHandlers();
					return _this16;
				}
				_createClass(Materialbox, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							this._removeEventHandlers();
							this.el.M_Materialbox = void 0;
							$(this.placeholder).after(this.el).remove();
							this.$el.removeAttr("style");
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							this._handleMaterialboxClickBound = this._handleMaterialboxClick.bind(this);
							this.el.addEventListener("click", this._handleMaterialboxClickBound);
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							this.el.removeEventListener("click", this._handleMaterialboxClickBound);
						}
					},
					{
						key: "_handleMaterialboxClick",
						value: function _handleMaterialboxClick(e) {
							if (this.doneAnimating === false || this.overlayActive && this.doneAnimating) this.close();
							else this.open();
						}
					},
					{
						key: "_handleWindowScroll",
						value: function _handleWindowScroll() {
							if (this.overlayActive) this.close();
						}
					},
					{
						key: "_handleWindowResize",
						value: function _handleWindowResize() {
							if (this.overlayActive) this.close();
						}
					},
					{
						key: "_handleWindowEscape",
						value: function _handleWindowEscape(e) {
							if (e.keyCode === 27 && this.doneAnimating && this.overlayActive) this.close();
						}
					},
					{
						key: "_makeAncestorsOverflowVisible",
						value: function _makeAncestorsOverflowVisible() {
							this.ancestorsChanged = $();
							var ancestor = this.placeholder[0].parentNode;
							while (ancestor !== null && !$(ancestor).is(document)) {
								var curr = $(ancestor);
								if (curr.css("overflow") !== "visible") {
									curr.css("overflow", "visible");
									if (this.ancestorsChanged === void 0) this.ancestorsChanged = curr;
									else this.ancestorsChanged = this.ancestorsChanged.add(curr);
								}
								ancestor = ancestor.parentNode;
							}
						}
					},
					{
						key: "_animateImageIn",
						value: function _animateImageIn() {
							var _this17 = this;
							var animOptions = {
								targets: this.el,
								height: [this.originalHeight, this.newHeight],
								width: [this.originalWidth, this.newWidth],
								left: M.getDocumentScrollLeft() + this.windowWidth / 2 - this.placeholder.offset().left - this.newWidth / 2,
								top: M.getDocumentScrollTop() + this.windowHeight / 2 - this.placeholder.offset().top - this.newHeight / 2,
								duration: this.options.inDuration,
								easing: "easeOutQuad",
								complete: function() {
									_this17.doneAnimating = true;
									if (typeof _this17.options.onOpenEnd === "function") _this17.options.onOpenEnd.call(_this17, _this17.el);
								}
							};
							this.maxWidth = this.$el.css("max-width");
							this.maxHeight = this.$el.css("max-height");
							if (this.maxWidth !== "none") animOptions.maxWidth = this.newWidth;
							if (this.maxHeight !== "none") animOptions.maxHeight = this.newHeight;
							anim(animOptions);
						}
					},
					{
						key: "_animateImageOut",
						value: function _animateImageOut() {
							var _this18 = this;
							anim({
								targets: this.el,
								width: this.originalWidth,
								height: this.originalHeight,
								left: 0,
								top: 0,
								duration: this.options.outDuration,
								easing: "easeOutQuad",
								complete: function() {
									_this18.placeholder.css({
										height: "",
										width: "",
										position: "",
										top: "",
										left: ""
									});
									if (_this18.attrWidth) _this18.$el.attr("width", _this18.attrWidth);
									if (_this18.attrHeight) _this18.$el.attr("height", _this18.attrHeight);
									_this18.$el.removeAttr("style");
									_this18.originInlineStyles && _this18.$el.attr("style", _this18.originInlineStyles);
									_this18.$el.removeClass("active");
									_this18.doneAnimating = true;
									if (_this18.ancestorsChanged.length) _this18.ancestorsChanged.css("overflow", "");
									if (typeof _this18.options.onCloseEnd === "function") _this18.options.onCloseEnd.call(_this18, _this18.el);
								}
							});
						}
					},
					{
						key: "_updateVars",
						value: function _updateVars() {
							this.windowWidth = window.innerWidth;
							this.windowHeight = window.innerHeight;
							this.caption = this.el.getAttribute("data-caption") || "";
						}
					},
					{
						key: "open",
						value: function open() {
							var _this19 = this;
							this._updateVars();
							this.originalWidth = this.el.getBoundingClientRect().width;
							this.originalHeight = this.el.getBoundingClientRect().height;
							this.doneAnimating = false;
							this.$el.addClass("active");
							this.overlayActive = true;
							if (typeof this.options.onOpenStart === "function") this.options.onOpenStart.call(this, this.el);
							this.placeholder.css({
								width: this.placeholder[0].getBoundingClientRect().width + "px",
								height: this.placeholder[0].getBoundingClientRect().height + "px",
								position: "relative",
								top: 0,
								left: 0
							});
							this._makeAncestorsOverflowVisible();
							this.$el.css({
								position: "absolute",
								"z-index": 1e3,
								"will-change": "left, top, width, height"
							});
							this.attrWidth = this.$el.attr("width");
							this.attrHeight = this.$el.attr("height");
							if (this.attrWidth) {
								this.$el.css("width", this.attrWidth + "px");
								this.$el.removeAttr("width");
							}
							if (this.attrHeight) {
								this.$el.css("width", this.attrHeight + "px");
								this.$el.removeAttr("height");
							}
							this.$overlay = $("<div id=\"materialbox-overlay\"></div>").css({ opacity: 0 }).one("click", function() {
								if (_this19.doneAnimating) _this19.close();
							});
							this.$el.before(this.$overlay);
							var overlayOffset = this.$overlay[0].getBoundingClientRect();
							this.$overlay.css({
								width: this.windowWidth + "px",
								height: this.windowHeight + "px",
								left: -1 * overlayOffset.left + "px",
								top: -1 * overlayOffset.top + "px"
							});
							anim.remove(this.el);
							anim.remove(this.$overlay[0]);
							anim({
								targets: this.$overlay[0],
								opacity: 1,
								duration: this.options.inDuration,
								easing: "easeOutQuad"
							});
							if (this.caption !== "") {
								if (this.$photocaption) anim.remove(this.$photoCaption[0]);
								this.$photoCaption = $("<div class=\"materialbox-caption\"></div>");
								this.$photoCaption.text(this.caption);
								$("body").append(this.$photoCaption);
								this.$photoCaption.css({ display: "inline" });
								anim({
									targets: this.$photoCaption[0],
									opacity: 1,
									duration: this.options.inDuration,
									easing: "easeOutQuad"
								});
							}
							var ratio = 0;
							var widthPercent = this.originalWidth / this.windowWidth;
							var heightPercent = this.originalHeight / this.windowHeight;
							this.newWidth = 0;
							this.newHeight = 0;
							if (widthPercent > heightPercent) {
								ratio = this.originalHeight / this.originalWidth;
								this.newWidth = this.windowWidth * .9;
								this.newHeight = this.windowWidth * .9 * ratio;
							} else {
								ratio = this.originalWidth / this.originalHeight;
								this.newWidth = this.windowHeight * .9 * ratio;
								this.newHeight = this.windowHeight * .9;
							}
							this._animateImageIn();
							this._handleWindowScrollBound = this._handleWindowScroll.bind(this);
							this._handleWindowResizeBound = this._handleWindowResize.bind(this);
							this._handleWindowEscapeBound = this._handleWindowEscape.bind(this);
							window.addEventListener("scroll", this._handleWindowScrollBound);
							window.addEventListener("resize", this._handleWindowResizeBound);
							window.addEventListener("keyup", this._handleWindowEscapeBound);
						}
					},
					{
						key: "close",
						value: function close() {
							var _this20 = this;
							this._updateVars();
							this.doneAnimating = false;
							if (typeof this.options.onCloseStart === "function") this.options.onCloseStart.call(this, this.el);
							anim.remove(this.el);
							anim.remove(this.$overlay[0]);
							if (this.caption !== "") anim.remove(this.$photoCaption[0]);
							window.removeEventListener("scroll", this._handleWindowScrollBound);
							window.removeEventListener("resize", this._handleWindowResizeBound);
							window.removeEventListener("keyup", this._handleWindowEscapeBound);
							anim({
								targets: this.$overlay[0],
								opacity: 0,
								duration: this.options.outDuration,
								easing: "easeOutQuad",
								complete: function() {
									_this20.overlayActive = false;
									_this20.$overlay.remove();
								}
							});
							this._animateImageOut();
							if (this.caption !== "") anim({
								targets: this.$photoCaption[0],
								opacity: 0,
								duration: this.options.outDuration,
								easing: "easeOutQuad",
								complete: function() {
									_this20.$photoCaption.remove();
								}
							});
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(Materialbox.__proto__ || Object.getPrototypeOf(Materialbox), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_Materialbox;
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return Materialbox;
			}(Component);
			M.Materialbox = Materialbox;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(Materialbox, "materialbox", "M_Materialbox");
		})(cash, M.anime);
		(function($) {
			"use strict";
			var _defaults = { responsiveThreshold: 0 };
			var Parallax = function(_Component5) {
				_inherits(Parallax, _Component5);
				function Parallax(el, options) {
					_classCallCheck(this, Parallax);
					var _this21 = _possibleConstructorReturn(this, (Parallax.__proto__ || Object.getPrototypeOf(Parallax)).call(this, Parallax, el, options));
					_this21.el.M_Parallax = _this21;
					/**
					* Options for the Parallax
					* @member Parallax#options
					* @prop {Number} responsiveThreshold
					*/
					_this21.options = $.extend({}, Parallax.defaults, options);
					_this21._enabled = window.innerWidth > _this21.options.responsiveThreshold;
					_this21.$img = _this21.$el.find("img").first();
					_this21.$img.each(function() {
						var el = this;
						if (el.complete) $(el).trigger("load");
					});
					_this21._updateParallax();
					_this21._setupEventHandlers();
					_this21._setupStyles();
					Parallax._parallaxes.push(_this21);
					return _this21;
				}
				_createClass(Parallax, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							Parallax._parallaxes.splice(Parallax._parallaxes.indexOf(this), 1);
							this.$img[0].style.transform = "";
							this._removeEventHandlers();
							this.$el[0].M_Parallax = void 0;
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							this._handleImageLoadBound = this._handleImageLoad.bind(this);
							this.$img[0].addEventListener("load", this._handleImageLoadBound);
							if (Parallax._parallaxes.length === 0) {
								Parallax._handleScrollThrottled = M.throttle(Parallax._handleScroll, 5);
								window.addEventListener("scroll", Parallax._handleScrollThrottled);
								Parallax._handleWindowResizeThrottled = M.throttle(Parallax._handleWindowResize, 5);
								window.addEventListener("resize", Parallax._handleWindowResizeThrottled);
							}
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							this.$img[0].removeEventListener("load", this._handleImageLoadBound);
							if (Parallax._parallaxes.length === 0) {
								window.removeEventListener("scroll", Parallax._handleScrollThrottled);
								window.removeEventListener("resize", Parallax._handleWindowResizeThrottled);
							}
						}
					},
					{
						key: "_setupStyles",
						value: function _setupStyles() {
							this.$img[0].style.opacity = 1;
						}
					},
					{
						key: "_handleImageLoad",
						value: function _handleImageLoad() {
							this._updateParallax();
						}
					},
					{
						key: "_updateParallax",
						value: function _updateParallax() {
							var containerHeight = this.$el.height() > 0 ? this.el.parentNode.offsetHeight : 500;
							var parallaxDist = this.$img[0].offsetHeight - containerHeight;
							var bottom = this.$el.offset().top + containerHeight;
							var top = this.$el.offset().top;
							var scrollTop = M.getDocumentScrollTop();
							var windowHeight = window.innerHeight;
							var parallax = parallaxDist * ((scrollTop + windowHeight - top) / (containerHeight + windowHeight));
							if (!this._enabled) this.$img[0].style.transform = "";
							else if (bottom > scrollTop && top < scrollTop + windowHeight) this.$img[0].style.transform = "translate3D(-50%, " + parallax + "px, 0)";
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(Parallax.__proto__ || Object.getPrototypeOf(Parallax), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_Parallax;
						}
					},
					{
						key: "_handleScroll",
						value: function _handleScroll() {
							for (var i = 0; i < Parallax._parallaxes.length; i++) {
								var parallaxInstance = Parallax._parallaxes[i];
								parallaxInstance._updateParallax.call(parallaxInstance);
							}
						}
					},
					{
						key: "_handleWindowResize",
						value: function _handleWindowResize() {
							for (var i = 0; i < Parallax._parallaxes.length; i++) {
								var parallaxInstance = Parallax._parallaxes[i];
								parallaxInstance._enabled = window.innerWidth > parallaxInstance.options.responsiveThreshold;
							}
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return Parallax;
			}(Component);
			/**
			* @static
			* @memberof Parallax
			*/
			Parallax._parallaxes = [];
			M.Parallax = Parallax;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(Parallax, "parallax", "M_Parallax");
		})(cash);
		(function($, anim) {
			"use strict";
			var _defaults = {
				duration: 300,
				onShow: null,
				swipeable: false,
				responsiveThreshold: Infinity
			};
			/**
			* @class
			*
			*/
			var Tabs = function(_Component6) {
				_inherits(Tabs, _Component6);
				/**
				* Construct Tabs instance
				* @constructor
				* @param {Element} el
				* @param {Object} options
				*/
				function Tabs(el, options) {
					_classCallCheck(this, Tabs);
					var _this22 = _possibleConstructorReturn(this, (Tabs.__proto__ || Object.getPrototypeOf(Tabs)).call(this, Tabs, el, options));
					_this22.el.M_Tabs = _this22;
					/**
					* Options for the Tabs
					* @member Tabs#options
					* @prop {Number} duration
					* @prop {Function} onShow
					* @prop {Boolean} swipeable
					* @prop {Number} responsiveThreshold
					*/
					_this22.options = $.extend({}, Tabs.defaults, options);
					_this22.$tabLinks = _this22.$el.children("li.tab").children("a");
					_this22.index = 0;
					_this22._setupActiveTabLink();
					if (_this22.options.swipeable) _this22._setupSwipeableTabs();
					else _this22._setupNormalTabs();
					_this22._setTabsAndTabWidth();
					_this22._createIndicator();
					_this22._setupEventHandlers();
					return _this22;
				}
				_createClass(Tabs, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							this._removeEventHandlers();
							this._indicator.parentNode.removeChild(this._indicator);
							if (this.options.swipeable) this._teardownSwipeableTabs();
							else this._teardownNormalTabs();
							this.$el[0].M_Tabs = void 0;
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							this._handleWindowResizeBound = this._handleWindowResize.bind(this);
							window.addEventListener("resize", this._handleWindowResizeBound);
							this._handleTabClickBound = this._handleTabClick.bind(this);
							this.el.addEventListener("click", this._handleTabClickBound);
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							window.removeEventListener("resize", this._handleWindowResizeBound);
							this.el.removeEventListener("click", this._handleTabClickBound);
						}
					},
					{
						key: "_handleWindowResize",
						value: function _handleWindowResize() {
							this._setTabsAndTabWidth();
							if (this.tabWidth !== 0 && this.tabsWidth !== 0) {
								this._indicator.style.left = this._calcLeftPos(this.$activeTabLink) + "px";
								this._indicator.style.right = this._calcRightPos(this.$activeTabLink) + "px";
							}
						}
					},
					{
						key: "_handleTabClick",
						value: function _handleTabClick(e) {
							var _this23 = this;
							var tab = $(e.target).closest("li.tab");
							var tabLink = $(e.target).closest("a");
							if (!tabLink.length || !tabLink.parent().hasClass("tab")) return;
							if (tab.hasClass("disabled")) {
								e.preventDefault();
								return;
							}
							if (!!tabLink.attr("target")) return;
							this.$activeTabLink.removeClass("active");
							var $oldContent = this.$content;
							this.$activeTabLink = tabLink;
							this.$content = $(M.escapeHash(tabLink[0].hash));
							this.$tabLinks = this.$el.children("li.tab").children("a");
							this.$activeTabLink.addClass("active");
							var prevIndex = this.index;
							this.index = Math.max(this.$tabLinks.index(tabLink), 0);
							if (this.options.swipeable) {
								if (this._tabsCarousel) this._tabsCarousel.set(this.index, function() {
									if (typeof _this23.options.onShow === "function") _this23.options.onShow.call(_this23, _this23.$content[0]);
								});
							} else if (this.$content.length) {
								this.$content[0].style.display = "block";
								this.$content.addClass("active");
								if (typeof this.options.onShow === "function") this.options.onShow.call(this, this.$content[0]);
								if ($oldContent.length && !$oldContent.is(this.$content)) {
									$oldContent[0].style.display = "none";
									$oldContent.removeClass("active");
								}
							}
							this._setTabsAndTabWidth();
							this._animateIndicator(prevIndex);
							e.preventDefault();
						}
					},
					{
						key: "_createIndicator",
						value: function _createIndicator() {
							var _this24 = this;
							var indicator = document.createElement("li");
							indicator.classList.add("indicator");
							this.el.appendChild(indicator);
							this._indicator = indicator;
							setTimeout(function() {
								_this24._indicator.style.left = _this24._calcLeftPos(_this24.$activeTabLink) + "px";
								_this24._indicator.style.right = _this24._calcRightPos(_this24.$activeTabLink) + "px";
							}, 0);
						}
					},
					{
						key: "_setupActiveTabLink",
						value: function _setupActiveTabLink() {
							this.$activeTabLink = $(this.$tabLinks.filter("[href=\"" + location.hash + "\"]"));
							if (this.$activeTabLink.length === 0) this.$activeTabLink = this.$el.children("li.tab").children("a.active").first();
							if (this.$activeTabLink.length === 0) this.$activeTabLink = this.$el.children("li.tab").children("a").first();
							this.$tabLinks.removeClass("active");
							this.$activeTabLink[0].classList.add("active");
							this.index = Math.max(this.$tabLinks.index(this.$activeTabLink), 0);
							if (this.$activeTabLink.length) {
								this.$content = $(M.escapeHash(this.$activeTabLink[0].hash));
								this.$content.addClass("active");
							}
						}
					},
					{
						key: "_setupSwipeableTabs",
						value: function _setupSwipeableTabs() {
							var _this25 = this;
							if (window.innerWidth > this.options.responsiveThreshold) this.options.swipeable = false;
							var $tabsContent = $();
							this.$tabLinks.each(function(link) {
								var $currContent = $(M.escapeHash(link.hash));
								$currContent.addClass("carousel-item");
								$tabsContent = $tabsContent.add($currContent);
							});
							var $tabsWrapper = $("<div class=\"tabs-content carousel carousel-slider\"></div>");
							$tabsContent.first().before($tabsWrapper);
							$tabsWrapper.append($tabsContent);
							$tabsContent[0].style.display = "";
							var activeTabIndex = this.$activeTabLink.closest(".tab").index();
							this._tabsCarousel = M.Carousel.init($tabsWrapper[0], {
								fullWidth: true,
								noWrap: true,
								onCycleTo: function(item) {
									var prevIndex = _this25.index;
									_this25.index = $(item).index();
									_this25.$activeTabLink.removeClass("active");
									_this25.$activeTabLink = _this25.$tabLinks.eq(_this25.index);
									_this25.$activeTabLink.addClass("active");
									_this25._animateIndicator(prevIndex);
									if (typeof _this25.options.onShow === "function") _this25.options.onShow.call(_this25, _this25.$content[0]);
								}
							});
							this._tabsCarousel.set(activeTabIndex);
						}
					},
					{
						key: "_teardownSwipeableTabs",
						value: function _teardownSwipeableTabs() {
							var $tabsWrapper = this._tabsCarousel.$el;
							this._tabsCarousel.destroy();
							$tabsWrapper.after($tabsWrapper.children());
							$tabsWrapper.remove();
						}
					},
					{
						key: "_setupNormalTabs",
						value: function _setupNormalTabs() {
							this.$tabLinks.not(this.$activeTabLink).each(function(link) {
								if (!!link.hash) {
									var $currContent = $(M.escapeHash(link.hash));
									if ($currContent.length) $currContent[0].style.display = "none";
								}
							});
						}
					},
					{
						key: "_teardownNormalTabs",
						value: function _teardownNormalTabs() {
							this.$tabLinks.each(function(link) {
								if (!!link.hash) {
									var $currContent = $(M.escapeHash(link.hash));
									if ($currContent.length) $currContent[0].style.display = "";
								}
							});
						}
					},
					{
						key: "_setTabsAndTabWidth",
						value: function _setTabsAndTabWidth() {
							this.tabsWidth = this.$el.width();
							this.tabWidth = Math.max(this.tabsWidth, this.el.scrollWidth) / this.$tabLinks.length;
						}
					},
					{
						key: "_calcRightPos",
						value: function _calcRightPos(el) {
							return Math.ceil(this.tabsWidth - el.position().left - el[0].getBoundingClientRect().width);
						}
					},
					{
						key: "_calcLeftPos",
						value: function _calcLeftPos(el) {
							return Math.floor(el.position().left);
						}
					},
					{
						key: "updateTabIndicator",
						value: function updateTabIndicator() {
							this._setTabsAndTabWidth();
							this._animateIndicator(this.index);
						}
					},
					{
						key: "_animateIndicator",
						value: function _animateIndicator(prevIndex) {
							var leftDelay = 0, rightDelay = 0;
							if (this.index - prevIndex >= 0) leftDelay = 90;
							else rightDelay = 90;
							var animOptions = {
								targets: this._indicator,
								left: {
									value: this._calcLeftPos(this.$activeTabLink),
									delay: leftDelay
								},
								right: {
									value: this._calcRightPos(this.$activeTabLink),
									delay: rightDelay
								},
								duration: this.options.duration,
								easing: "easeOutQuad"
							};
							anim.remove(this._indicator);
							anim(animOptions);
						}
					},
					{
						key: "select",
						value: function select(tabId) {
							var tab = this.$tabLinks.filter("[href=\"#" + tabId + "\"]");
							if (tab.length) tab.trigger("click");
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(Tabs.__proto__ || Object.getPrototypeOf(Tabs), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_Tabs;
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return Tabs;
			}(Component);
			M.Tabs = Tabs;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(Tabs, "tabs", "M_Tabs");
		})(cash, M.anime);
		(function($, anim) {
			"use strict";
			var _defaults = {
				exitDelay: 200,
				enterDelay: 0,
				html: null,
				margin: 5,
				inDuration: 250,
				outDuration: 200,
				position: "bottom",
				transitionMovement: 10
			};
			/**
			* @class
			*
			*/
			var Tooltip = function(_Component7) {
				_inherits(Tooltip, _Component7);
				/**
				* Construct Tooltip instance
				* @constructor
				* @param {Element} el
				* @param {Object} options
				*/
				function Tooltip(el, options) {
					_classCallCheck(this, Tooltip);
					var _this26 = _possibleConstructorReturn(this, (Tooltip.__proto__ || Object.getPrototypeOf(Tooltip)).call(this, Tooltip, el, options));
					_this26.el.M_Tooltip = _this26;
					_this26.options = $.extend({}, Tooltip.defaults, options);
					_this26.isOpen = false;
					_this26.isHovered = false;
					_this26.isFocused = false;
					_this26._appendTooltipEl();
					_this26._setupEventHandlers();
					return _this26;
				}
				_createClass(Tooltip, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							$(this.tooltipEl).remove();
							this._removeEventHandlers();
							this.el.M_Tooltip = void 0;
						}
					},
					{
						key: "_appendTooltipEl",
						value: function _appendTooltipEl() {
							var tooltipEl = document.createElement("div");
							tooltipEl.classList.add("material-tooltip");
							this.tooltipEl = tooltipEl;
							var tooltipContentEl = document.createElement("div");
							tooltipContentEl.classList.add("tooltip-content");
							tooltipContentEl.innerHTML = this.options.html;
							tooltipEl.appendChild(tooltipContentEl);
							document.body.appendChild(tooltipEl);
						}
					},
					{
						key: "_updateTooltipContent",
						value: function _updateTooltipContent() {
							this.tooltipEl.querySelector(".tooltip-content").innerHTML = this.options.html;
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							this._handleMouseEnterBound = this._handleMouseEnter.bind(this);
							this._handleMouseLeaveBound = this._handleMouseLeave.bind(this);
							this._handleFocusBound = this._handleFocus.bind(this);
							this._handleBlurBound = this._handleBlur.bind(this);
							this.el.addEventListener("mouseenter", this._handleMouseEnterBound);
							this.el.addEventListener("mouseleave", this._handleMouseLeaveBound);
							this.el.addEventListener("focus", this._handleFocusBound, true);
							this.el.addEventListener("blur", this._handleBlurBound, true);
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							this.el.removeEventListener("mouseenter", this._handleMouseEnterBound);
							this.el.removeEventListener("mouseleave", this._handleMouseLeaveBound);
							this.el.removeEventListener("focus", this._handleFocusBound, true);
							this.el.removeEventListener("blur", this._handleBlurBound, true);
						}
					},
					{
						key: "open",
						value: function open(isManual) {
							if (this.isOpen) return;
							isManual = isManual === void 0 ? true : void 0;
							this.isOpen = true;
							this.options = $.extend({}, this.options, this._getAttributeOptions());
							this._updateTooltipContent();
							this._setEnterDelayTimeout(isManual);
						}
					},
					{
						key: "close",
						value: function close() {
							if (!this.isOpen) return;
							this.isHovered = false;
							this.isFocused = false;
							this.isOpen = false;
							this._setExitDelayTimeout();
						}
					},
					{
						key: "_setExitDelayTimeout",
						value: function _setExitDelayTimeout() {
							var _this27 = this;
							clearTimeout(this._exitDelayTimeout);
							this._exitDelayTimeout = setTimeout(function() {
								if (_this27.isHovered || _this27.isFocused) return;
								_this27._animateOut();
							}, this.options.exitDelay);
						}
					},
					{
						key: "_setEnterDelayTimeout",
						value: function _setEnterDelayTimeout(isManual) {
							var _this28 = this;
							clearTimeout(this._enterDelayTimeout);
							this._enterDelayTimeout = setTimeout(function() {
								if (!_this28.isHovered && !_this28.isFocused && !isManual) return;
								_this28._animateIn();
							}, this.options.enterDelay);
						}
					},
					{
						key: "_positionTooltip",
						value: function _positionTooltip() {
							var origin = this.el, tooltip = this.tooltipEl, originHeight = origin.offsetHeight, originWidth = origin.offsetWidth, tooltipHeight = tooltip.offsetHeight, tooltipWidth = tooltip.offsetWidth, newCoordinates = void 0, margin = this.options.margin, targetTop = void 0, targetLeft = void 0;
							this.xMovement = 0, this.yMovement = 0;
							targetTop = origin.getBoundingClientRect().top + M.getDocumentScrollTop();
							targetLeft = origin.getBoundingClientRect().left + M.getDocumentScrollLeft();
							if (this.options.position === "top") {
								targetTop += -tooltipHeight - margin;
								targetLeft += originWidth / 2 - tooltipWidth / 2;
								this.yMovement = -this.options.transitionMovement;
							} else if (this.options.position === "right") {
								targetTop += originHeight / 2 - tooltipHeight / 2;
								targetLeft += originWidth + margin;
								this.xMovement = this.options.transitionMovement;
							} else if (this.options.position === "left") {
								targetTop += originHeight / 2 - tooltipHeight / 2;
								targetLeft += -tooltipWidth - margin;
								this.xMovement = -this.options.transitionMovement;
							} else {
								targetTop += originHeight + margin;
								targetLeft += originWidth / 2 - tooltipWidth / 2;
								this.yMovement = this.options.transitionMovement;
							}
							newCoordinates = this._repositionWithinScreen(targetLeft, targetTop, tooltipWidth, tooltipHeight);
							$(tooltip).css({
								top: newCoordinates.y + "px",
								left: newCoordinates.x + "px"
							});
						}
					},
					{
						key: "_repositionWithinScreen",
						value: function _repositionWithinScreen(x, y, width, height) {
							var scrollLeft = M.getDocumentScrollLeft();
							var scrollTop = M.getDocumentScrollTop();
							var newX = x - scrollLeft;
							var newY = y - scrollTop;
							var bounding = {
								left: newX,
								top: newY,
								width,
								height
							};
							var offset = this.options.margin + this.options.transitionMovement;
							var edges = M.checkWithinContainer(document.body, bounding, offset);
							if (edges.left) newX = offset;
							else if (edges.right) newX -= newX + width - window.innerWidth;
							if (edges.top) newY = offset;
							else if (edges.bottom) newY -= newY + height - window.innerHeight;
							return {
								x: newX + scrollLeft,
								y: newY + scrollTop
							};
						}
					},
					{
						key: "_animateIn",
						value: function _animateIn() {
							this._positionTooltip();
							this.tooltipEl.style.visibility = "visible";
							anim.remove(this.tooltipEl);
							anim({
								targets: this.tooltipEl,
								opacity: 1,
								translateX: this.xMovement,
								translateY: this.yMovement,
								duration: this.options.inDuration,
								easing: "easeOutCubic"
							});
						}
					},
					{
						key: "_animateOut",
						value: function _animateOut() {
							anim.remove(this.tooltipEl);
							anim({
								targets: this.tooltipEl,
								opacity: 0,
								translateX: 0,
								translateY: 0,
								duration: this.options.outDuration,
								easing: "easeOutCubic"
							});
						}
					},
					{
						key: "_handleMouseEnter",
						value: function _handleMouseEnter() {
							this.isHovered = true;
							this.isFocused = false;
							this.open(false);
						}
					},
					{
						key: "_handleMouseLeave",
						value: function _handleMouseLeave() {
							this.isHovered = false;
							this.isFocused = false;
							this.close();
						}
					},
					{
						key: "_handleFocus",
						value: function _handleFocus() {
							if (M.tabPressed) {
								this.isFocused = true;
								this.open(false);
							}
						}
					},
					{
						key: "_handleBlur",
						value: function _handleBlur() {
							this.isFocused = false;
							this.close();
						}
					},
					{
						key: "_getAttributeOptions",
						value: function _getAttributeOptions() {
							var attributeOptions = {};
							var tooltipTextOption = this.el.getAttribute("data-tooltip");
							var positionOption = this.el.getAttribute("data-position");
							if (tooltipTextOption) attributeOptions.html = tooltipTextOption;
							if (positionOption) attributeOptions.position = positionOption;
							return attributeOptions;
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(Tooltip.__proto__ || Object.getPrototypeOf(Tooltip), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_Tooltip;
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return Tooltip;
			}(Component);
			M.Tooltip = Tooltip;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(Tooltip, "tooltip", "M_Tooltip");
		})(cash, M.anime);
		(function(window) {
			"use strict";
			var Waves = Waves || {};
			var $$ = document.querySelectorAll.bind(document);
			function isWindow(obj) {
				return obj !== null && obj === obj.window;
			}
			function getWindow(elem) {
				return isWindow(elem) ? elem : elem.nodeType === 9 && elem.defaultView;
			}
			function offset(elem) {
				var docElem, win, box = {
					top: 0,
					left: 0
				}, doc = elem && elem.ownerDocument;
				docElem = doc.documentElement;
				if (typeof elem.getBoundingClientRect !== "undefined") box = elem.getBoundingClientRect();
				win = getWindow(doc);
				return {
					top: box.top + win.pageYOffset - docElem.clientTop,
					left: box.left + win.pageXOffset - docElem.clientLeft
				};
			}
			function convertStyle(obj) {
				var style = "";
				for (var a in obj) if (obj.hasOwnProperty(a)) style += a + ":" + obj[a] + ";";
				return style;
			}
			var Effect = {
				duration: 750,
				show: function(e, element) {
					if (e.button === 2) return false;
					var el = element || this;
					var ripple = document.createElement("div");
					ripple.className = "waves-ripple";
					el.appendChild(ripple);
					var pos = offset(el);
					var relativeY = e.pageY - pos.top;
					var relativeX = e.pageX - pos.left;
					var scale = "scale(" + el.clientWidth / 100 * 10 + ")";
					if ("touches" in e) {
						relativeY = e.touches[0].pageY - pos.top;
						relativeX = e.touches[0].pageX - pos.left;
					}
					ripple.setAttribute("data-hold", Date.now());
					ripple.setAttribute("data-scale", scale);
					ripple.setAttribute("data-x", relativeX);
					ripple.setAttribute("data-y", relativeY);
					var rippleStyle = {
						"top": relativeY + "px",
						"left": relativeX + "px"
					};
					ripple.className = ripple.className + " waves-notransition";
					ripple.setAttribute("style", convertStyle(rippleStyle));
					ripple.className = ripple.className.replace("waves-notransition", "");
					rippleStyle["-webkit-transform"] = scale;
					rippleStyle["-moz-transform"] = scale;
					rippleStyle["-ms-transform"] = scale;
					rippleStyle["-o-transform"] = scale;
					rippleStyle.transform = scale;
					rippleStyle.opacity = "1";
					rippleStyle["-webkit-transition-duration"] = Effect.duration + "ms";
					rippleStyle["-moz-transition-duration"] = Effect.duration + "ms";
					rippleStyle["-o-transition-duration"] = Effect.duration + "ms";
					rippleStyle["transition-duration"] = Effect.duration + "ms";
					rippleStyle["-webkit-transition-timing-function"] = "cubic-bezier(0.250, 0.460, 0.450, 0.940)";
					rippleStyle["-moz-transition-timing-function"] = "cubic-bezier(0.250, 0.460, 0.450, 0.940)";
					rippleStyle["-o-transition-timing-function"] = "cubic-bezier(0.250, 0.460, 0.450, 0.940)";
					rippleStyle["transition-timing-function"] = "cubic-bezier(0.250, 0.460, 0.450, 0.940)";
					ripple.setAttribute("style", convertStyle(rippleStyle));
				},
				hide: function(e) {
					TouchHandler.touchup(e);
					var el = this;
					el.clientWidth * 1.4;
					var ripple = null;
					var ripples = el.getElementsByClassName("waves-ripple");
					if (ripples.length > 0) ripple = ripples[ripples.length - 1];
					else return false;
					var relativeX = ripple.getAttribute("data-x");
					var relativeY = ripple.getAttribute("data-y");
					var scale = ripple.getAttribute("data-scale");
					var delay = 350 - (Date.now() - Number(ripple.getAttribute("data-hold")));
					if (delay < 0) delay = 0;
					setTimeout(function() {
						var style = {
							"top": relativeY + "px",
							"left": relativeX + "px",
							"opacity": "0",
							"-webkit-transition-duration": Effect.duration + "ms",
							"-moz-transition-duration": Effect.duration + "ms",
							"-o-transition-duration": Effect.duration + "ms",
							"transition-duration": Effect.duration + "ms",
							"-webkit-transform": scale,
							"-moz-transform": scale,
							"-ms-transform": scale,
							"-o-transform": scale,
							"transform": scale
						};
						ripple.setAttribute("style", convertStyle(style));
						setTimeout(function() {
							try {
								el.removeChild(ripple);
							} catch (e) {
								return false;
							}
						}, Effect.duration);
					}, delay);
				},
				wrapInput: function(elements) {
					for (var a = 0; a < elements.length; a++) {
						var el = elements[a];
						if (el.tagName.toLowerCase() === "input") {
							var parent = el.parentNode;
							if (parent.tagName.toLowerCase() === "i" && parent.className.indexOf("waves-effect") !== -1) continue;
							var wrapper = document.createElement("i");
							wrapper.className = el.className + " waves-input-wrapper";
							var elementStyle = el.getAttribute("style");
							if (!elementStyle) elementStyle = "";
							wrapper.setAttribute("style", elementStyle);
							el.className = "waves-button-input";
							el.removeAttribute("style");
							parent.replaceChild(wrapper, el);
							wrapper.appendChild(el);
						}
					}
				}
			};
			/**
			* Disable mousedown event for 500ms during and after touch
			*/
			var TouchHandler = {
				touches: 0,
				allowEvent: function(e) {
					var allow = true;
					if (e.type === "touchstart") TouchHandler.touches += 1;
					else if (e.type === "touchend" || e.type === "touchcancel") setTimeout(function() {
						if (TouchHandler.touches > 0) TouchHandler.touches -= 1;
					}, 500);
					else if (e.type === "mousedown" && TouchHandler.touches > 0) allow = false;
					return allow;
				},
				touchup: function(e) {
					TouchHandler.allowEvent(e);
				}
			};
			/**
			* Delegated click handler for .waves-effect element.
			* returns null when .waves-effect element not in "click tree"
			*/
			function getWavesEffectElement(e) {
				if (TouchHandler.allowEvent(e) === false) return null;
				var element = null;
				var target = e.target || e.srcElement;
				while (target.parentNode !== null) {
					if (!(target instanceof SVGElement) && target.className.indexOf("waves-effect") !== -1) {
						element = target;
						break;
					}
					target = target.parentNode;
				}
				return element;
			}
			/**
			* Bubble the click and show effect if .waves-effect elem was found
			*/
			function showEffect(e) {
				var element = getWavesEffectElement(e);
				if (element !== null) {
					Effect.show(e, element);
					if ("ontouchstart" in window) {
						element.addEventListener("touchend", Effect.hide, false);
						element.addEventListener("touchcancel", Effect.hide, false);
					}
					element.addEventListener("mouseup", Effect.hide, false);
					element.addEventListener("mouseleave", Effect.hide, false);
					element.addEventListener("dragend", Effect.hide, false);
				}
			}
			Waves.displayEffect = function(options) {
				options = options || {};
				if ("duration" in options) Effect.duration = options.duration;
				Effect.wrapInput($$(".waves-effect"));
				if ("ontouchstart" in window) document.body.addEventListener("touchstart", showEffect, false);
				document.body.addEventListener("mousedown", showEffect, false);
			};
			/**
			* Attach Waves to an input element (or any element which doesn't
			* bubble mouseup/mousedown events).
			*   Intended to be used with dynamically loaded forms/inputs, or
			* where the user doesn't want a delegated click handler.
			*/
			Waves.attach = function(element) {
				if (element.tagName.toLowerCase() === "input") {
					Effect.wrapInput([element]);
					element = element.parentNode;
				}
				if ("ontouchstart" in window) element.addEventListener("touchstart", showEffect, false);
				element.addEventListener("mousedown", showEffect, false);
			};
			window.Waves = Waves;
			document.addEventListener("DOMContentLoaded", function() {
				Waves.displayEffect();
			}, false);
		})(window);
		(function($, anim) {
			"use strict";
			var _defaults = {
				html: "",
				displayLength: 4e3,
				inDuration: 300,
				outDuration: 375,
				classes: "",
				completeCallback: null,
				activationPercent: .8
			};
			var Toast = function() {
				function Toast(options) {
					_classCallCheck(this, Toast);
					/**
					* Options for the toast
					* @member Toast#options
					*/
					this.options = $.extend({}, Toast.defaults, options);
					this.message = this.options.html;
					/**
					* Describes current pan state toast
					* @type {Boolean}
					*/
					this.panning = false;
					/**
					* Time remaining until toast is removed
					*/
					this.timeRemaining = this.options.displayLength;
					if (Toast._toasts.length === 0) Toast._createContainer();
					Toast._toasts.push(this);
					var toastElement = this._createToast();
					toastElement.M_Toast = this;
					this.el = toastElement;
					this.$el = $(toastElement);
					this._animateIn();
					this._setTimer();
				}
				_createClass(Toast, [
					{
						key: "_createToast",
						/**
						* Create toast and append it to toast container
						*/
						value: function _createToast() {
							var toast = document.createElement("div");
							toast.classList.add("toast");
							if (!!this.options.classes.length) $(toast).addClass(this.options.classes);
							if (typeof HTMLElement === "object" ? this.message instanceof HTMLElement : this.message && typeof this.message === "object" && this.message !== null && this.message.nodeType === 1 && typeof this.message.nodeName === "string") toast.appendChild(this.message);
							else if (!!this.message.jquery) $(toast).append(this.message[0]);
							else toast.innerHTML = this.message;
							Toast._container.appendChild(toast);
							return toast;
						}
					},
					{
						key: "_animateIn",
						value: function _animateIn() {
							anim({
								targets: this.el,
								top: 0,
								opacity: 1,
								duration: this.options.inDuration,
								easing: "easeOutCubic"
							});
						}
					},
					{
						key: "_setTimer",
						value: function _setTimer() {
							var _this29 = this;
							if (this.timeRemaining !== Infinity) this.counterInterval = setInterval(function() {
								if (!_this29.panning) _this29.timeRemaining -= 20;
								if (_this29.timeRemaining <= 0) _this29.dismiss();
							}, 20);
						}
					},
					{
						key: "dismiss",
						value: function dismiss() {
							var _this30 = this;
							window.clearInterval(this.counterInterval);
							var activationDistance = this.el.offsetWidth * this.options.activationPercent;
							if (this.wasSwiped) {
								this.el.style.transition = "transform .05s, opacity .05s";
								this.el.style.transform = "translateX(" + activationDistance + "px)";
								this.el.style.opacity = 0;
							}
							anim({
								targets: this.el,
								opacity: 0,
								marginTop: -40,
								duration: this.options.outDuration,
								easing: "easeOutExpo",
								complete: function() {
									if (typeof _this30.options.completeCallback === "function") _this30.options.completeCallback();
									_this30.$el.remove();
									Toast._toasts.splice(Toast._toasts.indexOf(_this30), 1);
									if (Toast._toasts.length === 0) Toast._removeContainer();
								}
							});
						}
					}
				], [
					{
						key: "getInstance",
						/**
						* Get Instance
						*/
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_Toast;
						}
					},
					{
						key: "_createContainer",
						value: function _createContainer() {
							var container = document.createElement("div");
							container.setAttribute("id", "toast-container");
							container.addEventListener("touchstart", Toast._onDragStart);
							container.addEventListener("touchmove", Toast._onDragMove);
							container.addEventListener("touchend", Toast._onDragEnd);
							container.addEventListener("mousedown", Toast._onDragStart);
							document.addEventListener("mousemove", Toast._onDragMove);
							document.addEventListener("mouseup", Toast._onDragEnd);
							document.body.appendChild(container);
							Toast._container = container;
						}
					},
					{
						key: "_removeContainer",
						value: function _removeContainer() {
							document.removeEventListener("mousemove", Toast._onDragMove);
							document.removeEventListener("mouseup", Toast._onDragEnd);
							$(Toast._container).remove();
							Toast._container = null;
						}
					},
					{
						key: "_onDragStart",
						value: function _onDragStart(e) {
							if (e.target && $(e.target).closest(".toast").length) {
								var toast = $(e.target).closest(".toast")[0].M_Toast;
								toast.panning = true;
								Toast._draggedToast = toast;
								toast.el.classList.add("panning");
								toast.el.style.transition = "";
								toast.startingXPos = Toast._xPos(e);
								toast.time = Date.now();
								toast.xPos = Toast._xPos(e);
							}
						}
					},
					{
						key: "_onDragMove",
						value: function _onDragMove(e) {
							if (!!Toast._draggedToast) {
								e.preventDefault();
								var toast = Toast._draggedToast;
								toast.deltaX = Math.abs(toast.xPos - Toast._xPos(e));
								toast.xPos = Toast._xPos(e);
								toast.velocityX = toast.deltaX / (Date.now() - toast.time);
								toast.time = Date.now();
								var totalDeltaX = toast.xPos - toast.startingXPos;
								var activationDistance = toast.el.offsetWidth * toast.options.activationPercent;
								toast.el.style.transform = "translateX(" + totalDeltaX + "px)";
								toast.el.style.opacity = 1 - Math.abs(totalDeltaX / activationDistance);
							}
						}
					},
					{
						key: "_onDragEnd",
						value: function _onDragEnd() {
							if (!!Toast._draggedToast) {
								var toast = Toast._draggedToast;
								toast.panning = false;
								toast.el.classList.remove("panning");
								var totalDeltaX = toast.xPos - toast.startingXPos;
								var activationDistance = toast.el.offsetWidth * toast.options.activationPercent;
								if (Math.abs(totalDeltaX) > activationDistance || toast.velocityX > 1) {
									toast.wasSwiped = true;
									toast.dismiss();
								} else {
									toast.el.style.transition = "transform .2s, opacity .2s";
									toast.el.style.transform = "";
									toast.el.style.opacity = "";
								}
								Toast._draggedToast = null;
							}
						}
					},
					{
						key: "_xPos",
						value: function _xPos(e) {
							if (e.targetTouches && e.targetTouches.length >= 1) return e.targetTouches[0].clientX;
							return e.clientX;
						}
					},
					{
						key: "dismissAll",
						value: function dismissAll() {
							for (var toastIndex in Toast._toasts) Toast._toasts[toastIndex].dismiss();
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return Toast;
			}();
			/**
			* @static
			* @memberof Toast
			* @type {Array.<Toast>}
			*/
			Toast._toasts = [];
			/**
			* @static
			* @memberof Toast
			*/
			Toast._container = null;
			/**
			* @static
			* @memberof Toast
			* @type {Toast}
			*/
			Toast._draggedToast = null;
			M.Toast = Toast;
			M.toast = function(options) {
				return new Toast(options);
			};
		})(cash, M.anime);
		(function($, anim) {
			"use strict";
			var _defaults = {
				edge: "left",
				draggable: true,
				inDuration: 250,
				outDuration: 200,
				onOpenStart: null,
				onOpenEnd: null,
				onCloseStart: null,
				onCloseEnd: null,
				preventScrolling: true
			};
			/**
			* @class
			*/
			var Sidenav = function(_Component8) {
				_inherits(Sidenav, _Component8);
				/**
				* Construct Sidenav instance and set up overlay
				* @constructor
				* @param {Element} el
				* @param {Object} options
				*/
				function Sidenav(el, options) {
					_classCallCheck(this, Sidenav);
					var _this31 = _possibleConstructorReturn(this, (Sidenav.__proto__ || Object.getPrototypeOf(Sidenav)).call(this, Sidenav, el, options));
					_this31.el.M_Sidenav = _this31;
					_this31.id = _this31.$el.attr("id");
					/**
					* Options for the Sidenav
					* @member Sidenav#options
					* @prop {String} [edge='left'] - Side of screen on which Sidenav appears
					* @prop {Boolean} [draggable=true] - Allow swipe gestures to open/close Sidenav
					* @prop {Number} [inDuration=250] - Length in ms of enter transition
					* @prop {Number} [outDuration=200] - Length in ms of exit transition
					* @prop {Function} onOpenStart - Function called when sidenav starts entering
					* @prop {Function} onOpenEnd - Function called when sidenav finishes entering
					* @prop {Function} onCloseStart - Function called when sidenav starts exiting
					* @prop {Function} onCloseEnd - Function called when sidenav finishes exiting
					*/
					_this31.options = $.extend({}, Sidenav.defaults, options);
					/**
					* Describes open/close state of Sidenav
					* @type {Boolean}
					*/
					_this31.isOpen = false;
					/**
					* Describes if Sidenav is fixed
					* @type {Boolean}
					*/
					_this31.isFixed = _this31.el.classList.contains("sidenav-fixed");
					/**
					* Describes if Sidenav is being draggeed
					* @type {Boolean}
					*/
					_this31.isDragged = false;
					_this31.lastWindowWidth = window.innerWidth;
					_this31.lastWindowHeight = window.innerHeight;
					_this31._createOverlay();
					_this31._createDragTarget();
					_this31._setupEventHandlers();
					_this31._setupClasses();
					_this31._setupFixed();
					Sidenav._sidenavs.push(_this31);
					return _this31;
				}
				_createClass(Sidenav, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							this._removeEventHandlers();
							this._enableBodyScrolling();
							this._overlay.parentNode.removeChild(this._overlay);
							this.dragTarget.parentNode.removeChild(this.dragTarget);
							this.el.M_Sidenav = void 0;
							this.el.style.transform = "";
							var index = Sidenav._sidenavs.indexOf(this);
							if (index >= 0) Sidenav._sidenavs.splice(index, 1);
						}
					},
					{
						key: "_createOverlay",
						value: function _createOverlay() {
							var overlay = document.createElement("div");
							this._closeBound = this.close.bind(this);
							overlay.classList.add("sidenav-overlay");
							overlay.addEventListener("click", this._closeBound);
							document.body.appendChild(overlay);
							this._overlay = overlay;
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							if (Sidenav._sidenavs.length === 0) document.body.addEventListener("click", this._handleTriggerClick);
							this._handleDragTargetDragBound = this._handleDragTargetDrag.bind(this);
							this._handleDragTargetReleaseBound = this._handleDragTargetRelease.bind(this);
							this._handleCloseDragBound = this._handleCloseDrag.bind(this);
							this._handleCloseReleaseBound = this._handleCloseRelease.bind(this);
							this._handleCloseTriggerClickBound = this._handleCloseTriggerClick.bind(this);
							this.dragTarget.addEventListener("touchmove", this._handleDragTargetDragBound);
							this.dragTarget.addEventListener("touchend", this._handleDragTargetReleaseBound);
							this._overlay.addEventListener("touchmove", this._handleCloseDragBound);
							this._overlay.addEventListener("touchend", this._handleCloseReleaseBound);
							this.el.addEventListener("touchmove", this._handleCloseDragBound);
							this.el.addEventListener("touchend", this._handleCloseReleaseBound);
							this.el.addEventListener("click", this._handleCloseTriggerClickBound);
							if (this.isFixed) {
								this._handleWindowResizeBound = this._handleWindowResize.bind(this);
								window.addEventListener("resize", this._handleWindowResizeBound);
							}
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							if (Sidenav._sidenavs.length === 1) document.body.removeEventListener("click", this._handleTriggerClick);
							this.dragTarget.removeEventListener("touchmove", this._handleDragTargetDragBound);
							this.dragTarget.removeEventListener("touchend", this._handleDragTargetReleaseBound);
							this._overlay.removeEventListener("touchmove", this._handleCloseDragBound);
							this._overlay.removeEventListener("touchend", this._handleCloseReleaseBound);
							this.el.removeEventListener("touchmove", this._handleCloseDragBound);
							this.el.removeEventListener("touchend", this._handleCloseReleaseBound);
							this.el.removeEventListener("click", this._handleCloseTriggerClickBound);
							if (this.isFixed) window.removeEventListener("resize", this._handleWindowResizeBound);
						}
					},
					{
						key: "_handleTriggerClick",
						value: function _handleTriggerClick(e) {
							var $trigger = $(e.target).closest(".sidenav-trigger");
							if (e.target && $trigger.length) {
								var sidenavId = M.getIdFromTrigger($trigger[0]);
								var sidenavInstance = document.getElementById(sidenavId).M_Sidenav;
								if (sidenavInstance) sidenavInstance.open($trigger);
								e.preventDefault();
							}
						}
					},
					{
						key: "_startDrag",
						value: function _startDrag(e) {
							var clientX = e.targetTouches[0].clientX;
							this.isDragged = true;
							this._startingXpos = clientX;
							this._xPos = this._startingXpos;
							this._time = Date.now();
							this._width = this.el.getBoundingClientRect().width;
							this._overlay.style.display = "block";
							this._initialScrollTop = this.isOpen ? this.el.scrollTop : M.getDocumentScrollTop();
							this._verticallyScrolling = false;
							anim.remove(this.el);
							anim.remove(this._overlay);
						}
					},
					{
						key: "_dragMoveUpdate",
						value: function _dragMoveUpdate(e) {
							var clientX = e.targetTouches[0].clientX;
							var currentScrollTop = this.isOpen ? this.el.scrollTop : M.getDocumentScrollTop();
							this.deltaX = Math.abs(this._xPos - clientX);
							this._xPos = clientX;
							this.velocityX = this.deltaX / (Date.now() - this._time);
							this._time = Date.now();
							if (this._initialScrollTop !== currentScrollTop) this._verticallyScrolling = true;
						}
					},
					{
						key: "_handleDragTargetDrag",
						value: function _handleDragTargetDrag(e) {
							if (!this.options.draggable || this._isCurrentlyFixed() || this._verticallyScrolling) return;
							if (!this.isDragged) this._startDrag(e);
							this._dragMoveUpdate(e);
							var totalDeltaX = this._xPos - this._startingXpos;
							var dragDirection = totalDeltaX > 0 ? "right" : "left";
							totalDeltaX = Math.min(this._width, Math.abs(totalDeltaX));
							if (this.options.edge === dragDirection) totalDeltaX = 0;
							/**
							* transformX is the drag displacement
							* transformPrefix is the initial transform placement
							* Invert values if Sidenav is right edge
							*/
							var transformX = totalDeltaX;
							var transformPrefix = "translateX(-100%)";
							if (this.options.edge === "right") {
								transformPrefix = "translateX(100%)";
								transformX = -transformX;
							}
							this.percentOpen = Math.min(1, totalDeltaX / this._width);
							this.el.style.transform = transformPrefix + " translateX(" + transformX + "px)";
							this._overlay.style.opacity = this.percentOpen;
						}
					},
					{
						key: "_handleDragTargetRelease",
						value: function _handleDragTargetRelease() {
							if (this.isDragged) {
								if (this.percentOpen > .2) this.open();
								else this._animateOut();
								this.isDragged = false;
								this._verticallyScrolling = false;
							}
						}
					},
					{
						key: "_handleCloseDrag",
						value: function _handleCloseDrag(e) {
							if (this.isOpen) {
								if (!this.options.draggable || this._isCurrentlyFixed() || this._verticallyScrolling) return;
								if (!this.isDragged) this._startDrag(e);
								this._dragMoveUpdate(e);
								var totalDeltaX = this._xPos - this._startingXpos;
								var dragDirection = totalDeltaX > 0 ? "right" : "left";
								totalDeltaX = Math.min(this._width, Math.abs(totalDeltaX));
								if (this.options.edge !== dragDirection) totalDeltaX = 0;
								var transformX = -totalDeltaX;
								if (this.options.edge === "right") transformX = -transformX;
								this.percentOpen = Math.min(1, 1 - totalDeltaX / this._width);
								this.el.style.transform = "translateX(" + transformX + "px)";
								this._overlay.style.opacity = this.percentOpen;
							}
						}
					},
					{
						key: "_handleCloseRelease",
						value: function _handleCloseRelease() {
							if (this.isOpen && this.isDragged) {
								if (this.percentOpen > .8) this._animateIn();
								else this.close();
								this.isDragged = false;
								this._verticallyScrolling = false;
							}
						}
					},
					{
						key: "_handleCloseTriggerClick",
						value: function _handleCloseTriggerClick(e) {
							if ($(e.target).closest(".sidenav-close").length && !this._isCurrentlyFixed()) this.close();
						}
					},
					{
						key: "_handleWindowResize",
						value: function _handleWindowResize() {
							if (this.lastWindowWidth !== window.innerWidth) {
								if (window.innerWidth > 992) this.open();
								else this.close();
							}
							this.lastWindowWidth = window.innerWidth;
							this.lastWindowHeight = window.innerHeight;
						}
					},
					{
						key: "_setupClasses",
						value: function _setupClasses() {
							if (this.options.edge === "right") {
								this.el.classList.add("right-aligned");
								this.dragTarget.classList.add("right-aligned");
							}
						}
					},
					{
						key: "_removeClasses",
						value: function _removeClasses() {
							this.el.classList.remove("right-aligned");
							this.dragTarget.classList.remove("right-aligned");
						}
					},
					{
						key: "_setupFixed",
						value: function _setupFixed() {
							if (this._isCurrentlyFixed()) this.open();
						}
					},
					{
						key: "_isCurrentlyFixed",
						value: function _isCurrentlyFixed() {
							return this.isFixed && window.innerWidth > 992;
						}
					},
					{
						key: "_createDragTarget",
						value: function _createDragTarget() {
							var dragTarget = document.createElement("div");
							dragTarget.classList.add("drag-target");
							document.body.appendChild(dragTarget);
							this.dragTarget = dragTarget;
						}
					},
					{
						key: "_preventBodyScrolling",
						value: function _preventBodyScrolling() {
							var body = document.body;
							body.style.overflow = "hidden";
						}
					},
					{
						key: "_enableBodyScrolling",
						value: function _enableBodyScrolling() {
							var body = document.body;
							body.style.overflow = "";
						}
					},
					{
						key: "open",
						value: function open() {
							if (this.isOpen === true) return;
							this.isOpen = true;
							if (typeof this.options.onOpenStart === "function") this.options.onOpenStart.call(this, this.el);
							if (this._isCurrentlyFixed()) {
								anim.remove(this.el);
								anim({
									targets: this.el,
									translateX: 0,
									duration: 0,
									easing: "easeOutQuad"
								});
								this._enableBodyScrolling();
								this._overlay.style.display = "none";
							} else {
								if (this.options.preventScrolling) this._preventBodyScrolling();
								if (!this.isDragged || this.percentOpen != 1) this._animateIn();
							}
						}
					},
					{
						key: "close",
						value: function close() {
							if (this.isOpen === false) return;
							this.isOpen = false;
							if (typeof this.options.onCloseStart === "function") this.options.onCloseStart.call(this, this.el);
							if (this._isCurrentlyFixed()) {
								var transformX = this.options.edge === "left" ? "-105%" : "105%";
								this.el.style.transform = "translateX(" + transformX + ")";
							} else {
								this._enableBodyScrolling();
								if (!this.isDragged || this.percentOpen != 0) this._animateOut();
								else this._overlay.style.display = "none";
							}
						}
					},
					{
						key: "_animateIn",
						value: function _animateIn() {
							this._animateSidenavIn();
							this._animateOverlayIn();
						}
					},
					{
						key: "_animateSidenavIn",
						value: function _animateSidenavIn() {
							var _this32 = this;
							var slideOutPercent = this.options.edge === "left" ? -1 : 1;
							if (this.isDragged) slideOutPercent = this.options.edge === "left" ? slideOutPercent + this.percentOpen : slideOutPercent - this.percentOpen;
							anim.remove(this.el);
							anim({
								targets: this.el,
								translateX: [slideOutPercent * 100 + "%", 0],
								duration: this.options.inDuration,
								easing: "easeOutQuad",
								complete: function() {
									if (typeof _this32.options.onOpenEnd === "function") _this32.options.onOpenEnd.call(_this32, _this32.el);
								}
							});
						}
					},
					{
						key: "_animateOverlayIn",
						value: function _animateOverlayIn() {
							var start = 0;
							if (this.isDragged) start = this.percentOpen;
							else $(this._overlay).css({ display: "block" });
							anim.remove(this._overlay);
							anim({
								targets: this._overlay,
								opacity: [start, 1],
								duration: this.options.inDuration,
								easing: "easeOutQuad"
							});
						}
					},
					{
						key: "_animateOut",
						value: function _animateOut() {
							this._animateSidenavOut();
							this._animateOverlayOut();
						}
					},
					{
						key: "_animateSidenavOut",
						value: function _animateSidenavOut() {
							var _this33 = this;
							var endPercent = this.options.edge === "left" ? -1 : 1;
							var slideOutPercent = 0;
							if (this.isDragged) slideOutPercent = this.options.edge === "left" ? endPercent + this.percentOpen : endPercent - this.percentOpen;
							anim.remove(this.el);
							anim({
								targets: this.el,
								translateX: [slideOutPercent * 100 + "%", endPercent * 105 + "%"],
								duration: this.options.outDuration,
								easing: "easeOutQuad",
								complete: function() {
									if (typeof _this33.options.onCloseEnd === "function") _this33.options.onCloseEnd.call(_this33, _this33.el);
								}
							});
						}
					},
					{
						key: "_animateOverlayOut",
						value: function _animateOverlayOut() {
							var _this34 = this;
							anim.remove(this._overlay);
							anim({
								targets: this._overlay,
								opacity: 0,
								duration: this.options.outDuration,
								easing: "easeOutQuad",
								complete: function() {
									$(_this34._overlay).css("display", "none");
								}
							});
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(Sidenav.__proto__ || Object.getPrototypeOf(Sidenav), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_Sidenav;
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return Sidenav;
			}(Component);
			/**
			* @static
			* @memberof Sidenav
			* @type {Array.<Sidenav>}
			*/
			Sidenav._sidenavs = [];
			M.Sidenav = Sidenav;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(Sidenav, "sidenav", "M_Sidenav");
		})(cash, M.anime);
		(function($, anim) {
			"use strict";
			var _defaults = {
				throttle: 100,
				scrollOffset: 200,
				activeClass: "active",
				getActiveElement: function(id) {
					return "a[href=\"#" + id + "\"]";
				}
			};
			/**
			* @class
			*
			*/
			var ScrollSpy = function(_Component9) {
				_inherits(ScrollSpy, _Component9);
				/**
				* Construct ScrollSpy instance
				* @constructor
				* @param {Element} el
				* @param {Object} options
				*/
				function ScrollSpy(el, options) {
					_classCallCheck(this, ScrollSpy);
					var _this35 = _possibleConstructorReturn(this, (ScrollSpy.__proto__ || Object.getPrototypeOf(ScrollSpy)).call(this, ScrollSpy, el, options));
					_this35.el.M_ScrollSpy = _this35;
					/**
					* Options for the modal
					* @member Modal#options
					* @prop {Number} [throttle=100] - Throttle of scroll handler
					* @prop {Number} [scrollOffset=200] - Offset for centering element when scrolled to
					* @prop {String} [activeClass='active'] - Class applied to active elements
					* @prop {Function} [getActiveElement] - Used to find active element
					*/
					_this35.options = $.extend({}, ScrollSpy.defaults, options);
					ScrollSpy._elements.push(_this35);
					ScrollSpy._count++;
					ScrollSpy._increment++;
					_this35.tickId = -1;
					_this35.id = ScrollSpy._increment;
					_this35._setupEventHandlers();
					_this35._handleWindowScroll();
					return _this35;
				}
				_createClass(ScrollSpy, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							ScrollSpy._elements.splice(ScrollSpy._elements.indexOf(this), 1);
							ScrollSpy._elementsInView.splice(ScrollSpy._elementsInView.indexOf(this), 1);
							ScrollSpy._visibleElements.splice(ScrollSpy._visibleElements.indexOf(this.$el), 1);
							ScrollSpy._count--;
							this._removeEventHandlers();
							$(this.options.getActiveElement(this.$el.attr("id"))).removeClass(this.options.activeClass);
							this.el.M_ScrollSpy = void 0;
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							var throttledResize = M.throttle(this._handleWindowScroll, 200);
							this._handleThrottledResizeBound = throttledResize.bind(this);
							this._handleWindowScrollBound = this._handleWindowScroll.bind(this);
							if (ScrollSpy._count === 1) {
								window.addEventListener("scroll", this._handleWindowScrollBound);
								window.addEventListener("resize", this._handleThrottledResizeBound);
								document.body.addEventListener("click", this._handleTriggerClick);
							}
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							if (ScrollSpy._count === 0) {
								window.removeEventListener("scroll", this._handleWindowScrollBound);
								window.removeEventListener("resize", this._handleThrottledResizeBound);
								document.body.removeEventListener("click", this._handleTriggerClick);
							}
						}
					},
					{
						key: "_handleTriggerClick",
						value: function _handleTriggerClick(e) {
							var $trigger = $(e.target);
							for (var i = ScrollSpy._elements.length - 1; i >= 0; i--) {
								var scrollspy = ScrollSpy._elements[i];
								if ($trigger.is("a[href=\"#" + scrollspy.$el.attr("id") + "\"]")) {
									e.preventDefault();
									var offset = scrollspy.$el.offset().top + 1;
									anim({
										targets: [document.documentElement, document.body],
										scrollTop: offset - scrollspy.options.scrollOffset,
										duration: 400,
										easing: "easeOutCubic"
									});
									break;
								}
							}
						}
					},
					{
						key: "_handleWindowScroll",
						value: function _handleWindowScroll() {
							ScrollSpy._ticks++;
							var top = M.getDocumentScrollTop(), left = M.getDocumentScrollLeft(), right = left + window.innerWidth, bottom = top + window.innerHeight;
							var intersections = ScrollSpy._findElements(top, right, bottom, left);
							for (var i = 0; i < intersections.length; i++) {
								var scrollspy = intersections[i];
								if (scrollspy.tickId < 0) scrollspy._enter();
								scrollspy.tickId = ScrollSpy._ticks;
							}
							for (var _i = 0; _i < ScrollSpy._elementsInView.length; _i++) {
								var _scrollspy = ScrollSpy._elementsInView[_i];
								var _lastTick = _scrollspy.tickId;
								if (_lastTick >= 0 && _lastTick !== ScrollSpy._ticks) {
									_scrollspy._exit();
									_scrollspy.tickId = -1;
								}
							}
							ScrollSpy._elementsInView = intersections;
						}
					},
					{
						key: "_enter",
						value: function _enter() {
							ScrollSpy._visibleElements = ScrollSpy._visibleElements.filter(function(value) {
								return value.height() != 0;
							});
							if (ScrollSpy._visibleElements[0]) {
								$(this.options.getActiveElement(ScrollSpy._visibleElements[0].attr("id"))).removeClass(this.options.activeClass);
								if (ScrollSpy._visibleElements[0][0].M_ScrollSpy && this.id < ScrollSpy._visibleElements[0][0].M_ScrollSpy.id) ScrollSpy._visibleElements.unshift(this.$el);
								else ScrollSpy._visibleElements.push(this.$el);
							} else ScrollSpy._visibleElements.push(this.$el);
							$(this.options.getActiveElement(ScrollSpy._visibleElements[0].attr("id"))).addClass(this.options.activeClass);
						}
					},
					{
						key: "_exit",
						value: function _exit() {
							var _this36 = this;
							ScrollSpy._visibleElements = ScrollSpy._visibleElements.filter(function(value) {
								return value.height() != 0;
							});
							if (ScrollSpy._visibleElements[0]) {
								$(this.options.getActiveElement(ScrollSpy._visibleElements[0].attr("id"))).removeClass(this.options.activeClass);
								ScrollSpy._visibleElements = ScrollSpy._visibleElements.filter(function(el) {
									return el.attr("id") != _this36.$el.attr("id");
								});
								if (ScrollSpy._visibleElements[0]) $(this.options.getActiveElement(ScrollSpy._visibleElements[0].attr("id"))).addClass(this.options.activeClass);
							}
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(ScrollSpy.__proto__ || Object.getPrototypeOf(ScrollSpy), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_ScrollSpy;
						}
					},
					{
						key: "_findElements",
						value: function _findElements(top, right, bottom, left) {
							var hits = [];
							for (var i = 0; i < ScrollSpy._elements.length; i++) {
								var scrollspy = ScrollSpy._elements[i];
								var currTop = top + scrollspy.options.scrollOffset || 200;
								if (scrollspy.$el.height() > 0) {
									var elTop = scrollspy.$el.offset().top, elLeft = scrollspy.$el.offset().left, elRight = elLeft + scrollspy.$el.width(), elBottom = elTop + scrollspy.$el.height();
									if (!(elLeft > right || elRight < left || elTop > bottom || elBottom < currTop)) hits.push(scrollspy);
								}
							}
							return hits;
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return ScrollSpy;
			}(Component);
			/**
			* @static
			* @memberof ScrollSpy
			* @type {Array.<ScrollSpy>}
			*/
			ScrollSpy._elements = [];
			/**
			* @static
			* @memberof ScrollSpy
			* @type {Array.<ScrollSpy>}
			*/
			ScrollSpy._elementsInView = [];
			/**
			* @static
			* @memberof ScrollSpy
			* @type {Array.<cash>}
			*/
			ScrollSpy._visibleElements = [];
			/**
			* @static
			* @memberof ScrollSpy
			*/
			ScrollSpy._count = 0;
			/**
			* @static
			* @memberof ScrollSpy
			*/
			ScrollSpy._increment = 0;
			/**
			* @static
			* @memberof ScrollSpy
			*/
			ScrollSpy._ticks = 0;
			M.ScrollSpy = ScrollSpy;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(ScrollSpy, "scrollSpy", "M_ScrollSpy");
		})(cash, M.anime);
		(function($) {
			"use strict";
			var _defaults = {
				data: {},
				limit: Infinity,
				onAutocomplete: null,
				minLength: 1,
				sortFunction: function(a, b, inputString) {
					return a.indexOf(inputString) - b.indexOf(inputString);
				}
			};
			/**
			* @class
			*
			*/
			var Autocomplete = function(_Component10) {
				_inherits(Autocomplete, _Component10);
				/**
				* Construct Autocomplete instance
				* @constructor
				* @param {Element} el
				* @param {Object} options
				*/
				function Autocomplete(el, options) {
					_classCallCheck(this, Autocomplete);
					var _this37 = _possibleConstructorReturn(this, (Autocomplete.__proto__ || Object.getPrototypeOf(Autocomplete)).call(this, Autocomplete, el, options));
					_this37.el.M_Autocomplete = _this37;
					/**
					* Options for the autocomplete
					* @member Autocomplete#options
					* @prop {Number} duration
					* @prop {Number} dist
					* @prop {number} shift
					* @prop {number} padding
					* @prop {Boolean} fullWidth
					* @prop {Boolean} indicators
					* @prop {Boolean} noWrap
					* @prop {Function} onCycleTo
					*/
					_this37.options = $.extend({}, Autocomplete.defaults, options);
					_this37.isOpen = false;
					_this37.count = 0;
					_this37.activeIndex = -1;
					_this37.oldVal;
					_this37.$inputField = _this37.$el.closest(".input-field");
					_this37.$active = $();
					_this37._mousedown = false;
					_this37._setupDropdown();
					_this37._setupEventHandlers();
					return _this37;
				}
				_createClass(Autocomplete, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							this._removeEventHandlers();
							this._removeDropdown();
							this.el.M_Autocomplete = void 0;
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							this._handleInputBlurBound = this._handleInputBlur.bind(this);
							this._handleInputKeyupAndFocusBound = this._handleInputKeyupAndFocus.bind(this);
							this._handleInputKeydownBound = this._handleInputKeydown.bind(this);
							this._handleInputClickBound = this._handleInputClick.bind(this);
							this._handleContainerMousedownAndTouchstartBound = this._handleContainerMousedownAndTouchstart.bind(this);
							this._handleContainerMouseupAndTouchendBound = this._handleContainerMouseupAndTouchend.bind(this);
							this.el.addEventListener("blur", this._handleInputBlurBound);
							this.el.addEventListener("keyup", this._handleInputKeyupAndFocusBound);
							this.el.addEventListener("focus", this._handleInputKeyupAndFocusBound);
							this.el.addEventListener("keydown", this._handleInputKeydownBound);
							this.el.addEventListener("click", this._handleInputClickBound);
							this.container.addEventListener("mousedown", this._handleContainerMousedownAndTouchstartBound);
							this.container.addEventListener("mouseup", this._handleContainerMouseupAndTouchendBound);
							if (typeof window.ontouchstart !== "undefined") {
								this.container.addEventListener("touchstart", this._handleContainerMousedownAndTouchstartBound);
								this.container.addEventListener("touchend", this._handleContainerMouseupAndTouchendBound);
							}
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							this.el.removeEventListener("blur", this._handleInputBlurBound);
							this.el.removeEventListener("keyup", this._handleInputKeyupAndFocusBound);
							this.el.removeEventListener("focus", this._handleInputKeyupAndFocusBound);
							this.el.removeEventListener("keydown", this._handleInputKeydownBound);
							this.el.removeEventListener("click", this._handleInputClickBound);
							this.container.removeEventListener("mousedown", this._handleContainerMousedownAndTouchstartBound);
							this.container.removeEventListener("mouseup", this._handleContainerMouseupAndTouchendBound);
							if (typeof window.ontouchstart !== "undefined") {
								this.container.removeEventListener("touchstart", this._handleContainerMousedownAndTouchstartBound);
								this.container.removeEventListener("touchend", this._handleContainerMouseupAndTouchendBound);
							}
						}
					},
					{
						key: "_setupDropdown",
						value: function _setupDropdown() {
							var _this38 = this;
							this.container = document.createElement("ul");
							this.container.id = "autocomplete-options-" + M.guid();
							$(this.container).addClass("autocomplete-content dropdown-content");
							this.$inputField.append(this.container);
							this.el.setAttribute("data-target", this.container.id);
							this.dropdown = M.Dropdown.init(this.el, {
								autoFocus: false,
								closeOnClick: false,
								coverTrigger: false,
								onItemClick: function(itemEl) {
									_this38.selectOption($(itemEl));
								}
							});
							this.el.removeEventListener("click", this.dropdown._handleClickBound);
						}
					},
					{
						key: "_removeDropdown",
						value: function _removeDropdown() {
							this.container.parentNode.removeChild(this.container);
						}
					},
					{
						key: "_handleInputBlur",
						value: function _handleInputBlur() {
							if (!this._mousedown) {
								this.close();
								this._resetAutocomplete();
							}
						}
					},
					{
						key: "_handleInputKeyupAndFocus",
						value: function _handleInputKeyupAndFocus(e) {
							if (e.type === "keyup") Autocomplete._keydown = false;
							this.count = 0;
							var val = this.el.value.toLowerCase();
							if (e.keyCode === 13 || e.keyCode === 38 || e.keyCode === 40) return;
							if (this.oldVal !== val && (M.tabPressed || e.type !== "focus")) this.open();
							this.oldVal = val;
						}
					},
					{
						key: "_handleInputKeydown",
						value: function _handleInputKeydown(e) {
							Autocomplete._keydown = true;
							var keyCode = e.keyCode, liElement = void 0, numItems = $(this.container).children("li").length;
							if (keyCode === M.keys.ENTER && this.activeIndex >= 0) {
								liElement = $(this.container).children("li").eq(this.activeIndex);
								if (liElement.length) {
									this.selectOption(liElement);
									e.preventDefault();
								}
								return;
							}
							if (keyCode === M.keys.ARROW_UP || keyCode === M.keys.ARROW_DOWN) {
								e.preventDefault();
								if (keyCode === M.keys.ARROW_UP && this.activeIndex > 0) this.activeIndex--;
								if (keyCode === M.keys.ARROW_DOWN && this.activeIndex < numItems - 1) this.activeIndex++;
								this.$active.removeClass("active");
								if (this.activeIndex >= 0) {
									this.$active = $(this.container).children("li").eq(this.activeIndex);
									this.$active.addClass("active");
								}
							}
						}
					},
					{
						key: "_handleInputClick",
						value: function _handleInputClick(e) {
							this.open();
						}
					},
					{
						key: "_handleContainerMousedownAndTouchstart",
						value: function _handleContainerMousedownAndTouchstart(e) {
							this._mousedown = true;
						}
					},
					{
						key: "_handleContainerMouseupAndTouchend",
						value: function _handleContainerMouseupAndTouchend(e) {
							this._mousedown = false;
						}
					},
					{
						key: "_highlight",
						value: function _highlight(string, $el) {
							var img = $el.find("img");
							var matchStart = $el.text().toLowerCase().indexOf("" + string.toLowerCase()), matchEnd = matchStart + string.length - 1, beforeMatch = $el.text().slice(0, matchStart), matchText = $el.text().slice(matchStart, matchEnd + 1), afterMatch = $el.text().slice(matchEnd + 1);
							$el.html("<span>" + beforeMatch + "<span class='highlight'>" + matchText + "</span>" + afterMatch + "</span>");
							if (img.length) $el.prepend(img);
						}
					},
					{
						key: "_resetCurrentElement",
						value: function _resetCurrentElement() {
							this.activeIndex = -1;
							this.$active.removeClass("active");
						}
					},
					{
						key: "_resetAutocomplete",
						value: function _resetAutocomplete() {
							$(this.container).empty();
							this._resetCurrentElement();
							this.oldVal = null;
							this.isOpen = false;
							this._mousedown = false;
						}
					},
					{
						key: "selectOption",
						value: function selectOption(el) {
							var text = el.text().trim();
							this.el.value = text;
							this.$el.trigger("change");
							this._resetAutocomplete();
							this.close();
							if (typeof this.options.onAutocomplete === "function") this.options.onAutocomplete.call(this, text);
						}
					},
					{
						key: "_renderDropdown",
						value: function _renderDropdown(data, val) {
							var _this39 = this;
							this._resetAutocomplete();
							var matchingData = [];
							for (var key in data) if (data.hasOwnProperty(key) && key.toLowerCase().indexOf(val) !== -1) {
								if (this.count >= this.options.limit) break;
								var entry = {
									data: data[key],
									key
								};
								matchingData.push(entry);
								this.count++;
							}
							if (this.options.sortFunction) {
								var sortFunctionBound = function(a, b) {
									return _this39.options.sortFunction(a.key.toLowerCase(), b.key.toLowerCase(), val.toLowerCase());
								};
								matchingData.sort(sortFunctionBound);
							}
							for (var i = 0; i < matchingData.length; i++) {
								var _entry = matchingData[i];
								var $autocompleteOption = $("<li></li>");
								if (!!_entry.data) $autocompleteOption.append("<img src=\"" + _entry.data + "\" class=\"right circle\"><span>" + _entry.key + "</span>");
								else $autocompleteOption.append("<span>" + _entry.key + "</span>");
								$(this.container).append($autocompleteOption);
								this._highlight(val, $autocompleteOption);
							}
						}
					},
					{
						key: "open",
						value: function open() {
							var val = this.el.value.toLowerCase();
							this._resetAutocomplete();
							if (val.length >= this.options.minLength) {
								this.isOpen = true;
								this._renderDropdown(this.options.data, val);
							}
							if (!this.dropdown.isOpen) this.dropdown.open();
							else this.dropdown.recalculateDimensions();
						}
					},
					{
						key: "close",
						value: function close() {
							this.dropdown.close();
						}
					},
					{
						key: "updateData",
						value: function updateData(data) {
							var val = this.el.value.toLowerCase();
							this.options.data = data;
							if (this.isOpen) this._renderDropdown(data, val);
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(Autocomplete.__proto__ || Object.getPrototypeOf(Autocomplete), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_Autocomplete;
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return Autocomplete;
			}(Component);
			/**
			* @static
			* @memberof Autocomplete
			*/
			Autocomplete._keydown = false;
			M.Autocomplete = Autocomplete;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(Autocomplete, "autocomplete", "M_Autocomplete");
		})(cash);
		(function($) {
			M.updateTextFields = function() {
				$("input[type=text], input[type=password], input[type=email], input[type=url], input[type=tel], input[type=number], input[type=search], input[type=date], input[type=time], textarea").each(function(element, index) {
					var $this = $(this);
					if (element.value.length > 0 || $(element).is(":focus") || element.autofocus || $this.attr("placeholder") !== null) $this.siblings("label").addClass("active");
					else if (element.validity) $this.siblings("label").toggleClass("active", element.validity.badInput === true);
					else $this.siblings("label").removeClass("active");
				});
			};
			M.validate_field = function(object) {
				var hasLength = object.attr("data-length") !== null;
				var lenAttr = parseInt(object.attr("data-length"));
				var len = object[0].value.length;
				if (len === 0 && object[0].validity.badInput === false && !object.is(":required")) {
					if (object.hasClass("validate")) {
						object.removeClass("valid");
						object.removeClass("invalid");
					}
				} else if (object.hasClass("validate")) {
					if (object.is(":valid") && hasLength && len <= lenAttr || object.is(":valid") && !hasLength) {
						object.removeClass("invalid");
						object.addClass("valid");
					} else {
						object.removeClass("valid");
						object.addClass("invalid");
					}
				}
			};
			M.textareaAutoResize = function($textarea) {
				if ($textarea instanceof Element) $textarea = $($textarea);
				if (!$textarea.length) {
					console.error("No textarea element found");
					return;
				}
				var hiddenDiv = $(".hiddendiv").first();
				if (!hiddenDiv.length) {
					hiddenDiv = $("<div class=\"hiddendiv common\"></div>");
					$("body").append(hiddenDiv);
				}
				var fontFamily = $textarea.css("font-family");
				var fontSize = $textarea.css("font-size");
				var lineHeight = $textarea.css("line-height");
				var paddingTop = $textarea.css("padding-top");
				var paddingRight = $textarea.css("padding-right");
				var paddingBottom = $textarea.css("padding-bottom");
				var paddingLeft = $textarea.css("padding-left");
				if (fontSize) hiddenDiv.css("font-size", fontSize);
				if (fontFamily) hiddenDiv.css("font-family", fontFamily);
				if (lineHeight) hiddenDiv.css("line-height", lineHeight);
				if (paddingTop) hiddenDiv.css("padding-top", paddingTop);
				if (paddingRight) hiddenDiv.css("padding-right", paddingRight);
				if (paddingBottom) hiddenDiv.css("padding-bottom", paddingBottom);
				if (paddingLeft) hiddenDiv.css("padding-left", paddingLeft);
				if (!$textarea.data("original-height")) $textarea.data("original-height", $textarea.height());
				if ($textarea.attr("wrap") === "off") hiddenDiv.css("overflow-wrap", "normal").css("white-space", "pre");
				hiddenDiv.text($textarea[0].value + "\n");
				var content = hiddenDiv.html().replace(/\n/g, "<br>");
				hiddenDiv.html(content);
				if ($textarea[0].offsetWidth > 0 && $textarea[0].offsetHeight > 0) hiddenDiv.css("width", $textarea.width() + "px");
				else hiddenDiv.css("width", window.innerWidth / 2 + "px");
				/**
				* Resize if the new height is greater than the
				* original height of the textarea
				*/
				if ($textarea.data("original-height") <= hiddenDiv.innerHeight()) $textarea.css("height", hiddenDiv.innerHeight() + "px");
				else if ($textarea[0].value.length < $textarea.data("previous-length"))
 /**
				* In case the new height is less than original height, it
				* means the textarea has less text than before
				* So we set the height to the original one
				*/
				$textarea.css("height", $textarea.data("original-height") + "px");
				$textarea.data("previous-length", $textarea[0].value.length);
			};
			$(document).ready(function() {
				var input_selector = "input[type=text], input[type=password], input[type=email], input[type=url], input[type=tel], input[type=number], input[type=search], input[type=date], input[type=time], textarea";
				$(document).on("change", input_selector, function() {
					if (this.value.length !== 0 || $(this).attr("placeholder") !== null) $(this).siblings("label").addClass("active");
					M.validate_field($(this));
				});
				$(document).ready(function() {
					M.updateTextFields();
				});
				$(document).on("reset", function(e) {
					var formReset = $(e.target);
					if (formReset.is("form")) {
						formReset.find(input_selector).removeClass("valid").removeClass("invalid");
						formReset.find(input_selector).each(function(e) {
							if (this.value.length) $(this).siblings("label").removeClass("active");
						});
						setTimeout(function() {
							formReset.find("select").each(function() {
								if (this.M_FormSelect) $(this).trigger("change");
							});
						}, 0);
					}
				});
				/**
				* Add active when element has focus
				* @param {Event} e
				*/
				document.addEventListener("focus", function(e) {
					if ($(e.target).is(input_selector)) $(e.target).siblings("label, .prefix").addClass("active");
				}, true);
				/**
				* Remove active when element is blurred
				* @param {Event} e
				*/
				document.addEventListener("blur", function(e) {
					var $inputElement = $(e.target);
					if ($inputElement.is(input_selector)) {
						var selector = ".prefix";
						if ($inputElement[0].value.length === 0 && $inputElement[0].validity.badInput !== true && $inputElement.attr("placeholder") === null) selector += ", label";
						$inputElement.siblings(selector).removeClass("active");
						M.validate_field($inputElement);
					}
				}, true);
				$(document).on("keyup", "input[type=radio], input[type=checkbox]", function(e) {
					if (e.which === M.keys.TAB) {
						$(this).addClass("tabbed");
						$(this).one("blur", function(e) {
							$(this).removeClass("tabbed");
						});
						return;
					}
				});
				var text_area_selector = ".materialize-textarea";
				$(text_area_selector).each(function() {
					var $textarea = $(this);
					/**
					* Resize textarea on document load after storing
					* the original height and the original length
					*/
					$textarea.data("original-height", $textarea.height());
					$textarea.data("previous-length", this.value.length);
					M.textareaAutoResize($textarea);
				});
				$(document).on("keyup", text_area_selector, function() {
					M.textareaAutoResize($(this));
				});
				$(document).on("keydown", text_area_selector, function() {
					M.textareaAutoResize($(this));
				});
				$(document).on("change", ".file-field input[type=\"file\"]", function() {
					var path_input = $(this).closest(".file-field").find("input.file-path");
					var files = $(this)[0].files;
					var file_names = [];
					for (var i = 0; i < files.length; i++) file_names.push(files[i].name);
					path_input[0].value = file_names.join(", ");
					path_input.trigger("change");
				});
			});
		})(cash);
		(function($, anim) {
			"use strict";
			var _defaults = {
				indicators: true,
				height: 400,
				duration: 500,
				interval: 6e3
			};
			/**
			* @class
			*
			*/
			var Slider = function(_Component11) {
				_inherits(Slider, _Component11);
				/**
				* Construct Slider instance and set up overlay
				* @constructor
				* @param {Element} el
				* @param {Object} options
				*/
				function Slider(el, options) {
					_classCallCheck(this, Slider);
					var _this40 = _possibleConstructorReturn(this, (Slider.__proto__ || Object.getPrototypeOf(Slider)).call(this, Slider, el, options));
					_this40.el.M_Slider = _this40;
					/**
					* Options for the modal
					* @member Slider#options
					* @prop {Boolean} [indicators=true] - Show indicators
					* @prop {Number} [height=400] - height of slider
					* @prop {Number} [duration=500] - Length in ms of slide transition
					* @prop {Number} [interval=6000] - Length in ms of slide interval
					*/
					_this40.options = $.extend({}, Slider.defaults, options);
					_this40.$slider = _this40.$el.find(".slides");
					_this40.$slides = _this40.$slider.children("li");
					_this40.activeIndex = _this40.$slides.filter(function(item) {
						return $(item).hasClass("active");
					}).first().index();
					if (_this40.activeIndex != -1) _this40.$active = _this40.$slides.eq(_this40.activeIndex);
					_this40._setSliderHeight();
					_this40.$slides.find(".caption").each(function(el) {
						_this40._animateCaptionIn(el, 0);
					});
					_this40.$slides.find("img").each(function(el) {
						var placeholderBase64 = "data:image/gif;base64,R0lGODlhAQABAIABAP///wAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
						if ($(el).attr("src") !== placeholderBase64) {
							$(el).css("background-image", "url(\"" + $(el).attr("src") + "\")");
							$(el).attr("src", placeholderBase64);
						}
					});
					_this40._setupIndicators();
					if (_this40.$active) _this40.$active.css("display", "block");
					else {
						_this40.$slides.first().addClass("active");
						anim({
							targets: _this40.$slides.first()[0],
							opacity: 1,
							duration: _this40.options.duration,
							easing: "easeOutQuad"
						});
						_this40.activeIndex = 0;
						_this40.$active = _this40.$slides.eq(_this40.activeIndex);
						if (_this40.options.indicators) _this40.$indicators.eq(_this40.activeIndex).addClass("active");
					}
					_this40.$active.find("img").each(function(el) {
						anim({
							targets: _this40.$active.find(".caption")[0],
							opacity: 1,
							translateX: 0,
							translateY: 0,
							duration: _this40.options.duration,
							easing: "easeOutQuad"
						});
					});
					_this40._setupEventHandlers();
					_this40.start();
					return _this40;
				}
				_createClass(Slider, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							this.pause();
							this._removeIndicators();
							this._removeEventHandlers();
							this.el.M_Slider = void 0;
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							var _this41 = this;
							this._handleIntervalBound = this._handleInterval.bind(this);
							this._handleIndicatorClickBound = this._handleIndicatorClick.bind(this);
							if (this.options.indicators) this.$indicators.each(function(el) {
								el.addEventListener("click", _this41._handleIndicatorClickBound);
							});
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							var _this42 = this;
							if (this.options.indicators) this.$indicators.each(function(el) {
								el.removeEventListener("click", _this42._handleIndicatorClickBound);
							});
						}
					},
					{
						key: "_handleIndicatorClick",
						value: function _handleIndicatorClick(e) {
							var currIndex = $(e.target).index();
							this.set(currIndex);
						}
					},
					{
						key: "_handleInterval",
						value: function _handleInterval() {
							var newActiveIndex = this.$slider.find(".active").index();
							if (this.$slides.length === newActiveIndex + 1) newActiveIndex = 0;
							else newActiveIndex += 1;
							this.set(newActiveIndex);
						}
					},
					{
						key: "_animateCaptionIn",
						value: function _animateCaptionIn(caption, duration) {
							var animOptions = {
								targets: caption,
								opacity: 0,
								duration,
								easing: "easeOutQuad"
							};
							if ($(caption).hasClass("center-align")) animOptions.translateY = -100;
							else if ($(caption).hasClass("right-align")) animOptions.translateX = 100;
							else if ($(caption).hasClass("left-align")) animOptions.translateX = -100;
							anim(animOptions);
						}
					},
					{
						key: "_setSliderHeight",
						value: function _setSliderHeight() {
							if (!this.$el.hasClass("fullscreen")) {
								if (this.options.indicators) this.$el.css("height", this.options.height + 40 + "px");
								else this.$el.css("height", this.options.height + "px");
								this.$slider.css("height", this.options.height + "px");
							}
						}
					},
					{
						key: "_setupIndicators",
						value: function _setupIndicators() {
							var _this43 = this;
							if (this.options.indicators) {
								this.$indicators = $("<ul class=\"indicators\"></ul>");
								this.$slides.each(function(el, index) {
									var $indicator = $("<li class=\"indicator-item\"></li>");
									_this43.$indicators.append($indicator[0]);
								});
								this.$el.append(this.$indicators[0]);
								this.$indicators = this.$indicators.children("li.indicator-item");
							}
						}
					},
					{
						key: "_removeIndicators",
						value: function _removeIndicators() {
							this.$el.find("ul.indicators").remove();
						}
					},
					{
						key: "set",
						value: function set(index) {
							var _this44 = this;
							if (index >= this.$slides.length) index = 0;
							else if (index < 0) index = this.$slides.length - 1;
							if (this.activeIndex != index) {
								this.$active = this.$slides.eq(this.activeIndex);
								var $caption = this.$active.find(".caption");
								this.$active.removeClass("active");
								anim({
									targets: this.$active[0],
									opacity: 0,
									duration: this.options.duration,
									easing: "easeOutQuad",
									complete: function() {
										_this44.$slides.not(".active").each(function(el) {
											anim({
												targets: el,
												opacity: 0,
												translateX: 0,
												translateY: 0,
												duration: 0,
												easing: "easeOutQuad"
											});
										});
									}
								});
								this._animateCaptionIn($caption[0], this.options.duration);
								if (this.options.indicators) {
									this.$indicators.eq(this.activeIndex).removeClass("active");
									this.$indicators.eq(index).addClass("active");
								}
								anim({
									targets: this.$slides.eq(index)[0],
									opacity: 1,
									duration: this.options.duration,
									easing: "easeOutQuad"
								});
								anim({
									targets: this.$slides.eq(index).find(".caption")[0],
									opacity: 1,
									translateX: 0,
									translateY: 0,
									duration: this.options.duration,
									delay: this.options.duration,
									easing: "easeOutQuad"
								});
								this.$slides.eq(index).addClass("active");
								this.activeIndex = index;
								this.start();
							}
						}
					},
					{
						key: "pause",
						value: function pause() {
							clearInterval(this.interval);
						}
					},
					{
						key: "start",
						value: function start() {
							clearInterval(this.interval);
							this.interval = setInterval(this._handleIntervalBound, this.options.duration + this.options.interval);
						}
					},
					{
						key: "next",
						value: function next() {
							var newIndex = this.activeIndex + 1;
							if (newIndex >= this.$slides.length) newIndex = 0;
							else if (newIndex < 0) newIndex = this.$slides.length - 1;
							this.set(newIndex);
						}
					},
					{
						key: "prev",
						value: function prev() {
							var newIndex = this.activeIndex - 1;
							if (newIndex >= this.$slides.length) newIndex = 0;
							else if (newIndex < 0) newIndex = this.$slides.length - 1;
							this.set(newIndex);
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(Slider.__proto__ || Object.getPrototypeOf(Slider), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_Slider;
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return Slider;
			}(Component);
			M.Slider = Slider;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(Slider, "slider", "M_Slider");
		})(cash, M.anime);
		(function($, anim) {
			$(document).on("click", ".card", function(e) {
				if ($(this).children(".card-reveal").length) {
					var $card = $(e.target).closest(".card");
					if ($card.data("initialOverflow") === void 0) $card.data("initialOverflow", $card.css("overflow") === void 0 ? "" : $card.css("overflow"));
					var $cardReveal = $(this).find(".card-reveal");
					if ($(e.target).is($(".card-reveal .card-title")) || $(e.target).is($(".card-reveal .card-title i"))) anim({
						targets: $cardReveal[0],
						translateY: 0,
						duration: 225,
						easing: "easeInOutQuad",
						complete: function(anim) {
							var el = anim.animatables[0].target;
							$(el).css({ display: "none" });
							$card.css("overflow", $card.data("initialOverflow"));
						}
					});
					else if ($(e.target).is($(".card .activator")) || $(e.target).is($(".card .activator i"))) {
						$card.css("overflow", "hidden");
						$cardReveal.css({ display: "block" });
						anim({
							targets: $cardReveal[0],
							translateY: "-100%",
							duration: 300,
							easing: "easeInOutQuad"
						});
					}
				}
			});
		})(cash, M.anime);
		(function($) {
			"use strict";
			var _defaults = {
				data: [],
				placeholder: "",
				secondaryPlaceholder: "",
				autocompleteOptions: {},
				limit: Infinity,
				onChipAdd: null,
				onChipSelect: null,
				onChipDelete: null
			};
			/**
			* @typedef {Object} chip
			* @property {String} tag  chip tag string
			* @property {String} [image]  chip avatar image string
			*/
			/**
			* @class
			*
			*/
			var Chips = function(_Component12) {
				_inherits(Chips, _Component12);
				/**
				* Construct Chips instance and set up overlay
				* @constructor
				* @param {Element} el
				* @param {Object} options
				*/
				function Chips(el, options) {
					_classCallCheck(this, Chips);
					var _this45 = _possibleConstructorReturn(this, (Chips.__proto__ || Object.getPrototypeOf(Chips)).call(this, Chips, el, options));
					_this45.el.M_Chips = _this45;
					/**
					* Options for the modal
					* @member Chips#options
					* @prop {Array} data
					* @prop {String} placeholder
					* @prop {String} secondaryPlaceholder
					* @prop {Object} autocompleteOptions
					*/
					_this45.options = $.extend({}, Chips.defaults, options);
					_this45.$el.addClass("chips input-field");
					_this45.chipsData = [];
					_this45.$chips = $();
					_this45._setupInput();
					_this45.hasAutocomplete = Object.keys(_this45.options.autocompleteOptions).length > 0;
					if (!_this45.$input.attr("id")) _this45.$input.attr("id", M.guid());
					if (_this45.options.data.length) {
						_this45.chipsData = _this45.options.data;
						_this45._renderChips(_this45.chipsData);
					}
					if (_this45.hasAutocomplete) _this45._setupAutocomplete();
					_this45._setPlaceholder();
					_this45._setupLabel();
					_this45._setupEventHandlers();
					return _this45;
				}
				_createClass(Chips, [
					{
						key: "getData",
						/**
						* Get Chips Data
						*/
						value: function getData() {
							return this.chipsData;
						}
					},
					{
						key: "destroy",
						value: function destroy() {
							this._removeEventHandlers();
							this.$chips.remove();
							this.el.M_Chips = void 0;
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							this._handleChipClickBound = this._handleChipClick.bind(this);
							this._handleInputKeydownBound = this._handleInputKeydown.bind(this);
							this._handleInputFocusBound = this._handleInputFocus.bind(this);
							this._handleInputBlurBound = this._handleInputBlur.bind(this);
							this.el.addEventListener("click", this._handleChipClickBound);
							document.addEventListener("keydown", Chips._handleChipsKeydown);
							document.addEventListener("keyup", Chips._handleChipsKeyup);
							this.el.addEventListener("blur", Chips._handleChipsBlur, true);
							this.$input[0].addEventListener("focus", this._handleInputFocusBound);
							this.$input[0].addEventListener("blur", this._handleInputBlurBound);
							this.$input[0].addEventListener("keydown", this._handleInputKeydownBound);
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							this.el.removeEventListener("click", this._handleChipClickBound);
							document.removeEventListener("keydown", Chips._handleChipsKeydown);
							document.removeEventListener("keyup", Chips._handleChipsKeyup);
							this.el.removeEventListener("blur", Chips._handleChipsBlur, true);
							this.$input[0].removeEventListener("focus", this._handleInputFocusBound);
							this.$input[0].removeEventListener("blur", this._handleInputBlurBound);
							this.$input[0].removeEventListener("keydown", this._handleInputKeydownBound);
						}
					},
					{
						key: "_handleChipClick",
						value: function _handleChipClick(e) {
							var $chip = $(e.target).closest(".chip");
							var clickedClose = $(e.target).is(".close");
							if ($chip.length) {
								var index = $chip.index();
								if (clickedClose) {
									this.deleteChip(index);
									this.$input[0].focus();
								} else this.selectChip(index);
							} else this.$input[0].focus();
						}
					},
					{
						key: "_handleInputFocus",
						/**
						* Handle Input Focus
						*/
						value: function _handleInputFocus() {
							this.$el.addClass("focus");
						}
					},
					{
						key: "_handleInputBlur",
						value: function _handleInputBlur() {
							this.$el.removeClass("focus");
						}
					},
					{
						key: "_handleInputKeydown",
						value: function _handleInputKeydown(e) {
							Chips._keydown = true;
							if (e.keyCode === 13) {
								if (this.hasAutocomplete && this.autocomplete && this.autocomplete.isOpen) return;
								e.preventDefault();
								this.addChip({ tag: this.$input[0].value });
								this.$input[0].value = "";
							} else if ((e.keyCode === 8 || e.keyCode === 37) && this.$input[0].value === "" && this.chipsData.length) {
								e.preventDefault();
								this.selectChip(this.chipsData.length - 1);
							}
						}
					},
					{
						key: "_renderChip",
						value: function _renderChip(chip) {
							if (!chip.tag) return;
							var renderedChip = document.createElement("div");
							var closeIcon = document.createElement("i");
							renderedChip.classList.add("chip");
							renderedChip.textContent = chip.tag;
							renderedChip.setAttribute("tabindex", 0);
							$(closeIcon).addClass("material-icons close");
							closeIcon.textContent = "close";
							if (chip.image) {
								var img = document.createElement("img");
								img.setAttribute("src", chip.image);
								renderedChip.insertBefore(img, renderedChip.firstChild);
							}
							renderedChip.appendChild(closeIcon);
							return renderedChip;
						}
					},
					{
						key: "_renderChips",
						value: function _renderChips() {
							this.$chips.remove();
							for (var i = 0; i < this.chipsData.length; i++) {
								var chipEl = this._renderChip(this.chipsData[i]);
								this.$el.append(chipEl);
								this.$chips.add(chipEl);
							}
							this.$el.append(this.$input[0]);
						}
					},
					{
						key: "_setupAutocomplete",
						value: function _setupAutocomplete() {
							var _this46 = this;
							this.options.autocompleteOptions.onAutocomplete = function(val) {
								_this46.addChip({ tag: val });
								_this46.$input[0].value = "";
								_this46.$input[0].focus();
							};
							this.autocomplete = M.Autocomplete.init(this.$input[0], this.options.autocompleteOptions);
						}
					},
					{
						key: "_setupInput",
						value: function _setupInput() {
							this.$input = this.$el.find("input");
							if (!this.$input.length) {
								this.$input = $("<input></input>");
								this.$el.append(this.$input);
							}
							this.$input.addClass("input");
						}
					},
					{
						key: "_setupLabel",
						value: function _setupLabel() {
							this.$label = this.$el.find("label");
							if (this.$label.length) this.$label.setAttribute("for", this.$input.attr("id"));
						}
					},
					{
						key: "_setPlaceholder",
						value: function _setPlaceholder() {
							if (this.chipsData !== void 0 && !this.chipsData.length && this.options.placeholder) $(this.$input).prop("placeholder", this.options.placeholder);
							else if ((this.chipsData === void 0 || !!this.chipsData.length) && this.options.secondaryPlaceholder) $(this.$input).prop("placeholder", this.options.secondaryPlaceholder);
						}
					},
					{
						key: "_isValid",
						value: function _isValid(chip) {
							if (chip.hasOwnProperty("tag") && chip.tag !== "") {
								var exists = false;
								for (var i = 0; i < this.chipsData.length; i++) if (this.chipsData[i].tag === chip.tag) {
									exists = true;
									break;
								}
								return !exists;
							}
							return false;
						}
					},
					{
						key: "addChip",
						value: function addChip(chip) {
							if (!this._isValid(chip) || this.chipsData.length >= this.options.limit) return;
							var renderedChip = this._renderChip(chip);
							this.$chips.add(renderedChip);
							this.chipsData.push(chip);
							$(this.$input).before(renderedChip);
							this._setPlaceholder();
							if (typeof this.options.onChipAdd === "function") this.options.onChipAdd.call(this, this.$el, renderedChip);
						}
					},
					{
						key: "deleteChip",
						value: function deleteChip(chipIndex) {
							var $chip = this.$chips.eq(chipIndex);
							this.$chips.eq(chipIndex).remove();
							this.$chips = this.$chips.filter(function(el) {
								return $(el).index() >= 0;
							});
							this.chipsData.splice(chipIndex, 1);
							this._setPlaceholder();
							if (typeof this.options.onChipDelete === "function") this.options.onChipDelete.call(this, this.$el, $chip[0]);
						}
					},
					{
						key: "selectChip",
						value: function selectChip(chipIndex) {
							var $chip = this.$chips.eq(chipIndex);
							this._selectedChip = $chip;
							$chip[0].focus();
							if (typeof this.options.onChipSelect === "function") this.options.onChipSelect.call(this, this.$el, $chip[0]);
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(Chips.__proto__ || Object.getPrototypeOf(Chips), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_Chips;
						}
					},
					{
						key: "_handleChipsKeydown",
						value: function _handleChipsKeydown(e) {
							Chips._keydown = true;
							var $chips = $(e.target).closest(".chips");
							var chipsKeydown = e.target && $chips.length;
							if ($(e.target).is("input, textarea") || !chipsKeydown) return;
							var currChips = $chips[0].M_Chips;
							if (e.keyCode === 8 || e.keyCode === 46) {
								e.preventDefault();
								var selectIndex = currChips.chipsData.length;
								if (currChips._selectedChip) {
									var index = currChips._selectedChip.index();
									currChips.deleteChip(index);
									currChips._selectedChip = null;
									selectIndex = Math.max(index - 1, 0);
								}
								if (currChips.chipsData.length) currChips.selectChip(selectIndex);
							} else if (e.keyCode === 37) {
								if (currChips._selectedChip) {
									var _selectIndex = currChips._selectedChip.index() - 1;
									if (_selectIndex < 0) return;
									currChips.selectChip(_selectIndex);
								}
							} else if (e.keyCode === 39) {
								if (currChips._selectedChip) {
									var _selectIndex2 = currChips._selectedChip.index() + 1;
									if (_selectIndex2 >= currChips.chipsData.length) currChips.$input[0].focus();
									else currChips.selectChip(_selectIndex2);
								}
							}
						}
					},
					{
						key: "_handleChipsKeyup",
						value: function _handleChipsKeyup(e) {
							Chips._keydown = false;
						}
					},
					{
						key: "_handleChipsBlur",
						value: function _handleChipsBlur(e) {
							if (!Chips._keydown) {
								var currChips = $(e.target).closest(".chips")[0].M_Chips;
								currChips._selectedChip = null;
							}
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return Chips;
			}(Component);
			/**
			* @static
			* @memberof Chips
			*/
			Chips._keydown = false;
			M.Chips = Chips;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(Chips, "chips", "M_Chips");
			$(document).ready(function() {
				$(document.body).on("click", ".chip .close", function() {
					var $chips = $(this).closest(".chips");
					if ($chips.length && $chips[0].M_Chips) return;
					$(this).closest(".chip").remove();
				});
			});
		})(cash);
		(function($) {
			"use strict";
			var _defaults = {
				top: 0,
				bottom: Infinity,
				offset: 0,
				onPositionChange: null
			};
			/**
			* @class
			*
			*/
			var Pushpin = function(_Component13) {
				_inherits(Pushpin, _Component13);
				/**
				* Construct Pushpin instance
				* @constructor
				* @param {Element} el
				* @param {Object} options
				*/
				function Pushpin(el, options) {
					_classCallCheck(this, Pushpin);
					var _this47 = _possibleConstructorReturn(this, (Pushpin.__proto__ || Object.getPrototypeOf(Pushpin)).call(this, Pushpin, el, options));
					_this47.el.M_Pushpin = _this47;
					/**
					* Options for the modal
					* @member Pushpin#options
					*/
					_this47.options = $.extend({}, Pushpin.defaults, options);
					_this47.originalOffset = _this47.el.offsetTop;
					Pushpin._pushpins.push(_this47);
					_this47._setupEventHandlers();
					_this47._updatePosition();
					return _this47;
				}
				_createClass(Pushpin, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							this.el.style.top = null;
							this._removePinClasses();
							this._removeEventHandlers();
							var index = Pushpin._pushpins.indexOf(this);
							Pushpin._pushpins.splice(index, 1);
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							document.addEventListener("scroll", Pushpin._updateElements);
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							document.removeEventListener("scroll", Pushpin._updateElements);
						}
					},
					{
						key: "_updatePosition",
						value: function _updatePosition() {
							var scrolled = M.getDocumentScrollTop() + this.options.offset;
							if (this.options.top <= scrolled && this.options.bottom >= scrolled && !this.el.classList.contains("pinned")) {
								this._removePinClasses();
								this.el.style.top = this.options.offset + "px";
								this.el.classList.add("pinned");
								if (typeof this.options.onPositionChange === "function") this.options.onPositionChange.call(this, "pinned");
							}
							if (scrolled < this.options.top && !this.el.classList.contains("pin-top")) {
								this._removePinClasses();
								this.el.style.top = 0;
								this.el.classList.add("pin-top");
								if (typeof this.options.onPositionChange === "function") this.options.onPositionChange.call(this, "pin-top");
							}
							if (scrolled > this.options.bottom && !this.el.classList.contains("pin-bottom")) {
								this._removePinClasses();
								this.el.classList.add("pin-bottom");
								this.el.style.top = this.options.bottom - this.originalOffset + "px";
								if (typeof this.options.onPositionChange === "function") this.options.onPositionChange.call(this, "pin-bottom");
							}
						}
					},
					{
						key: "_removePinClasses",
						value: function _removePinClasses() {
							this.el.classList.remove("pin-top");
							this.el.classList.remove("pinned");
							this.el.classList.remove("pin-bottom");
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(Pushpin.__proto__ || Object.getPrototypeOf(Pushpin), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_Pushpin;
						}
					},
					{
						key: "_updateElements",
						value: function _updateElements() {
							for (var elIndex in Pushpin._pushpins) Pushpin._pushpins[elIndex]._updatePosition();
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return Pushpin;
			}(Component);
			/**
			* @static
			* @memberof Pushpin
			*/
			Pushpin._pushpins = [];
			M.Pushpin = Pushpin;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(Pushpin, "pushpin", "M_Pushpin");
		})(cash);
		(function($, anim) {
			"use strict";
			var _defaults = {
				direction: "top",
				hoverEnabled: true,
				toolbarEnabled: false
			};
			$.fn.reverse = [].reverse;
			/**
			* @class
			*
			*/
			var FloatingActionButton = function(_Component14) {
				_inherits(FloatingActionButton, _Component14);
				/**
				* Construct FloatingActionButton instance
				* @constructor
				* @param {Element} el
				* @param {Object} options
				*/
				function FloatingActionButton(el, options) {
					_classCallCheck(this, FloatingActionButton);
					var _this48 = _possibleConstructorReturn(this, (FloatingActionButton.__proto__ || Object.getPrototypeOf(FloatingActionButton)).call(this, FloatingActionButton, el, options));
					_this48.el.M_FloatingActionButton = _this48;
					/**
					* Options for the fab
					* @member FloatingActionButton#options
					* @prop {Boolean} [direction] - Direction fab menu opens
					* @prop {Boolean} [hoverEnabled=true] - Enable hover vs click
					* @prop {Boolean} [toolbarEnabled=false] - Enable toolbar transition
					*/
					_this48.options = $.extend({}, FloatingActionButton.defaults, options);
					_this48.isOpen = false;
					_this48.$anchor = _this48.$el.children("a").first();
					_this48.$menu = _this48.$el.children("ul").first();
					_this48.$floatingBtns = _this48.$el.find("ul .btn-floating");
					_this48.$floatingBtnsReverse = _this48.$el.find("ul .btn-floating").reverse();
					_this48.offsetY = 0;
					_this48.offsetX = 0;
					_this48.$el.addClass("direction-" + _this48.options.direction);
					if (_this48.options.direction === "top") _this48.offsetY = 40;
					else if (_this48.options.direction === "right") _this48.offsetX = -40;
					else if (_this48.options.direction === "bottom") _this48.offsetY = -40;
					else _this48.offsetX = 40;
					_this48._setupEventHandlers();
					return _this48;
				}
				_createClass(FloatingActionButton, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							this._removeEventHandlers();
							this.el.M_FloatingActionButton = void 0;
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							this._handleFABClickBound = this._handleFABClick.bind(this);
							this._handleOpenBound = this.open.bind(this);
							this._handleCloseBound = this.close.bind(this);
							if (this.options.hoverEnabled && !this.options.toolbarEnabled) {
								this.el.addEventListener("mouseenter", this._handleOpenBound);
								this.el.addEventListener("mouseleave", this._handleCloseBound);
							} else this.el.addEventListener("click", this._handleFABClickBound);
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							if (this.options.hoverEnabled && !this.options.toolbarEnabled) {
								this.el.removeEventListener("mouseenter", this._handleOpenBound);
								this.el.removeEventListener("mouseleave", this._handleCloseBound);
							} else this.el.removeEventListener("click", this._handleFABClickBound);
						}
					},
					{
						key: "_handleFABClick",
						value: function _handleFABClick() {
							if (this.isOpen) this.close();
							else this.open();
						}
					},
					{
						key: "_handleDocumentClick",
						value: function _handleDocumentClick(e) {
							if (!$(e.target).closest(this.$menu).length) this.close();
						}
					},
					{
						key: "open",
						value: function open() {
							if (this.isOpen) return;
							if (this.options.toolbarEnabled) this._animateInToolbar();
							else this._animateInFAB();
							this.isOpen = true;
						}
					},
					{
						key: "close",
						value: function close() {
							if (!this.isOpen) return;
							if (this.options.toolbarEnabled) {
								window.removeEventListener("scroll", this._handleCloseBound, true);
								document.body.removeEventListener("click", this._handleDocumentClickBound, true);
								this._animateOutToolbar();
							} else this._animateOutFAB();
							this.isOpen = false;
						}
					},
					{
						key: "_animateInFAB",
						value: function _animateInFAB() {
							var _this49 = this;
							this.$el.addClass("active");
							var time = 0;
							this.$floatingBtnsReverse.each(function(el) {
								anim({
									targets: el,
									opacity: 1,
									scale: [.4, 1],
									translateY: [_this49.offsetY, 0],
									translateX: [_this49.offsetX, 0],
									duration: 275,
									delay: time,
									easing: "easeInOutQuad"
								});
								time += 40;
							});
						}
					},
					{
						key: "_animateOutFAB",
						value: function _animateOutFAB() {
							var _this50 = this;
							this.$floatingBtnsReverse.each(function(el) {
								anim.remove(el);
								anim({
									targets: el,
									opacity: 0,
									scale: .4,
									translateY: _this50.offsetY,
									translateX: _this50.offsetX,
									duration: 175,
									easing: "easeOutQuad",
									complete: function() {
										_this50.$el.removeClass("active");
									}
								});
							});
						}
					},
					{
						key: "_animateInToolbar",
						value: function _animateInToolbar() {
							var _this51 = this;
							var scaleFactor = void 0;
							var windowWidth = window.innerWidth;
							var windowHeight = window.innerHeight;
							var btnRect = this.el.getBoundingClientRect();
							var backdrop = $("<div class=\"fab-backdrop\"></div>");
							var fabColor = this.$anchor.css("background-color");
							this.$anchor.append(backdrop);
							this.offsetX = btnRect.left - windowWidth / 2 + btnRect.width / 2;
							this.offsetY = windowHeight - btnRect.bottom;
							scaleFactor = windowWidth / backdrop[0].clientWidth;
							this.btnBottom = btnRect.bottom;
							this.btnLeft = btnRect.left;
							this.btnWidth = btnRect.width;
							this.$el.addClass("active");
							this.$el.css({
								"text-align": "center",
								width: "100%",
								bottom: 0,
								left: 0,
								transform: "translateX(" + this.offsetX + "px)",
								transition: "none"
							});
							this.$anchor.css({
								transform: "translateY(" + -this.offsetY + "px)",
								transition: "none"
							});
							backdrop.css({ "background-color": fabColor });
							setTimeout(function() {
								_this51.$el.css({
									transform: "",
									transition: "transform .2s cubic-bezier(0.550, 0.085, 0.680, 0.530), background-color 0s linear .2s"
								});
								_this51.$anchor.css({
									overflow: "visible",
									transform: "",
									transition: "transform .2s"
								});
								setTimeout(function() {
									_this51.$el.css({
										overflow: "hidden",
										"background-color": fabColor
									});
									backdrop.css({
										transform: "scale(" + scaleFactor + ")",
										transition: "transform .2s cubic-bezier(0.550, 0.055, 0.675, 0.190)"
									});
									_this51.$menu.children("li").children("a").css({ opacity: 1 });
									_this51._handleDocumentClickBound = _this51._handleDocumentClick.bind(_this51);
									window.addEventListener("scroll", _this51._handleCloseBound, true);
									document.body.addEventListener("click", _this51._handleDocumentClickBound, true);
								}, 100);
							}, 0);
						}
					},
					{
						key: "_animateOutToolbar",
						value: function _animateOutToolbar() {
							var _this52 = this;
							var windowWidth = window.innerWidth;
							var windowHeight = window.innerHeight;
							var backdrop = this.$el.find(".fab-backdrop");
							var fabColor = this.$anchor.css("background-color");
							this.offsetX = this.btnLeft - windowWidth / 2 + this.btnWidth / 2;
							this.offsetY = windowHeight - this.btnBottom;
							this.$el.removeClass("active");
							this.$el.css({
								"background-color": "transparent",
								transition: "none"
							});
							this.$anchor.css({ transition: "none" });
							backdrop.css({
								transform: "scale(0)",
								"background-color": fabColor
							});
							this.$menu.children("li").children("a").css({ opacity: "" });
							setTimeout(function() {
								backdrop.remove();
								_this52.$el.css({
									"text-align": "",
									width: "",
									bottom: "",
									left: "",
									overflow: "",
									"background-color": "",
									transform: "translate3d(" + -_this52.offsetX + "px,0,0)"
								});
								_this52.$anchor.css({
									overflow: "",
									transform: "translate3d(0," + _this52.offsetY + "px,0)"
								});
								setTimeout(function() {
									_this52.$el.css({
										transform: "translate3d(0,0,0)",
										transition: "transform .2s"
									});
									_this52.$anchor.css({
										transform: "translate3d(0,0,0)",
										transition: "transform .2s cubic-bezier(0.550, 0.055, 0.675, 0.190)"
									});
								}, 20);
							}, 200);
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(FloatingActionButton.__proto__ || Object.getPrototypeOf(FloatingActionButton), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_FloatingActionButton;
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return FloatingActionButton;
			}(Component);
			M.FloatingActionButton = FloatingActionButton;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(FloatingActionButton, "floatingActionButton", "M_FloatingActionButton");
		})(cash, M.anime);
		(function($) {
			"use strict";
			var _defaults = {
				autoClose: false,
				format: "mmm dd, yyyy",
				parse: null,
				defaultDate: null,
				setDefaultDate: false,
				disableWeekends: false,
				disableDayFn: null,
				firstDay: 0,
				minDate: null,
				maxDate: null,
				yearRange: 10,
				minYear: 0,
				maxYear: 9999,
				minMonth: void 0,
				maxMonth: void 0,
				startRange: null,
				endRange: null,
				isRTL: false,
				showMonthAfterYear: false,
				showDaysInNextAndPreviousMonths: false,
				container: null,
				showClearBtn: false,
				i18n: {
					cancel: "Cancel",
					clear: "Clear",
					done: "Ok",
					previousMonth: "‹",
					nextMonth: "›",
					months: [
						"January",
						"February",
						"March",
						"April",
						"May",
						"June",
						"July",
						"August",
						"September",
						"October",
						"November",
						"December"
					],
					monthsShort: [
						"Jan",
						"Feb",
						"Mar",
						"Apr",
						"May",
						"Jun",
						"Jul",
						"Aug",
						"Sep",
						"Oct",
						"Nov",
						"Dec"
					],
					weekdays: [
						"Sunday",
						"Monday",
						"Tuesday",
						"Wednesday",
						"Thursday",
						"Friday",
						"Saturday"
					],
					weekdaysShort: [
						"Sun",
						"Mon",
						"Tue",
						"Wed",
						"Thu",
						"Fri",
						"Sat"
					],
					weekdaysAbbrev: [
						"S",
						"M",
						"T",
						"W",
						"T",
						"F",
						"S"
					]
				},
				events: [],
				onSelect: null,
				onOpen: null,
				onClose: null,
				onDraw: null
			};
			/**
			* @class
			*
			*/
			var Datepicker = function(_Component15) {
				_inherits(Datepicker, _Component15);
				/**
				* Construct Datepicker instance and set up overlay
				* @constructor
				* @param {Element} el
				* @param {Object} options
				*/
				function Datepicker(el, options) {
					_classCallCheck(this, Datepicker);
					var _this53 = _possibleConstructorReturn(this, (Datepicker.__proto__ || Object.getPrototypeOf(Datepicker)).call(this, Datepicker, el, options));
					_this53.el.M_Datepicker = _this53;
					_this53.options = $.extend({}, Datepicker.defaults, options);
					if (!!options && options.hasOwnProperty("i18n") && typeof options.i18n === "object") _this53.options.i18n = $.extend({}, Datepicker.defaults.i18n, options.i18n);
					if (_this53.options.minDate) _this53.options.minDate.setHours(0, 0, 0, 0);
					if (_this53.options.maxDate) _this53.options.maxDate.setHours(0, 0, 0, 0);
					_this53.id = M.guid();
					_this53._setupVariables();
					_this53._insertHTMLIntoDOM();
					_this53._setupModal();
					_this53._setupEventHandlers();
					if (!_this53.options.defaultDate) _this53.options.defaultDate = new Date(Date.parse(_this53.el.value));
					var defDate = _this53.options.defaultDate;
					if (Datepicker._isDate(defDate)) {
						if (_this53.options.setDefaultDate) {
							_this53.setDate(defDate, true);
							_this53.setInputValue();
						} else _this53.gotoDate(defDate);
					} else _this53.gotoDate(/* @__PURE__ */ new Date());
					/**
					* Describes open/close state of datepicker
					* @type {Boolean}
					*/
					_this53.isOpen = false;
					return _this53;
				}
				_createClass(Datepicker, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							this._removeEventHandlers();
							this.modal.destroy();
							$(this.modalEl).remove();
							this.destroySelects();
							this.el.M_Datepicker = void 0;
						}
					},
					{
						key: "destroySelects",
						value: function destroySelects() {
							var oldYearSelect = this.calendarEl.querySelector(".orig-select-year");
							if (oldYearSelect) M.FormSelect.getInstance(oldYearSelect).destroy();
							var oldMonthSelect = this.calendarEl.querySelector(".orig-select-month");
							if (oldMonthSelect) M.FormSelect.getInstance(oldMonthSelect).destroy();
						}
					},
					{
						key: "_insertHTMLIntoDOM",
						value: function _insertHTMLIntoDOM() {
							if (this.options.showClearBtn) {
								$(this.clearBtn).css({ visibility: "" });
								this.clearBtn.innerHTML = this.options.i18n.clear;
							}
							this.doneBtn.innerHTML = this.options.i18n.done;
							this.cancelBtn.innerHTML = this.options.i18n.cancel;
							if (this.options.container) this.$modalEl.appendTo(this.options.container);
							else this.$modalEl.insertBefore(this.el);
						}
					},
					{
						key: "_setupModal",
						value: function _setupModal() {
							var _this54 = this;
							this.modalEl.id = "modal-" + this.id;
							this.modal = M.Modal.init(this.modalEl, { onCloseEnd: function() {
								_this54.isOpen = false;
							} });
						}
					},
					{
						key: "toString",
						value: function toString(format) {
							var _this55 = this;
							format = format || this.options.format;
							if (!Datepicker._isDate(this.date)) return "";
							return format.split(/(d{1,4}|m{1,4}|y{4}|yy|!.)/g).map(function(label) {
								if (_this55.formats[label]) return _this55.formats[label]();
								return label;
							}).join("");
						}
					},
					{
						key: "setDate",
						value: function setDate(date, preventOnSelect) {
							if (!date) {
								this.date = null;
								this._renderDateDisplay();
								return this.draw();
							}
							if (typeof date === "string") date = new Date(Date.parse(date));
							if (!Datepicker._isDate(date)) return;
							var min = this.options.minDate, max = this.options.maxDate;
							if (Datepicker._isDate(min) && date < min) date = min;
							else if (Datepicker._isDate(max) && date > max) date = max;
							this.date = new Date(date.getTime());
							this._renderDateDisplay();
							Datepicker._setToStartOfDay(this.date);
							this.gotoDate(this.date);
							if (!preventOnSelect && typeof this.options.onSelect === "function") this.options.onSelect.call(this, this.date);
						}
					},
					{
						key: "setInputValue",
						value: function setInputValue() {
							this.el.value = this.toString();
							this.$el.trigger("change", { firedBy: this });
						}
					},
					{
						key: "_renderDateDisplay",
						value: function _renderDateDisplay() {
							var displayDate = Datepicker._isDate(this.date) ? this.date : /* @__PURE__ */ new Date();
							var i18n = this.options.i18n;
							var day = i18n.weekdaysShort[displayDate.getDay()];
							var month = i18n.monthsShort[displayDate.getMonth()];
							var date = displayDate.getDate();
							this.yearTextEl.innerHTML = displayDate.getFullYear();
							this.dateTextEl.innerHTML = day + ", " + month + " " + date;
						}
					},
					{
						key: "gotoDate",
						value: function gotoDate(date) {
							var newCalendar = true;
							if (!Datepicker._isDate(date)) return;
							if (this.calendars) {
								var firstVisibleDate = new Date(this.calendars[0].year, this.calendars[0].month, 1), lastVisibleDate = new Date(this.calendars[this.calendars.length - 1].year, this.calendars[this.calendars.length - 1].month, 1), visibleDate = date.getTime();
								lastVisibleDate.setMonth(lastVisibleDate.getMonth() + 1);
								lastVisibleDate.setDate(lastVisibleDate.getDate() - 1);
								newCalendar = visibleDate < firstVisibleDate.getTime() || lastVisibleDate.getTime() < visibleDate;
							}
							if (newCalendar) this.calendars = [{
								month: date.getMonth(),
								year: date.getFullYear()
							}];
							this.adjustCalendars();
						}
					},
					{
						key: "adjustCalendars",
						value: function adjustCalendars() {
							this.calendars[0] = this.adjustCalendar(this.calendars[0]);
							this.draw();
						}
					},
					{
						key: "adjustCalendar",
						value: function adjustCalendar(calendar) {
							if (calendar.month < 0) {
								calendar.year -= Math.ceil(Math.abs(calendar.month) / 12);
								calendar.month += 12;
							}
							if (calendar.month > 11) {
								calendar.year += Math.floor(Math.abs(calendar.month) / 12);
								calendar.month -= 12;
							}
							return calendar;
						}
					},
					{
						key: "nextMonth",
						value: function nextMonth() {
							this.calendars[0].month++;
							this.adjustCalendars();
						}
					},
					{
						key: "prevMonth",
						value: function prevMonth() {
							this.calendars[0].month--;
							this.adjustCalendars();
						}
					},
					{
						key: "render",
						value: function render(year, month, randId) {
							var opts = this.options, now = /* @__PURE__ */ new Date(), days = Datepicker._getDaysInMonth(year, month), before = new Date(year, month, 1).getDay(), data = [], row = [];
							Datepicker._setToStartOfDay(now);
							if (opts.firstDay > 0) {
								before -= opts.firstDay;
								if (before < 0) before += 7;
							}
							var previousMonth = month === 0 ? 11 : month - 1, nextMonth = month === 11 ? 0 : month + 1, yearOfPreviousMonth = month === 0 ? year - 1 : year, yearOfNextMonth = month === 11 ? year + 1 : year, daysInPreviousMonth = Datepicker._getDaysInMonth(yearOfPreviousMonth, previousMonth);
							var cells = days + before, after = cells;
							while (after > 7) after -= 7;
							cells += 7 - after;
							var isWeekSelected = false;
							for (var i = 0, r = 0; i < cells; i++) {
								var day = new Date(year, month, 1 + (i - before)), isSelected = Datepicker._isDate(this.date) ? Datepicker._compareDates(day, this.date) : false, isToday = Datepicker._compareDates(day, now), hasEvent = opts.events.indexOf(day.toDateString()) !== -1 ? true : false, isEmpty = i < before || i >= days + before, dayNumber = 1 + (i - before), monthNumber = month, yearNumber = year, isStartRange = opts.startRange && Datepicker._compareDates(opts.startRange, day), isEndRange = opts.endRange && Datepicker._compareDates(opts.endRange, day), isInRange = opts.startRange && opts.endRange && opts.startRange < day && day < opts.endRange, isDisabled = opts.minDate && day < opts.minDate || opts.maxDate && day > opts.maxDate || opts.disableWeekends && Datepicker._isWeekend(day) || opts.disableDayFn && opts.disableDayFn(day);
								if (isEmpty) {
									if (i < before) {
										dayNumber = daysInPreviousMonth + dayNumber;
										monthNumber = previousMonth;
										yearNumber = yearOfPreviousMonth;
									} else {
										dayNumber = dayNumber - days;
										monthNumber = nextMonth;
										yearNumber = yearOfNextMonth;
									}
								}
								var dayConfig = {
									day: dayNumber,
									month: monthNumber,
									year: yearNumber,
									hasEvent,
									isSelected,
									isToday,
									isDisabled,
									isEmpty,
									isStartRange,
									isEndRange,
									isInRange,
									showDaysInNextAndPreviousMonths: opts.showDaysInNextAndPreviousMonths
								};
								row.push(this.renderDay(dayConfig));
								if (++r === 7) {
									data.push(this.renderRow(row, opts.isRTL, isWeekSelected));
									row = [];
									r = 0;
									isWeekSelected = false;
								}
							}
							return this.renderTable(opts, data, randId);
						}
					},
					{
						key: "renderDay",
						value: function renderDay(opts) {
							var arr = [];
							var ariaSelected = "false";
							if (opts.isEmpty) {
								if (opts.showDaysInNextAndPreviousMonths) {
									arr.push("is-outside-current-month");
									arr.push("is-selection-disabled");
								} else return "<td class=\"is-empty\"></td>";
							}
							if (opts.isDisabled) arr.push("is-disabled");
							if (opts.isToday) arr.push("is-today");
							if (opts.isSelected) {
								arr.push("is-selected");
								ariaSelected = "true";
							}
							if (opts.hasEvent) arr.push("has-event");
							if (opts.isInRange) arr.push("is-inrange");
							if (opts.isStartRange) arr.push("is-startrange");
							if (opts.isEndRange) arr.push("is-endrange");
							return "<td data-day=\"" + opts.day + "\" class=\"" + arr.join(" ") + "\" aria-selected=\"" + ariaSelected + "\">" + ("<button class=\"datepicker-day-button\" type=\"button\" data-year=\"" + opts.year + "\" data-month=\"" + opts.month + "\" data-day=\"" + opts.day + "\">" + opts.day + "</button>") + "</td>";
						}
					},
					{
						key: "renderRow",
						value: function renderRow(days, isRTL, isRowSelected) {
							return "<tr class=\"datepicker-row" + (isRowSelected ? " is-selected" : "") + "\">" + (isRTL ? days.reverse() : days).join("") + "</tr>";
						}
					},
					{
						key: "renderTable",
						value: function renderTable(opts, data, randId) {
							return "<div class=\"datepicker-table-wrapper\"><table cellpadding=\"0\" cellspacing=\"0\" class=\"datepicker-table\" role=\"grid\" aria-labelledby=\"" + randId + "\">" + this.renderHead(opts) + this.renderBody(data) + "</table></div>";
						}
					},
					{
						key: "renderHead",
						value: function renderHead(opts) {
							var i = void 0, arr = [];
							for (i = 0; i < 7; i++) arr.push("<th scope=\"col\"><abbr title=\"" + this.renderDayName(opts, i) + "\">" + this.renderDayName(opts, i, true) + "</abbr></th>");
							return "<thead><tr>" + (opts.isRTL ? arr.reverse() : arr).join("") + "</tr></thead>";
						}
					},
					{
						key: "renderBody",
						value: function renderBody(rows) {
							return "<tbody>" + rows.join("") + "</tbody>";
						}
					},
					{
						key: "renderTitle",
						value: function renderTitle(instance, c, year, month, refYear, randId) {
							var i = void 0, j = void 0, arr = void 0, opts = this.options, isMinYear = year === opts.minYear, isMaxYear = year === opts.maxYear, html = "<div id=\"" + randId + "\" class=\"datepicker-controls\" role=\"heading\" aria-live=\"assertive\">", monthHtml = void 0, yearHtml = void 0, prev = true, next = true;
							for (arr = [], i = 0; i < 12; i++) arr.push("<option value=\"" + (year === refYear ? i - c : 12 + i - c) + "\"" + (i === month ? " selected=\"selected\"" : "") + (isMinYear && i < opts.minMonth || isMaxYear && i > opts.maxMonth ? "disabled=\"disabled\"" : "") + ">" + opts.i18n.months[i] + "</option>");
							monthHtml = "<select class=\"datepicker-select orig-select-month\" tabindex=\"-1\">" + arr.join("") + "</select>";
							if ($.isArray(opts.yearRange)) {
								i = opts.yearRange[0];
								j = opts.yearRange[1] + 1;
							} else {
								i = year - opts.yearRange;
								j = 1 + year + opts.yearRange;
							}
							for (arr = []; i < j && i <= opts.maxYear; i++) if (i >= opts.minYear) arr.push("<option value=\"" + i + "\" " + (i === year ? "selected=\"selected\"" : "") + ">" + i + "</option>");
							yearHtml = "<select class=\"datepicker-select orig-select-year\" tabindex=\"-1\">" + arr.join("") + "</select>";
							html += "<button class=\"month-prev" + (prev ? "" : " is-disabled") + "\" type=\"button\"><svg fill=\"#000000\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z\"/><path d=\"M0-.5h24v24H0z\" fill=\"none\"/></svg></button>";
							html += "<div class=\"selects-container\">";
							if (opts.showMonthAfterYear) html += yearHtml + monthHtml;
							else html += monthHtml + yearHtml;
							html += "</div>";
							if (isMinYear && (month === 0 || opts.minMonth >= month)) prev = false;
							if (isMaxYear && (month === 11 || opts.maxMonth <= month)) next = false;
							html += "<button class=\"month-next" + (next ? "" : " is-disabled") + "\" type=\"button\"><svg fill=\"#000000\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z\"/><path d=\"M0-.25h24v24H0z\" fill=\"none\"/></svg></button>";
							return html += "</div>";
						}
					},
					{
						key: "draw",
						value: function draw(force) {
							if (!this.isOpen && !force) return;
							var opts = this.options, minYear = opts.minYear, maxYear = opts.maxYear, minMonth = opts.minMonth, maxMonth = opts.maxMonth, html = "", randId = void 0;
							if (this._y <= minYear) {
								this._y = minYear;
								if (!isNaN(minMonth) && this._m < minMonth) this._m = minMonth;
							}
							if (this._y >= maxYear) {
								this._y = maxYear;
								if (!isNaN(maxMonth) && this._m > maxMonth) this._m = maxMonth;
							}
							randId = "datepicker-title-" + Math.random().toString(36).replace(/[^a-z]+/g, "").substr(0, 2);
							for (var c = 0; c < 1; c++) {
								this._renderDateDisplay();
								html += this.renderTitle(this, c, this.calendars[c].year, this.calendars[c].month, this.calendars[0].year, randId) + this.render(this.calendars[c].year, this.calendars[c].month, randId);
							}
							this.destroySelects();
							this.calendarEl.innerHTML = html;
							var yearSelect = this.calendarEl.querySelector(".orig-select-year");
							var monthSelect = this.calendarEl.querySelector(".orig-select-month");
							M.FormSelect.init(yearSelect, {
								classes: "select-year",
								dropdownOptions: {
									container: document.body,
									constrainWidth: false
								}
							});
							M.FormSelect.init(monthSelect, {
								classes: "select-month",
								dropdownOptions: {
									container: document.body,
									constrainWidth: false
								}
							});
							yearSelect.addEventListener("change", this._handleYearChange.bind(this));
							monthSelect.addEventListener("change", this._handleMonthChange.bind(this));
							if (typeof this.options.onDraw === "function") this.options.onDraw(this);
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							this._handleInputKeydownBound = this._handleInputKeydown.bind(this);
							this._handleInputClickBound = this._handleInputClick.bind(this);
							this._handleInputChangeBound = this._handleInputChange.bind(this);
							this._handleCalendarClickBound = this._handleCalendarClick.bind(this);
							this._finishSelectionBound = this._finishSelection.bind(this);
							this._handleMonthChange = this._handleMonthChange.bind(this);
							this._closeBound = this.close.bind(this);
							this.el.addEventListener("click", this._handleInputClickBound);
							this.el.addEventListener("keydown", this._handleInputKeydownBound);
							this.el.addEventListener("change", this._handleInputChangeBound);
							this.calendarEl.addEventListener("click", this._handleCalendarClickBound);
							this.doneBtn.addEventListener("click", this._finishSelectionBound);
							this.cancelBtn.addEventListener("click", this._closeBound);
							if (this.options.showClearBtn) {
								this._handleClearClickBound = this._handleClearClick.bind(this);
								this.clearBtn.addEventListener("click", this._handleClearClickBound);
							}
						}
					},
					{
						key: "_setupVariables",
						value: function _setupVariables() {
							var _this56 = this;
							this.$modalEl = $(Datepicker._template);
							this.modalEl = this.$modalEl[0];
							this.calendarEl = this.modalEl.querySelector(".datepicker-calendar");
							this.yearTextEl = this.modalEl.querySelector(".year-text");
							this.dateTextEl = this.modalEl.querySelector(".date-text");
							if (this.options.showClearBtn) this.clearBtn = this.modalEl.querySelector(".datepicker-clear");
							this.doneBtn = this.modalEl.querySelector(".datepicker-done");
							this.cancelBtn = this.modalEl.querySelector(".datepicker-cancel");
							this.formats = {
								d: function() {
									return _this56.date.getDate();
								},
								dd: function() {
									var d = _this56.date.getDate();
									return (d < 10 ? "0" : "") + d;
								},
								ddd: function() {
									return _this56.options.i18n.weekdaysShort[_this56.date.getDay()];
								},
								dddd: function() {
									return _this56.options.i18n.weekdays[_this56.date.getDay()];
								},
								m: function() {
									return _this56.date.getMonth() + 1;
								},
								mm: function() {
									var m = _this56.date.getMonth() + 1;
									return (m < 10 ? "0" : "") + m;
								},
								mmm: function() {
									return _this56.options.i18n.monthsShort[_this56.date.getMonth()];
								},
								mmmm: function() {
									return _this56.options.i18n.months[_this56.date.getMonth()];
								},
								yy: function() {
									return ("" + _this56.date.getFullYear()).slice(2);
								},
								yyyy: function() {
									return _this56.date.getFullYear();
								}
							};
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							this.el.removeEventListener("click", this._handleInputClickBound);
							this.el.removeEventListener("keydown", this._handleInputKeydownBound);
							this.el.removeEventListener("change", this._handleInputChangeBound);
							this.calendarEl.removeEventListener("click", this._handleCalendarClickBound);
						}
					},
					{
						key: "_handleInputClick",
						value: function _handleInputClick() {
							this.open();
						}
					},
					{
						key: "_handleInputKeydown",
						value: function _handleInputKeydown(e) {
							if (e.which === M.keys.ENTER) {
								e.preventDefault();
								this.open();
							}
						}
					},
					{
						key: "_handleCalendarClick",
						value: function _handleCalendarClick(e) {
							if (!this.isOpen) return;
							var $target = $(e.target);
							if (!$target.hasClass("is-disabled")) {
								if ($target.hasClass("datepicker-day-button") && !$target.hasClass("is-empty") && !$target.parent().hasClass("is-disabled")) {
									this.setDate(new Date(e.target.getAttribute("data-year"), e.target.getAttribute("data-month"), e.target.getAttribute("data-day")));
									if (this.options.autoClose) this._finishSelection();
								} else if ($target.closest(".month-prev").length) this.prevMonth();
								else if ($target.closest(".month-next").length) this.nextMonth();
							}
						}
					},
					{
						key: "_handleClearClick",
						value: function _handleClearClick() {
							this.date = null;
							this.setInputValue();
							this.close();
						}
					},
					{
						key: "_handleMonthChange",
						value: function _handleMonthChange(e) {
							this.gotoMonth(e.target.value);
						}
					},
					{
						key: "_handleYearChange",
						value: function _handleYearChange(e) {
							this.gotoYear(e.target.value);
						}
					},
					{
						key: "gotoMonth",
						value: function gotoMonth(month) {
							if (!isNaN(month)) {
								this.calendars[0].month = parseInt(month, 10);
								this.adjustCalendars();
							}
						}
					},
					{
						key: "gotoYear",
						value: function gotoYear(year) {
							if (!isNaN(year)) {
								this.calendars[0].year = parseInt(year, 10);
								this.adjustCalendars();
							}
						}
					},
					{
						key: "_handleInputChange",
						value: function _handleInputChange(e) {
							var date = void 0;
							if (e.firedBy === this) return;
							if (this.options.parse) date = this.options.parse(this.el.value, this.options.format);
							else date = new Date(Date.parse(this.el.value));
							if (Datepicker._isDate(date)) this.setDate(date);
						}
					},
					{
						key: "renderDayName",
						value: function renderDayName(opts, day, abbr) {
							day += opts.firstDay;
							while (day >= 7) day -= 7;
							return abbr ? opts.i18n.weekdaysAbbrev[day] : opts.i18n.weekdays[day];
						}
					},
					{
						key: "_finishSelection",
						value: function _finishSelection() {
							this.setInputValue();
							this.close();
						}
					},
					{
						key: "open",
						value: function open() {
							if (this.isOpen) return;
							this.isOpen = true;
							if (typeof this.options.onOpen === "function") this.options.onOpen.call(this);
							this.draw();
							this.modal.open();
							return this;
						}
					},
					{
						key: "close",
						value: function close() {
							if (!this.isOpen) return;
							this.isOpen = false;
							if (typeof this.options.onClose === "function") this.options.onClose.call(this);
							this.modal.close();
							return this;
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(Datepicker.__proto__ || Object.getPrototypeOf(Datepicker), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "_isDate",
						value: function _isDate(obj) {
							return /Date/.test(Object.prototype.toString.call(obj)) && !isNaN(obj.getTime());
						}
					},
					{
						key: "_isWeekend",
						value: function _isWeekend(date) {
							var day = date.getDay();
							return day === 0 || day === 6;
						}
					},
					{
						key: "_setToStartOfDay",
						value: function _setToStartOfDay(date) {
							if (Datepicker._isDate(date)) date.setHours(0, 0, 0, 0);
						}
					},
					{
						key: "_getDaysInMonth",
						value: function _getDaysInMonth(year, month) {
							return [
								31,
								Datepicker._isLeapYear(year) ? 29 : 28,
								31,
								30,
								31,
								30,
								31,
								31,
								30,
								31,
								30,
								31
							][month];
						}
					},
					{
						key: "_isLeapYear",
						value: function _isLeapYear(year) {
							return year % 4 === 0 && year % 100 !== 0 || year % 400 === 0;
						}
					},
					{
						key: "_compareDates",
						value: function _compareDates(a, b) {
							return a.getTime() === b.getTime();
						}
					},
					{
						key: "_setToStartOfDay",
						value: function _setToStartOfDay(date) {
							if (Datepicker._isDate(date)) date.setHours(0, 0, 0, 0);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_Datepicker;
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return Datepicker;
			}(Component);
			Datepicker._template = [
				"<div class= \"modal datepicker-modal\">",
				"<div class=\"modal-content datepicker-container\">",
				"<div class=\"datepicker-date-display\">",
				"<span class=\"year-text\"></span>",
				"<span class=\"date-text\"></span>",
				"</div>",
				"<div class=\"datepicker-calendar-container\">",
				"<div class=\"datepicker-calendar\"></div>",
				"<div class=\"datepicker-footer\">",
				"<button class=\"btn-flat datepicker-clear waves-effect\" style=\"visibility: hidden;\" type=\"button\"></button>",
				"<div class=\"confirmation-btns\">",
				"<button class=\"btn-flat datepicker-cancel waves-effect\" type=\"button\"></button>",
				"<button class=\"btn-flat datepicker-done waves-effect\" type=\"button\"></button>",
				"</div>",
				"</div>",
				"</div>",
				"</div>",
				"</div>"
			].join("");
			M.Datepicker = Datepicker;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(Datepicker, "datepicker", "M_Datepicker");
		})(cash);
		(function($) {
			"use strict";
			var _defaults = {
				dialRadius: 135,
				outerRadius: 105,
				innerRadius: 70,
				tickRadius: 20,
				duration: 350,
				container: null,
				defaultTime: "now",
				fromNow: 0,
				showClearBtn: false,
				i18n: {
					cancel: "Cancel",
					clear: "Clear",
					done: "Ok"
				},
				autoClose: false,
				twelveHour: true,
				vibrate: true,
				onOpenStart: null,
				onOpenEnd: null,
				onCloseStart: null,
				onCloseEnd: null,
				onSelect: null
			};
			/**
			* @class
			*
			*/
			var Timepicker = function(_Component16) {
				_inherits(Timepicker, _Component16);
				function Timepicker(el, options) {
					_classCallCheck(this, Timepicker);
					var _this57 = _possibleConstructorReturn(this, (Timepicker.__proto__ || Object.getPrototypeOf(Timepicker)).call(this, Timepicker, el, options));
					_this57.el.M_Timepicker = _this57;
					_this57.options = $.extend({}, Timepicker.defaults, options);
					_this57.id = M.guid();
					_this57._insertHTMLIntoDOM();
					_this57._setupModal();
					_this57._setupVariables();
					_this57._setupEventHandlers();
					_this57._clockSetup();
					_this57._pickerSetup();
					return _this57;
				}
				_createClass(Timepicker, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							this._removeEventHandlers();
							this.modal.destroy();
							$(this.modalEl).remove();
							this.el.M_Timepicker = void 0;
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							this._handleInputKeydownBound = this._handleInputKeydown.bind(this);
							this._handleInputClickBound = this._handleInputClick.bind(this);
							this._handleClockClickStartBound = this._handleClockClickStart.bind(this);
							this._handleDocumentClickMoveBound = this._handleDocumentClickMove.bind(this);
							this._handleDocumentClickEndBound = this._handleDocumentClickEnd.bind(this);
							this.el.addEventListener("click", this._handleInputClickBound);
							this.el.addEventListener("keydown", this._handleInputKeydownBound);
							this.plate.addEventListener("mousedown", this._handleClockClickStartBound);
							this.plate.addEventListener("touchstart", this._handleClockClickStartBound);
							$(this.spanHours).on("click", this.showView.bind(this, "hours"));
							$(this.spanMinutes).on("click", this.showView.bind(this, "minutes"));
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							this.el.removeEventListener("click", this._handleInputClickBound);
							this.el.removeEventListener("keydown", this._handleInputKeydownBound);
						}
					},
					{
						key: "_handleInputClick",
						value: function _handleInputClick() {
							this.open();
						}
					},
					{
						key: "_handleInputKeydown",
						value: function _handleInputKeydown(e) {
							if (e.which === M.keys.ENTER) {
								e.preventDefault();
								this.open();
							}
						}
					},
					{
						key: "_handleClockClickStart",
						value: function _handleClockClickStart(e) {
							e.preventDefault();
							var clockPlateBR = this.plate.getBoundingClientRect();
							var offset = {
								x: clockPlateBR.left,
								y: clockPlateBR.top
							};
							this.x0 = offset.x + this.options.dialRadius;
							this.y0 = offset.y + this.options.dialRadius;
							this.moved = false;
							var clickPos = Timepicker._Pos(e);
							this.dx = clickPos.x - this.x0;
							this.dy = clickPos.y - this.y0;
							this.setHand(this.dx, this.dy, false);
							document.addEventListener("mousemove", this._handleDocumentClickMoveBound);
							document.addEventListener("touchmove", this._handleDocumentClickMoveBound);
							document.addEventListener("mouseup", this._handleDocumentClickEndBound);
							document.addEventListener("touchend", this._handleDocumentClickEndBound);
						}
					},
					{
						key: "_handleDocumentClickMove",
						value: function _handleDocumentClickMove(e) {
							e.preventDefault();
							var clickPos = Timepicker._Pos(e);
							var x = clickPos.x - this.x0;
							var y = clickPos.y - this.y0;
							this.moved = true;
							this.setHand(x, y, false, true);
						}
					},
					{
						key: "_handleDocumentClickEnd",
						value: function _handleDocumentClickEnd(e) {
							var _this58 = this;
							e.preventDefault();
							document.removeEventListener("mouseup", this._handleDocumentClickEndBound);
							document.removeEventListener("touchend", this._handleDocumentClickEndBound);
							var clickPos = Timepicker._Pos(e);
							var x = clickPos.x - this.x0;
							var y = clickPos.y - this.y0;
							if (this.moved && x === this.dx && y === this.dy) this.setHand(x, y);
							if (this.currentView === "hours") this.showView("minutes", this.options.duration / 2);
							else if (this.options.autoClose) {
								$(this.minutesView).addClass("timepicker-dial-out");
								setTimeout(function() {
									_this58.done();
								}, this.options.duration / 2);
							}
							if (typeof this.options.onSelect === "function") this.options.onSelect.call(this, this.hours, this.minutes);
							document.removeEventListener("mousemove", this._handleDocumentClickMoveBound);
							document.removeEventListener("touchmove", this._handleDocumentClickMoveBound);
						}
					},
					{
						key: "_insertHTMLIntoDOM",
						value: function _insertHTMLIntoDOM() {
							this.$modalEl = $(Timepicker._template);
							this.modalEl = this.$modalEl[0];
							this.modalEl.id = "modal-" + this.id;
							var containerEl = document.querySelector(this.options.container);
							if (this.options.container && !!containerEl) this.$modalEl.appendTo(containerEl);
							else this.$modalEl.insertBefore(this.el);
						}
					},
					{
						key: "_setupModal",
						value: function _setupModal() {
							var _this59 = this;
							this.modal = M.Modal.init(this.modalEl, {
								onOpenStart: this.options.onOpenStart,
								onOpenEnd: this.options.onOpenEnd,
								onCloseStart: this.options.onCloseStart,
								onCloseEnd: function() {
									if (typeof _this59.options.onCloseEnd === "function") _this59.options.onCloseEnd.call(_this59);
									_this59.isOpen = false;
								}
							});
						}
					},
					{
						key: "_setupVariables",
						value: function _setupVariables() {
							this.currentView = "hours";
							this.vibrate = navigator.vibrate ? "vibrate" : navigator.webkitVibrate ? "webkitVibrate" : null;
							this._canvas = this.modalEl.querySelector(".timepicker-canvas");
							this.plate = this.modalEl.querySelector(".timepicker-plate");
							this.hoursView = this.modalEl.querySelector(".timepicker-hours");
							this.minutesView = this.modalEl.querySelector(".timepicker-minutes");
							this.spanHours = this.modalEl.querySelector(".timepicker-span-hours");
							this.spanMinutes = this.modalEl.querySelector(".timepicker-span-minutes");
							this.spanAmPm = this.modalEl.querySelector(".timepicker-span-am-pm");
							this.footer = this.modalEl.querySelector(".timepicker-footer");
							this.amOrPm = "PM";
						}
					},
					{
						key: "_pickerSetup",
						value: function _pickerSetup() {
							var $clearBtn = $("<button class=\"btn-flat timepicker-clear waves-effect\" style=\"visibility: hidden;\" type=\"button\" tabindex=\"" + (this.options.twelveHour ? "3" : "1") + "\">" + this.options.i18n.clear + "</button>").appendTo(this.footer).on("click", this.clear.bind(this));
							if (this.options.showClearBtn) $clearBtn.css({ visibility: "" });
							var confirmationBtnsContainer = $("<div class=\"confirmation-btns\"></div>");
							$("<button class=\"btn-flat timepicker-close waves-effect\" type=\"button\" tabindex=\"" + (this.options.twelveHour ? "3" : "1") + "\">" + this.options.i18n.cancel + "</button>").appendTo(confirmationBtnsContainer).on("click", this.close.bind(this));
							$("<button class=\"btn-flat timepicker-close waves-effect\" type=\"button\" tabindex=\"" + (this.options.twelveHour ? "3" : "1") + "\">" + this.options.i18n.done + "</button>").appendTo(confirmationBtnsContainer).on("click", this.done.bind(this));
							confirmationBtnsContainer.appendTo(this.footer);
						}
					},
					{
						key: "_clockSetup",
						value: function _clockSetup() {
							if (this.options.twelveHour) {
								this.$amBtn = $("<div class=\"am-btn\">AM</div>");
								this.$pmBtn = $("<div class=\"pm-btn\">PM</div>");
								this.$amBtn.on("click", this._handleAmPmClick.bind(this)).appendTo(this.spanAmPm);
								this.$pmBtn.on("click", this._handleAmPmClick.bind(this)).appendTo(this.spanAmPm);
							}
							this._buildHoursView();
							this._buildMinutesView();
							this._buildSVGClock();
						}
					},
					{
						key: "_buildSVGClock",
						value: function _buildSVGClock() {
							var dialRadius = this.options.dialRadius;
							var tickRadius = this.options.tickRadius;
							var diameter = dialRadius * 2;
							var svg = Timepicker._createSVGEl("svg");
							svg.setAttribute("class", "timepicker-svg");
							svg.setAttribute("width", diameter);
							svg.setAttribute("height", diameter);
							var g = Timepicker._createSVGEl("g");
							g.setAttribute("transform", "translate(" + dialRadius + "," + dialRadius + ")");
							var bearing = Timepicker._createSVGEl("circle");
							bearing.setAttribute("class", "timepicker-canvas-bearing");
							bearing.setAttribute("cx", 0);
							bearing.setAttribute("cy", 0);
							bearing.setAttribute("r", 4);
							var hand = Timepicker._createSVGEl("line");
							hand.setAttribute("x1", 0);
							hand.setAttribute("y1", 0);
							var bg = Timepicker._createSVGEl("circle");
							bg.setAttribute("class", "timepicker-canvas-bg");
							bg.setAttribute("r", tickRadius);
							g.appendChild(hand);
							g.appendChild(bg);
							g.appendChild(bearing);
							svg.appendChild(g);
							this._canvas.appendChild(svg);
							this.hand = hand;
							this.bg = bg;
							this.bearing = bearing;
							this.g = g;
						}
					},
					{
						key: "_buildHoursView",
						value: function _buildHoursView() {
							var $tick = $("<div class=\"timepicker-tick\"></div>");
							if (this.options.twelveHour) for (var i = 1; i < 13; i += 1) {
								var tick = $tick.clone();
								var radian = i / 6 * Math.PI;
								var radius = this.options.outerRadius;
								tick.css({
									left: this.options.dialRadius + Math.sin(radian) * radius - this.options.tickRadius + "px",
									top: this.options.dialRadius - Math.cos(radian) * radius - this.options.tickRadius + "px"
								});
								tick.html(i === 0 ? "00" : i);
								this.hoursView.appendChild(tick[0]);
							}
							else for (var _i2 = 0; _i2 < 24; _i2 += 1) {
								var _tick = $tick.clone();
								var _radian = _i2 / 6 * Math.PI;
								var _radius = _i2 > 0 && _i2 < 13 ? this.options.innerRadius : this.options.outerRadius;
								_tick.css({
									left: this.options.dialRadius + Math.sin(_radian) * _radius - this.options.tickRadius + "px",
									top: this.options.dialRadius - Math.cos(_radian) * _radius - this.options.tickRadius + "px"
								});
								_tick.html(_i2 === 0 ? "00" : _i2);
								this.hoursView.appendChild(_tick[0]);
							}
						}
					},
					{
						key: "_buildMinutesView",
						value: function _buildMinutesView() {
							var $tick = $("<div class=\"timepicker-tick\"></div>");
							for (var i = 0; i < 60; i += 5) {
								var tick = $tick.clone();
								var radian = i / 30 * Math.PI;
								tick.css({
									left: this.options.dialRadius + Math.sin(radian) * this.options.outerRadius - this.options.tickRadius + "px",
									top: this.options.dialRadius - Math.cos(radian) * this.options.outerRadius - this.options.tickRadius + "px"
								});
								tick.html(Timepicker._addLeadingZero(i));
								this.minutesView.appendChild(tick[0]);
							}
						}
					},
					{
						key: "_handleAmPmClick",
						value: function _handleAmPmClick(e) {
							var $btnClicked = $(e.target);
							this.amOrPm = $btnClicked.hasClass("am-btn") ? "AM" : "PM";
							this._updateAmPmView();
						}
					},
					{
						key: "_updateAmPmView",
						value: function _updateAmPmView() {
							if (this.options.twelveHour) {
								this.$amBtn.toggleClass("text-primary", this.amOrPm === "AM");
								this.$pmBtn.toggleClass("text-primary", this.amOrPm === "PM");
							}
						}
					},
					{
						key: "_updateTimeFromInput",
						value: function _updateTimeFromInput() {
							var value = ((this.el.value || this.options.defaultTime || "") + "").split(":");
							if (this.options.twelveHour && !(typeof value[1] === "undefined")) {
								if (value[1].toUpperCase().indexOf("AM") > 0) this.amOrPm = "AM";
								else this.amOrPm = "PM";
								value[1] = value[1].replace("AM", "").replace("PM", "");
							}
							if (value[0] === "now") {
								var now = new Date(+/* @__PURE__ */ new Date() + this.options.fromNow);
								value = [now.getHours(), now.getMinutes()];
								if (this.options.twelveHour) this.amOrPm = value[0] >= 12 && value[0] < 24 ? "PM" : "AM";
							}
							this.hours = +value[0] || 0;
							this.minutes = +value[1] || 0;
							this.spanHours.innerHTML = this.hours;
							this.spanMinutes.innerHTML = Timepicker._addLeadingZero(this.minutes);
							this._updateAmPmView();
						}
					},
					{
						key: "showView",
						value: function showView(view, delay) {
							if (view === "minutes" && $(this.hoursView).css("visibility") === "visible") {}
							var isHours = view === "hours", nextView = isHours ? this.hoursView : this.minutesView, hideView = isHours ? this.minutesView : this.hoursView;
							this.currentView = view;
							$(this.spanHours).toggleClass("text-primary", isHours);
							$(this.spanMinutes).toggleClass("text-primary", !isHours);
							hideView.classList.add("timepicker-dial-out");
							$(nextView).css("visibility", "visible").removeClass("timepicker-dial-out");
							this.resetClock(delay);
							clearTimeout(this.toggleViewTimer);
							this.toggleViewTimer = setTimeout(function() {
								$(hideView).css("visibility", "hidden");
							}, this.options.duration);
						}
					},
					{
						key: "resetClock",
						value: function resetClock(delay) {
							var view = this.currentView, value = this[view], isHours = view === "hours", radian = value * (Math.PI / (isHours ? 6 : 30)), radius = isHours && value > 0 && value < 13 ? this.options.innerRadius : this.options.outerRadius, x = Math.sin(radian) * radius, y = -Math.cos(radian) * radius, self = this;
							if (delay) {
								$(this.canvas).addClass("timepicker-canvas-out");
								setTimeout(function() {
									$(self.canvas).removeClass("timepicker-canvas-out");
									self.setHand(x, y);
								}, delay);
							} else this.setHand(x, y);
						}
					},
					{
						key: "setHand",
						value: function setHand(x, y, roundBy5) {
							var _this60 = this;
							var radian = Math.atan2(x, -y), isHours = this.currentView === "hours", unit = Math.PI / (isHours || roundBy5 ? 6 : 30), z = Math.sqrt(x * x + y * y), inner = isHours && z < (this.options.outerRadius + this.options.innerRadius) / 2, radius = inner ? this.options.innerRadius : this.options.outerRadius;
							if (this.options.twelveHour) radius = this.options.outerRadius;
							if (radian < 0) radian = Math.PI * 2 + radian;
							var value = Math.round(radian / unit);
							radian = value * unit;
							if (this.options.twelveHour) {
								if (isHours) {
									if (value === 0) value = 12;
								} else {
									if (roundBy5) value *= 5;
									if (value === 60) value = 0;
								}
							} else if (isHours) {
								if (value === 12) value = 0;
								value = inner ? value === 0 ? 12 : value : value === 0 ? 0 : value + 12;
							} else {
								if (roundBy5) value *= 5;
								if (value === 60) value = 0;
							}
							if (this[this.currentView] !== value) {
								if (this.vibrate && this.options.vibrate) {
									if (!this.vibrateTimer) {
										navigator[this.vibrate](10);
										this.vibrateTimer = setTimeout(function() {
											_this60.vibrateTimer = null;
										}, 100);
									}
								}
							}
							this[this.currentView] = value;
							if (isHours) this["spanHours"].innerHTML = value;
							else this["spanMinutes"].innerHTML = Timepicker._addLeadingZero(value);
							var cx1 = Math.sin(radian) * (radius - this.options.tickRadius), cy1 = -Math.cos(radian) * (radius - this.options.tickRadius), cx2 = Math.sin(radian) * radius, cy2 = -Math.cos(radian) * radius;
							this.hand.setAttribute("x2", cx1);
							this.hand.setAttribute("y2", cy1);
							this.bg.setAttribute("cx", cx2);
							this.bg.setAttribute("cy", cy2);
						}
					},
					{
						key: "open",
						value: function open() {
							if (this.isOpen) return;
							this.isOpen = true;
							this._updateTimeFromInput();
							this.showView("hours");
							this.modal.open();
						}
					},
					{
						key: "close",
						value: function close() {
							if (!this.isOpen) return;
							this.isOpen = false;
							this.modal.close();
						}
					},
					{
						key: "done",
						value: function done(e, clearValue) {
							var last = this.el.value;
							var value = clearValue ? "" : Timepicker._addLeadingZero(this.hours) + ":" + Timepicker._addLeadingZero(this.minutes);
							this.time = value;
							if (!clearValue && this.options.twelveHour) value = value + " " + this.amOrPm;
							this.el.value = value;
							if (value !== last) this.$el.trigger("change");
							this.close();
							this.el.focus();
						}
					},
					{
						key: "clear",
						value: function clear() {
							this.done(null, true);
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(Timepicker.__proto__ || Object.getPrototypeOf(Timepicker), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "_addLeadingZero",
						value: function _addLeadingZero(num) {
							return (num < 10 ? "0" : "") + num;
						}
					},
					{
						key: "_createSVGEl",
						value: function _createSVGEl(name) {
							return document.createElementNS("http://www.w3.org/2000/svg", name);
						}
					},
					{
						key: "_Pos",
						value: function _Pos(e) {
							if (e.targetTouches && e.targetTouches.length >= 1) return {
								x: e.targetTouches[0].clientX,
								y: e.targetTouches[0].clientY
							};
							return {
								x: e.clientX,
								y: e.clientY
							};
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_Timepicker;
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return Timepicker;
			}(Component);
			Timepicker._template = [
				"<div class= \"modal timepicker-modal\">",
				"<div class=\"modal-content timepicker-container\">",
				"<div class=\"timepicker-digital-display\">",
				"<div class=\"timepicker-text-container\">",
				"<div class=\"timepicker-display-column\">",
				"<span class=\"timepicker-span-hours text-primary\"></span>",
				":",
				"<span class=\"timepicker-span-minutes\"></span>",
				"</div>",
				"<div class=\"timepicker-display-column timepicker-display-am-pm\">",
				"<div class=\"timepicker-span-am-pm\"></div>",
				"</div>",
				"</div>",
				"</div>",
				"<div class=\"timepicker-analog-display\">",
				"<div class=\"timepicker-plate\">",
				"<div class=\"timepicker-canvas\"></div>",
				"<div class=\"timepicker-dial timepicker-hours\"></div>",
				"<div class=\"timepicker-dial timepicker-minutes timepicker-dial-out\"></div>",
				"</div>",
				"<div class=\"timepicker-footer\"></div>",
				"</div>",
				"</div>",
				"</div>"
			].join("");
			M.Timepicker = Timepicker;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(Timepicker, "timepicker", "M_Timepicker");
		})(cash);
		(function($) {
			"use strict";
			var _defaults = {};
			/**
			* @class
			*
			*/
			var CharacterCounter = function(_Component17) {
				_inherits(CharacterCounter, _Component17);
				/**
				* Construct CharacterCounter instance
				* @constructor
				* @param {Element} el
				* @param {Object} options
				*/
				function CharacterCounter(el, options) {
					_classCallCheck(this, CharacterCounter);
					var _this61 = _possibleConstructorReturn(this, (CharacterCounter.__proto__ || Object.getPrototypeOf(CharacterCounter)).call(this, CharacterCounter, el, options));
					_this61.el.M_CharacterCounter = _this61;
					/**
					* Options for the character counter
					*/
					_this61.options = $.extend({}, CharacterCounter.defaults, options);
					_this61.isInvalid = false;
					_this61.isValidLength = false;
					_this61._setupCounter();
					_this61._setupEventHandlers();
					return _this61;
				}
				_createClass(CharacterCounter, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							this._removeEventHandlers();
							this.el.CharacterCounter = void 0;
							this._removeCounter();
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							this._handleUpdateCounterBound = this.updateCounter.bind(this);
							this.el.addEventListener("focus", this._handleUpdateCounterBound, true);
							this.el.addEventListener("input", this._handleUpdateCounterBound, true);
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							this.el.removeEventListener("focus", this._handleUpdateCounterBound, true);
							this.el.removeEventListener("input", this._handleUpdateCounterBound, true);
						}
					},
					{
						key: "_setupCounter",
						value: function _setupCounter() {
							this.counterEl = document.createElement("span");
							$(this.counterEl).addClass("character-counter").css({
								float: "right",
								"font-size": "12px",
								height: 1
							});
							this.$el.parent().append(this.counterEl);
						}
					},
					{
						key: "_removeCounter",
						value: function _removeCounter() {
							$(this.counterEl).remove();
						}
					},
					{
						key: "updateCounter",
						value: function updateCounter() {
							var maxLength = +this.$el.attr("data-length"), actualLength = this.el.value.length;
							this.isValidLength = actualLength <= maxLength;
							var counterString = actualLength;
							if (maxLength) {
								counterString += "/" + maxLength;
								this._validateInput();
							}
							$(this.counterEl).html(counterString);
						}
					},
					{
						key: "_validateInput",
						value: function _validateInput() {
							if (this.isValidLength && this.isInvalid) {
								this.isInvalid = false;
								this.$el.removeClass("invalid");
							} else if (!this.isValidLength && !this.isInvalid) {
								this.isInvalid = true;
								this.$el.removeClass("valid");
								this.$el.addClass("invalid");
							}
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(CharacterCounter.__proto__ || Object.getPrototypeOf(CharacterCounter), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_CharacterCounter;
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return CharacterCounter;
			}(Component);
			M.CharacterCounter = CharacterCounter;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(CharacterCounter, "characterCounter", "M_CharacterCounter");
		})(cash);
		(function($) {
			"use strict";
			var _defaults = {
				duration: 200,
				dist: -100,
				shift: 0,
				padding: 0,
				numVisible: 5,
				fullWidth: false,
				indicators: false,
				noWrap: false,
				onCycleTo: null
			};
			/**
			* @class
			*
			*/
			var Carousel = function(_Component18) {
				_inherits(Carousel, _Component18);
				/**
				* Construct Carousel instance
				* @constructor
				* @param {Element} el
				* @param {Object} options
				*/
				function Carousel(el, options) {
					_classCallCheck(this, Carousel);
					var _this62 = _possibleConstructorReturn(this, (Carousel.__proto__ || Object.getPrototypeOf(Carousel)).call(this, Carousel, el, options));
					_this62.el.M_Carousel = _this62;
					/**
					* Options for the carousel
					* @member Carousel#options
					* @prop {Number} duration
					* @prop {Number} dist
					* @prop {Number} shift
					* @prop {Number} padding
					* @prop {Number} numVisible
					* @prop {Boolean} fullWidth
					* @prop {Boolean} indicators
					* @prop {Boolean} noWrap
					* @prop {Function} onCycleTo
					*/
					_this62.options = $.extend({}, Carousel.defaults, options);
					_this62.hasMultipleSlides = _this62.$el.find(".carousel-item").length > 1;
					_this62.showIndicators = _this62.options.indicators && _this62.hasMultipleSlides;
					_this62.noWrap = _this62.options.noWrap || !_this62.hasMultipleSlides;
					_this62.pressed = false;
					_this62.dragged = false;
					_this62.offset = _this62.target = 0;
					_this62.images = [];
					_this62.itemWidth = _this62.$el.find(".carousel-item").first().innerWidth();
					_this62.itemHeight = _this62.$el.find(".carousel-item").first().innerHeight();
					_this62.dim = _this62.itemWidth * 2 + _this62.options.padding || 1;
					_this62._autoScrollBound = _this62._autoScroll.bind(_this62);
					_this62._trackBound = _this62._track.bind(_this62);
					if (_this62.options.fullWidth) {
						_this62.options.dist = 0;
						_this62._setCarouselHeight();
						if (_this62.showIndicators) _this62.$el.find(".carousel-fixed-item").addClass("with-indicators");
					}
					_this62.$indicators = $("<ul class=\"indicators\"></ul>");
					_this62.$el.find(".carousel-item").each(function(el, i) {
						_this62.images.push(el);
						if (_this62.showIndicators) {
							var $indicator = $("<li class=\"indicator-item\"></li>");
							if (i === 0) $indicator[0].classList.add("active");
							_this62.$indicators.append($indicator);
						}
					});
					if (_this62.showIndicators) _this62.$el.append(_this62.$indicators);
					_this62.count = _this62.images.length;
					_this62.options.numVisible = Math.min(_this62.count, _this62.options.numVisible);
					_this62.xform = "transform";
					[
						"webkit",
						"Moz",
						"O",
						"ms"
					].every(function(prefix) {
						var e = prefix + "Transform";
						if (typeof document.body.style[e] !== "undefined") {
							_this62.xform = e;
							return false;
						}
						return true;
					});
					_this62._setupEventHandlers();
					_this62._scroll(_this62.offset);
					return _this62;
				}
				_createClass(Carousel, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							this._removeEventHandlers();
							this.el.M_Carousel = void 0;
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							var _this63 = this;
							this._handleCarouselTapBound = this._handleCarouselTap.bind(this);
							this._handleCarouselDragBound = this._handleCarouselDrag.bind(this);
							this._handleCarouselReleaseBound = this._handleCarouselRelease.bind(this);
							this._handleCarouselClickBound = this._handleCarouselClick.bind(this);
							if (typeof window.ontouchstart !== "undefined") {
								this.el.addEventListener("touchstart", this._handleCarouselTapBound);
								this.el.addEventListener("touchmove", this._handleCarouselDragBound);
								this.el.addEventListener("touchend", this._handleCarouselReleaseBound);
							}
							this.el.addEventListener("mousedown", this._handleCarouselTapBound);
							this.el.addEventListener("mousemove", this._handleCarouselDragBound);
							this.el.addEventListener("mouseup", this._handleCarouselReleaseBound);
							this.el.addEventListener("mouseleave", this._handleCarouselReleaseBound);
							this.el.addEventListener("click", this._handleCarouselClickBound);
							if (this.showIndicators && this.$indicators) {
								this._handleIndicatorClickBound = this._handleIndicatorClick.bind(this);
								this.$indicators.find(".indicator-item").each(function(el, i) {
									el.addEventListener("click", _this63._handleIndicatorClickBound);
								});
							}
							var throttledResize = M.throttle(this._handleResize, 200);
							this._handleThrottledResizeBound = throttledResize.bind(this);
							window.addEventListener("resize", this._handleThrottledResizeBound);
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							var _this64 = this;
							if (typeof window.ontouchstart !== "undefined") {
								this.el.removeEventListener("touchstart", this._handleCarouselTapBound);
								this.el.removeEventListener("touchmove", this._handleCarouselDragBound);
								this.el.removeEventListener("touchend", this._handleCarouselReleaseBound);
							}
							this.el.removeEventListener("mousedown", this._handleCarouselTapBound);
							this.el.removeEventListener("mousemove", this._handleCarouselDragBound);
							this.el.removeEventListener("mouseup", this._handleCarouselReleaseBound);
							this.el.removeEventListener("mouseleave", this._handleCarouselReleaseBound);
							this.el.removeEventListener("click", this._handleCarouselClickBound);
							if (this.showIndicators && this.$indicators) this.$indicators.find(".indicator-item").each(function(el, i) {
								el.removeEventListener("click", _this64._handleIndicatorClickBound);
							});
							window.removeEventListener("resize", this._handleThrottledResizeBound);
						}
					},
					{
						key: "_handleCarouselTap",
						value: function _handleCarouselTap(e) {
							if (e.type === "mousedown" && $(e.target).is("img")) e.preventDefault();
							this.pressed = true;
							this.dragged = false;
							this.verticalDragged = false;
							this.reference = this._xpos(e);
							this.referenceY = this._ypos(e);
							this.velocity = this.amplitude = 0;
							this.frame = this.offset;
							this.timestamp = Date.now();
							clearInterval(this.ticker);
							this.ticker = setInterval(this._trackBound, 100);
						}
					},
					{
						key: "_handleCarouselDrag",
						value: function _handleCarouselDrag(e) {
							var x = void 0, y = void 0, delta = void 0, deltaY = void 0;
							if (this.pressed) {
								x = this._xpos(e);
								y = this._ypos(e);
								delta = this.reference - x;
								deltaY = Math.abs(this.referenceY - y);
								if (deltaY < 30 && !this.verticalDragged) {
									if (delta > 2 || delta < -2) {
										this.dragged = true;
										this.reference = x;
										this._scroll(this.offset + delta);
									}
								} else if (this.dragged) {
									e.preventDefault();
									e.stopPropagation();
									return false;
								} else this.verticalDragged = true;
							}
							if (this.dragged) {
								e.preventDefault();
								e.stopPropagation();
								return false;
							}
						}
					},
					{
						key: "_handleCarouselRelease",
						value: function _handleCarouselRelease(e) {
							if (this.pressed) this.pressed = false;
							else return;
							clearInterval(this.ticker);
							this.target = this.offset;
							if (this.velocity > 10 || this.velocity < -10) {
								this.amplitude = .9 * this.velocity;
								this.target = this.offset + this.amplitude;
							}
							this.target = Math.round(this.target / this.dim) * this.dim;
							if (this.noWrap) {
								if (this.target >= this.dim * (this.count - 1)) this.target = this.dim * (this.count - 1);
								else if (this.target < 0) this.target = 0;
							}
							this.amplitude = this.target - this.offset;
							this.timestamp = Date.now();
							requestAnimationFrame(this._autoScrollBound);
							if (this.dragged) {
								e.preventDefault();
								e.stopPropagation();
							}
							return false;
						}
					},
					{
						key: "_handleCarouselClick",
						value: function _handleCarouselClick(e) {
							if (this.dragged) {
								e.preventDefault();
								e.stopPropagation();
								return false;
							} else if (!this.options.fullWidth) {
								var clickedIndex = $(e.target).closest(".carousel-item").index();
								if (this._wrap(this.center) - clickedIndex !== 0) {
									e.preventDefault();
									e.stopPropagation();
								}
								this._cycleTo(clickedIndex);
							}
						}
					},
					{
						key: "_handleIndicatorClick",
						value: function _handleIndicatorClick(e) {
							e.stopPropagation();
							var indicator = $(e.target).closest(".indicator-item");
							if (indicator.length) this._cycleTo(indicator.index());
						}
					},
					{
						key: "_handleResize",
						value: function _handleResize(e) {
							if (this.options.fullWidth) {
								this.itemWidth = this.$el.find(".carousel-item").first().innerWidth();
								this.imageHeight = this.$el.find(".carousel-item.active").height();
								this.dim = this.itemWidth * 2 + this.options.padding;
								this.offset = this.center * 2 * this.itemWidth;
								this.target = this.offset;
								this._setCarouselHeight(true);
							} else this._scroll();
						}
					},
					{
						key: "_setCarouselHeight",
						value: function _setCarouselHeight(imageOnly) {
							var _this65 = this;
							var firstSlide = this.$el.find(".carousel-item.active").length ? this.$el.find(".carousel-item.active").first() : this.$el.find(".carousel-item").first();
							var firstImage = firstSlide.find("img").first();
							if (firstImage.length) {
								if (firstImage[0].complete) {
									var imageHeight = firstImage.height();
									if (imageHeight > 0) this.$el.css("height", imageHeight + "px");
									else {
										var naturalWidth = firstImage[0].naturalWidth;
										var naturalHeight = firstImage[0].naturalHeight;
										var adjustedHeight = this.$el.width() / naturalWidth * naturalHeight;
										this.$el.css("height", adjustedHeight + "px");
									}
								} else firstImage.one("load", function(el, i) {
									_this65.$el.css("height", el.offsetHeight + "px");
								});
							} else if (!imageOnly) {
								var slideHeight = firstSlide.height();
								this.$el.css("height", slideHeight + "px");
							}
						}
					},
					{
						key: "_xpos",
						value: function _xpos(e) {
							if (e.targetTouches && e.targetTouches.length >= 1) return e.targetTouches[0].clientX;
							return e.clientX;
						}
					},
					{
						key: "_ypos",
						value: function _ypos(e) {
							if (e.targetTouches && e.targetTouches.length >= 1) return e.targetTouches[0].clientY;
							return e.clientY;
						}
					},
					{
						key: "_wrap",
						value: function _wrap(x) {
							return x >= this.count ? x % this.count : x < 0 ? this._wrap(this.count + x % this.count) : x;
						}
					},
					{
						key: "_track",
						value: function _track() {
							var now = void 0, elapsed = void 0, delta = void 0, v = void 0;
							now = Date.now();
							elapsed = now - this.timestamp;
							this.timestamp = now;
							delta = this.offset - this.frame;
							this.frame = this.offset;
							v = 1e3 * delta / (1 + elapsed);
							this.velocity = .8 * v + .2 * this.velocity;
						}
					},
					{
						key: "_autoScroll",
						value: function _autoScroll() {
							var elapsed = void 0, delta = void 0;
							if (this.amplitude) {
								elapsed = Date.now() - this.timestamp;
								delta = this.amplitude * Math.exp(-elapsed / this.options.duration);
								if (delta > 2 || delta < -2) {
									this._scroll(this.target - delta);
									requestAnimationFrame(this._autoScrollBound);
								} else this._scroll(this.target);
							}
						}
					},
					{
						key: "_scroll",
						value: function _scroll(x) {
							var _this66 = this;
							if (!this.$el.hasClass("scrolling")) this.el.classList.add("scrolling");
							if (this.scrollingTimeout != null) window.clearTimeout(this.scrollingTimeout);
							this.scrollingTimeout = window.setTimeout(function() {
								_this66.$el.removeClass("scrolling");
							}, this.options.duration);
							var i = void 0, half = void 0, delta = void 0, dir = void 0, tween = void 0, el = void 0, alignment = void 0, zTranslation = void 0, tweenedOpacity = void 0, centerTweenedOpacity = void 0;
							var lastCenter = this.center;
							var numVisibleOffset = 1 / this.options.numVisible;
							this.offset = typeof x === "number" ? x : this.offset;
							this.center = Math.floor((this.offset + this.dim / 2) / this.dim);
							delta = this.offset - this.center * this.dim;
							dir = delta < 0 ? 1 : -1;
							tween = -dir * delta * 2 / this.dim;
							half = this.count >> 1;
							if (this.options.fullWidth) {
								alignment = "translateX(0)";
								centerTweenedOpacity = 1;
							} else {
								alignment = "translateX(" + (this.el.clientWidth - this.itemWidth) / 2 + "px) ";
								alignment += "translateY(" + (this.el.clientHeight - this.itemHeight) / 2 + "px)";
								centerTweenedOpacity = 1 - numVisibleOffset * tween;
							}
							if (this.showIndicators) {
								var diff = this.center % this.count;
								var activeIndicator = this.$indicators.find(".indicator-item.active");
								if (activeIndicator.index() !== diff) {
									activeIndicator.removeClass("active");
									this.$indicators.find(".indicator-item").eq(diff)[0].classList.add("active");
								}
							}
							if (!this.noWrap || this.center >= 0 && this.center < this.count) {
								el = this.images[this._wrap(this.center)];
								if (!$(el).hasClass("active")) {
									this.$el.find(".carousel-item").removeClass("active");
									el.classList.add("active");
								}
								var transformString = alignment + " translateX(" + -delta / 2 + "px) translateX(" + dir * this.options.shift * tween * i + "px) translateZ(" + this.options.dist * tween + "px)";
								this._updateItemStyle(el, centerTweenedOpacity, 0, transformString);
							}
							for (i = 1; i <= half; ++i) {
								if (this.options.fullWidth) {
									zTranslation = this.options.dist;
									tweenedOpacity = i === half && delta < 0 ? 1 - tween : 1;
								} else {
									zTranslation = this.options.dist * (i * 2 + tween * dir);
									tweenedOpacity = 1 - numVisibleOffset * (i * 2 + tween * dir);
								}
								if (!this.noWrap || this.center + i < this.count) {
									el = this.images[this._wrap(this.center + i)];
									var _transformString = alignment + " translateX(" + (this.options.shift + (this.dim * i - delta) / 2) + "px) translateZ(" + zTranslation + "px)";
									this._updateItemStyle(el, tweenedOpacity, -i, _transformString);
								}
								if (this.options.fullWidth) {
									zTranslation = this.options.dist;
									tweenedOpacity = i === half && delta > 0 ? 1 - tween : 1;
								} else {
									zTranslation = this.options.dist * (i * 2 - tween * dir);
									tweenedOpacity = 1 - numVisibleOffset * (i * 2 - tween * dir);
								}
								if (!this.noWrap || this.center - i >= 0) {
									el = this.images[this._wrap(this.center - i)];
									var _transformString2 = alignment + " translateX(" + (-this.options.shift + (-this.dim * i - delta) / 2) + "px) translateZ(" + zTranslation + "px)";
									this._updateItemStyle(el, tweenedOpacity, -i, _transformString2);
								}
							}
							if (!this.noWrap || this.center >= 0 && this.center < this.count) {
								el = this.images[this._wrap(this.center)];
								var _transformString3 = alignment + " translateX(" + -delta / 2 + "px) translateX(" + dir * this.options.shift * tween + "px) translateZ(" + this.options.dist * tween + "px)";
								this._updateItemStyle(el, centerTweenedOpacity, 0, _transformString3);
							}
							var $currItem = this.$el.find(".carousel-item").eq(this._wrap(this.center));
							if (lastCenter !== this.center && typeof this.options.onCycleTo === "function") this.options.onCycleTo.call(this, $currItem[0], this.dragged);
							if (typeof this.oneTimeCallback === "function") {
								this.oneTimeCallback.call(this, $currItem[0], this.dragged);
								this.oneTimeCallback = null;
							}
						}
					},
					{
						key: "_updateItemStyle",
						value: function _updateItemStyle(el, opacity, zIndex, transform) {
							el.style[this.xform] = transform;
							el.style.zIndex = zIndex;
							el.style.opacity = opacity;
							el.style.visibility = "visible";
						}
					},
					{
						key: "_cycleTo",
						value: function _cycleTo(n, callback) {
							var diff = this.center % this.count - n;
							if (!this.noWrap) {
								if (diff < 0) {
									if (Math.abs(diff + this.count) < Math.abs(diff)) diff += this.count;
								} else if (diff > 0) {
									if (Math.abs(diff - this.count) < diff) diff -= this.count;
								}
							}
							this.target = this.dim * Math.round(this.offset / this.dim);
							if (diff < 0) this.target += this.dim * Math.abs(diff);
							else if (diff > 0) this.target -= this.dim * diff;
							if (typeof callback === "function") this.oneTimeCallback = callback;
							if (this.offset !== this.target) {
								this.amplitude = this.target - this.offset;
								this.timestamp = Date.now();
								requestAnimationFrame(this._autoScrollBound);
							}
						}
					},
					{
						key: "next",
						value: function next(n) {
							if (n === void 0 || isNaN(n)) n = 1;
							var index = this.center + n;
							if (index >= this.count || index < 0) {
								if (this.noWrap) return;
								index = this._wrap(index);
							}
							this._cycleTo(index);
						}
					},
					{
						key: "prev",
						value: function prev(n) {
							if (n === void 0 || isNaN(n)) n = 1;
							var index = this.center - n;
							if (index >= this.count || index < 0) {
								if (this.noWrap) return;
								index = this._wrap(index);
							}
							this._cycleTo(index);
						}
					},
					{
						key: "set",
						value: function set(n, callback) {
							if (n === void 0 || isNaN(n)) n = 0;
							if (n > this.count || n < 0) {
								if (this.noWrap) return;
								n = this._wrap(n);
							}
							this._cycleTo(n, callback);
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(Carousel.__proto__ || Object.getPrototypeOf(Carousel), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_Carousel;
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return Carousel;
			}(Component);
			M.Carousel = Carousel;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(Carousel, "carousel", "M_Carousel");
		})(cash);
		(function($) {
			"use strict";
			var _defaults = {
				onOpen: void 0,
				onClose: void 0
			};
			/**
			* @class
			*
			*/
			var TapTarget = function(_Component19) {
				_inherits(TapTarget, _Component19);
				/**
				* Construct TapTarget instance
				* @constructor
				* @param {Element} el
				* @param {Object} options
				*/
				function TapTarget(el, options) {
					_classCallCheck(this, TapTarget);
					var _this67 = _possibleConstructorReturn(this, (TapTarget.__proto__ || Object.getPrototypeOf(TapTarget)).call(this, TapTarget, el, options));
					_this67.el.M_TapTarget = _this67;
					/**
					* Options for the select
					* @member TapTarget#options
					* @prop {Function} onOpen - Callback function called when feature discovery is opened
					* @prop {Function} onClose - Callback function called when feature discovery is closed
					*/
					_this67.options = $.extend({}, TapTarget.defaults, options);
					_this67.isOpen = false;
					_this67.$origin = $("#" + _this67.$el.attr("data-target"));
					_this67._setup();
					_this67._calculatePositioning();
					_this67._setupEventHandlers();
					return _this67;
				}
				_createClass(TapTarget, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							this._removeEventHandlers();
							this.el.TapTarget = void 0;
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							this._handleDocumentClickBound = this._handleDocumentClick.bind(this);
							this._handleTargetClickBound = this._handleTargetClick.bind(this);
							this._handleOriginClickBound = this._handleOriginClick.bind(this);
							this.el.addEventListener("click", this._handleTargetClickBound);
							this.originEl.addEventListener("click", this._handleOriginClickBound);
							var throttledResize = M.throttle(this._handleResize, 200);
							this._handleThrottledResizeBound = throttledResize.bind(this);
							window.addEventListener("resize", this._handleThrottledResizeBound);
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							this.el.removeEventListener("click", this._handleTargetClickBound);
							this.originEl.removeEventListener("click", this._handleOriginClickBound);
							window.removeEventListener("resize", this._handleThrottledResizeBound);
						}
					},
					{
						key: "_handleTargetClick",
						value: function _handleTargetClick(e) {
							this.open();
						}
					},
					{
						key: "_handleOriginClick",
						value: function _handleOriginClick(e) {
							this.close();
						}
					},
					{
						key: "_handleResize",
						value: function _handleResize(e) {
							this._calculatePositioning();
						}
					},
					{
						key: "_handleDocumentClick",
						value: function _handleDocumentClick(e) {
							if (!$(e.target).closest(".tap-target-wrapper").length) {
								this.close();
								e.preventDefault();
								e.stopPropagation();
							}
						}
					},
					{
						key: "_setup",
						value: function _setup() {
							this.wrapper = this.$el.parent()[0];
							this.waveEl = $(this.wrapper).find(".tap-target-wave")[0];
							this.originEl = $(this.wrapper).find(".tap-target-origin")[0];
							this.contentEl = this.$el.find(".tap-target-content")[0];
							if (!$(this.wrapper).hasClass(".tap-target-wrapper")) {
								this.wrapper = document.createElement("div");
								this.wrapper.classList.add("tap-target-wrapper");
								this.$el.before($(this.wrapper));
								this.wrapper.append(this.el);
							}
							if (!this.contentEl) {
								this.contentEl = document.createElement("div");
								this.contentEl.classList.add("tap-target-content");
								this.$el.append(this.contentEl);
							}
							if (!this.waveEl) {
								this.waveEl = document.createElement("div");
								this.waveEl.classList.add("tap-target-wave");
								if (!this.originEl) {
									this.originEl = this.$origin.clone(true, true);
									this.originEl.addClass("tap-target-origin");
									this.originEl.removeAttr("id");
									this.originEl.removeAttr("style");
									this.originEl = this.originEl[0];
									this.waveEl.append(this.originEl);
								}
								this.wrapper.append(this.waveEl);
							}
						}
					},
					{
						key: "_calculatePositioning",
						value: function _calculatePositioning() {
							var isFixed = this.$origin.css("position") === "fixed";
							if (!isFixed) {
								var parents = this.$origin.parents();
								for (var i = 0; i < parents.length; i++) {
									isFixed = $(parents[i]).css("position") == "fixed";
									if (isFixed) break;
								}
							}
							var originWidth = this.$origin.outerWidth();
							var originHeight = this.$origin.outerHeight();
							var originTop = isFixed ? this.$origin.offset().top - M.getDocumentScrollTop() : this.$origin.offset().top;
							var originLeft = isFixed ? this.$origin.offset().left - M.getDocumentScrollLeft() : this.$origin.offset().left;
							var windowWidth = window.innerWidth;
							var windowHeight = window.innerHeight;
							var centerX = windowWidth / 2;
							var centerY = windowHeight / 2;
							var isLeft = originLeft <= centerX;
							var isRight = originLeft > centerX;
							var isTop = originTop <= centerY;
							var isBottom = originTop > centerY;
							var isCenterX = originLeft >= windowWidth * .25 && originLeft <= windowWidth * .75;
							var tapTargetWidth = this.$el.outerWidth();
							var tapTargetHeight = this.$el.outerHeight();
							var tapTargetTop = originTop + originHeight / 2 - tapTargetHeight / 2;
							var tapTargetLeft = originLeft + originWidth / 2 - tapTargetWidth / 2;
							var tapTargetPosition = isFixed ? "fixed" : "absolute";
							var tapTargetTextWidth = isCenterX ? tapTargetWidth : tapTargetWidth / 2 + originWidth;
							var tapTargetTextHeight = tapTargetHeight / 2;
							var tapTargetTextTop = isTop ? tapTargetHeight / 2 : 0;
							var tapTargetTextBottom = 0;
							var tapTargetTextLeft = isLeft && !isCenterX ? tapTargetWidth / 2 - originWidth : 0;
							var tapTargetTextRight = 0;
							var tapTargetTextPadding = originWidth;
							var tapTargetTextAlign = isBottom ? "bottom" : "top";
							var tapTargetWaveWidth = originWidth > originHeight ? originWidth * 2 : originWidth * 2;
							var tapTargetWaveHeight = tapTargetWaveWidth;
							var tapTargetWaveTop = tapTargetHeight / 2 - tapTargetWaveHeight / 2;
							var tapTargetWaveLeft = tapTargetWidth / 2 - tapTargetWaveWidth / 2;
							var tapTargetWrapperCssObj = {};
							tapTargetWrapperCssObj.top = isTop ? tapTargetTop + "px" : "";
							tapTargetWrapperCssObj.right = isRight ? windowWidth - tapTargetLeft - tapTargetWidth + "px" : "";
							tapTargetWrapperCssObj.bottom = isBottom ? windowHeight - tapTargetTop - tapTargetHeight + "px" : "";
							tapTargetWrapperCssObj.left = isLeft ? tapTargetLeft + "px" : "";
							tapTargetWrapperCssObj.position = tapTargetPosition;
							$(this.wrapper).css(tapTargetWrapperCssObj);
							$(this.contentEl).css({
								width: tapTargetTextWidth + "px",
								height: tapTargetTextHeight + "px",
								top: tapTargetTextTop + "px",
								right: tapTargetTextRight + "px",
								bottom: tapTargetTextBottom + "px",
								left: tapTargetTextLeft + "px",
								padding: tapTargetTextPadding + "px",
								verticalAlign: tapTargetTextAlign
							});
							$(this.waveEl).css({
								top: tapTargetWaveTop + "px",
								left: tapTargetWaveLeft + "px",
								width: tapTargetWaveWidth + "px",
								height: tapTargetWaveHeight + "px"
							});
						}
					},
					{
						key: "open",
						value: function open() {
							if (this.isOpen) return;
							if (typeof this.options.onOpen === "function") this.options.onOpen.call(this, this.$origin[0]);
							this.isOpen = true;
							this.wrapper.classList.add("open");
							document.body.addEventListener("click", this._handleDocumentClickBound, true);
							document.body.addEventListener("touchend", this._handleDocumentClickBound);
						}
					},
					{
						key: "close",
						value: function close() {
							if (!this.isOpen) return;
							if (typeof this.options.onClose === "function") this.options.onClose.call(this, this.$origin[0]);
							this.isOpen = false;
							this.wrapper.classList.remove("open");
							document.body.removeEventListener("click", this._handleDocumentClickBound, true);
							document.body.removeEventListener("touchend", this._handleDocumentClickBound);
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(TapTarget.__proto__ || Object.getPrototypeOf(TapTarget), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_TapTarget;
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return TapTarget;
			}(Component);
			M.TapTarget = TapTarget;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(TapTarget, "tapTarget", "M_TapTarget");
		})(cash);
		(function($) {
			"use strict";
			var _defaults = {
				classes: "",
				dropdownOptions: {}
			};
			/**
			* @class
			*
			*/
			var FormSelect = function(_Component20) {
				_inherits(FormSelect, _Component20);
				/**
				* Construct FormSelect instance
				* @constructor
				* @param {Element} el
				* @param {Object} options
				*/
				function FormSelect(el, options) {
					_classCallCheck(this, FormSelect);
					var _this68 = _possibleConstructorReturn(this, (FormSelect.__proto__ || Object.getPrototypeOf(FormSelect)).call(this, FormSelect, el, options));
					if (_this68.$el.hasClass("browser-default")) return _possibleConstructorReturn(_this68);
					_this68.el.M_FormSelect = _this68;
					/**
					* Options for the select
					* @member FormSelect#options
					*/
					_this68.options = $.extend({}, FormSelect.defaults, options);
					_this68.isMultiple = _this68.$el.prop("multiple");
					_this68.el.tabIndex = -1;
					_this68._keysSelected = {};
					_this68._valueDict = {};
					_this68._setupDropdown();
					_this68._setupEventHandlers();
					return _this68;
				}
				_createClass(FormSelect, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							this._removeEventHandlers();
							this._removeDropdown();
							this.el.M_FormSelect = void 0;
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							var _this69 = this;
							this._handleSelectChangeBound = this._handleSelectChange.bind(this);
							this._handleOptionClickBound = this._handleOptionClick.bind(this);
							this._handleInputClickBound = this._handleInputClick.bind(this);
							$(this.dropdownOptions).find("li:not(.optgroup)").each(function(el) {
								el.addEventListener("click", _this69._handleOptionClickBound);
							});
							this.el.addEventListener("change", this._handleSelectChangeBound);
							this.input.addEventListener("click", this._handleInputClickBound);
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							var _this70 = this;
							$(this.dropdownOptions).find("li:not(.optgroup)").each(function(el) {
								el.removeEventListener("click", _this70._handleOptionClickBound);
							});
							this.el.removeEventListener("change", this._handleSelectChangeBound);
							this.input.removeEventListener("click", this._handleInputClickBound);
						}
					},
					{
						key: "_handleSelectChange",
						value: function _handleSelectChange(e) {
							this._setValueToInput();
						}
					},
					{
						key: "_handleOptionClick",
						value: function _handleOptionClick(e) {
							e.preventDefault();
							var option = $(e.target).closest("li")[0];
							var key = option.id;
							if (!$(option).hasClass("disabled") && !$(option).hasClass("optgroup") && key.length) {
								var selected = true;
								if (this.isMultiple) {
									var placeholderOption = $(this.dropdownOptions).find("li.disabled.selected");
									if (placeholderOption.length) {
										placeholderOption.removeClass("selected");
										placeholderOption.find("input[type=\"checkbox\"]").prop("checked", false);
										this._toggleEntryFromArray(placeholderOption[0].id);
									}
									selected = this._toggleEntryFromArray(key);
								} else {
									$(this.dropdownOptions).find("li").removeClass("selected");
									$(option).toggleClass("selected", selected);
								}
								if ($(this._valueDict[key].el).prop("selected") !== selected) {
									$(this._valueDict[key].el).prop("selected", selected);
									this.$el.trigger("change");
								}
							}
							e.stopPropagation();
						}
					},
					{
						key: "_handleInputClick",
						value: function _handleInputClick() {
							if (this.dropdown && this.dropdown.isOpen) {
								this._setValueToInput();
								this._setSelectedStates();
							}
						}
					},
					{
						key: "_setupDropdown",
						value: function _setupDropdown() {
							var _this71 = this;
							this.wrapper = document.createElement("div");
							$(this.wrapper).addClass("select-wrapper " + this.options.classes);
							this.$el.before($(this.wrapper));
							this.wrapper.appendChild(this.el);
							if (this.el.disabled) this.wrapper.classList.add("disabled");
							this.$selectOptions = this.$el.children("option, optgroup");
							this.dropdownOptions = document.createElement("ul");
							this.dropdownOptions.id = "select-options-" + M.guid();
							$(this.dropdownOptions).addClass("dropdown-content select-dropdown " + (this.isMultiple ? "multiple-select-dropdown" : ""));
							if (this.$selectOptions.length) this.$selectOptions.each(function(el) {
								if ($(el).is("option")) {
									var optionEl = void 0;
									if (_this71.isMultiple) optionEl = _this71._appendOptionWithIcon(_this71.$el, el, "multiple");
									else optionEl = _this71._appendOptionWithIcon(_this71.$el, el);
									_this71._addOptionToValueDict(el, optionEl);
								} else if ($(el).is("optgroup")) {
									var selectOptions = $(el).children("option");
									$(_this71.dropdownOptions).append($("<li class=\"optgroup\"><span>" + el.getAttribute("label") + "</span></li>")[0]);
									selectOptions.each(function(el) {
										var optionEl = _this71._appendOptionWithIcon(_this71.$el, el, "optgroup-option");
										_this71._addOptionToValueDict(el, optionEl);
									});
								}
							});
							this.$el.after(this.dropdownOptions);
							this.input = document.createElement("input");
							$(this.input).addClass("select-dropdown dropdown-trigger");
							this.input.setAttribute("type", "text");
							this.input.setAttribute("readonly", "true");
							this.input.setAttribute("data-target", this.dropdownOptions.id);
							if (this.el.disabled) $(this.input).prop("disabled", "true");
							this.$el.before(this.input);
							this._setValueToInput();
							var dropdownIcon = $("<svg class=\"caret\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M7 10l5 5 5-5z\"/><path d=\"M0 0h24v24H0z\" fill=\"none\"/></svg>");
							this.$el.before(dropdownIcon[0]);
							if (!this.el.disabled) {
								var dropdownOptions = $.extend({}, this.options.dropdownOptions);
								dropdownOptions.onOpenEnd = function(el) {
									var selectedOption = $(_this71.dropdownOptions).find(".selected").first();
									if (selectedOption.length) {
										M.keyDown = true;
										_this71.dropdown.focusedIndex = selectedOption.index();
										_this71.dropdown._focusFocusedItem();
										M.keyDown = false;
										if (_this71.dropdown.isScrollable) {
											var scrollOffset = selectedOption[0].getBoundingClientRect().top - _this71.dropdownOptions.getBoundingClientRect().top;
											scrollOffset -= _this71.dropdownOptions.clientHeight / 2;
											_this71.dropdownOptions.scrollTop = scrollOffset;
										}
									}
								};
								if (this.isMultiple) dropdownOptions.closeOnClick = false;
								this.dropdown = M.Dropdown.init(this.input, dropdownOptions);
							}
							this._setSelectedStates();
						}
					},
					{
						key: "_addOptionToValueDict",
						value: function _addOptionToValueDict(el, optionEl) {
							var index = Object.keys(this._valueDict).length;
							var key = this.dropdownOptions.id + index;
							var obj = {};
							optionEl.id = key;
							obj.el = el;
							obj.optionEl = optionEl;
							this._valueDict[key] = obj;
						}
					},
					{
						key: "_removeDropdown",
						value: function _removeDropdown() {
							$(this.wrapper).find(".caret").remove();
							$(this.input).remove();
							$(this.dropdownOptions).remove();
							$(this.wrapper).before(this.$el);
							$(this.wrapper).remove();
						}
					},
					{
						key: "_appendOptionWithIcon",
						value: function _appendOptionWithIcon(select, option, type) {
							var disabledClass = option.disabled ? "disabled " : "";
							var optgroupClass = type === "optgroup-option" ? "optgroup-option " : "";
							var multipleCheckbox = this.isMultiple ? "<label><input type=\"checkbox\"" + disabledClass + "\"/><span>" + option.innerHTML + "</span></label>" : option.innerHTML;
							var liEl = $("<li></li>");
							var spanEl = $("<span></span>");
							spanEl.html(multipleCheckbox);
							liEl.addClass(disabledClass + " " + optgroupClass);
							liEl.append(spanEl);
							var iconUrl = option.getAttribute("data-icon");
							if (!!iconUrl) {
								var imgEl = $("<img alt=\"\" src=\"" + iconUrl + "\">");
								liEl.prepend(imgEl);
							}
							$(this.dropdownOptions).append(liEl[0]);
							return liEl[0];
						}
					},
					{
						key: "_toggleEntryFromArray",
						value: function _toggleEntryFromArray(key) {
							var notAdded = !this._keysSelected.hasOwnProperty(key);
							var $optionLi = $(this._valueDict[key].optionEl);
							if (notAdded) this._keysSelected[key] = true;
							else delete this._keysSelected[key];
							$optionLi.toggleClass("selected", notAdded);
							$optionLi.find("input[type=\"checkbox\"]").prop("checked", notAdded);
							$optionLi.prop("selected", notAdded);
							return notAdded;
						}
					},
					{
						key: "_setValueToInput",
						value: function _setValueToInput() {
							var values = [];
							this.$el.find("option").each(function(el) {
								if ($(el).prop("selected")) {
									var text = $(el).text();
									values.push(text);
								}
							});
							if (!values.length) {
								var firstDisabled = this.$el.find("option:disabled").eq(0);
								if (firstDisabled.length && firstDisabled[0].value === "") values.push(firstDisabled.text());
							}
							this.input.value = values.join(", ");
						}
					},
					{
						key: "_setSelectedStates",
						value: function _setSelectedStates() {
							this._keysSelected = {};
							for (var key in this._valueDict) {
								var option = this._valueDict[key];
								var optionIsSelected = $(option.el).prop("selected");
								$(option.optionEl).find("input[type=\"checkbox\"]").prop("checked", optionIsSelected);
								if (optionIsSelected) {
									this._activateOption($(this.dropdownOptions), $(option.optionEl));
									this._keysSelected[key] = true;
								} else $(option.optionEl).removeClass("selected");
							}
						}
					},
					{
						key: "_activateOption",
						value: function _activateOption(collection, newOption) {
							if (newOption) {
								if (!this.isMultiple) collection.find("li.selected").removeClass("selected");
								$(newOption).addClass("selected");
							}
						}
					},
					{
						key: "getSelectedValues",
						value: function getSelectedValues() {
							var selectedValues = [];
							for (var key in this._keysSelected) selectedValues.push(this._valueDict[key].el.value);
							return selectedValues;
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(FormSelect.__proto__ || Object.getPrototypeOf(FormSelect), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_FormSelect;
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return FormSelect;
			}(Component);
			M.FormSelect = FormSelect;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(FormSelect, "formSelect", "M_FormSelect");
		})(cash);
		(function($, anim) {
			"use strict";
			var _defaults = {};
			/**
			* @class
			*
			*/
			var Range = function(_Component21) {
				_inherits(Range, _Component21);
				/**
				* Construct Range instance
				* @constructor
				* @param {Element} el
				* @param {Object} options
				*/
				function Range(el, options) {
					_classCallCheck(this, Range);
					var _this72 = _possibleConstructorReturn(this, (Range.__proto__ || Object.getPrototypeOf(Range)).call(this, Range, el, options));
					_this72.el.M_Range = _this72;
					/**
					* Options for the range
					* @member Range#options
					*/
					_this72.options = $.extend({}, Range.defaults, options);
					_this72._mousedown = false;
					_this72._setupThumb();
					_this72._setupEventHandlers();
					return _this72;
				}
				_createClass(Range, [
					{
						key: "destroy",
						/**
						* Teardown component
						*/
						value: function destroy() {
							this._removeEventHandlers();
							this._removeThumb();
							this.el.M_Range = void 0;
						}
					},
					{
						key: "_setupEventHandlers",
						value: function _setupEventHandlers() {
							this._handleRangeChangeBound = this._handleRangeChange.bind(this);
							this._handleRangeMousedownTouchstartBound = this._handleRangeMousedownTouchstart.bind(this);
							this._handleRangeInputMousemoveTouchmoveBound = this._handleRangeInputMousemoveTouchmove.bind(this);
							this._handleRangeMouseupTouchendBound = this._handleRangeMouseupTouchend.bind(this);
							this._handleRangeBlurMouseoutTouchleaveBound = this._handleRangeBlurMouseoutTouchleave.bind(this);
							this.el.addEventListener("change", this._handleRangeChangeBound);
							this.el.addEventListener("mousedown", this._handleRangeMousedownTouchstartBound);
							this.el.addEventListener("touchstart", this._handleRangeMousedownTouchstartBound);
							this.el.addEventListener("input", this._handleRangeInputMousemoveTouchmoveBound);
							this.el.addEventListener("mousemove", this._handleRangeInputMousemoveTouchmoveBound);
							this.el.addEventListener("touchmove", this._handleRangeInputMousemoveTouchmoveBound);
							this.el.addEventListener("mouseup", this._handleRangeMouseupTouchendBound);
							this.el.addEventListener("touchend", this._handleRangeMouseupTouchendBound);
							this.el.addEventListener("blur", this._handleRangeBlurMouseoutTouchleaveBound);
							this.el.addEventListener("mouseout", this._handleRangeBlurMouseoutTouchleaveBound);
							this.el.addEventListener("touchleave", this._handleRangeBlurMouseoutTouchleaveBound);
						}
					},
					{
						key: "_removeEventHandlers",
						value: function _removeEventHandlers() {
							this.el.removeEventListener("change", this._handleRangeChangeBound);
							this.el.removeEventListener("mousedown", this._handleRangeMousedownTouchstartBound);
							this.el.removeEventListener("touchstart", this._handleRangeMousedownTouchstartBound);
							this.el.removeEventListener("input", this._handleRangeInputMousemoveTouchmoveBound);
							this.el.removeEventListener("mousemove", this._handleRangeInputMousemoveTouchmoveBound);
							this.el.removeEventListener("touchmove", this._handleRangeInputMousemoveTouchmoveBound);
							this.el.removeEventListener("mouseup", this._handleRangeMouseupTouchendBound);
							this.el.removeEventListener("touchend", this._handleRangeMouseupTouchendBound);
							this.el.removeEventListener("blur", this._handleRangeBlurMouseoutTouchleaveBound);
							this.el.removeEventListener("mouseout", this._handleRangeBlurMouseoutTouchleaveBound);
							this.el.removeEventListener("touchleave", this._handleRangeBlurMouseoutTouchleaveBound);
						}
					},
					{
						key: "_handleRangeChange",
						value: function _handleRangeChange() {
							$(this.value).html(this.$el.val());
							if (!$(this.thumb).hasClass("active")) this._showRangeBubble();
							var offsetLeft = this._calcRangeOffset();
							$(this.thumb).addClass("active").css("left", offsetLeft + "px");
						}
					},
					{
						key: "_handleRangeMousedownTouchstart",
						value: function _handleRangeMousedownTouchstart(e) {
							$(this.value).html(this.$el.val());
							this._mousedown = true;
							this.$el.addClass("active");
							if (!$(this.thumb).hasClass("active")) this._showRangeBubble();
							if (e.type !== "input") {
								var offsetLeft = this._calcRangeOffset();
								$(this.thumb).addClass("active").css("left", offsetLeft + "px");
							}
						}
					},
					{
						key: "_handleRangeInputMousemoveTouchmove",
						value: function _handleRangeInputMousemoveTouchmove() {
							if (this._mousedown) {
								if (!$(this.thumb).hasClass("active")) this._showRangeBubble();
								var offsetLeft = this._calcRangeOffset();
								$(this.thumb).addClass("active").css("left", offsetLeft + "px");
								$(this.value).html(this.$el.val());
							}
						}
					},
					{
						key: "_handleRangeMouseupTouchend",
						value: function _handleRangeMouseupTouchend() {
							this._mousedown = false;
							this.$el.removeClass("active");
						}
					},
					{
						key: "_handleRangeBlurMouseoutTouchleave",
						value: function _handleRangeBlurMouseoutTouchleave() {
							if (!this._mousedown) {
								var marginLeft = 7 + parseInt(this.$el.css("padding-left")) + "px";
								if ($(this.thumb).hasClass("active")) {
									anim.remove(this.thumb);
									anim({
										targets: this.thumb,
										height: 0,
										width: 0,
										top: 10,
										easing: "easeOutQuad",
										marginLeft,
										duration: 100
									});
								}
								$(this.thumb).removeClass("active");
							}
						}
					},
					{
						key: "_setupThumb",
						value: function _setupThumb() {
							this.thumb = document.createElement("span");
							this.value = document.createElement("span");
							$(this.thumb).addClass("thumb");
							$(this.value).addClass("value");
							$(this.thumb).append(this.value);
							this.$el.after(this.thumb);
						}
					},
					{
						key: "_removeThumb",
						value: function _removeThumb() {
							$(this.thumb).remove();
						}
					},
					{
						key: "_showRangeBubble",
						value: function _showRangeBubble() {
							var marginLeft = -7 + parseInt($(this.thumb).parent().css("padding-left")) + "px";
							anim.remove(this.thumb);
							anim({
								targets: this.thumb,
								height: 30,
								width: 30,
								top: -30,
								marginLeft,
								duration: 300,
								easing: "easeOutQuint"
							});
						}
					},
					{
						key: "_calcRangeOffset",
						value: function _calcRangeOffset() {
							var width = this.$el.width() - 15;
							var max = parseFloat(this.$el.attr("max")) || 100;
							var min = parseFloat(this.$el.attr("min")) || 0;
							return (parseFloat(this.$el.val()) - min) / (max - min) * width;
						}
					}
				], [
					{
						key: "init",
						value: function init(els, options) {
							return _get(Range.__proto__ || Object.getPrototypeOf(Range), "init", this).call(this, this, els, options);
						}
					},
					{
						key: "getInstance",
						value: function getInstance(el) {
							return (!!el.jquery ? el[0] : el).M_Range;
						}
					},
					{
						key: "defaults",
						get: function() {
							return _defaults;
						}
					}
				]);
				return Range;
			}(Component);
			M.Range = Range;
			if (M.jQueryLoaded) M.initializeJqueryWrapper(Range, "range", "M_Range");
			Range.init($("input[type=range]"));
		})(cash, M.anime);
	})))());
	var texts = {
		en: {
			loading: "Loading the tree",
			building: "Building the tree",
			failed: "The tree could not be loaded.",
			search: "Search",
			searchPlaceholder: "Search a species or group",
			noResults: "Nothing found",
			home: "To the root",
			barTree: "Tree data",
			barNames: "Names",
			barBuild: "Building",
			consentTitle: "Cookies",
			consentText: "This site would like to show Wikipedia articles next to the tree (Wikipedia then receives your IP address) and use Google Analytics to see how the tree is used (cookies, usage data to Google).",
			consentMore: "More",
			consentDecline: "Decline",
			consentAccept: "Accept",
			consentLink: "Cookies",
			consentWiki: "Only Wikipedia",
			wikiBlocked: "The article is loaded from Wikipedia (Wikimedia Foundation, USA), which then receives your IP address.",
			wikiShow: "Show Wikipedia articles"
		},
		de: {
			loading: "Lade den Baum",
			building: "Baue den Baum auf",
			failed: "Der Baum konnte nicht geladen werden.",
			search: "Suchen",
			searchPlaceholder: "Art oder Gruppe suchen",
			noResults: "Nichts gefunden",
			home: "Zur Wurzel",
			barTree: "Baumdaten",
			barNames: "Namen",
			barBuild: "Aufbau",
			consentTitle: "Cookies",
			consentText: "Diese Seite möchte neben dem Baum Wikipedia-Artikel anzeigen (dabei erhält Wikipedia Ihre IP-Adresse) und mit Google Analytics sehen, wie der Baum genutzt wird (Cookies, Nutzungsdaten an Google).",
			consentMore: "Mehr",
			consentDecline: "Ablehnen",
			consentAccept: "Akzeptieren",
			consentLink: "Cookies",
			consentWiki: "Nur Wikipedia",
			wikiBlocked: "Der Artikel wird von Wikipedia geladen (Wikimedia Foundation, USA); dabei erhält Wikipedia Ihre IP-Adresse.",
			wikiShow: "Wikipedia-Artikel anzeigen"
		},
		es: {
			loading: "Cargando el árbol",
			building: "Construyendo el árbol",
			failed: "No se pudo cargar el árbol.",
			search: "Buscar",
			searchPlaceholder: "Buscar una especie o un grupo",
			noResults: "Sin resultados",
			home: "A la raíz",
			barTree: "Datos del árbol",
			barNames: "Nombres",
			barBuild: "Construcción",
			consentTitle: "Cookies",
			consentText: "Este sitio quiere mostrar artículos de Wikipedia junto al árbol (Wikipedia recibe entonces su dirección IP) y usar Google Analytics para ver cómo se usa el árbol (cookies, datos de uso a Google).",
			consentMore: "Más",
			consentDecline: "Rechazar",
			consentAccept: "Aceptar",
			consentLink: "Cookies",
			consentWiki: "Solo Wikipedia",
			wikiBlocked: "El artículo se carga desde Wikipedia (Wikimedia Foundation, EE. UU.), que recibe así su dirección IP.",
			wikiShow: "Mostrar artículos de Wikipedia"
		},
		nl: {
			loading: "De boom wordt geladen",
			building: "De boom wordt opgebouwd",
			failed: "De boom kon niet worden geladen.",
			search: "Zoeken",
			searchPlaceholder: "Zoek een soort of groep",
			noResults: "Niets gevonden",
			home: "Naar de wortel",
			barTree: "Boomgegevens",
			barNames: "Namen",
			barBuild: "Opbouw",
			consentTitle: "Cookies",
			consentText: "Deze site wil naast de boom Wikipedia-artikelen tonen (Wikipedia ontvangt dan uw IP-adres) en met Google Analytics zien hoe de boom wordt gebruikt (cookies, gebruiksgegevens naar Google).",
			consentMore: "Meer",
			consentDecline: "Weigeren",
			consentAccept: "Accepteren",
			consentLink: "Cookies",
			consentWiki: "Alleen Wikipedia",
			wikiBlocked: "Het artikel wordt van Wikipedia geladen (Wikimedia Foundation, VS), die daarbij uw IP-adres ontvangt.",
			wikiShow: "Wikipedia-artikelen tonen"
		},
		ro: {
			loading: "Se încarcă arborele",
			building: "Se construiește arborele",
			failed: "Arborele nu a putut fi încărcat.",
			search: "Caută",
			searchPlaceholder: "Caută o specie sau un grup",
			noResults: "Niciun rezultat",
			home: "La rădăcină",
			barTree: "Datele arborelui",
			barNames: "Nume",
			barBuild: "Construire",
			consentTitle: "Cookie-uri",
			consentText: "Acest site ar dori să afișeze articole Wikipedia lângă arbore (Wikipedia primește atunci adresa dvs. IP) și să folosească Google Analytics pentru a vedea cum este folosit arborele (cookie-uri, date de utilizare către Google).",
			consentMore: "Mai mult",
			consentDecline: "Refuz",
			consentAccept: "Accept",
			consentLink: "Cookie-uri",
			consentWiki: "Doar Wikipedia",
			wikiBlocked: "Articolul este încărcat de pe Wikipedia (Wikimedia Foundation, SUA), care primește astfel adresa dvs. IP.",
			wikiShow: "Afișează articolele Wikipedia"
		},
		ru: {
			loading: "Загрузка дерева",
			building: "Построение дерева",
			failed: "Не удалось загрузить дерево.",
			search: "Поиск",
			searchPlaceholder: "Найти вид или группу",
			noResults: "Ничего не найдено",
			home: "К корню",
			barTree: "Данные дерева",
			barNames: "Названия",
			barBuild: "Построение",
			consentTitle: "Файлы cookie",
			consentText: "Этот сайт хотел бы показывать статьи Википедии рядом с деревом (Википедия при этом получает ваш IP-адрес) и использовать Google Analytics, чтобы видеть, как используется дерево (файлы cookie, данные об использовании в Google).",
			consentMore: "Подробнее",
			consentDecline: "Отклонить",
			consentAccept: "Принять",
			consentLink: "Cookie",
			consentWiki: "Только Википедия",
			wikiBlocked: "Статья загружается с Википедии (Wikimedia Foundation, США), которая при этом получает ваш IP-адрес.",
			wikiShow: "Показывать статьи Википедии"
		},
		zh: {
			loading: "正在加载生命之树",
			building: "正在构建生命之树",
			failed: "无法加载这棵树。",
			search: "搜索",
			searchPlaceholder: "搜索物种或类群",
			noResults: "没有找到",
			home: "回到根部",
			barTree: "树数据",
			barNames: "名称",
			barBuild: "构建",
			consentTitle: "Cookie",
			consentText: "本网站希望在树旁显示维基百科文章（维基百科会因此获得您的 IP 地址），并使用 Google Analytics 了解这棵树的使用情况（Cookie，向 Google 发送使用数据）。",
			consentMore: "详情",
			consentDecline: "拒绝",
			consentAccept: "接受",
			consentLink: "Cookie",
			consentWiki: "仅维基百科",
			wikiBlocked: "文章从维基百科（维基媒体基金会，美国）加载，维基百科会因此获得您的 IP 地址。",
			wikiShow: "显示维基百科文章"
		},
		fa: {
			loading: "در حال بارگذاری درخت",
			building: "در حال ساختن درخت",
			failed: "درخت بارگذاری نشد.",
			search: "جستجو",
			searchPlaceholder: "جستجوی گونه یا گروه",
			noResults: "چیزی یافت نشد",
			home: "به ریشه",
			barTree: "داده‌های درخت",
			barNames: "نام‌ها",
			barBuild: "ساختن",
			consentTitle: "کوکی‌ها",
			consentText: "این سایت می‌خواهد مقاله‌های ویکی‌پدیا را کنار درخت نشان دهد (ویکی‌پدیا در این صورت نشانی IP شما را دریافت می‌کند) و از Google Analytics استفاده کند تا ببیند درخت چگونه استفاده می‌شود (کوکی‌ها، ارسال داده‌های استفاده به Google).",
			consentMore: "بیشتر",
			consentDecline: "رد کردن",
			consentAccept: "پذیرفتن",
			consentLink: "کوکی‌ها",
			consentWiki: "فقط ویکی‌پدیا",
			wikiBlocked: "مقاله از ویکی‌پدیا (بنیاد ویکی‌مدیا، آمریکا) بارگذاری می‌شود که در این صورت نشانی IP شما را دریافت می‌کند.",
			wikiShow: "نمایش مقاله‌های ویکی‌پدیا"
		}
	};
	var strings = (lang) => texts[lang] || texts.en;
	// src/components/navigation/navigation.html.ts
	var langsmeta = [
		{
			id: "de",
			text: "Deutsch"
		},
		{
			id: "en",
			text: "English"
		},
		{
			id: "es",
			text: "Español"
		},
		{
			id: "hr",
			text: "Hrvatski"
		},
		{
			id: "sci",
			text: "Latīna"
		},
		{
			id: "nl",
			text: "Nederlands"
		},
		{
			id: "ro",
			text: "Română"
		},
		{
			id: "ru",
			text: "Русский"
		},
		{
			id: "uk",
			text: "Українська"
		},
		{
			id: "he",
			text: "עברית"
		},
		{
			id: "fa",
			text: "فارسی"
		},
		{
			id: "ar",
			text: "العربية"
		},
		{
			id: "zh",
			text: "中文"
		},
		{
			id: "ja",
			text: "日本語"
		},
		{
			id: "ko",
			text: "한국어"
		}
	];
	var htmllang = `<a id='btn_lang' class='dropdown-button btn btn-small waves-effect' data-target='dropdown_lang'>
        <i class="material-icons">translate</i>
    </a>
    <ul id='dropdown_lang' class='dropdown-content'></ul>`;
	var viewsmeta = [
		{
			id: "disk",
			text: "Disk",
			icon: "panorama_fish_eye"
		},
		{
			id: "ball",
			text: "Ball",
			icon: "blur_circular"
		},
		{
			id: "rect",
			text: "Rectangle",
			icon: "crop_landscape"
		}
	];
	var html$1 = `<div class="slides-header">
        <div class="header">
            <span>
                <a href="/">
                    <img id="logo" src="img/avatar-light.png">
                </a>
                <!--
                <button id="btnroot" class="btn btn-small waves-effect waves-orange pn">🌍️</button>                
                
                <button id="btnprev" class="btn btn-small waves-effect waves-orange pn"><i class="material-icons btn-icon-prevnext">keyboard_arrow_left</i></button>
                <button id="btnnext" class="btn btn-small waves-effect waves-orange pn"><i class="material-icons btn-icon-prevnext">keyboard_arrow_right</i></button>
                
                <input id="query" type="text" class="browser-default">
                --> 
                <span id='breadcrumb'></span>
                <span id='breadcrumb2'></span>
            </span>
            <span class="configline">
                <!--
                <p style="margin:0.35em 2em 0 0;">
                    <input type="checkbox" id="test5" />
                    <label class="left" for="test5">Fast and ugly</label>
                </p>
                --> 
                
                <a id='btn_home' class='btn btn-small waves-effect' style='display:none'>
        <i class="material-icons">home</i>
    </a>
                <a id='btn_search' class='btn btn-small waves-effect' style='display:none'>
        <i class="material-icons">search</i>
    </a>
                <a id='btn_view' class='dropdown-button btn btn-small waves-effect' data-target='dropdown_view' style='display:none'>
        <i class="material-icons">panorama_fish_eye</i>
    </a>
    <ul id='dropdown_view' class='dropdown-content'></ul>
                ${htmllang}
                <a id='btn_theme' class='dropdown-button btn btn-small waves-effect' data-target='dropdown_theme'>        
        <i class="material-icons btn-icon-darklightswitch">chrome_reader_mode</i>
    </a>
    <ul id='dropdown_theme' class='dropdown-content'>
        <li><a data-theme='light'>Light</a></li>
        <li><a data-theme='dark'>Dark</a></li>
    </ul>                
                <!--
                <a id="fullscreen" class='btn btn-small waves-effect'>        
        <i class="material-icons">fullscreen</i>
    </a>
                <a class='btn btn-small waves-effect a-dec disabled'>
        A<sup>-</sup>
    </a>
                <a class='btn btn-small waves-effect disabled'>        
        A<sup>+</sup>                
    </a>                
                ${htmlnav}-->
            </span>
        </div>
        <div class="content">          
            <a href="https://twitter.com/intent/retweet?tweet_id=1033364887844610048">
                <img class="patron" src="img/twitter-01.png"></img>
            </a>
            <a href="https://www.facebook.com/sharer/sharer.php?u=https%3A//www.facebook.com/photo.php?fbid=10216282328108017">
                <img class="patron" src="img/facebook.png"></img>
            </a>
            <a href="https://www.patreon.com/user?u=11112015">
                <img class="patron" src="img/patreon.png"></img>
            </a>  
            <a href="https://github.com/glouwa/d3-hypertree">
                <img class="patron" src="img/github.png"></img>
            </a>  
        </div>
    </div>`;
	function NavigationHTML(args) {
		var ui = HTML.parse(html$1)();
		args.parent.appendChild(ui);
		const s = strings(language(args.languages || ["en"]));
		const btnHome = ui.querySelector("#btn_home");
		if (args.onHome) {
			btnHome.style.display = "";
			btnHome.title = s.home;
			btnHome.setAttribute("aria-label", s.home);
			btnHome.onclick = () => args.onHome();
		}
		const btnSearch = ui.querySelector("#btn_search");
		if (args.onSearch) {
			btnSearch.style.display = "";
			btnSearch.title = s.search;
			btnSearch.setAttribute("aria-label", s.search);
			btnSearch.setAttribute("data-toggles-search", "");
			btnSearch.onclick = () => args.onSearch();
		}
		const btnView = ui.querySelector("#btn_view");
		if (args.onViewChange) {
			let current = args.view || "disk";
			const show = () => {
				const v = viewsmeta.find((v) => v.id === current) || viewsmeta[0];
				btnView.title = v.text;
				btnView.setAttribute("aria-label", v.text);
				btnView.querySelector("i").textContent = v.icon;
			};
			btnView.style.display = "";
			show();
			selectAll("#dropdown_view").selectAll("li").data(viewsmeta).enter().append("li").append("a").attr("data-view", (d) => d.id).on("click", (e, d) => {
				current = d.id;
				show();
				args.onViewChange(d.id);
			}).html((d) => `<i class="material-icons">${d.icon}</i>${d.text}`);
		}
		ui.updateLangs = (langs) => {
			const newlangset = langsmeta.filter((lm) => langs.includes(lm.id));
			selectAll("#dropdown_lang").selectAll("li").data(newlangset).enter().append("li").append("a").on("click", (e, d) => args.onLangChange(d.id, d.text)).html((d) => d.text);
			selectAll("#btn_lang").classed("disabled", newlangset.length === 0);
		};
		for (const a of ui.querySelectorAll("#dropdown_theme a[data-theme]")) a.onclick = () => chooseTheme(a.dataset.theme);
		ui.content = ui.querySelector(".content");
		ui.breadcrumb = ui.querySelector("#breadcrumb");
		ui.breadcrumb2 = ui.querySelector("#breadcrumb2");
		import_materialize.Sidenav.init(document.querySelector("#navlink"), { menuWidth: 400 });
		import_materialize.Collapsible.init(document.querySelector(".collapsible"));
		import_materialize.FormSelect.init(document.querySelector(".side-nav select"));
		const dropdown = {
			inDuration: 300,
			outDuration: 225,
			constrainWidth: false,
			hover: false,
			gutter: 0,
			coverTrigger: false,
			alignment: "left",
			stopPropagation: false
		};
		if (args.onViewChange) import_materialize.Dropdown.init(document.querySelector("#btn_view"), dropdown);
		import_materialize.Dropdown.init(document.querySelector("#btn_lang"), dropdown);
		import_materialize.Dropdown.init(document.querySelector("#btn_theme"), dropdown);
		return ui;
	}
	// src/components/navigation/navigation2.ts
	var Navigation2 = class {
		constructor(view, model) {
			this.updateLang = (langId, lang) => {
				this.model.currentlang = langId;
				document.body.lang = this.model.currentlang;
				chooseLanguage(langId);
				this.model.onLangChange(this.model.currentlang);
			};
			this.view = view;
			this.model = model;
			this.view.ui = NavigationHTML({
				parent: this.view.parent,
				onNextClick: {},
				onPrevClick: {},
				onLangChange: this.updateLang,
				onQuery: {},
				view: this.model.view,
				onViewChange: this.model.onViewChange,
				onHome: this.model.onHome,
				onSearch: this.model.onSearch,
				languages: this.model.languages
			});
			this.view.ui.updateLangs(this.model.languages);
			if (this.model.path) this.updateBreadcrumbView(this.model.path);
			model.content(this.view.ui.content);
			applyTheme();
			updateLinks();
		}
		updateBreadcrumbView(path) {
			this.view.ui.breadcrumb.innerHTML = "";
			select(this.view.ui.breadcrumb).selectAll("a").data(path.slice(1)).enter().append("a").classed("breadcrumb", true).attr("href", (d) => withChoices(d.href)).attr("target", (d) => d.target).text((d) => d.label.split("-").join(" "));
		}
	};
	// node_modules/split.js/dist/split.es.js
	var global$1 = typeof window !== "undefined" ? window : null;
	var ssr = global$1 === null;
	var document$1 = !ssr ? global$1.document : void 0;
	var addEventListener = "addEventListener";
	var removeEventListener = "removeEventListener";
	var getBoundingClientRect = "getBoundingClientRect";
	var gutterStartDragging = "_a";
	var aGutterSize = "_b";
	var bGutterSize = "_c";
	var HORIZONTAL = "horizontal";
	var NOOP = function() {
		return false;
	};
	var calc = ssr ? "calc" : [
		"",
		"-webkit-",
		"-moz-",
		"-o-"
	].filter(function(prefix) {
		var el = document$1.createElement("div");
		el.style.cssText = "width:" + prefix + "calc(9px)";
		return !!el.style.length;
	}).shift() + "calc";
	var isString = function(v) {
		return typeof v === "string" || v instanceof String;
	};
	var elementOrSelector = function(el) {
		if (isString(el)) {
			var ele = document$1.querySelector(el);
			if (!ele) throw new Error("Selector " + el + " did not match a DOM element");
			return ele;
		}
		return el;
	};
	var getOption = function(options, propName, def) {
		var value = options[propName];
		if (value !== void 0) return value;
		return def;
	};
	var getGutterSize = function(gutterSize, isFirst, isLast, gutterAlign) {
		if (isFirst) {
			if (gutterAlign === "end") return 0;
			if (gutterAlign === "center") return gutterSize / 2;
		} else if (isLast) {
			if (gutterAlign === "start") return 0;
			if (gutterAlign === "center") return gutterSize / 2;
		}
		return gutterSize;
	};
	var defaultGutterFn = function(i, gutterDirection) {
		var gut = document$1.createElement("div");
		gut.className = "gutter gutter-" + gutterDirection;
		return gut;
	};
	var defaultElementStyleFn = function(dim, size, gutSize) {
		var style = {};
		if (!isString(size)) style[dim] = calc + "(" + size + "% - " + gutSize + "px)";
		else style[dim] = size;
		return style;
	};
	var defaultGutterStyleFn = function(dim, gutSize) {
		var obj = {};
		return obj[dim] = gutSize + "px", obj;
	};
	var Split = function(idsOption, options) {
		if (options === void 0) options = {};
		if (ssr) return {};
		var ids = idsOption;
		var dimension;
		var clientAxis;
		var position;
		var positionEnd;
		var clientSize;
		var elements;
		if (Array.from) ids = Array.from(ids);
		var parent = elementOrSelector(ids[0]).parentNode;
		var parentStyle = getComputedStyle ? getComputedStyle(parent) : null;
		var parentFlexDirection = parentStyle ? parentStyle.flexDirection : null;
		var sizes = getOption(options, "sizes") || ids.map(function() {
			return 100 / ids.length;
		});
		var minSize = getOption(options, "minSize", 100);
		var minSizes = Array.isArray(minSize) ? minSize : ids.map(function() {
			return minSize;
		});
		var maxSize = getOption(options, "maxSize", Infinity);
		var maxSizes = Array.isArray(maxSize) ? maxSize : ids.map(function() {
			return maxSize;
		});
		var expandToMin = getOption(options, "expandToMin", false);
		var gutterSize = getOption(options, "gutterSize", 10);
		var gutterAlign = getOption(options, "gutterAlign", "center");
		var snapOffset = getOption(options, "snapOffset", 30);
		var snapOffsets = Array.isArray(snapOffset) ? snapOffset : ids.map(function() {
			return snapOffset;
		});
		var dragInterval = getOption(options, "dragInterval", 1);
		var direction = getOption(options, "direction", HORIZONTAL);
		var cursor = getOption(options, "cursor", direction === HORIZONTAL ? "col-resize" : "row-resize");
		var gutter = getOption(options, "gutter", defaultGutterFn);
		var elementStyle = getOption(options, "elementStyle", defaultElementStyleFn);
		var gutterStyle = getOption(options, "gutterStyle", defaultGutterStyleFn);
		if (direction === HORIZONTAL) {
			dimension = "width";
			clientAxis = "clientX";
			position = "left";
			positionEnd = "right";
			clientSize = "clientWidth";
		} else if (direction === "vertical") {
			dimension = "height";
			clientAxis = "clientY";
			position = "top";
			positionEnd = "bottom";
			clientSize = "clientHeight";
		}
		function setElementSize(el, size, gutSize, i) {
			var style = elementStyle(dimension, size, gutSize, i);
			Object.keys(style).forEach(function(prop) {
				el.style[prop] = style[prop];
			});
		}
		function setGutterSize(gutterElement, gutSize, i) {
			var style = gutterStyle(dimension, gutSize, i);
			Object.keys(style).forEach(function(prop) {
				gutterElement.style[prop] = style[prop];
			});
		}
		function getSizes() {
			return elements.map(function(element) {
				return element.size;
			});
		}
		function getMousePosition(e) {
			if ("touches" in e) return e.touches[0][clientAxis];
			return e[clientAxis];
		}
		function adjust(offset) {
			var a = elements[this.a];
			var b = elements[this.b];
			var percentage = a.size + b.size;
			a.size = offset / this.size * percentage;
			b.size = percentage - offset / this.size * percentage;
			setElementSize(a.element, a.size, this[aGutterSize], a.i);
			setElementSize(b.element, b.size, this[bGutterSize], b.i);
		}
		function drag(e) {
			var offset;
			var a = elements[this.a];
			var b = elements[this.b];
			if (!this.dragging) return;
			offset = getMousePosition(e) - this.start + (this[aGutterSize] - this.dragOffset);
			if (dragInterval > 1) offset = Math.round(offset / dragInterval) * dragInterval;
			if (offset <= a.minSize + a.snapOffset + this[aGutterSize]) offset = a.minSize + this[aGutterSize];
			else if (offset >= this.size - (b.minSize + b.snapOffset + this[bGutterSize])) offset = this.size - (b.minSize + this[bGutterSize]);
			if (offset >= a.maxSize - a.snapOffset + this[aGutterSize]) offset = a.maxSize + this[aGutterSize];
			else if (offset <= this.size - (b.maxSize - b.snapOffset + this[bGutterSize])) offset = this.size - (b.maxSize + this[bGutterSize]);
			adjust.call(this, offset);
			getOption(options, "onDrag", NOOP)(getSizes());
		}
		function calculateSizes() {
			var a = elements[this.a].element;
			var b = elements[this.b].element;
			var aBounds = a[getBoundingClientRect]();
			var bBounds = b[getBoundingClientRect]();
			this.size = aBounds[dimension] + bBounds[dimension] + this[aGutterSize] + this[bGutterSize];
			this.start = aBounds[position];
			this.end = aBounds[positionEnd];
		}
		function innerSize(element) {
			if (!getComputedStyle) return null;
			var computedStyle = getComputedStyle(element);
			if (!computedStyle) return null;
			var size = element[clientSize];
			if (size === 0) return null;
			if (direction === HORIZONTAL) size -= parseFloat(computedStyle.paddingLeft) + parseFloat(computedStyle.paddingRight);
			else size -= parseFloat(computedStyle.paddingTop) + parseFloat(computedStyle.paddingBottom);
			return size;
		}
		function trimToMin(sizesToTrim) {
			var parentSize = innerSize(parent);
			if (parentSize === null) return sizesToTrim;
			if (minSizes.reduce(function(a, b) {
				return a + b;
			}, 0) > parentSize) return sizesToTrim;
			var excessPixels = 0;
			var toSpare = [];
			var pixelSizes = sizesToTrim.map(function(size, i) {
				var pixelSize = parentSize * size / 100;
				var elementGutterSize = getGutterSize(gutterSize, i === 0, i === sizesToTrim.length - 1, gutterAlign);
				var elementMinSize = minSizes[i] + elementGutterSize;
				if (pixelSize < elementMinSize) {
					excessPixels += elementMinSize - pixelSize;
					toSpare.push(0);
					return elementMinSize;
				}
				toSpare.push(pixelSize - elementMinSize);
				return pixelSize;
			});
			if (excessPixels === 0) return sizesToTrim;
			return pixelSizes.map(function(pixelSize, i) {
				var newPixelSize = pixelSize;
				if (excessPixels > 0 && toSpare[i] - excessPixels > 0) {
					var takenPixels = Math.min(excessPixels, toSpare[i] - excessPixels);
					excessPixels -= takenPixels;
					newPixelSize = pixelSize - takenPixels;
				}
				return newPixelSize / parentSize * 100;
			});
		}
		function stopDragging() {
			var self = this;
			var a = elements[self.a].element;
			var b = elements[self.b].element;
			if (self.dragging) getOption(options, "onDragEnd", NOOP)(getSizes());
			self.dragging = false;
			global$1[removeEventListener]("mouseup", self.stop);
			global$1[removeEventListener]("touchend", self.stop);
			global$1[removeEventListener]("touchcancel", self.stop);
			global$1[removeEventListener]("mousemove", self.move);
			global$1[removeEventListener]("touchmove", self.move);
			self.stop = null;
			self.move = null;
			a[removeEventListener]("selectstart", NOOP);
			a[removeEventListener]("dragstart", NOOP);
			b[removeEventListener]("selectstart", NOOP);
			b[removeEventListener]("dragstart", NOOP);
			a.style.userSelect = "";
			a.style.webkitUserSelect = "";
			a.style.MozUserSelect = "";
			a.style.pointerEvents = "";
			b.style.userSelect = "";
			b.style.webkitUserSelect = "";
			b.style.MozUserSelect = "";
			b.style.pointerEvents = "";
			self.gutter.style.cursor = "";
			self.parent.style.cursor = "";
			document$1.body.style.cursor = "";
		}
		function startDragging(e) {
			if ("button" in e && e.button !== 0) return;
			var self = this;
			var a = elements[self.a].element;
			var b = elements[self.b].element;
			if (!self.dragging) getOption(options, "onDragStart", NOOP)(getSizes());
			e.preventDefault();
			self.dragging = true;
			self.move = drag.bind(self);
			self.stop = stopDragging.bind(self);
			global$1[addEventListener]("mouseup", self.stop);
			global$1[addEventListener]("touchend", self.stop);
			global$1[addEventListener]("touchcancel", self.stop);
			global$1[addEventListener]("mousemove", self.move);
			global$1[addEventListener]("touchmove", self.move);
			a[addEventListener]("selectstart", NOOP);
			a[addEventListener]("dragstart", NOOP);
			b[addEventListener]("selectstart", NOOP);
			b[addEventListener]("dragstart", NOOP);
			a.style.userSelect = "none";
			a.style.webkitUserSelect = "none";
			a.style.MozUserSelect = "none";
			a.style.pointerEvents = "none";
			b.style.userSelect = "none";
			b.style.webkitUserSelect = "none";
			b.style.MozUserSelect = "none";
			b.style.pointerEvents = "none";
			self.gutter.style.cursor = cursor;
			self.parent.style.cursor = cursor;
			document$1.body.style.cursor = cursor;
			calculateSizes.call(self);
			self.dragOffset = getMousePosition(e) - self.end;
		}
		sizes = trimToMin(sizes);
		var pairs = [];
		elements = ids.map(function(id, i) {
			var element = {
				element: elementOrSelector(id),
				size: sizes[i],
				minSize: minSizes[i],
				maxSize: maxSizes[i],
				snapOffset: snapOffsets[i],
				i
			};
			var pair;
			if (i > 0) {
				pair = {
					a: i - 1,
					b: i,
					dragging: false,
					direction,
					parent
				};
				pair[aGutterSize] = getGutterSize(gutterSize, i - 1 === 0, false, gutterAlign);
				pair[bGutterSize] = getGutterSize(gutterSize, false, i === ids.length - 1, gutterAlign);
				if (parentFlexDirection === "row-reverse" || parentFlexDirection === "column-reverse") {
					var temp = pair.a;
					pair.a = pair.b;
					pair.b = temp;
				}
			}
			if (i > 0) {
				var gutterElement = gutter(i, direction, element.element);
				setGutterSize(gutterElement, gutterSize, i);
				pair[gutterStartDragging] = startDragging.bind(pair);
				gutterElement[addEventListener]("mousedown", pair[gutterStartDragging]);
				gutterElement[addEventListener]("touchstart", pair[gutterStartDragging]);
				parent.insertBefore(gutterElement, element.element);
				pair.gutter = gutterElement;
			}
			setElementSize(element.element, element.size, getGutterSize(gutterSize, i === 0, i === ids.length - 1, gutterAlign), i);
			if (i > 0) pairs.push(pair);
			return element;
		});
		function adjustToMin(element) {
			var isLast = element.i === pairs.length;
			var pair = isLast ? pairs[element.i - 1] : pairs[element.i];
			calculateSizes.call(pair);
			var size = isLast ? pair.size - element.minSize - pair[bGutterSize] : element.minSize + pair[aGutterSize];
			adjust.call(pair, size);
		}
		elements.forEach(function(element) {
			var computedSize = element.element[getBoundingClientRect]()[dimension];
			if (computedSize < element.minSize) {
				if (expandToMin) adjustToMin(element);
				else element.minSize = computedSize;
			}
		});
		function setSizes(newSizes) {
			var trimmed = trimToMin(newSizes);
			trimmed.forEach(function(newSize, i) {
				if (i > 0) {
					var pair = pairs[i - 1];
					var a = elements[pair.a];
					var b = elements[pair.b];
					a.size = trimmed[i - 1];
					b.size = newSize;
					setElementSize(a.element, a.size, pair[aGutterSize], a.i);
					setElementSize(b.element, b.size, pair[bGutterSize], b.i);
				}
			});
		}
		function destroy(preserveStyles, preserveGutter) {
			pairs.forEach(function(pair) {
				if (preserveGutter !== true) pair.parent.removeChild(pair.gutter);
				else {
					pair.gutter[removeEventListener]("mousedown", pair[gutterStartDragging]);
					pair.gutter[removeEventListener]("touchstart", pair[gutterStartDragging]);
				}
				if (preserveStyles !== true) {
					var style = elementStyle(dimension, pair.a.size, pair[aGutterSize]);
					Object.keys(style).forEach(function(prop) {
						elements[pair.a].element.style[prop] = "";
						elements[pair.b].element.style[prop] = "";
					});
				}
			});
		}
		return {
			setSizes,
			getSizes,
			collapse: function collapse(i) {
				adjustToMin(elements[i]);
			},
			destroy,
			parent,
			pairs
		};
	};
	// src/components/splitter/splitter.ts
	var Splitter = class {
		constructor(args) {
			this.args = args;
			this.ui = SplitterHTML({ parent: args.parent });
			const vertical = args.direction === "vertical";
			this.ui.classList.toggle("vertical", vertical);
			const gutterSize = vertical ? 14 : 74;
			const direction = vertical ? "vertical" : "horizontal";
			const chosen = split(direction);
			this.splitterJs = Split([this.ui.left, this.ui.right], {
				sizes: chosen !== void 0 ? [chosen, 100 - chosen] : vertical ? this.squareSizes(gutterSize) : [this.args.splitterProportion, 100 - this.args.splitterProportion],
				direction,
				gutterSize,
				minSize: 0,
				snapOffset: vertical ? 30 : 100,
				cursor: vertical ? "n-resize" : "e-resize",
				onDragStart: this.args.onDragStart,
				onDragEnd: (sizes) => {
					chooseSplit(direction, sizes[0]);
					if (this.args.onDragEnd) this.args.onDragEnd(sizes);
				}
			});
			if (vertical) window.addEventListener("resize", () => {
				if (split(direction) === void 0) this.splitterJs.setSizes(this.squareSizes(gutterSize));
			});
		}
		squareSizes(gutterSize) {
			const r = this.ui.getBoundingClientRect();
			const h = r.height || window.innerHeight, w = r.width || window.innerWidth;
			const p = Math.max(0, Math.min(100, 100 * (w + gutterSize / 2) / h));
			return [p, 100 - p];
		}
		setSizes(s, ballback) {
			const ist = this.splitterJs.getSizes();
			if (ist[0] == s[0] && ist[1] == s[1]) {
				ballback();
				return;
			}
			console.warn("SPLITTER: setSize (incl. transition)", s);
			const once = (e, tstr, b) => {
				e.style.transition = tstr;
				e.addEventListener("transitionend", (event) => {
					if (event.srcElement === e && event.propertyName === "width") {
						e.style.transition = "";
						b();
					}
				}, false);
			};
			let done = 0;
			once(this.ui.left, "width 500ms ease-out", () => {
				if (++done == 2) ballback();
			});
			once(this.ui.right, "width 500ms ease-out", () => {
				if (++done == 2) ballback();
			});
			this.splitterJs.setSizes(s);
			ballback();
		}
		getSizes() {
			const s = this.splitterJs.getSizes();
			console.assert(s.length === 2);
			return s;
		}
	};
	var html = `<div class="splitter">
        <div class="left"></div>
        <div class="right"></div>
        <div id="toast-container"></div>
    </div>`;
	function SplitterHTML(args) {
		var ui = HTML.parse(html)();
		args.parent.appendChild(ui);
		ui.left = ui.children[0];
		ui.right = ui.children[1];
		return ui;
	}
	// src/components/consent/consent.ts
	var consent_exports = /* @__PURE__ */ __exportAll({
		GA_ID: () => GA_ID,
		IMPRINT_PAGE: () => IMPRINT_PAGE,
		PRIVACY_PAGE: () => PRIVACY_PAGE,
		allowWiki: () => allowWiki,
		init: () => init,
		onWikiChange: () => onWikiChange,
		placeCorner: () => placeCorner,
		setLanguage: () => setLanguage,
		show: () => show,
		wikiAllowed: () => wikiAllowed
	});
	/** The GA4 measurement id of the property (Google Analytics: Admin, Data streams). */
	var GA_ID = "G-2FRY5QV8EZ";
	var KEY = "htol-consent-2";
	function stored() {
		try {
			const v = localStorage.getItem(KEY);
			return v === "all" || v === "wiki" || v === "none" ? v : null;
		} catch (e) {
			return null;
		}
	}
	function store(c) {
		try {
			localStorage.setItem(KEY, c);
		} catch (e) {}
	}
	var local = () => /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
	var id = "";
	var lang = "en";
	var loaded = false;
	var card = null;
	var link = null;
	var corner = null;
	var choice = null;
	var wikiListeners = [];
	var LEGAL = {
		en: {
			imprint: "Legal notice",
			privacy: "Privacy"
		},
		de: {
			imprint: "Impressum",
			privacy: "Datenschutz"
		},
		es: {
			imprint: "Aviso legal",
			privacy: "Privacidad"
		},
		nl: {
			imprint: "Colofon",
			privacy: "Privacy"
		},
		ro: {
			imprint: "Informații legale",
			privacy: "Confidențialitate"
		},
		ru: {
			imprint: "Правовая информация",
			privacy: "Конфиденциальность"
		},
		zh: {
			imprint: "法律声明",
			privacy: "隐私"
		},
		fa: {
			imprint: "اطلاعات حقوقی",
			privacy: "حریم خصوصی"
		}
	};
	var IMPRINT_PAGE = "impressum.html";
	var PRIVACY_PAGE = "datenschutz.html";
	/**
	* The bottom right corner: the links to the legal notice and the privacy policy (always),
	* and after a choice the cookie link (in the same row, the same style).
	*/
	function ensureCorner() {
		if (corner) return corner;
		const t = LEGAL[lang] || LEGAL.en;
		corner = document.createElement("div");
		corner.className = "htol-corner";
		for (const [href, text] of [[IMPRINT_PAGE, t.imprint], [PRIVACY_PAGE, t.privacy]]) {
			const a = document.createElement("a");
			a.className = "htol-legal-link";
			a.href = withChoices(href);
			a.textContent = text;
			corner.appendChild(a);
		}
		document.body.appendChild(corner);
		return corner;
	}
	/**
	* Puts the corner into a pane (its bottom right corner) instead of the window's: the
	* branch pages put it into the tree's pane, where it was over the Wikipedia panel and
	* hard to see. The pane must be positioned (relative or absolute).
	*/
	function placeCorner(pane) {
		if (!pane) return;
		const c = ensureCorner();
		c.classList.add("htol-corner-pane");
		pane.appendChild(c);
	}
	/** Whether the Wikipedia articles may be loaded (no measurement id: always, development and tests). */
	function wikiAllowed() {
		return !id || choice === "all" || choice === "wiki";
	}
	/** Calls f(allowed) whenever the Wikipedia consent changes. */
	function onWikiChange(f) {
		wikiListeners.push(f);
	}
	/**
	* The user switched the language (without reload): the corner links, the cookie link and
	* the card (rebuilt, shown again if it was open) in the new one.
	*/
	function setLanguage(language) {
		lang = language;
		if (corner) {
			const t = LEGAL[lang] || LEGAL.en;
			const [imprint, privacy] = [...corner.querySelectorAll(".htol-legal-link")];
			if (imprint) imprint.textContent = t.imprint;
			if (privacy) privacy.textContent = t.privacy;
		}
		if (link) link.textContent = strings(lang).consentLink;
		if (card) {
			const open = card.style.display !== "none";
			card.remove();
			card = null;
			if (open) show();
		}
	}
	/** Shows the legal links; the card (no choice yet) or the cookie link (a choice); loads the tag if granted. */
	function init(language, measurementId = "HTOL_GA_ID" in window ? window.HTOL_GA_ID : GA_ID) {
		id = measurementId;
		lang = language;
		onLanguageChange(setLanguage);
		if (document.body) ensureCorner();
		else document.addEventListener("DOMContentLoaded", () => ensureCorner());
		if (!id) return;
		choice = stored();
		if (choice === "all") load();
		if (choice) showLink();
		else show();
	}
	/** The card again (the corner link). */
	function show() {
		if (!id) return;
		if (link) link.style.display = "none";
		if (card) {
			card.style.display = "";
			return;
		}
		const s = strings(lang);
		card = document.createElement("div");
		card.className = "htol-consent";
		card.setAttribute("role", "dialog");
		card.setAttribute("aria-label", s.consentTitle);
		card.innerHTML = `
        <div class="htol-consent-text"></div>
        <div class="htol-consent-buttons">
            <button type="button" data-choice="none"></button>
            <button type="button" data-choice="wiki"></button>
            <button type="button" data-choice="all"></button>
        </div>`;
		const text = card.querySelector(".htol-consent-text");
		text.textContent = s.consentText + " ";
		const more = document.createElement("a");
		more.href = withChoices(PRIVACY_PAGE);
		more.textContent = s.consentMore;
		text.appendChild(more);
		const [no, wiki, yes] = [...card.querySelectorAll("button")];
		no.textContent = s.consentDecline;
		wiki.textContent = s.consentWiki;
		yes.textContent = s.consentAccept;
		no.onclick = () => choose("none");
		wiki.onclick = () => choose("wiki");
		yes.onclick = () => choose("all");
		document.body.appendChild(card);
	}
	/** The Wikipedia articles allowed from the panel's button (Analytics as chosen before, else not). */
	function allowWiki() {
		if (wikiAllowed()) return;
		choose(choice === "all" ? "all" : "wiki");
	}
	function choose(c) {
		const wikiBefore = wikiAllowed(), analyticsBefore = choice === "all" || loaded;
		choice = c;
		store(c);
		if (card) card.style.display = "none";
		if (c === "all") load();
		else if (analyticsBefore) revoke();
		if (wikiAllowed() !== wikiBefore) for (const f of wikiListeners) f(wikiAllowed());
		showLink();
	}
	function showLink() {
		if (!link) {
			link = document.createElement("button");
			link.type = "button";
			link.className = "htol-consent-link";
			link.textContent = strings(lang).consentLink;
			link.onclick = () => show();
			ensureCorner().appendChild(link);
		}
		link.style.display = "";
	}
	function gtag(...a) {
		const w = window;
		(w.dataLayer = w.dataLayer || []).push(arguments);
	}
	function load() {
		if (loaded) {
			gtag("consent", "update", { analytics_storage: "granted" });
			return;
		}
		loaded = true;
		if (local()) {
			console.log("analytics: consent granted, tag not loaded on localhost");
			return;
		}
		gtag("consent", "default", {
			analytics_storage: "granted",
			ad_storage: "denied",
			ad_user_data: "denied",
			ad_personalization: "denied"
		});
		gtag("js", /* @__PURE__ */ new Date());
		gtag("config", id, {
			allow_google_signals: false,
			allow_ad_personalization_signals: false
		});
		const script = document.createElement("script");
		script.async = true;
		script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
		document.head.appendChild(script);
	}
	function revoke() {
		if (loaded && !local()) gtag("consent", "update", { analytics_storage: "denied" });
		const parts = location.hostname.split(".");
		const domains = parts.map((_, i) => parts.slice(i).join(".")).filter((d) => d.includes("."));
		for (const c of document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => /^_ga/.test(n))) for (const d of ["", ...domains.map((d) => `; domain=.${d}`)]) document.cookie = `${c}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
	}
	// src/components/primitive/index.ts
	var WikiUi = class {
		constructor(args) {
			this.loadedUrl = "";
			this.ui = document.createElement("iframe");
			this.ui.id = "wiki";
			this.ui.className = "wiki loading";
			this.ui.addEventListener("load", () => {
				if (this.ui.getAttribute("src")) this.ui.classList.remove("loading");
			});
			const s = strings(args.lang || "en");
			this.notice = document.createElement("div");
			this.notice.className = "htol-wiki-notice";
			this.notice.style.display = "none";
			const p = document.createElement("p");
			p.textContent = s.wikiBlocked;
			const button = document.createElement("button");
			button.type = "button";
			button.textContent = s.wikiShow;
			button.onclick = () => allowWiki();
			this.notice.append(p, button);
			onLanguageChange((l) => {
				const t = strings(l);
				p.textContent = t.wikiBlocked;
				button.textContent = t.wikiShow;
			});
			onWikiChange((allowed) => this.apply(allowed));
			if (args.src) this.show(args.src);
			args.parent.appendChild(this.ui);
			args.parent.appendChild(this.notice);
		}
		/** The page wanted (data-src; the src attribute keeps the first page loaded). */
		get url() {
			return this.ui.dataset.src || "";
		}
		/**
		* Shows a page (when Wikipedia is allowed; else the notice, and the page waits). The
		* first one by src; every further one replaces the iframe's current page
		* (location.replace): a src change adds an entry to the browser history for every
		* article, so the back button stepped through the articles instead of leaving the
		* page. The page wanted is in data-src.
		*/
		show(url) {
			this.ui.dataset.src = url;
			this.apply(wikiAllowed());
		}
		apply(allowed) {
			this.notice.style.display = allowed ? "none" : "";
			this.ui.style.display = allowed ? "" : "none";
			const url = allowed ? this.url : this.loadedUrl ? "about:blank" : "";
			if (!url || url === this.loadedUrl) return;
			this.loadedUrl = allowed ? url : "";
			const w = this.ui.contentWindow;
			if (!this.ui.getAttribute("src") || !w) {
				this.ui.src = url;
				return;
			}
			try {
				w.location.replace(url);
			} catch (e) {
				this.ui.src = url;
			}
		}
	};
	// src/components/overlay/overlay.ts
	function overTree(card, tree) {
		const place = () => {
			const r = tree.getBoundingClientRect();
			card.style.left = `${r.left + r.width / 2}px`;
			card.style.top = `${r.top + r.height / 2}px`;
			card.style.maxHeight = `${Math.max(120, r.height - 16)}px`;
		};
		place();
		window.addEventListener("resize", place);
		return () => window.removeEventListener("resize", place);
	}
	var BARS = [
		"tree",
		"names",
		"build"
	];
	/** The loading card: title, three progress bars (0..1) a few pixels apart, a message. */
	var LoadingOverlay = class {
		constructor(tree, title, lang) {
			this.bars = {};
			const s = strings(lang);
			const label = {
				tree: s.barTree,
				names: s.barNames,
				build: s.barBuild
			};
			this.ui = document.createElement("div");
			this.ui.className = "htol-overlay htol-loading";
			this.ui.setAttribute("role", "progressbar");
			this.ui.setAttribute("aria-valuemin", "0");
			this.ui.setAttribute("aria-valuemax", "100");
			this.ui.setAttribute("aria-label", s.loading);
			this.ui.innerHTML = `
            <div class="htol-overlay-title"></div>
            <div class="htol-bars">${BARS.map((b) => `
                <div class="htol-bar-row" data-bar="${b}">
                    <span class="htol-bar-label"></span>
                    <div class="htol-progress"><div class="htol-progress-bar"></div></div>
                </div>`).join("")}
            </div>
            <div class="htol-overlay-step"></div>`;
			this.ui.querySelector(".htol-overlay-title").textContent = title;
			for (const b of BARS) {
				const row = this.ui.querySelector(`[data-bar="${b}"]`);
				row.querySelector(".htol-bar-label").textContent = label[b];
				this.bars[b] = {
					el: row.querySelector(".htol-progress-bar"),
					value: 0
				};
			}
			this.step = this.ui.querySelector(".htol-overlay-step");
			document.body.appendChild(this.ui);
			this.unplace = overTree(this.ui, tree);
		}
		/**
		* The progress of a bar (0..1, never backwards). creep: a step that blocks the page
		* (parsing, building the tree) and is expected to take about that many ms: the bar
		* moves on towards f during it, slowing down. The bar is a transform (scaleX),
		* whose transitions the compositor runs on while the page's script blocks; a width
		* would stand still. easing: the curve of the creep (default: slowing down).
		*/
		set(bar, f, creep, easing = "cubic-bezier(.2,.6,.35,1)") {
			const b = this.bars[bar], v = Math.max(0, Math.min(1, f));
			if (!b || v < b.value) return;
			b.el.style.transition = creep ? `transform ${Math.round(creep)}ms ${easing}` : "";
			b.el.style.transform = `scaleX(${v})`;
			b.value = v;
			const mean = BARS.reduce((s, k) => s + this.bars[k].value, 0) / BARS.length;
			this.ui.setAttribute("aria-valuenow", String(Math.round(mean * 100)));
		}
		/**
		* The bars fill up quickly but smoothly (from where their creep is, FINISH_MS), then
		* the card fades out and is removed. Resolved when it is gone (the tree waits for it
		* before it shows anything: d3-hypertree api.startAfter).
		*/
		done() {
			for (const b of BARS) this.set(b, 1, FINISH_MS, "cubic-bezier(.25,.6,.4,1)");
			return new Promise((gone) => setTimeout(() => {
				this.ui.classList.add("htol-overlay-done");
				setTimeout(() => {
					this.unplace();
					this.ui.remove();
					gone();
				}, 300);
			}, FINISH_MS));
		}
		/** The data could not be loaded. */
		failed(text) {
			this.ui.classList.add("htol-overlay-failed");
			this.step.textContent = text;
		}
	};
	var PACK_RATIO = (url) => /\.lang\.json$|\.wiki\.json$/.test(url) ? 4 : 6;
	/**
	* Fetches a text, reporting onProgress(bytes, total): total the expected unpacked size
	* (Content-Length, or estimated for a compressed response, then grown if the bytes
	* pass it; 0 if unknown).
	*/
	async function fetchText(url, onProgress) {
		const r = await fetch(url);
		if (!r.ok) throw new Error(`${url}: ${r.status}`);
		const length = Number(r.headers.get("content-length")) || 0;
		let total = Boolean(r.headers.get("content-encoding")) ? length * PACK_RATIO(url) : length;
		onProgress(0, total);
		if (!r.body || !r.body.getReader) {
			const text = await r.text();
			onProgress(text.length, text.length);
			return text;
		}
		const reader = r.body.getReader(), chunks = [];
		let bytes = 0;
		for (;;) {
			const { done, value } = await reader.read();
			if (done) break;
			chunks.push(value);
			bytes += value.length;
			if (total && bytes > total * .97) total = bytes / .97;
			onProgress(bytes, total);
		}
		onProgress(bytes, bytes);
		const all = new Uint8Array(bytes);
		let at = 0;
		for (const c of chunks) {
			all.set(c, at);
			at += c.length;
		}
		return new TextDecoder().decode(all);
	}
	var nextFrame = () => new Promise((ok) => requestAnimationFrame(() => setTimeout(ok, 0)));
	var BLOCKING_MS_PER_BYTE = {
		tree: 1 / 450,
		names: 1 / 2e4
	};
	var PHONE_FACTOR = 7;
	var BUILD_TARGET = .92;
	var FINISH_MS = 350;
	/**
	* The loading card's bars for the downloads of a page (the tree and the names load side
	* by side; the names are the larger part): the bar 'tree' for the tree's file, 'names'
	* for the language map and the Wikipedia titles, each by its bytes; 'build' for the
	* steps that block the page once a group has arrived (parsing it, building the tree or
	* putting the names into it): it creeps on (LoadingOverlay set creep), its share of the
	* bar and its time estimated from the bytes of the group.
	*
	*   const progress = new LoadProgress(loading)
	*   dataloader: progress.loader(treeUrl, 'tree'),  langloader: ... progress.loader(url, 'names')
	*/
	var LoadProgress = class {
		constructor(overlay) {
			this.overlay = overlay;
			this.parts = [];
			this.built = 0;
			this.arrived = /* @__PURE__ */ new Set();
			this.factor = phone$1() ? PHONE_FACTOR : 1;
		}
		/**
		* A d3-hypertree dataloader / langloader for a JSON file of a group (the .d3.json
		* tree: 'tree', a .lang.json or .wiki.json map: 'names'): ok(data, t0, bytes),
		* ok(undefined) if it failed. The part counts from now, so create the loaders
		* before the downloads start.
		*/
		loader(url, group = "tree") {
			const part = {
				group,
				bytes: 0,
				total: 0,
				done: false
			};
			this.parts.push(part);
			return (ok) => {
				const t0 = performance.now();
				Promise.resolve(url).then((u) => fetchText(u, (bytes, total) => {
					part.bytes = bytes;
					part.total = total;
					this.report(group);
				})).then(async (text) => {
					part.done = true;
					this.report(group);
					await nextFrame();
					ok(JSON.parse(text), t0, text.length);
				}).catch((e) => {
					console.error(e);
					part.done = true;
					this.report(group);
					ok(void 0);
				});
			};
		}
		report(group) {
			const parts = this.parts.filter((p) => p.group === group);
			const all = parts.every((p) => p.done);
			if (!all && parts.some((p) => !p.done && !p.total)) return;
			const total = parts.reduce((s, p) => s + (p.done ? p.bytes : p.total), 0);
			const bytes = parts.reduce((s, p) => s + p.bytes, 0);
			this.overlay.set(group, all ? 1 : total ? bytes / total : 0);
			if (all && !this.arrived.has(group)) {
				this.arrived.add(group);
				this.building(group, bytes);
			}
		}
		building(group, bytes) {
			const ms = (g, b) => b * (BLOCKING_MS_PER_BYTE[g] || 0) * this.factor;
			const own = Math.max(400, ms(group, bytes));
			this.built += own;
			const pending = this.parts.filter((p) => !this.arrived.has(p.group)).reduce((s, p) => s + ms(p.group, p.done ? p.bytes : p.total), 0);
			const share = Math.min(1, this.built / (this.built + pending));
			this.overlay.set("build", BUILD_TARGET * share, own, "cubic-bezier(.3,.45,.65,1)");
		}
		/**
		* The tree's bitmaps (the emojis; d3-hypertree api.prepareImages), the last part of
		* the build bar: made now, behind the card, none later in a frame (one took 100 to
		* 400 ms on a phone and stopped a drag). Resolved when they are there; a failure
		* only costs those stops, the tree is there.
		*/
		images(ht) {
			return ht.api.prepareImages((f) => this.overlay.set("build", BUILD_TARGET + .07999999999999996 * f)).catch((e) => console.warn("htol: the bitmaps", e));
		}
	};
	/**
	* d3-hypertree's fromFile for a .d3.json file, with the download's progress:
	* onProgress(f, bytes) with f 0..1 of the download (the size estimated for a
	* compressed response, fetchText).
	*/
	function fromFileWithProgress(url, onProgress) {
		return (ok) => {
			const t0 = performance.now();
			fetchText(url, (bytes, total) => onProgress(total ? bytes / total : 0, bytes)).then(async (text) => {
				await nextFrame();
				ok(JSON.parse(text), t0, text.length);
			}).catch((e) => {
				console.error(e);
				ok(void 0);
			});
		};
	}
	var normalize = (s) => s.replace(/^𝐖\s*/, "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
	/**
	* The search card: a text field; as the user types, up to eight matching nodes
	* (names starting with the text first, then names containing it, shorter names
	* first). Enter or a click chooses one; Escape or a click beside the card closes it.
	*/
	var SearchOverlay = class {
		constructor(args) {
			this.results = [];
			this.active = 0;
			this.unplace = () => {};
			this.index = null;
			this.indexed = null;
			this.outside = (e) => {
				const t = e.target;
				if (this.ui.contains(t) || t && t.closest && t.closest("[data-toggles-search]")) return;
				this.close();
			};
			this.args = args;
			this.ui = document.createElement("div");
			this.ui.className = "htol-overlay htol-search";
			this.ui.setAttribute("role", "dialog");
			this.ui.innerHTML = `
            <input type="search" class="browser-default htol-search-input" autocomplete="off" spellcheck="false">
            <ul class="htol-search-results" role="listbox"></ul>
            <div class="htol-overlay-step htol-search-empty"></div>`;
			this.input = this.ui.querySelector("input");
			this.list = this.ui.querySelector("ul");
			this.input.addEventListener("input", () => this.update());
			this.input.addEventListener("keydown", (e) => {
				if (e.key === "Escape") this.close();
				else if (e.key === "Enter" && this.results.length) this.choose(this.results[this.active]);
				else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
					e.preventDefault();
					if (!this.results.length) return;
					this.active = (this.active + (e.key === "ArrowDown" ? 1 : -1) + this.results.length) % this.results.length;
					this.render();
				}
			});
		}
		get isOpen() {
			return Boolean(this.ui.parentNode);
		}
		open() {
			if (this.isOpen) {
				this.input.focus();
				return;
			}
			const s = strings(this.args.lang());
			this.input.placeholder = s.searchPlaceholder;
			this.input.setAttribute("aria-label", s.search);
			document.body.appendChild(this.ui);
			this.unplace = overTree(this.ui, this.args.tree);
			this.input.value = "";
			this.update();
			this.input.focus();
			setTimeout(() => document.addEventListener("pointerdown", this.outside), 0);
		}
		close() {
			if (!this.isOpen) return;
			document.removeEventListener("pointerdown", this.outside);
			this.unplace();
			this.ui.remove();
		}
		toggle() {
			this.isOpen ? this.close() : this.open();
		}
		nodesIndex() {
			const nodes = this.args.nodes();
			const key = nodes.length + "\0" + this.args.lang();
			if (this.index && this.indexed === key) return this.index;
			this.index = nodes.map((n) => {
				const shown = this.args.names(n).filter(Boolean).map((s) => s.replace(/^𝐖\s*/, ""));
				return {
					n,
					shown: [...new Set(shown)],
					names: shown.map(normalize)
				};
			}).filter((e) => e.names.length);
			this.indexed = key;
			return this.index;
		}
		update() {
			const q = normalize(this.input.value);
			this.active = 0;
			if (q.length < 2) {
				this.results = [];
				this.render();
				return;
			}
			const scored = [];
			for (const e of this.nodesIndex()) {
				let best = Infinity;
				for (const name of e.names) {
					const i = name.indexOf(q);
					if (i < 0) continue;
					const s = (i === 0 ? 0 : name[i - 1] === " " ? 1e3 : 2e3) + name.length;
					if (s < best) best = s;
				}
				if (best < Infinity) scored.push({
					e,
					best
				});
			}
			scored.sort((a, b) => a.best - b.best);
			this.results = scored.slice(0, 8).map((s) => s.e);
			this.render();
		}
		render() {
			const s = strings(this.args.lang());
			this.list.innerHTML = "";
			this.results.forEach((e, i) => {
				const li = document.createElement("li");
				li.setAttribute("role", "option");
				li.className = i === this.active ? "active" : "";
				const icon = this.args.icon(e.n);
				const main = document.createElement("span");
				main.className = "htol-search-name";
				main.textContent = (icon ? icon + " " : "") + e.shown[e.shown.length - 1];
				li.appendChild(main);
				if (e.shown.length > 1) {
					const sci = document.createElement("span");
					sci.className = "htol-search-sci";
					sci.textContent = e.shown[0];
					li.appendChild(sci);
				}
				li.addEventListener("mousedown", (ev) => ev.preventDefault());
				li.addEventListener("click", () => this.choose(e));
				this.list.appendChild(li);
			});
			const empty = this.ui.querySelector(".htol-search-empty");
			empty.textContent = normalize(this.input.value).length >= 2 && !this.results.length ? s.noResults : "";
		}
		choose(e) {
			this.close();
			this.args.choose(e.n);
		}
	};
	/**
	* Animates a node of the tree to the center (d3-hypertree api.gotoNode: also a node that
	* was never visible, e.g. a search result) and selects it, so its path to the root is
	* marked.
	*/
	function gotoNode(ht, n) {
		ht.api.clearSelection();
		return ht.api.gotoNode(n).then(() => ht.api.select(n));
	}
	// src/labels.ts
	var labels_exports = /* @__PURE__ */ __exportAll({
		MAX_SIBLINGS_FOR_LABEL: () => 5,
		articleName: () => articleName,
		labelText: () => labelText,
		langWithWikiLoader: () => langWithWikiLoader,
		manySiblings: () => manySiblings
	});
	/** The label of a node: n.data.name (scientific), langMap, titles (null: no file). */
	function labelText(n, langMap, titles) {
		const id = n && n.data && n.data.name;
		if (!id) return "";
		const name = langMap && langMap[id];
		if (!titles) return name ? "𝐖 " + name : id;
		const title = titles[id] && articleName(titles[id]);
		return title ? "𝐖 " + title : name || id;
	}
	function manySiblings(n) {
		return Boolean(n && n.parent && n.parent.children && n.parent.children.length - 1 > 5);
	}
	/** An article title as a name: spaces, no disambiguation in parentheses at the end. */
	function articleName(title) {
		return String(title).replace(/_/g, " ").replace(/\s*\([^()]*\)\s*$/, "").trim() || String(title);
	}
	/**
	* The language loader of a page (d3-hypertree langloader): the names of the language
	* and which of its Wikipedia's articles exist, both loaded before ok(langMap), so the
	* labels know about the 𝐖. load(url) loads a JSON file (LoadProgress.loader for the
	* loading card, else fetch); onTitles gets the titles (the Wikipedia panel uses them).
	*
	* clade (the tree file without .d3.json, or a promise of it): a tree of the data
	* pipeline (<clade>-16.1) loads only its own names, langmaps/<lang>/<clade>.json
	* (scientific name -> [name or null, article title or 0, importance]; Mammalia 0.14 MB
	* gzip instead of 4.4 MB for every name of the language: on a phone seconds of
	* download, parsing and measuring); without that file, or for other trees, the files of
	* the whole language, langmaps/<lang>.lang.json and <wikiLang>.wiki.json. sci (the
	* scientific names) has no names, only the titles of its Wikipedia.
	*/
	function langWithWikiLoader(lang, wikiLang, onTitles, load = fetchJson, clade = null) {
		const own = Promise.resolve(clade).then((c) => c && /-16\.1$/.test(c) ? c : null);
		const url = (l, whole) => own.then((c) => c ? `langmaps/${l}/${c}.json` : `langmaps/${l}.${whole}.json`);
		const names = lang === "sci" ? null : load(url(lang, "lang"));
		const titles = wikiLang === lang && names ? names : load(url(wikiLang, "wiki"));
		return (ok) => {
			let m = lang === "sci" ? {} : void 0, t, got = 0;
			const need = names && titles !== names ? 2 : 1;
			const done = async () => {
				if (++got < need) return;
				const c = await own;
				if (c && m === void 0 && lang !== "sci") m = await fetchJsonOnce(`langmaps/${lang}.lang.json`);
				else if (c && isClade(m)) m = cladeNames(m);
				if (c && t === void 0) t = await fetchJsonOnce(`langmaps/${wikiLang}.wiki.json`);
				else if (c && isClade(t)) t = cladeTitles(t);
				onTitles(t || null);
				ok(m || {});
			};
			if (names) names((d) => {
				m = d;
				if (titles === names) t = d;
				done();
			});
			if (titles !== names) titles((d) => {
				t = d;
				done();
			});
		};
	}
	var isClade = (d) => Boolean(d) && Object.values(d).some((v) => Array.isArray(v));
	function cladeNames(d) {
		const m = {};
		for (const k in d) if (Array.isArray(d[k]) && d[k][0]) m[k] = d[k][0];
		return m;
	}
	function cladeTitles(d) {
		const t = {};
		for (const k in d) if (Array.isArray(d[k]) && d[k][1]) t[k] = d[k][1];
		return t;
	}
	var fetchJsonOnce = (url) => fetch(url).then((r) => r.ok ? r.json() : void 0).catch(() => void 0);
	var fetchJson = (url) => (ok) => {
		Promise.resolve(url).then(fetchJsonOnce).then(ok);
	};
	// src/index.ts
	window.app = {};
	exports.Hypertree = Hypertree;
	exports.LoadProgress = LoadProgress;
	exports.LoadingOverlay = LoadingOverlay;
	exports.Navigation2 = Navigation2;
	exports.SearchOverlay = SearchOverlay;
	exports.Splitter = Splitter;
	exports.WikiUi = WikiUi;
	exports.alllanguages = alllanguages;
	exports.composeOverlays = composeOverlays;
	Object.defineProperty(exports, "consent", {
		enumerable: true,
		get: function() {
			return consent_exports;
		}
	});
	exports.emojimap = emojimap;
	exports.fromFileWithProgress = fromFileWithProgress;
	exports.gotoNode = gotoNode;
	Object.defineProperty(exports, "labels", {
		enumerable: true,
		get: function() {
			return labels_exports;
		}
	});
	exports.nodeInitR = nodeInitR;
	Object.defineProperty(exports, "settings", {
		enumerable: true,
		get: function() {
			return settings_exports;
		}
	});
	exports.strings = strings;
	exports.treeOfLife = treeOfLife;
	return exports;
})({});

//# sourceMappingURL=hypertree-of-life.js.map