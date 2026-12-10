import { o as __toESM } from "../_runtime.mjs";
import { n as asCompany, t as activeKeys } from "./company-V0tDfksX.mjs";
import { Ht as capitalizeFirstLetter, Ut as toKebabCase, m as isSafeUrlScheme, o as createFetch } from "../_libs/@better-auth/core+[...].mjs";
import { b as useRouter, p as useRouterState, q as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as EyeOff, B as Check, D as Flag, E as GraduationCap, F as Clock, H as ArrowUpRight, L as CircleCheckBig, M as Download, N as CreditCard, O as FileText, P as Compass, R as ChevronRight, S as Heart, T as Headphones, U as ArrowRight, V as BookOpen, _ as Menu, a as Trash2, c as ShieldCheck, d as Play, g as MessageCircle, h as MessageSquarePlus, j as ExternalLink, k as Eye, l as Search, m as Pause, o as Target, r as Trophy, s as Sparkles, t as X, u as RotateCcw, v as LogOut, x as House, y as Lock, z as ChevronDown } from "../_libs/lucide-react.mjs";
import { n as defu } from "../_libs/defu.mjs";
import { c as PACKAGE_VERSION, l as getBaseURL, n as previewPathPrefix, o as GENERIC_OAUTH_ERROR_CODES, r as withPreviewPrefix, s as GROK_PROVIDERS, u as hasGateSessionMarker } from "./router-BkU2rp1e.mjs";
import { a as atom, i as onSet, n as STORE_UNMOUNT_DELAY, r as onMount, t as listenKeys } from "../_libs/nanostores.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shell-C8L5Gz0q.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Drop-in for the campus's previous router links. Keeps in-app navigation client-side. */
function Link({ href, children, onClick, target, ...rest }) {
	const router = useRouter();
	function click(event) {
		onClick?.(event);
		if (event.defaultPrevented) return;
		if (target && target !== "_self") return;
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
		if (!href.startsWith("/") || href.startsWith("//")) return;
		event.preventDefault();
		router.navigate({ href });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href,
		target,
		...rest,
		onClick: click,
		children
	});
}
function useRouter$1() {
	const router = useRouter();
	return {
		push: (href) => {
			router.navigate({ href });
		},
		replace: (href) => {
			router.navigate({
				href,
				replace: true
			});
		}
	};
}
function useSearchParams() {
	const search = useRouterState({ select: (state) => state.location.searchStr });
	return new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
}
var moduleArt = {
	C01: {
		image: "connection",
		tone: "peach",
		tag: "THE FOUNDATION",
		short: "Consent & autonomy"
	},
	C02: {
		image: "boundaries",
		tone: "pink",
		tag: "FIND YOUR WORDS",
		short: "Communication & boundaries"
	},
	C03: {
		image: "bodies",
		tone: "cream",
		tag: "UNDERSTAND YOURSELF",
		short: "Bodies & anatomy"
	},
	C04: {
		image: "wellbeing",
		tone: "violet",
		tag: "MAKE SPACE FOR YOU",
		short: "Desire & wellbeing"
	},
	C05: {
		image: "bodies",
		tone: "sage",
		tag: "INFORMED CHOICES",
		short: "Sexual health & care"
	},
	C06: {
		image: "connection",
		tone: "pink",
		tag: "BETTER TOGETHER",
		short: "Relationships & agreements"
	},
	C07: {
		image: "connection",
		tone: "sage",
		tag: "EVERY BODY BELONGS",
		short: "Inclusive intimacy"
	},
	C08: {
		image: "wellbeing",
		tone: "cream",
		tag: "ON YOUR TERMS",
		short: "Access & changing bodies"
	},
	C09: {
		image: "boundaries",
		tone: "violet",
		tag: "EXPLORE WITH CARE",
		short: "Interests & kink literacy"
	},
	C10: {
		image: "boundaries",
		tone: "pink",
		tag: "CONNECTED & CONSIDERED",
		short: "Digital intimacy"
	},
	C11: {
		image: "wellbeing",
		tone: "peach",
		tag: "SUPPORT & UNDERSTANDING",
		short: "When sex is difficult"
	},
	C12: {
		image: "connection",
		tone: "cream",
		tag: "YOUR NEXT CHAPTER",
		short: "Putting learning into practice"
	},
	E01: {
		image: "wellbeing",
		tone: "pink",
		tag: "GO A LITTLE DEEPER",
		short: "Practical intimacy & pleasure"
	},
	E02: {
		image: "bodies",
		tone: "sage",
		tag: "INFORMED & PREPARED",
		short: "Sexual activities & health"
	},
	E03: {
		image: "connection",
		tone: "peach",
		tag: "MAKE YOUR OWN AGREEMENTS",
		short: "Nonmonogamy & shared settings"
	},
	E04: {
		image: "boundaries",
		tone: "violet",
		tag: "CLARITY BEFORE CURIOSITY",
		short: "Kink negotiation & power"
	},
	E05: {
		image: "boundaries",
		tone: "pink",
		tag: "CONNECT WITH CONFIDENCE",
		short: "Dating & digital choices"
	},
	E06: {
		image: "wellbeing",
		tone: "cream",
		tag: "ROOM FOR CHANGE",
		short: "Intimacy through change"
	}
};
var AcademyContext = (0, import_react.createContext)(null);
function useAcademy() {
	const context = (0, import_react.useContext)(AcademyContext);
	if (!context) throw new Error("Missing academy context");
	return context;
}
function Brand({ compact = false, glossy = false, href = "/" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		href,
		className: `brand brand-image ${glossy ? "brand-glossy" : "brand-flat"} ${compact ? "compact" : ""}`,
		"aria-label": href === "/" ? "fleshsesh academy home" : "My learning",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: glossy ? "/brand/glossy-master.png" : "/brand/flat-wordmark-light.png",
			alt: "fleshsesh academy",
			width: 819,
			height: 245
		})
	});
}
function ButtonLink({ href, children, variant = "primary", className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		href,
		className: `button ${variant} ${className}`,
		children
	});
}
function Loading({ label = "Finding your next chapter…", scene = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `loading ${scene ? "loading-scene" : "loading-frame"}`,
		role: "status",
		"aria-live": "polite",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "loading-film",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/images/night-campus.webp",
				alt: ""
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "loading-veil" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "loading-card",
			children: [
				scene ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					className: "loading-mark",
					src: "/brand/wordmark-lockup-light.png",
					alt: "",
					width: 819,
					height: 319
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "eyebrow",
					children: scene ? "FLESHSESH ACADEMY" : "ONE MOMENT"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: label }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "loading-line",
					"aria-hidden": "true"
				})
			]
		})]
	});
}
function ErrorPanel({ message, retry }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "notice error",
		role: "alert",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: retry ? "Let’s try that again." : "Before you continue" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: message }),
			retry && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button small outline",
				onClick: retry,
				children: "Try again"
			})
		]
	});
}
function NextStep({ message, href, label, title = "One step first" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "notice gate",
		role: "status",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
			size: 22,
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: title }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: message }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
				href,
				children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })]
			})
		] })]
	});
}
function Modal({ title, children, onClose, closeable = true }) {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const previous = document.activeElement;
		const old = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const timer = setTimeout(() => ref.current?.querySelector("button,a,input,select,textarea")?.focus(), 0);
		function onKey(e) {
			if (e.key === "Escape" && closeable) onClose();
			if (e.key === "Tab") {
				const els = Array.from(ref.current?.querySelectorAll("button:not([disabled]),a[href],input:not([disabled]),select,textarea,[tabindex=\"0\"]") || []);
				const first = els[0], last = els[els.length - 1];
				if (!first) {
					e.preventDefault();
					return;
				}
				if (e.shiftKey && document.activeElement === first) {
					e.preventDefault();
					last.focus();
				} else if (!e.shiftKey && document.activeElement === last) {
					e.preventDefault();
					first.focus();
				}
			}
		}
		document.addEventListener("keydown", onKey);
		return () => {
			clearTimeout(timer);
			document.body.style.overflow = old;
			document.removeEventListener("keydown", onKey);
			previous?.focus();
		};
	}, [onClose, closeable]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "modal-scrim",
		onMouseDown: (e) => {
			if (e.target === e.currentTarget && closeable) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref,
			className: "modal",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": title,
			children: [closeable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: onClose,
				className: "icon-button modal-close",
				"aria-label": "Close dialog",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
			}), children]
		})
	});
}
function ModuleCard({ module, compact = false }) {
	const { me } = useAcademy();
	const art = moduleArt[module.id] || moduleArt.C01;
	const done = module.lessons?.filter((l) => me?.progress?.completedLessonIds?.includes(l.id)).length || 0;
	const count = module.lessonCount || module.lessons?.length || 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		href: `/courses/${module.id}`,
		className: `course-card ${compact ? "compact-card" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `course-art ${art.tone}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: `/images/${art.image}.webp`,
					alt: "",
					loading: "lazy"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "course-number",
					children: module.id.replace("C", "0").replace("E", "E/")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "course-pill",
					children: module.id === "C01" ? "Free to explore" : module.kind === "elective" ? "Deep dive" : "Foundations"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "course-image-title",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: art.tag }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: art.short })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "course-arrow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 20 })
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "course-info",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "course-meta",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 13 }),
							count,
							" lessons"
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 13 }),
							module.durationMinutes,
							" min"
						] }),
						done > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "accent",
							children: [
								done,
								"/",
								count,
								" complete"
							]
						})
					]
				}),
				!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: module.summary }),
				done > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "progress-track",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: `${done / Math.max(1, count) * 100}%` } })
				})
			]
		})]
	});
}
function PageHeading({ kicker, title, description, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page-heading",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			kicker && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "eyebrow",
				children: kicker
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: title }),
			description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: description })
		] }), action]
	});
}
function SectionHeading({ kicker, title, description, href, label = "Explore all courses" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "section-heading",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "eyebrow",
				children: kicker
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: title }),
			description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: description })
		] }), href && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			className: "text-link",
			href,
			children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 18 })]
		})]
	});
}
function FeatureCheck({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 17 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children })] });
}
function Breadcrumb({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "breadcrumb",
		"aria-label": "Breadcrumb",
		children: items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
			i > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 13 }),
			" ",
			item.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				href: item.href,
				children: item.label
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-current": "page",
				children: item.label
			})
		] }, i))
	});
}
var expectedLearner = null;
var latestMeRequest = 0;
function resetLearnerExpectation() {
	latestMeRequest += 1;
	expectedLearner = null;
}
function academyUrl(path) {
	if (typeof window === "undefined" || !path.startsWith("/")) return path;
	const host = window.location.hostname.toLowerCase();
	const match = host === "preview.grok.genai.mil" || host === "preview.grok.mil" || host === "preview.grokgsac.com" ? /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i.exec(window.location.pathname) : null;
	return match ? match[0] + path : path;
}
async function request(path, init) {
	const meRequest = path === "/api/me" ? ++latestMeRequest : null;
	const requestHeaders = new Headers(init?.headers);
	if (init?.body && !requestHeaders.has("Content-Type")) requestHeaders.set("Content-Type", "application/json");
	if (expectedLearner) requestHeaders.set("X-Academy-Learner", expectedLearner);
	if (typeof window !== "undefined") try {
		const token = window.sessionStorage.getItem("grok-auth.bearer-token");
		if (token && !requestHeaders.has("Authorization")) requestHeaders.set("Authorization", `Bearer ${token}`);
	} catch {}
	const response = await fetch(academyUrl(path), {
		credentials: "same-origin",
		...init,
		headers: requestHeaders
	});
	const raw = await response.json().catch(() => ({ error: "The service could not respond. Please try again." }));
	const data = raw && typeof raw === "object" ? raw : {};
	const nestedError = data.error && typeof data.error === "object" ? data.error.message : null;
	if (!response.ok) {
		const error = new Error(typeof data.error === "string" ? data.error : typeof data.message === "string" ? data.message : typeof nestedError === "string" ? nestedError : "Something went wrong. Please try again.");
		error.status = response.status;
		error.data = data;
		throw error;
	}
	if (meRequest !== null && meRequest === latestMeRequest && typeof window !== "undefined") {
		const user = data.user;
		expectedLearner = typeof user?.userId === "string" ? user.userId : null;
	}
	return data;
}
var post = (path, body) => request(path, {
	method: "POST",
	body: JSON.stringify(body)
});
async function speakReply(role, text, signal) {
	const headers = new Headers({ "Content-Type": "application/json" });
	if (expectedLearner) headers.set("X-Academy-Learner", expectedLearner);
	if (typeof window !== "undefined") try {
		const token = window.sessionStorage.getItem("grok-auth.bearer-token");
		if (token) headers.set("Authorization", `Bearer ${token}`);
	} catch {}
	const response = await fetch(academyUrl("/api/voice"), {
		method: "POST",
		credentials: "same-origin",
		headers,
		body: JSON.stringify({
			role,
			text: text.slice(0, 2200)
		}),
		signal
	});
	if (!response.ok) {
		const raw = await response.json().catch(() => null);
		const data = raw && typeof raw === "object" ? raw : null;
		throw new Error(typeof data?.error === "string" ? data.error : "The spoken voice could not be prepared. The written reply is still here.");
	}
	return response.blob();
}
async function openPrivateHtml(path, filename) {
	const headers = new Headers();
	if (typeof window !== "undefined") try {
		const token = window.sessionStorage.getItem("grok-auth.bearer-token");
		if (token) headers.set("Authorization", `Bearer ${token}`);
	} catch {}
	const response = await fetch(academyUrl(path), {
		credentials: "same-origin",
		headers
	});
	if (!response.ok) {
		const raw = await response.json().catch(() => null);
		const data = raw && typeof raw === "object" ? raw : null;
		const nested = data?.error && typeof data.error === "object" ? data.error.message : null;
		throw new Error(typeof data?.error === "string" ? data.error : typeof nested === "string" ? nested : "That document could not be opened.");
	}
	const blob = new Blob([await response.arrayBuffer()], { type: "text/html" });
	const url = URL.createObjectURL(blob);
	if (!window.open(url, "_blank", "noopener,noreferrer")) {
		const anchor = document.createElement("a");
		anchor.href = url;
		anchor.download = filename;
		anchor.click();
	}
	window.setTimeout(() => URL.revokeObjectURL(url), 6e4);
}
var PROTO_POLLUTION_PATTERNS = {
	proto: /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/,
	constructor: /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/,
	protoShort: /"__proto__"\s*:/,
	constructorShort: /"constructor"\s*:/
};
var JSON_SIGNATURE = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;
var SPECIAL_VALUES = {
	true: true,
	false: false,
	null: null,
	undefined: void 0,
	nan: NaN,
	infinity: Number.POSITIVE_INFINITY,
	"-infinity": Number.NEGATIVE_INFINITY
};
var ISO_DATE_REGEX = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.(\d{1,7}))?(?:Z|([+-])(\d{2}):(\d{2}))$/;
function isValidDate(date) {
	return date instanceof Date && !isNaN(date.getTime());
}
function parseISODate(value) {
	const match = ISO_DATE_REGEX.exec(value);
	if (!match) return null;
	const [, year, month, day, hour, minute, second, ms, offsetSign, offsetHour, offsetMinute] = match;
	const date = new Date(Date.UTC(parseInt(year, 10), parseInt(month, 10) - 1, parseInt(day, 10), parseInt(hour, 10), parseInt(minute, 10), parseInt(second, 10), ms ? parseInt(ms.padEnd(3, "0"), 10) : 0));
	if (offsetSign) {
		const offset = (parseInt(offsetHour, 10) * 60 + parseInt(offsetMinute, 10)) * (offsetSign === "+" ? -1 : 1);
		date.setUTCMinutes(date.getUTCMinutes() + offset);
	}
	return isValidDate(date) ? date : null;
}
function betterJSONParse(value, options = {}) {
	const { strict = false, warnings = false, reviver, parseDates = true } = options;
	if (typeof value !== "string") return value;
	const trimmed = value.trim();
	const lowerValue = trimmed.toLowerCase();
	if (lowerValue.length <= 9 && lowerValue in SPECIAL_VALUES) return SPECIAL_VALUES[lowerValue];
	if (!JSON_SIGNATURE.test(trimmed)) {
		if (strict) throw new SyntaxError("[better-json] Invalid JSON");
		return value;
	}
	if (Object.entries(PROTO_POLLUTION_PATTERNS).some(([key, pattern]) => {
		const matches = pattern.test(trimmed);
		if (matches && warnings) console.warn(`[better-json] Detected potential prototype pollution attempt using ${key} pattern`);
		return matches;
	}) && strict) throw new Error("[better-json] Potential prototype pollution attempt detected");
	try {
		const secureReviver = (key, value) => {
			if (key === "__proto__" || key === "constructor" && value && typeof value === "object" && "prototype" in value) {
				if (warnings) console.warn(`[better-json] Dropping "${key}" key to prevent prototype pollution`);
				return;
			}
			if (parseDates && typeof value === "string") {
				const date = parseISODate(value);
				if (date) return date;
			}
			return reviver ? reviver(key, value) : value;
		};
		return JSON.parse(trimmed, secureReviver);
	} catch (error) {
		if (strict) throw error;
		return value;
	}
}
function parseJSON(value, options = { strict: true }) {
	return betterJSONParse(value, options);
}
var genericOAuthClient = () => {
	return {
		id: "generic-oauth-client",
		version: PACKAGE_VERSION,
		$InferServerPlugin: {},
		$ERROR_CODES: GENERIC_OAUTH_ERROR_CODES
	};
};
function isPlainObject(value) {
	if (typeof value !== "object" || value === null) return false;
	const prototype = Object.getPrototypeOf(value);
	return prototype === Object.prototype || prototype === null;
}
/**
* Deep structural equality for JSON-serializable values.
* Handles: primitives, null, arrays, and plain objects.
* Short-circuits on referential equality at every recursion level.
*/
function isJsonEqual(a, b) {
	if (a === b) return true;
	if (Array.isArray(a) && Array.isArray(b)) {
		if (a.length !== b.length) return false;
		for (let i = 0; i < a.length; i++) if (!isJsonEqual(a[i], b[i])) return false;
		return true;
	}
	if (isPlainObject(a) && isPlainObject(b)) {
		const keysA = Object.keys(a);
		const keysB = Object.keys(b);
		if (keysA.length !== keysB.length) return false;
		for (const key of keysA) if (!(key in b) || !isJsonEqual(a[key], b[key])) return false;
		return true;
	}
	return false;
}
/**
* Attach an equality gate to a nanostores atom via `onSet`.
* When `isEqual(currentValue, newValue)` returns true, the `set()` call
* is aborted: no listeners fire, no framework re-renders occur.
*
* Returns the unsubscribe function from `onSet`.
*/
function withEquality(store, isEqual) {
	return onSet(store, ({ newValue, abort }) => {
		if (isEqual(store.value, newValue)) abort();
	});
}
var redirectPlugin = {
	id: "redirect",
	name: "Redirect",
	hooks: { onSuccess(context) {
		if (context.data?.url && context.data?.redirect && isSafeUrlScheme(context.data.url)) {
			if (typeof window !== "undefined" && window.location) {
				if (window.location) try {
					window.location.href = context.data.url;
				} catch {}
			}
		}
	} }
};
var kBroadcastChannel = Symbol.for("better-auth:broadcast-channel");
var now$1 = () => Math.floor(Date.now() / 1e3);
var WindowBroadcastChannel = class {
	listeners = /* @__PURE__ */ new Set();
	name;
	constructor(name = "better-auth.message") {
		this.name = name;
	}
	subscribe(listener) {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}
	post(message) {
		if (typeof window === "undefined") return;
		try {
			localStorage.setItem(this.name, JSON.stringify({
				...message,
				timestamp: now$1()
			}));
		} catch {}
	}
	setup() {
		if (typeof window === "undefined" || typeof window.addEventListener === "undefined") return () => {};
		const handler = (event) => {
			if (event.key !== this.name) return;
			const message = JSON.parse(event.newValue ?? "{}");
			if (message?.event !== "session" || !message?.data) return;
			this.listeners.forEach((listener) => listener(message));
		};
		window.addEventListener("storage", handler);
		return () => {
			window.removeEventListener("storage", handler);
		};
	}
};
function getGlobalBroadcastChannel(name = "better-auth.message") {
	if (!globalThis[kBroadcastChannel]) globalThis[kBroadcastChannel] = new WindowBroadcastChannel(name);
	return globalThis[kBroadcastChannel];
}
var kFocusManager = Symbol.for("better-auth:focus-manager");
var WindowFocusManager = class {
	listeners = /* @__PURE__ */ new Set();
	subscribe(listener) {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}
	setFocused(focused) {
		this.listeners.forEach((listener) => listener(focused));
	}
	setup() {
		if (typeof window === "undefined" || typeof document === "undefined" || typeof window.addEventListener === "undefined") return () => {};
		const visibilityHandler = () => {
			if (document.visibilityState === "visible") this.setFocused(true);
		};
		document.addEventListener("visibilitychange", visibilityHandler, false);
		return () => {
			document.removeEventListener("visibilitychange", visibilityHandler, false);
		};
	}
};
function getGlobalFocusManager() {
	if (!globalThis[kFocusManager]) globalThis[kFocusManager] = new WindowFocusManager();
	return globalThis[kFocusManager];
}
var kOnlineManager = Symbol.for("better-auth:online-manager");
var WindowOnlineManager = class {
	listeners = /* @__PURE__ */ new Set();
	isOnline = typeof navigator !== "undefined" ? navigator.onLine : true;
	subscribe(listener) {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}
	setOnline(online) {
		this.isOnline = online;
		this.listeners.forEach((listener) => listener(online));
	}
	setup() {
		if (typeof window === "undefined" || typeof window.addEventListener === "undefined") return () => {};
		const onOnline = () => this.setOnline(true);
		const onOffline = () => this.setOnline(false);
		window.addEventListener("online", onOnline, false);
		window.addEventListener("offline", onOffline, false);
		return () => {
			window.removeEventListener("online", onOnline, false);
			window.removeEventListener("offline", onOffline, false);
		};
	}
};
function getGlobalOnlineManager() {
	if (!globalThis[kOnlineManager]) globalThis[kOnlineManager] = new WindowOnlineManager();
	return globalThis[kOnlineManager];
}
var now = () => Math.floor(Date.now() / 1e3);
/**
* Rate limit: don't refetch on focus if a session request was made within this many seconds
*/
var FOCUS_REFETCH_RATE_LIMIT_SECONDS = 5;
function createSessionRefreshManager(opts) {
	const { fetchSession, shouldPollSession = () => true, sessionSignal, options = {} } = opts;
	const refetchInterval = options.sessionOptions?.refetchInterval ?? 0;
	const refetchOnWindowFocus = options.sessionOptions?.refetchOnWindowFocus ?? true;
	const refetchWhenOffline = options.sessionOptions?.refetchWhenOffline ?? false;
	const state = {
		isInitialized: false,
		lastSessionRequest: 0
	};
	const shouldRefetch = () => {
		return refetchWhenOffline || getGlobalOnlineManager().isOnline;
	};
	const triggerRefetch = (event) => {
		if (!shouldRefetch()) return;
		if (event?.event === "storage") {
			fetchSession();
			return;
		}
		if (event?.event === "poll") {
			state.lastSessionRequest = now();
			fetchSession();
			return;
		}
		if (event?.event === "visibilitychange") {
			if (now() - state.lastSessionRequest < FOCUS_REFETCH_RATE_LIMIT_SECONDS) return;
			state.lastSessionRequest = now();
			fetchSession();
			return;
		}
		fetchSession();
	};
	const broadcastSessionUpdate = (trigger) => {
		getGlobalBroadcastChannel().post({
			event: "session",
			data: { trigger },
			clientId: Math.random().toString(36).substring(7)
		});
	};
	const setupPolling = () => {
		if (refetchInterval && refetchInterval > 0) state.pollInterval = setInterval(() => {
			if (shouldPollSession()) triggerRefetch({ event: "poll" });
		}, refetchInterval * 1e3);
	};
	const setupBroadcast = () => {
		state.unsubscribeBroadcast = getGlobalBroadcastChannel().subscribe(() => {
			triggerRefetch({ event: "storage" });
		});
	};
	const setupFocusRefetch = () => {
		if (!refetchOnWindowFocus) return;
		state.unsubscribeFocus = getGlobalFocusManager().subscribe(() => {
			triggerRefetch({ event: "visibilitychange" });
		});
	};
	const setupOnlineRefetch = () => {
		state.unsubscribeOnline = getGlobalOnlineManager().subscribe((online) => {
			if (online) triggerRefetch({ event: "visibilitychange" });
		});
	};
	const setupSignalSubscription = () => {
		state.unsubscribeSignal = sessionSignal.listen(() => {
			fetchSession();
		});
	};
	const init = () => {
		if (state.isInitialized) return;
		state.isInitialized = true;
		setupPolling();
		setupBroadcast();
		setupFocusRefetch();
		setupOnlineRefetch();
		setupSignalSubscription();
		state.cleanupBroadcastSetup = getGlobalBroadcastChannel().setup();
		state.cleanupFocusSetup = getGlobalFocusManager().setup();
		state.cleanupOnlineSetup = getGlobalOnlineManager().setup();
	};
	const cleanup = () => {
		if (!state.isInitialized) return;
		if (state.pollInterval) {
			clearInterval(state.pollInterval);
			state.pollInterval = void 0;
		}
		if (state.unsubscribeBroadcast) {
			state.unsubscribeBroadcast();
			state.unsubscribeBroadcast = void 0;
		}
		if (state.unsubscribeFocus) {
			state.unsubscribeFocus();
			state.unsubscribeFocus = void 0;
		}
		if (state.unsubscribeOnline) {
			state.unsubscribeOnline();
			state.unsubscribeOnline = void 0;
		}
		if (state.unsubscribeSignal) {
			state.unsubscribeSignal();
			state.unsubscribeSignal = void 0;
		}
		if (state.cleanupBroadcastSetup) {
			state.cleanupBroadcastSetup();
			state.cleanupBroadcastSetup = void 0;
		}
		if (state.cleanupFocusSetup) {
			state.cleanupFocusSetup();
			state.cleanupFocusSetup = void 0;
		}
		if (state.cleanupOnlineSetup) {
			state.cleanupOnlineSetup();
			state.cleanupOnlineSetup = void 0;
		}
		state.isInitialized = false;
		state.lastSessionRequest = 0;
	};
	return {
		init,
		cleanup,
		triggerRefetch,
		broadcastSessionUpdate
	};
}
var isServer = () => typeof window === "undefined";
var SESSION_MOUNT_DEDUPE_INTERVAL = STORE_UNMOUNT_DELAY;
/**
* Normalize $fetch response: `throw: true` returns data directly,
* otherwise `{ data, error }`.
*/
function normalizeSessionResponse(res) {
	if (typeof res === "object" && res !== null && "data" in res && "error" in res) return res;
	return {
		data: res,
		error: null
	};
}
function normalizeSessionData(data) {
	if (!data) return null;
	if (data.session === null && data.user === null) return null;
	return data;
}
function isSessionAtomEqual(a, b) {
	return isJsonEqual(a.data, b.data) && a.error === b.error && a.isPending === b.isPending && a.isRefetching === b.isRefetching && a.refetch === b.refetch;
}
function getSessionAtom($fetch, options) {
	const $signal = /* @__PURE__ */ atom(false);
	let flight;
	let freshUntil = 0;
	let sessionRevision = 0;
	$signal.listen(() => {
		sessionRevision++;
		freshUntil = 0;
	});
	const refetch = (queryParams) => fetchSession(queryParams);
	const session = /* @__PURE__ */ atom({
		data: null,
		error: null,
		isPending: true,
		isRefetching: false,
		refetch
	});
	withEquality(session, isSessionAtomEqual);
	const executeSessionFetch = async (signal, queryParams) => {
		const current = session.value;
		session.set({
			...current,
			isPending: current.data === null,
			isRefetching: true,
			error: null,
			refetch
		});
		if (signal.aborted) return "aborted";
		try {
			const res = await $fetch("/get-session", {
				method: "GET",
				query: queryParams?.query,
				signal
			});
			if (signal.aborted) return "aborted";
			let { data, error } = normalizeSessionResponse(res);
			let outcome = "fresh";
			if (data?.needsRefresh) try {
				const refreshRes = await $fetch("/get-session", {
					method: "POST",
					signal
				});
				if (signal.aborted) return "aborted";
				({data, error} = normalizeSessionResponse(refreshRes));
			} catch {
				if (signal.aborted) return "aborted";
				outcome = "stale";
			}
			if (error) {
				const latest = session.value;
				const isUnauthorized = error?.status === 401;
				session.set({
					data: isUnauthorized ? null : latest.data,
					error,
					isPending: false,
					isRefetching: false,
					refetch
				});
				return "failed";
			}
			const sessionData = normalizeSessionData(data);
			const current = session.value;
			const stableData = current.data != null && sessionData != null && isJsonEqual(current.data, sessionData) ? current.data : sessionData;
			session.set({
				data: stableData,
				error: null,
				isPending: false,
				isRefetching: false,
				refetch
			});
			return outcome;
		} catch (fetchError) {
			if (signal.aborted) return "aborted";
			const latest = session.value;
			session.set({
				data: latest.data,
				error: fetchError,
				isPending: false,
				isRefetching: false,
				refetch
			});
			return "failed";
		}
	};
	const getFreshUntil = () => {
		const expiresAt = session.value.data?.session?.expiresAt;
		const sessionExpiresAt = expiresAt instanceof Date ? expiresAt.getTime() : Number.POSITIVE_INFINITY;
		return Math.min(Date.now() + SESSION_MOUNT_DEDUPE_INTERVAL, sessionExpiresAt);
	};
	const fetchSession = (queryParams) => {
		freshUntil = 0;
		flight?.cancel();
		const controller = new AbortController();
		const request = {
			cancel: () => controller.abort(),
			promise: Promise.resolve().then(() => {
				if (controller.signal.aborted) return "aborted";
				return executeSessionFetch(controller.signal, queryParams);
			}),
			revision: sessionRevision
		};
		flight = request;
		const settleFlight = (outcome) => {
			if (flight !== request) return;
			flight = void 0;
			if (outcome === "fresh" && request.revision === sessionRevision) freshUntil = getFreshUntil();
		};
		request.promise.then(settleFlight, () => settleFlight("failed"));
		return request.promise.then(() => void 0);
	};
	const fetchSessionOnMount = () => {
		if (flight?.revision === sessionRevision) return flight.promise.then(() => void 0);
		if (Date.now() < freshUntil) return Promise.resolve();
		return fetchSession();
	};
	let broadcastSessionUpdate = () => {};
	onMount(session, () => {
		let timeoutId;
		if (!isServer()) timeoutId = setTimeout(() => {
			fetchSessionOnMount();
		}, 0);
		const refreshManager = createSessionRefreshManager({
			fetchSession,
			shouldPollSession: () => session.value.data != null,
			sessionSignal: $signal,
			options
		});
		refreshManager.init();
		broadcastSessionUpdate = refreshManager.broadcastSessionUpdate;
		return () => {
			if (timeoutId) clearTimeout(timeoutId);
			refreshManager.cleanup();
		};
	});
	return {
		session,
		$sessionSignal: $signal,
		broadcastSessionUpdate: (trigger) => broadcastSessionUpdate(trigger)
	};
}
var resolvePublicAuthUrl = (basePath) => {
	if (typeof process === "undefined") return void 0;
	const path = basePath ?? "/api/auth";
	if (process.env.NEXT_PUBLIC_AUTH_URL) return process.env.NEXT_PUBLIC_AUTH_URL;
	if (typeof window === "undefined") {
		if (process.env.NEXTAUTH_URL) try {
			return process.env.NEXTAUTH_URL;
		} catch {}
		if (process.env.VERCEL_URL) try {
			const protocol = process.env.VERCEL_URL.startsWith("http") ? "" : "https://";
			return `${new URL(`${protocol}${process.env.VERCEL_URL}`).origin}${path}`;
		} catch {}
	}
};
var getClientConfig = (options, loadEnv) => {
	const isCredentialsSupported = "credentials" in Request.prototype;
	const baseURL = getBaseURL(options?.baseURL, options?.basePath, void 0, loadEnv) ?? resolvePublicAuthUrl(options?.basePath) ?? "/api/auth";
	const pluginsFetchPlugins = options?.plugins?.flatMap((plugin) => plugin.fetchPlugins).filter((pl) => pl !== void 0) || [];
	const lifeCyclePlugin = {
		id: "lifecycle-hooks",
		name: "lifecycle-hooks",
		hooks: {
			onSuccess: options?.fetchOptions?.onSuccess,
			onError: options?.fetchOptions?.onError,
			onRequest: options?.fetchOptions?.onRequest,
			onResponse: options?.fetchOptions?.onResponse
		}
	};
	const { onSuccess: _onSuccess, onError: _onError, onRequest: _onRequest, onResponse: _onResponse, ...restOfFetchOptions } = options?.fetchOptions || {};
	const $fetch = createFetch({
		baseURL,
		...isCredentialsSupported ? { credentials: "include" } : {},
		method: "GET",
		jsonParser(text) {
			if (!text) return null;
			return parseJSON(text, { strict: false });
		},
		customFetchImpl: fetch,
		...restOfFetchOptions,
		plugins: [
			lifeCyclePlugin,
			...restOfFetchOptions.plugins || [],
			...options?.disableDefaultFetchPlugins ? [] : [redirectPlugin],
			...pluginsFetchPlugins
		]
	});
	const { $sessionSignal, session, broadcastSessionUpdate } = getSessionAtom($fetch, options);
	const plugins = options?.plugins || [];
	let pluginsActions = {};
	const pluginsAtoms = {
		$sessionSignal,
		session
	};
	const pluginPathMethods = {
		"/sign-out": "POST",
		"/revoke-sessions": "POST",
		"/revoke-other-sessions": "POST",
		"/delete-user": "POST"
	};
	const atomListeners = [{
		signal: "$sessionSignal",
		matcher(path) {
			return path === "/sign-out" || path === "/update-user" || path === "/update-session" || path === "/sign-up/email" || path === "/sign-in/email" || path === "/delete-user" || path === "/verify-email" || path === "/revoke-sessions" || path === "/revoke-session" || path === "/revoke-other-sessions" || path === "/change-email" || path === "/change-password";
		},
		callback(path) {
			if (path === "/sign-out") broadcastSessionUpdate("signout");
			else if (path === "/update-user" || path === "/update-session") broadcastSessionUpdate("updateUser");
		}
	}];
	for (const plugin of plugins) {
		if (plugin.getAtoms) Object.assign(pluginsAtoms, plugin.getAtoms?.($fetch));
		if (plugin.pathMethods) Object.assign(pluginPathMethods, plugin.pathMethods);
		if (plugin.atomListeners) atomListeners.push(...plugin.atomListeners);
	}
	const $store = {
		notify: (signal) => {
			pluginsAtoms[signal].set(!pluginsAtoms[signal].get());
		},
		listen: (signal, listener) => {
			pluginsAtoms[signal].subscribe(listener);
		},
		atoms: pluginsAtoms
	};
	for (const plugin of plugins) if (plugin.getActions) pluginsActions = defu(plugin.getActions?.($fetch, $store, options) ?? {}, pluginsActions);
	return {
		get baseURL() {
			return baseURL;
		},
		pluginsActions,
		pluginsAtoms,
		pluginPathMethods,
		atomListeners,
		$fetch,
		$store
	};
};
function isAtom(value) {
	return typeof value === "object" && value !== null && "get" in value && typeof value.get === "function" && "lc" in value && typeof value.lc === "number";
}
function getMethod(path, knownPathMethods, args) {
	const method = knownPathMethods[path];
	const { fetchOptions, query: _query, ...body } = args || {};
	if (method) return method;
	if (fetchOptions?.method) return fetchOptions.method;
	if (body && Object.keys(body).length > 0) return "POST";
	return "GET";
}
function createDynamicPathProxy(routes, client, knownPathMethods, atoms, atomListeners) {
	function createProxy(path = []) {
		return new Proxy(function() {}, {
			get(_, prop) {
				if (typeof prop !== "string") return;
				if (prop === "then" || prop === "catch" || prop === "finally") return;
				const fullPath = [...path, prop];
				let current = routes;
				for (const segment of fullPath) if (current && typeof current === "object" && segment in current) current = current[segment];
				else {
					current = void 0;
					break;
				}
				if (typeof current === "function") return current;
				if (isAtom(current)) return current;
				return createProxy(fullPath);
			},
			apply: async (_, __, args) => {
				const routePath = "/" + path.map(toKebabCase).join("/");
				const arg = args[0] || {};
				const fetchOptions = args[1] || {};
				const { query, fetchOptions: argFetchOptions, ...body } = arg;
				const options = {
					...fetchOptions,
					...argFetchOptions
				};
				const method = getMethod(routePath, knownPathMethods, arg);
				return await client(routePath, {
					...options,
					body: method === "GET" ? void 0 : {
						...body,
						...options?.body || {}
					},
					query: query || options?.query,
					method,
					async onSuccess(context) {
						await options?.onSuccess?.(context);
						if (!atomListeners || options.disableSignal) return;
						/**
						* We trigger listeners
						*/
						const matches = atomListeners.filter((s) => s.matcher(routePath));
						if (!matches.length) return;
						const visited = /* @__PURE__ */ new Set();
						for (const match of matches) {
							const signal = atoms[match.signal];
							if (!signal) return;
							if (visited.has(match.signal)) continue;
							visited.add(match.signal);
							/**
							* To avoid race conditions we set the signal in a setTimeout
							*/
							const val = signal.get();
							setTimeout(() => {
								signal.set(!val);
							}, 10);
							match.callback?.(routePath);
						}
					}
				});
			}
		});
	}
	return createProxy();
}
/**
* Subscribe to store changes and get store's value.
*
* Can be used with store builder too.
*
* ```js
* import { useStore } from 'nanostores/react'
*
* import { router } from '../store/router'
*
* export const Layout = () => {
*   let page = useStore(router)
*   if (page.route === 'home') {
*     return <HomePage />
*   } else {
*     return <Error404 />
*   }
* }
* ```
*
* @param store Store instance.
* @returns Store value.
*/
function useStore(store, options = {}) {
	const snapshotRef = (0, import_react.useRef)(store.get());
	const { keys, deps = [store, keys] } = options;
	const subscribe = (0, import_react.useCallback)((onChange) => {
		const emitChange = (value) => {
			if (snapshotRef.current === value) return;
			snapshotRef.current = value;
			onChange();
		};
		emitChange(store.value);
		if (keys?.length) return listenKeys(store, keys, emitChange);
		return store.listen(emitChange);
	}, deps);
	const get = () => snapshotRef.current;
	return (0, import_react.useSyncExternalStore)(subscribe, get, get);
}
function getAtomKey(str) {
	return `use${capitalizeFirstLetter(str)}`;
}
function createAuthClient(options) {
	const { pluginPathMethods, pluginsActions, pluginsAtoms, $fetch, $store, atomListeners } = getClientConfig(options);
	const resolvedHooks = {};
	for (const [key, value] of Object.entries(pluginsAtoms)) resolvedHooks[getAtomKey(key)] = () => useStore(value);
	return createDynamicPathProxy({
		...pluginsActions,
		...resolvedHooks,
		$fetch,
		$store
	}, $fetch, pluginPathMethods, pluginsAtoms, atomListeners);
}
/**
* The sign-out sequence used by `src/lib/auth/client.ts`, kept here as a pure
* module so its effects can be unit-tested (`node --test` only covers
* `scripts/`), the same split `migration-plan.mjs` uses for the two appliers.
*
* The two environments authenticate differently, so they need different
* answers to "the server did not reply":
*
* - **Live preview** — a partitioned iframe with no readable session cookie;
*   the session rides the bearer token in `sessionStorage`. Dropping that token
*   IS being signed out, so the server call is best effort and a wedged request
*   must never strand the button. This is where the hang actually happens.
* - **Deployed** — the session rides an HttpOnly `__Host-` cookie that JS
*   cannot delete. ONLY a completed sign-out response clears it, and
*   `server.ts` enables `session.cookieCache` (maxAge 300), so `/get-session`
*   would keep answering from the cached cookie for minutes afterwards.
*   Redirecting on a timeout would show the visitor "signed out" while their
*   session is still live — so here we fail loudly instead of pretending.
*/
/**
* Live preview: aggressive, because the local clear is what signs the user out.
* The same-origin POST normally answers in tens of ms; lower would start
* abandoning slow-but-working sign-outs for no gain.
*/
var PREVIEW_SIGN_OUT_TIMEOUT_MS = 1500;
/**
* Deployed: generous, because only the server can end this session — but still
* bounded, so a wedged request reports failure the visitor can retry instead of
* spinning forever. A sign-out still unanswered at 10s is not going to land.
*/
var DEPLOYED_SIGN_OUT_TIMEOUT_MS = 1e4;
/**
* How long to wait for a sign-out in this environment. Every sign-out network
* call picks its bound here, so the preview/deployed split cannot drift apart
* between callers.
* @param {boolean} livePreview
* @returns {number}
*/
function signOutTimeoutMs(livePreview) {
	return livePreview ? PREVIEW_SIGN_OUT_TIMEOUT_MS : DEPLOYED_SIGN_OUT_TIMEOUT_MS;
}
/**
* Run `start()` but give up after `timeoutMs`, reporting which happened. Never
* rejects — callers decide what a failure means, and a `try/catch` around an
* `await` does nothing for a promise that never settles.
* @param {() => unknown} start
* @param {number} timeoutMs
* @returns {Promise<"ok" | "failed" | "timeout">}
*/
function settleWithin(start, timeoutMs) {
	return new Promise((resolve) => {
		const timer = setTimeout(() => resolve("timeout"), timeoutMs);
		/** @param {"ok" | "failed"} outcome */
		const done = (outcome) => {
			clearTimeout(timer);
			resolve(outcome);
		};
		try {
			Promise.resolve(start()).then(() => done("ok"), () => done("failed"));
		} catch {
			done("failed");
		}
	});
}
/**
* @typedef {object} SignOutSteps
* @property {boolean} livePreview Whether the app is the sandbox preview iframe.
* @property {boolean} hasBearer Whether a preview bearer token is stored.
* @property {() => unknown} requestSignOut Ask the server to end the session; must reject on a failed response.
* @property {() => void} clearToken Drop the stored bearer token.
* @property {() => void} redirect Leave the page.
* @property {number} [timeoutMs]
*/
/**
* End the session, then clear the local token and redirect.
*
* In the live preview those last two always run. When deployed they run only if
* the server confirmed, because nothing else can clear the cookie — a failed or
* timed-out sign-out throws rather than reporting a sign-out that did not
* happen.
* @param {SignOutSteps} steps
* @returns {Promise<void>}
*/
async function runSignOut({ livePreview, hasBearer, requestSignOut, clearToken, redirect, timeoutMs }) {
	if (livePreview) {
		if (hasBearer) await settleWithin(requestSignOut, timeoutMs ?? signOutTimeoutMs(livePreview));
		clearToken();
		redirect();
		return;
	}
	const outcome = await settleWithin(requestSignOut, timeoutMs ?? signOutTimeoutMs(livePreview));
	if (outcome !== "ok") throw new Error(outcome === "timeout" ? "Sign-out timed out — you are still signed in. Please try again." : "Sign-out failed — you are still signed in. Please try again.");
	clearToken();
	redirect();
}
/**
* @typedef {object} PreSignInSteps
* @property {boolean} livePreview Whether the app is the sandbox preview iframe.
* @property {boolean} hasBearer Whether a preview bearer token is stored.
* @property {() => unknown} requestSignOut Ask the server to end any prior session.
* @property {() => void} clearToken Drop the stored bearer token.
* @property {number} [timeoutMs]
*/
/**
* Drop any prior session before a new sign-in starts, so switching providers
* actually switches identity.
*
* Deliberately BEST EFFORT — unlike `runSignOut` this never throws. It also
* runs when there is no prior session at all, so treating a failure as fatal
* would block first-time sign-in on a transport hiccup, for a visitor with no
* session to protect. The subsequent OAuth flow issues a fresh session either
* way. Only the wait is bounded, and by the same per-environment rule as
* `runSignOut`: a deployed session dies server-side, so it gets the full
* window rather than the preview's aggressive one.
* @param {PreSignInSteps} steps
* @returns {Promise<void>}
*/
async function runPreSignInSignOut({ livePreview, hasBearer, requestSignOut, clearToken, timeoutMs }) {
	if (hasBearer || !livePreview) await settleWithin(requestSignOut, timeoutMs ?? signOutTimeoutMs(livePreview));
	clearToken();
}
/**
* Better Auth client for this React SPA (browser-side).
*
* Talks to this app's OWN Better Auth at same-origin `/api/auth/*`. In the live
* preview the app is an embedded iframe with PARTITIONED cookies, so after a
* popup sign-in it can't read the session cookie — it authenticates with a
* bearer token instead (captured from the popup, see `signIn`). The `onRequest`
* hook attaches that token when present; when deployed (cookie auth) no token
* is stored, so nothing changes.
*
* To sign out call `signOut()` below, NOT `authClient.signOut()`: the raw call
* leaves the bearer token in place, and `onRequest` keeps re-attaching it, so
* the visitor stays signed in.
*/
function authBaseURL() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? `${window.location.origin}${prefix}` : void 0;
}
var baseURL = authBaseURL();
var authClient = createAuthClient({
	...baseURL ? { baseURL } : {},
	plugins: [genericOAuthClient()],
	fetchOptions: { onRequest(ctx) {
		const token = getBearerToken();
		if (token) ctx.headers.set("Authorization", `Bearer ${token}`);
		return ctx;
	} }
});
var BEARER_KEY = "grok-auth.bearer-token";
/** The stored preview bearer token, or null. */
function getBearerToken() {
	if (typeof window === "undefined") return null;
	try {
		return window.sessionStorage.getItem(BEARER_KEY);
	} catch {
		return null;
	}
}
function setBearerToken(token) {
	if (typeof window === "undefined") return;
	try {
		if (token) window.sessionStorage.setItem(BEARER_KEY, token);
		else window.sessionStorage.removeItem(BEARER_KEY);
	} catch {}
}
/**
* The sandbox live preview runs this app inside an iframe on a `*.grok-sandbox.com`
* host, where a full-page redirect to the broker can't work — so sign-in uses a
* popup there and a normal redirect everywhere else.
*/
function inLivePreview() {
	if (typeof window === "undefined") return false;
	if (window.location.hostname.endsWith(".grok-sandbox.com")) return true;
	return Boolean(previewPathPrefix(window.location.hostname, window.location.pathname));
}
/**
* Start sign-in with one upstream provider (`providerId` from `GROK_PROVIDERS`),
* federating through the Grok auth broker.
*
* - **Live preview** (`*.grok-sandbox.com` iframe): opens a POPUP to
*   `/auth/popup`, served by the template Vite plugin (see `vite.config.ts` +
*   `popup.server.ts`) — 302s to the broker/upstream login (no app chrome) and,
*   on return, posts the session bearer token back. We store it and refresh the
*   session; no top-level navigation of the iframe to the broker.
* - **Deployed** (and local non-iframe): a normal full-page redirect into the broker.
*
* Either way it clears any existing local session FIRST so switching providers
* actually switches identity.
*/
async function signIn(providerId, opts = {}) {
	const callbackURL = opts.callbackURL ?? "/";
	const errorCallbackURL = opts.errorCallbackURL ?? "/";
	const popup = inLivePreview() ? openSignInPopup(providerId) : null;
	await runPreSignInSignOut({
		livePreview: inLivePreview(),
		hasBearer: Boolean(getBearerToken()),
		requestSignOut: () => authClient.signOut(),
		clearToken: () => setBearerToken(null)
	});
	if (inLivePreview()) {
		if (!popup) throw new Error("Pop-up blocked — allow pop-ups for sign-in");
		const token = await waitForPopupToken(popup);
		if (!token) throw new Error("Sign-in was cancelled or failed");
		setBearerToken(token);
		try {
			await authClient.getSession();
		} catch {}
		if (typeof window !== "undefined") {
			const next = withPreviewPrefix(callbackURL);
			const dest = new URL(next, window.location.href);
			if (dest.pathname !== window.location.pathname || dest.search !== window.location.search) window.location.assign(next);
		}
		return;
	}
	const { data, error } = await authClient.signIn.oauth2({
		providerId,
		callbackURL,
		errorCallbackURL
	});
	if (error) throw new Error(error.message ?? "Sign-in failed");
	if (data?.url) window.location.href = data.url;
}
/**
* Open `/auth/popup` in a new window. Must run synchronously inside the click
* handler (no await before this). The path is served by the template Vite
* plugin (`authPopupPlugin` in vite.config.ts) — NOT by a React route.
*
* Opens the real URL directly (not about:blank → assign). From a cross-origin
* iframe the about:blank dance often fails on the first click and the window
* ends up showing the app shell.
*/
function openSignInPopup(providerId) {
	const url = `${window.location.origin}${previewPathPrefix(window.location.hostname, window.location.pathname) ?? ""}/auth/popup?providerId=${encodeURIComponent(providerId)}`;
	const name = `grok-signin-${Date.now()}`;
	return window.open(url, name, "popup,width=500,height=650");
}
/**
* Wait for the popup's completion page to postMessage the session bearer (or
* for the user to dismiss the popup).
*/
function waitForPopupToken(popup) {
	return new Promise((resolve) => {
		const origin = window.location.origin;
		let settled = false;
		let closeTimer;
		const settle = (token) => {
			if (settled) return;
			settled = true;
			cleanup();
			resolve(token);
		};
		const onMessage = (event) => {
			if (event.origin !== origin) return;
			const data = event.data;
			if (!data || data.source !== "grok-auth-popup") return;
			settle(data.token ?? null);
		};
		const pollTimer = window.setInterval(() => {
			if (!popup.closed) return;
			window.clearInterval(pollTimer);
			closeTimer = window.setTimeout(() => settle(null), 400);
		}, 300);
		function cleanup() {
			window.clearInterval(pollTimer);
			if (closeTimer !== void 0) window.clearTimeout(closeTimer);
			window.removeEventListener("message", onMessage);
		}
		window.addEventListener("message", onMessage);
	});
}
/**
* Sign out of THIS app's local session, clear the preview token, then redirect.
*
* Use this, never `authClient.signOut()` — see the note on `authClient`.
* Sequencing lives in `scripts/sign-out-plan.mjs` so it can be unit-tested.
*
* **Rejects when deployed if the server never confirms.** There the session is
* an HttpOnly cookie only the server can clear, so redirecting anyway would
* report a sign-out that did not happen. `<UserButton />` handles that for you;
* a hand-rolled control must catch it and let the visitor retry. In the live
* preview the local clear is sufficient, so it always resolves.
*/
async function signOut(redirectTo = "/") {
	await runSignOut({
		livePreview: inLivePreview(),
		hasBearer: Boolean(getBearerToken()),
		requestSignOut: async () => {
			const { error } = await authClient.signOut();
			if (error) throw new Error(error.message ?? "Sign-out failed");
		},
		clearToken: () => setBearerToken(null),
		redirect: () => {
			window.location.href = withPreviewPrefix(redirectTo);
		}
	});
}
/**
* Current user + loading state. Same behavior in live preview and when deployed:
*   - Auth enabled -> the real signed-in user; `user` is `null` while
*                            the session resolves (`isPending: true`) and when
*                            signed out (`isPending: false`). Session comes from
*                            Better Auth `useSession()` → `/api/auth/get-session`
*                            (cookie when deployed; bearer in live preview).
*   - Auth disabled (`VITE_AUTH_ENABLED=false`) -> `DEV_USER`, never pending.
*
* Protect a route by waiting out `isPending` before acting on `user` —
* redirecting on `user: null` alone bounces signed-in visitors to sign-in on
* every hard reload:
*
*   import { RedirectToSignIn } from "@/lib/auth/gates";
*   const { user, isPending } = useCurrentUserState();
*   if (isPending) return null;              // still resolving — don't redirect yet
*   if (!user) return <RedirectToSignIn />;  // definitely signed out
*
* `authEnabled` is a module-level constant fixed at load, so the guarded hook
* call keeps a stable hook order across every render of a given component.
*/
function useCurrentUserState() {
	return useSessionUserState();
}
function useSessionUserState() {
	const { data, isPending } = authClient.useSession();
	const id = data?.user.id;
	const displayName = data?.user.name ?? null;
	const primaryEmail = data?.user.email ?? null;
	const profileImageUrl = data?.user.image ?? null;
	const user = (0, import_react.useMemo)(() => id ? {
		id,
		displayName,
		primaryEmail,
		profileImageUrl,
		isDevFallback: false
	} : null, [
		id,
		displayName,
		primaryEmail,
		profileImageUrl
	]);
	return (0, import_react.useMemo)(() => ({
		user,
		isPending
	}), [user, isPending]);
}
function LessonExtras({ moduleId, assessmentId }) {
	const { checkout, me } = useAcademy();
	if (me?.billing?.mode === "demo") return null;
	const keys = activeKeys(me?.billing);
	const member = keys.has("academy") || keys.has("plus");
	const ownsChapter = moduleId === "C01" || member || keys.has(`module:${moduleId}`);
	const items = [];
	if (!ownsChapter) items.push({
		id: "module",
		label: "This chapter",
		amount: 7,
		product: `module:${moduleId}`,
		title: "This chapter"
	});
	if (!member && !keys.has("toolkit")) items.push({
		id: "sheets",
		label: "Worksheets",
		amount: 5,
		product: "toolkit",
		title: "Worksheets"
	});
	if (!keys.has("tutor_pack")) items.push({
		id: "tutor",
		label: "50 questions",
		amount: 5,
		product: "tutor_pack",
		title: "50 tutor replies"
	});
	if (!items.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "extras-block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "offer-row",
			"aria-label": "Optional extras",
			children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => checkout(item.product, item.title, item.amount),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: ["A$", item.amount] })]
			}, item.id))
		}), !ownsChapter && assessmentId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			className: "text-link",
			href: "/pricing",
			children: "Or a membership"
		})]
	});
}
function Landing({ ready: _ready = false, retryCatalog }) {
	const { identity, me, loadError } = useAcademy();
	const learnerHref = identity ? me?.profile ? "/dashboard" : "/onboarding" : "/signup";
	const cta = identity && me?.profile ? "Continue" : "Join the beta";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "front",
			"aria-label": "Welcome to fleshsesh academy",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					className: "front-still",
					src: "/images/academy-hero.webp",
					alt: ""
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "front-shade",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "front-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "front-kicker",
							children: "18+"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
							"Curiosity.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Confidence.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Connection." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Private lessons for adults. Consent, bodies, and how to say what you mean." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "front-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
								href: learnerHref,
								children: [cta, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 18 })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								className: "front-text",
								href: "/library",
								children: "See the lessons"
							})]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "front-doors",
			"aria-label": "Where to begin",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Begin anywhere." }),
				loadError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorPanel, {
					message: loadError,
					retry: retryCatalog
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "door-row",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "door",
							href: "/courses/C01",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/images/teachings/consent.webp",
								alt: ""
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Free" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Consent" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Choice, a clear no, and how to check in." })
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "door",
							href: "/tutor",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/images/teachings/listen.webp",
								alt: ""
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Nine tutors" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "A question" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ask one thing. Your private life can stay out of it." })
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "door",
							href: "/library",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/images/connection.webp",
								alt: ""
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "18 topics" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "The lessons" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "A short film, a spoken teaching, then the notes if you want them." })
							] })]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "front-close",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Come in when you are ready." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Pre-launch beta. No subscription and no card." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
					href: learnerHref,
					children: [cta, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 18 })]
				})
			]
		})
	] });
}
function Library() {
	const { catalog, loadError } = useAcademy();
	const [query, setQuery] = (0, import_react.useState)("");
	const [filter, setFilter] = (0, import_react.useState)("all");
	const modules = catalog?.modules.filter((m) => (filter === "all" || m.kind === filter || filter === "free" && m.id === "C01") && `${m.title} ${m.summary}`.toLowerCase().includes(query.toLowerCase())) || [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-section",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
				kicker: "THE COURSE LIBRARY",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Follow your ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "curiosity." })] }),
				description: "18 films. Start anywhere."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "library-tools",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "filter-tabs",
					"aria-label": "Filter modules",
					children: [
						["all", "All topics"],
						["core", "Foundations"],
						["elective", "Deep dives"],
						["free", "Free to explore"]
					].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: filter === id ? "active" : "",
						onClick: () => setFilter(id),
						"aria-pressed": filter === id,
						children: label
					}, id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "search-box",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 17 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: query,
						onChange: (e) => setQuery(e.target.value),
						placeholder: "Find something on your mind…",
						"aria-label": "Search modules"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "results-label",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					modules.length,
					" ",
					modules.length === 1 ? "topic" : "topics"
				] })
			}),
			loadError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorPanel, { message: loadError }) : !catalog ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {}) : modules.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "course-grid posters",
				children: modules.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModuleCard, {
					module: m,
					compact: true
				}, m.id))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "empty-state",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 28 }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "A different way to ask?" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Try a broader word, like consent, relationships or bodies." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button outline",
						onClick: () => {
							setQuery("");
							setFilter("all");
						},
						children: "Show all topics"
					})
				]
			})
		]
	});
}
function Course({ id }) {
	const { catalog, me } = useAcademy();
	const module = catalog?.modules.find((m) => m.id === id);
	if (!catalog) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {});
	if (!module) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-section",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorPanel, { message: "That module isn’t in the current curriculum." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
			href: "/library",
			children: ["Back to the course library", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
		})]
	});
	const art = moduleArt[id] || moduleArt.C01;
	const completed = me?.progress?.completedLessonIds || [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-section",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				className: "text-link back-link",
				href: "/library",
				children: "← All topics"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "course-detail-hero",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "eyebrow",
						children: [
							module.kind === "core" ? "FOUNDATIONS" : "DEEP DIVE",
							" / ",
							id
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
						art.short.split(" & ")[0],
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: art.short.includes(" & ") ? "& " + art.short.split(" & ").slice(1).join(" & ") : "On your terms." })
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "course-detail-meta",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 16 }),
								module.lessonCount,
								" lessons"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [module.durationMinutes, " minutes"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: id === "C01" ? "Free to explore" : catalog.mode === "pilot" ? "Membership or A$7" : "Included in membership" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
						href: `/learn/${module.lessons[0]?.id}`,
						children: ["Start this chapter", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `detail-art ${art.tone}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: `/images/${art.image}.webp`,
						alt: ""
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "course-lessons",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-list",
					children: [module.lessons.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						href: `/learn/${l.id}`,
						className: "lesson-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `lesson-index ${completed.includes(l.id) ? "done" : ""}`,
								children: completed.includes(l.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 17 }) : String(i + 1).padStart(2, "0")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
								"LESSON ",
								i + 1,
								" · ",
								l.durationMinutes,
								" MIN"
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: l.title })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 20 })
						]
					}, l.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						href: `/assessment/${module.assessmentId}`,
						className: "lesson-row assessment-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "lesson-index",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 20 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "MAKE IT STICK" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Chapter knowledge check" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: id === "C01" ? "Free, after the lessons" : "Included with this chapter" })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 20 })
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LessonExtras, {
					moduleId: id,
					assessmentId: module.assessmentId
				})]
			})
		]
	});
}
function About() {
	const { identity, me } = useAcademy();
	const href = identity ? me?.profile ? "/dashboard" : "/onboarding" : "/signup";
	const label = identity && me?.profile ? "Continue learning" : "Join the beta";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-section about-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
				kicker: "THE ACADEMY",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"A quieter way",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "to learn this." })
				] }),
				description: "fleshsesh academy is a private learning space for adults. The idea is curiosity, confidence and connection, taught without asking you to perform your private life."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "about-concept",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "eyebrow",
							children: "THE CONCEPT"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Lessons, not a confession." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Most people were never given a clear adult conversation about consent, bodies, and how to say what they mean. The Academy is that conversation, built as a course. You can learn alone. You do not have to describe a history, send an image, or involve anyone else." })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "eyebrow",
							children: "THE APPROACH"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "A film, a voice, then the notes." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Each lesson is a short film, a spoken teaching, and written notes if you want them. Examples stay fictional. A limit can be the whole answer. The consent chapter is free. The rest is written, and it is not for sale in this pre-launch beta." })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
				className: "about-steps",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Look." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Start with consent, or browse the lesson list." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Join the beta." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "An email and a password. No card, and no live subscription." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Tell us." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "The feedback box on every page is for what is broken, unclear, or missing." })] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "about-stills",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/images/boundaries.webp",
						alt: "Two people keeping a respectful distance",
						loading: "lazy"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { children: "A limit can be kind." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/images/bodies.webp",
						alt: "Ceramic vessels of different shapes",
						loading: "lazy"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { children: "Bodies are not a standard size." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/images/wellbeing.webp",
						alt: "A quiet still life in warm light",
						loading: "lazy"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { children: "Care is allowed to be ordinary." })] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "about-lines",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The completion certificate, when you earn one, is adult education. It is not an Australian qualification, a licence, or professional registration." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "about-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
						href,
						children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
						href: "/library",
						variant: "outline",
						children: ["See the lessons", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
					})]
				})]
			})
		]
	});
}
var STORAGE_KEY = "fsa:motion:v1";
var PREFERENCE_EVENT = "fsa:motion-preference";
var REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
var EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
/** Soft light behind the page. Decorative only; never blocks clicks or reading. */
function LiveSky({ variant = "page" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `live-sky live-sky-${variant}`,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "live-orb live-orb-lilac" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "live-orb live-orb-coral" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "live-orb live-orb-plum" }),
			variant === "page" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "live-petals" })
		]
	});
}
var memoryPreference = null;
function readPreference() {
	if (memoryPreference !== null) return memoryPreference;
	try {
		return window.localStorage.getItem(STORAGE_KEY) === "paused" ? "paused" : "system";
	} catch {
		return "system";
	}
}
function getSnapshot() {
	return `${typeof window.matchMedia !== "function" || window.matchMedia(REDUCED_QUERY).matches ? "reduced" : "full"}:${readPreference()}`;
}
function getServerSnapshot() {
	return "pending";
}
function subscribe(onChange) {
	const media = typeof window.matchMedia === "function" ? window.matchMedia(REDUCED_QUERY) : null;
	const onStorage = (event) => {
		if (event.key !== null && event.key !== STORAGE_KEY) return;
		memoryPreference = null;
		onChange();
	};
	if (media?.addEventListener) media.addEventListener("change", onChange);
	else media?.addListener(onChange);
	window.addEventListener("storage", onStorage);
	window.addEventListener(PREFERENCE_EVENT, onChange);
	return () => {
		if (media?.removeEventListener) media.removeEventListener("change", onChange);
		else media?.removeListener(onChange);
		window.removeEventListener("storage", onStorage);
		window.removeEventListener(PREFERENCE_EVENT, onChange);
	};
}
function writePreference(preference) {
	memoryPreference = preference;
	try {
		window.localStorage.setItem(STORAGE_KEY, preference);
		memoryPreference = null;
	} catch {}
	window.dispatchEvent(new Event(PREFERENCE_EVENT));
}
var REVEAL_SELECTOR = [
	".section-heading",
	".page-heading",
	".course-card",
	".manifesto-art",
	".manifesto-copy",
	".how-step",
	".tutor-feature > div",
	".membership-intro > div",
	".membership-price",
	".numbers-band > div",
	".closing > .eyebrow",
	".closing > h2",
	".closing > .button",
	".library-feature",
	".course-detail-hero > div",
	".detail-art",
	".dashboard-grid > *",
	".stat-grid > .stat-card",
	".dashboard-bottom > *",
	".badge-card",
	".certificate-section > div",
	".assessment-result",
	".price-card",
	".micro-purchase-card",
	".tutor-persona",
	".resource-card",
	".demo-feature",
	".lesson-stage",
	".lesson-listen",
	".about-image",
	".faq",
	".campus-reel figure",
	".how-step",
	".about-stills figure"
].join(",");
var PROTECTED_CONTENT = ".reading-surface, .assessment-form, .chat-history, .worksheet-content, form";
var STAGGER_SELECTOR = ".course-card, .how-step, .stat-card, .numbers-band > div, .price-card, .tutor-persona, .demo-feature, .resource-card, .badge-card, .campus-reel figure, .about-stills figure";
var COMPLETION_MESSAGE = /\b(?:chapter|lesson)\s+complete(?:d)?\b|\bcertificate\b.*\b(?:issued|earned|ready)\b/i;
/** Presentation only: never gates content, navigation, progress, or payments. */
function MotionDirector({ routeKey, ready }) {
	const snapshot = (0, import_react.useSyncExternalStore)(subscribe, getSnapshot, getServerSnapshot);
	const resolved = snapshot !== "pending";
	const reduced = snapshot.startsWith("reduced:");
	const paused = snapshot.endsWith(":paused");
	const active = ready && resolved && !reduced && !paused;
	const previousRoute = (0, import_react.useRef)(null);
	const revealed = (0, import_react.useRef)(/* @__PURE__ */ new WeakSet());
	const heroSeen = (0, import_react.useRef)(/* @__PURE__ */ new WeakSet());
	const resultSeen = (0, import_react.useRef)(/* @__PURE__ */ new WeakSet());
	(0, import_react.useEffect)(() => {
		const root = document.documentElement;
		const previous = root.getAttribute("data-motion");
		root.setAttribute("data-motion", active ? "on" : "off");
		return () => {
			if (previous === null) root.removeAttribute("data-motion");
			else root.setAttribute("data-motion", previous);
		};
	}, [active]);
	(0, import_react.useEffect)(() => {
		const routeChanged = previousRoute.current !== null && previousRoute.current !== routeKey;
		previousRoute.current = routeKey;
		if (!active) return;
		const found = document.getElementById("main");
		if (!found) return;
		const main = found;
		let disposed = false;
		let scanFrame = 0;
		const animations = /* @__PURE__ */ new Map();
		const observing = /* @__PURE__ */ new WeakSet();
		const pendingResults = /* @__PURE__ */ new WeakSet();
		function animate(element, frames, options) {
			if (!element || disposed || !element.isConnected || typeof element.animate !== "function") return;
			if (document.visibilityState === "hidden" || element.contains(document.activeElement)) return;
			try {
				const animation = element.animate(frames, {
					easing: EASE_OUT,
					fill: "none",
					...options
				});
				animations.set(animation, element);
				const forget = () => animations.delete(animation);
				animation.addEventListener("finish", forget, { once: true });
				animation.addEventListener("cancel", forget, { once: true });
			} catch {}
		}
		function fadeUp(element, duration = 520, delay = 0, distance = 14) {
			const style = window.getComputedStyle(element);
			const endOpacity = Number.parseFloat(style.opacity) || 1;
			const baseTransform = style.transform === "none" ? "" : style.transform;
			const opacityOnly = element.matches(".course-card, .badge-card");
			animate(element, [{
				opacity: endOpacity * .82,
				...opacityOnly ? {} : { transform: `translateY(${distance}px) ${baseTransform}`.trim() }
			}, {
				opacity: endOpacity,
				...opacityOnly ? {} : { transform: baseTransform || "none" }
			}], {
				duration,
				delay,
				fill: delay ? "backwards" : "none"
			});
		}
		function settleIcon(element) {
			if (!element) return;
			const base = window.getComputedStyle(element).transform;
			const suffix = base === "none" ? "" : ` ${base}`;
			animate(element, [
				{
					transform: `scale(0.86)${suffix}`,
					opacity: .65
				},
				{
					transform: `scale(1.06)${suffix}`,
					opacity: 1,
					offset: .6
				},
				{
					transform: base === "none" ? "scale(1)" : base,
					opacity: 1
				}
			], { duration: 580 });
		}
		function reveal(element) {
			if (revealed.current.has(element) || element.closest(PROTECTED_CONTENT)) return;
			revealed.current.add(element);
			if (element.classList.contains("fsa-reveal")) window.requestAnimationFrame(() => element.classList.add("fsa-in"));
			else fadeUp(element, element.matches(".assessment-result") ? 350 : 640, 0, 18);
			if (pendingResults.has(element)) {
				pendingResults.delete(element);
				settleIcon(element.querySelector(".result-icon > svg"));
			}
		}
		function arm(element) {
			if (revealed.current.has(element) || observing.has(element) || element.closest(PROTECTED_CONTENT)) return;
			if (element.getBoundingClientRect().top < window.innerHeight) {
				revealed.current.add(element);
				return;
			}
			element.classList.add("fsa-reveal");
			if (element.matches(STAGGER_SELECTOR) && element.parentElement) {
				const index = Array.from(element.parentElement.children).indexOf(element);
				const step = Math.min(Math.max(index, 0), 3);
				if (step) element.classList.add(`fsa-d${step}`);
			}
			if (!intersection) {
				reveal(element);
				return;
			}
			observing.add(element);
			intersection.observe(element);
		}
		const intersection = typeof IntersectionObserver === "function" ? new IntersectionObserver((entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				intersection?.unobserve(entry.target);
				reveal(entry.target);
			}
		}, {
			threshold: .08,
			rootMargin: "0px 0px -32px 0px"
		}) : null;
		function discover(initial) {
			if (disposed) return;
			const hero = main?.querySelector(".hero");
			if (hero && !heroSeen.current.has(hero)) {
				heroSeen.current.add(hero);
				const rect = hero.getBoundingClientRect();
				if (rect.bottom > 0 && rect.top < window.innerHeight) {
					for (const [selector, delay] of [
						[".hero-promo", 0],
						[".hero-kicker", 60],
						["h1", 130],
						[".hero-content > p", 210],
						[".hero-actions", 280],
						[".hero-trust", 350],
						[".hero-scroll", 450]
					]) {
						const element = hero.querySelector(selector);
						if (element) fadeUp(element, 650, delay, selector === "h1" ? 18 : 10);
					}
					const orbit = hero.querySelector(".hero-orbit");
					if (orbit) {
						const opacity = Number.parseFloat(window.getComputedStyle(orbit).opacity) || 1;
						animate(orbit, [{ opacity: opacity * .45 }, { opacity }], {
							duration: 1600,
							delay: 180,
							fill: "backwards"
						});
					}
				}
			}
			for (const element of main?.querySelectorAll(REVEAL_SELECTOR) || []) {
				if (element.closest(PROTECTED_CONTENT)) continue;
				if (element.matches(".assessment-result") && !resultSeen.current.has(element)) {
					resultSeen.current.add(element);
					if (!initial && element.classList.contains("passed")) pendingResults.add(element);
				}
				if (revealed.current.has(element) || observing.has(element)) continue;
				if (initial && element.getBoundingClientRect().bottom <= 0) {
					revealed.current.add(element);
					continue;
				}
				arm(element);
			}
		}
		if (routeChanged && routeKey !== "/") animate(main, [{ opacity: .88 }, { opacity: 1 }], { duration: 190 });
		discover(true);
		const mutations = typeof MutationObserver === "function" ? new MutationObserver((records) => {
			if (!records.some((record) => Array.from(record.addedNodes).some((node) => node instanceof Element && (node.matches(`${REVEAL_SELECTOR},.hero`) || node.querySelector(`${REVEAL_SELECTOR},.hero`)))) || scanFrame) return;
			scanFrame = window.requestAnimationFrame(() => {
				scanFrame = 0;
				discover(false);
			});
		}) : null;
		mutations?.observe(main, {
			childList: true,
			subtree: true
		});
		const parallaxSelector = ".manifesto-art > img, .library-feature > img, .detail-art > img, .demo-visual > img, .auth-art > img, .onboarding-image > img";
		let parallaxFrame = 0;
		function paintParallax() {
			parallaxFrame = 0;
			if (disposed || document.visibilityState === "hidden") return;
			const view = window.innerHeight || 1;
			const depth = view < 760 || window.innerWidth < 760 ? .45 : 1;
			const drift = Math.max(-36, Math.min(36, window.scrollY * .16 * depth));
			document.documentElement.style.setProperty("--fsa-hero", `${-drift}px`);
			document.documentElement.style.setProperty("--fsa-campus", `${-drift * .55}px`);
			const petal = main.querySelector(".hero-image");
			if (petal instanceof HTMLElement) {
				petal.classList.add("fsa-parallax", "fsa-parallax-flat");
				petal.style.setProperty("--fsa-shift", `${drift * .4}px`);
			}
			for (const node of main.querySelectorAll(parallaxSelector)) {
				if (!(node instanceof HTMLElement)) continue;
				const rect = node.getBoundingClientRect();
				if (rect.bottom < -120 || rect.top > view + 120) continue;
				const progress = (rect.top + rect.height / 2 - view / 2) / view;
				const shift = Math.max(-24, Math.min(24, progress * -18 * depth));
				node.classList.add("fsa-parallax");
				node.style.setProperty("--fsa-shift", `${shift}px`);
			}
		}
		function requestParallax() {
			if (parallaxFrame || disposed) return;
			parallaxFrame = window.requestAnimationFrame(paintParallax);
		}
		paintParallax();
		window.addEventListener("scroll", requestParallax, { passive: true });
		window.addEventListener("resize", requestParallax);
		const toast = document.querySelector(".academy .toast");
		let previousToast = toast?.textContent?.trim() || "";
		const toastMutations = toast && typeof MutationObserver === "function" ? new MutationObserver(() => {
			const message = toast.textContent?.trim() || "";
			const changed = message !== previousToast;
			previousToast = message;
			if (!changed || !toast.classList.contains("show") || !COMPLETION_MESSAGE.test(message)) return;
			settleIcon(toast.querySelector(":scope > svg"));
			if (/\bcertificate\b/i.test(message)) settleIcon(main.querySelector(".certificate-illustration > svg"));
			else settleIcon(main.querySelector(".lesson-complete > .button > svg"));
		}) : null;
		if (toast) toastMutations?.observe(toast, {
			childList: true,
			subtree: true,
			characterData: true,
			attributes: true,
			attributeFilter: ["class"]
		});
		function onFocus(event) {
			if (!(event.target instanceof Element)) return;
			for (const [animation, element] of animations) if (element.contains(event.target)) animation.cancel();
		}
		function cancelWhenHidden() {
			if (document.visibilityState !== "hidden") return;
			for (const animation of animations.keys()) animation.cancel();
			animations.clear();
		}
		document.addEventListener("focusin", onFocus);
		document.addEventListener("visibilitychange", cancelWhenHidden);
		return () => {
			disposed = true;
			intersection?.disconnect();
			mutations?.disconnect();
			toastMutations?.disconnect();
			window.cancelAnimationFrame(scanFrame);
			window.cancelAnimationFrame(parallaxFrame);
			window.removeEventListener("scroll", requestParallax);
			window.removeEventListener("resize", requestParallax);
			document.documentElement.style.removeProperty("--fsa-hero");
			document.documentElement.style.removeProperty("--fsa-campus");
			main.querySelectorAll(".fsa-parallax").forEach((element) => {
				element.classList.remove("fsa-parallax", "fsa-parallax-flat");
				if (element instanceof HTMLElement) element.style.removeProperty("--fsa-shift");
			});
			document.removeEventListener("focusin", onFocus);
			document.removeEventListener("visibilitychange", cancelWhenHidden);
			for (const animation of animations.keys()) animation.cancel();
			animations.clear();
			main.querySelectorAll(".fsa-reveal").forEach((element) => {
				element.classList.remove("fsa-reveal", "fsa-in", "fsa-d1", "fsa-d2", "fsa-d3");
			});
		};
	}, [active, routeKey]);
	if (!ready || !resolved) return null;
	const label = reduced ? "Reduced motion" : paused ? "Resume motion" : "Pause motion";
	const description = reduced ? "Your device requests reduced motion. Decorative motion is paused." : paused ? "Resume decorative motion. Your device’s reduced-motion preference is always respected." : "Pause decorative motion. Your choice is remembered on this device when storage is available.";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: "motion-toggle",
		"data-state": reduced ? "reduced" : paused ? "paused" : "playing",
		disabled: reduced,
		onClick: () => writePreference(paused ? "system" : "paused"),
		"aria-label": reduced ? description : label,
		title: description,
		children: [paused && !reduced ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
			size: 13,
			"aria-hidden": "true"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {
			size: 13,
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
	});
}
var highlights = [
	{
		icon: BookOpen,
		title: "The complete library",
		description: "Open every core module and elective, including member lessons."
	},
	{
		icon: Trophy,
		title: "Progress that responds",
		description: "Complete a lesson, earn XP and see your demo dashboard change."
	},
	{
		icon: Check,
		title: "A ready-to-try assessment",
		description: "The C02 module check is unlocked. Submit answers and review your feedback."
	},
	{
		icon: MessageCircle,
		title: "Your learning guides",
		description: "Explore curriculum-grounded explanations and practice without using paid AI questions."
	},
	{
		icon: FileText,
		title: "Member worksheets",
		description: "Open the toolkit and try the reflection and planning resources."
	},
	{
		icon: GraduationCap,
		title: "Certificate preview",
		description: "View a clearly marked sample. Demo activity never creates a real credential."
	}
];
function DemoPage() {
	const { identity, me } = useAcademy();
	const [adult, setAdult] = (0, import_react.useState)(false), [acknowledged, setAcknowledged] = (0, import_react.useState)(false), [busy, setBusy] = (0, import_react.useState)(false), [error, setError] = (0, import_react.useState)(""), [expired, setExpired] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!me?.demo?.expiresAt) {
			setExpired(false);
			return;
		}
		const delay = new Date(me.demo.expiresAt).getTime() - Date.now();
		setExpired(delay <= 0);
		if (delay <= 0) return;
		const timer = setTimeout(() => setExpired(true), Math.min(delay + 50, 2147483647));
		return () => clearTimeout(timer);
	}, [me?.demo?.expiresAt]);
	const active = Boolean(me?.demo?.active && !expired && new Date(me.demo.expiresAt).getTime() > Date.now());
	async function start(event) {
		event.preventDefault();
		if (busy) return;
		setBusy(true);
		setError("");
		try {
			const result = await post("/api/demo", {
				action: "start",
				adultConfirmed: adult,
				educationAcknowledged: acknowledged
			});
			window.location.assign(withPreviewPrefix(result.redirectTo));
		} catch (cause) {
			setError(cause.message);
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-section demo-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
				kicker: "YOUR ACADEMY PLUS DEMO",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"Take the whole",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "experience for a spin." })
				] }),
				description: "A private demonstration of the member experience, with sample progress and room to explore."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "demo-intro-grid",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "demo-visual",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/images/night-campus.webp",
						alt: "The Academy courtyard at night"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "demo-visual-content",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "demo-pass",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 15 }), "ACADEMY PLUS · DEMO"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
								"Meet Alex.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"Your demo learner."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Six sample lessons completed.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"One module check passed.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"Your next discovery is up to you."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "demo-stat-row",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "18" }), "modules to explore"] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "48" }), "written lessons"] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "2h" }), "per demo session"] })
								]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel demo-start-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "eyebrow",
							children: "ALL THE CURIOSITY. ZERO CHECKOUT."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: active ? "Your demo is ready." : "Make yourself at home." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The demo uses its own learner record. Your usual profile, subscription and learning progress stay separate." }),
						active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "demo-entry-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
								href: "/dashboard",
								children: ["Open my demo dashboard", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
								href: "/assessment/C02-TEST",
								variant: "outline",
								children: ["Try the unlocked assessment", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 17 })]
							})]
						}) : identity ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: start,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "check-field",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: adult,
										onChange: (event) => setAdult(event.target.checked),
										required: true
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "I confirm that I am 18 or older." })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "check-field",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: acknowledged,
										onChange: (event) => setAcknowledged(event.target.checked),
										required: true
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "I understand this is non-accredited adult education and that demo progress is a sample, not a learning credential." })]
								}),
								error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorPanel, { message: error }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "button primary full",
									type: "submit",
									disabled: busy || !adult || !acknowledged,
									children: [busy ? "Preparing your demo…" : "Enter my Plus demo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })]
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "demo-entry-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
								href: "/login?next=/demo",
								className: "full",
								children: ["Sign in to open the demo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "microcopy",
								children: "Use your secure Academy account to keep this demonstration private to you. No shared password or payment details."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "demo-reassurance",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 20 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No charges, live AI spending or genuine certificate issuance. Reset or exit the demo at any time." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "microcopy",
							children: "Demo access expires after two hours. Resetting or exiting deletes this demo record; it does not alter your own account."
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "demo-feature-grid",
				children: highlights.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "panel demo-feature",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { size: 24 }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item.title }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.description })
					]
				}, item.title))
			}),
			active && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "demo-shortcuts",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
						href: "/learn/C03-L01",
						variant: "outline",
						children: ["Open a member lesson", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 17 })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
						href: "/resources",
						variant: "outline",
						children: ["Try the member toolkit", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 17 })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
						href: "/tutor",
						variant: "outline",
						children: ["Meet your guides", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 17 })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "button outline",
						onClick: () => {
							openPrivateHtml("/api/demo/certificate", "fleshsesh_academy_sample.html").catch((cause) => setError(cause.message));
						},
						children: ["Preview sample certificate", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 17 })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "demo-return",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					href: "/library",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { size: 16 }), "Just browsing? Explore the course library."]
				})
			})
		]
	});
}
function DemoBanner() {
	const { identity, me } = useAcademy();
	const [status, setStatus] = (0, import_react.useState)(null), [busy, setBusy] = (0, import_react.useState)(null), [error, setError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!identity) {
			setStatus(null);
			return;
		}
		let active = true;
		request("/api/demo").then((value) => {
			if (active) setStatus(value);
		}).catch(() => {});
		return () => {
			active = false;
		};
	}, [identity?.email, me?.user?.userId]);
	const expiresAt = me?.demo?.expiresAt || status?.expiresAt;
	(0, import_react.useEffect)(() => {
		if (!expiresAt) return;
		const delay = new Date(expiresAt).getTime() - Date.now();
		if (delay <= 0) {
			setStatus((previous) => ({
				...previous,
				authenticated: true,
				active: false,
				expired: true,
				expiresAt,
				tier: "plus"
			}));
			return;
		}
		const timer = setTimeout(() => setStatus((previous) => ({
			...previous,
			authenticated: true,
			active: false,
			expired: true,
			expiresAt,
			tier: "plus"
		})), Math.min(delay + 50, 2147483647));
		return () => clearTimeout(timer);
	}, [expiresAt]);
	const expired = Boolean(status?.expired || expiresAt && new Date(expiresAt).getTime() <= Date.now());
	if (!me?.demo?.active && !status?.active && !expired) return null;
	async function action(kind) {
		if (busy) return;
		setBusy(kind);
		setError("");
		try {
			const result = await post("/api/demo", { action: kind });
			window.location.assign(withPreviewPrefix(result.redirectTo));
		} catch (cause) {
			setError(cause.message);
			setBusy(null);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
		className: `demo-banner ${expired ? "demo-expired" : ""}`,
		"aria-label": "Academy demonstration session",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "demo-banner-inner",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "demo-banner-copy",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 19 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: expired ? "Demo session ended" : "Academy Plus demo" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: expired ? "Restart your demo or exit to return to your own account." : "You’re exploring a separate sample learner. Progress here is for demonstration." })] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "demo-banner-actions",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							href: "/demo",
							children: "Demo guide"
						}),
						!expired && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => action("reset"),
							disabled: Boolean(busy),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 15 }), busy === "reset" ? "Resetting…" : "Reset demo"]
						}),
						expired && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							href: "/demo",
							children: ["Restart demo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 15 })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => action("exit"),
							disabled: Boolean(busy),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { size: 15 }), busy === "exit" ? "Exiting…" : "Exit demo"]
						})
					]
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "demo-banner-error",
					role: "alert",
					children: [
						error,
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							href: "/demo",
							children: "Open demo setup"
						})
					]
				})
			]
		})
	});
}
var WAYS = [
	["solo", "Alone"],
	["couple", "Two"],
	["group", "Group"]
];
function circleOf(value) {
	if (!value || typeof value !== "object") return null;
	const circle = value;
	if (!circle.code || !circle.lessonId) return null;
	return circle;
}
function LearnWith({ lessonId, invite = false }) {
	const { me, refresh } = useAcademy();
	const circle = circleOf(me?.circle);
	const company = circle?.company ?? asCompany(me?.profile?.company);
	const [busy, setBusy] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [code, setCode] = (0, import_react.useState)("");
	if (!me?.profile) return invite ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
		href: "/signup?next=/together",
		children: "Start free"
	}) : null;
	async function choose(next) {
		if (busy || next === company || !me?.profile) return;
		setBusy("save");
		setError("");
		try {
			await post("/api/profile", {
				displayName: me.profile.displayName,
				weeklyGoal: Number(me.profile.weeklyGoal || 3),
				company: next
			});
			await refresh();
		} catch (cause) {
			setError(cause.message);
		} finally {
			setBusy("");
		}
	}
	async function create() {
		if (company === "solo") return;
		setBusy("create");
		setError("");
		try {
			await post("/api/circle", {
				action: "create",
				company,
				lessonId
			});
			await refresh();
		} catch (cause) {
			setError(cause.message);
		} finally {
			setBusy("");
		}
	}
	async function join(event) {
		event.preventDefault();
		setBusy("join");
		setError("");
		try {
			await post("/api/circle", {
				action: "join",
				code
			});
			setCode("");
			await refresh();
		} catch (cause) {
			setError(cause.message);
		} finally {
			setBusy("");
		}
	}
	async function focus() {
		if (!lessonId) return;
		setBusy("focus");
		setError("");
		try {
			await post("/api/circle", {
				action: "focus",
				lessonId
			});
			await refresh();
		} catch (cause) {
			setError(cause.message);
		} finally {
			setBusy("");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "learn-with",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "ways",
				role: "group",
				"aria-label": "Who is learning",
				children: WAYS.map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: company === id ? "selected" : "",
					"aria-pressed": company === id,
					disabled: Boolean(busy),
					onClick: () => {
						choose(id);
					},
					children: label
				}, id))
			}),
			company !== "solo" && (circle ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "circle-live",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						className: "circle-code",
						children: circle.code
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						circle.members.length,
						"/",
						circle.seats
					] }),
					lessonId && circle.lessonId !== lessonId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "button small outline",
						disabled: busy === "focus",
						onClick: () => {
							focus();
						},
						children: "This lesson"
					}),
					!lessonId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
						href: `/learn/${circle.lessonId}`,
						variant: "small outline",
						children: "Lesson"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "circle-live",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "button small primary",
					disabled: Boolean(busy),
					onClick: () => {
						create();
					},
					children: busy === "create" ? "…" : "Open"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (event) => {
						join(event);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: code,
						onChange: (event) => setCode(event.target.value.toUpperCase()),
						maxLength: 6,
						placeholder: "Code",
						"aria-label": "Circle code",
						autoComplete: "off"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button small outline",
						disabled: code.trim().length !== 6 || Boolean(busy),
						children: busy === "join" ? "…" : "Join"
					})]
				})]
			})),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "learn-with-error",
				role: "alert",
				children: error
			})
		]
	});
}
function TogetherStrip() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LearnWith, {});
}
function TogetherLesson({ lessonId }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LearnWith, { lessonId });
}
function TogetherPage() {
	const { loading } = useAcademy();
	if (loading) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-section together-page",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			kicker: "HOW YOU LEARN",
			title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Alone, two, ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "or a few." })] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LearnWith, { invite: true })]
	});
}
/** Shuffle presentation only; every choice retains its server-scored option index. */
function shuffleQuestionOptions(questions, random = Math.random) {
	return questions.map((question) => {
		const optionOrder = question.options.map((_, index) => index);
		for (let index = optionOrder.length - 1; index > 0; index--) {
			const swap = Math.floor(random() * (index + 1));
			[optionOrder[index], optionOrder[swap]] = [optionOrder[swap], optionOrder[index]];
		}
		return {
			...question,
			optionOrder
		};
	});
}
function useActionScope(key) {
	const scope = (0, import_react.useRef)(0);
	const inFlight = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		scope.current += 1;
		inFlight.current = false;
		return () => {
			scope.current += 1;
			inFlight.current = false;
		};
	}, [key]);
	return {
		scope,
		inFlight
	};
}
function accessRecovery(failure) {
	const code = failure.data && typeof failure.data === "object" ? failure.data.code : null;
	const next = typeof window === "undefined" ? "" : `${window.location.pathname}${window.location.search}`;
	const withNext = (href) => next.startsWith("/") && !next.startsWith("//") ? `${href}?next=${encodeURIComponent(next)}` : href;
	if (code === "demo_expired" || code === "learner_session_changed") return {
		href: "/demo",
		label: "Refresh or restart your demo"
	};
	if (failure.status === 401) return {
		href: withNext("/login"),
		label: "Sign in to continue"
	};
	if (code === "payment_required") return null;
	if (failure.status === 402 || code === "membership_required") return {
		href: "/pricing",
		label: "Explore membership"
	};
	if (code === "onboarding_required" || code === "agreement_required") return {
		href: withNext("/onboarding"),
		label: "Complete your learner welcome"
	};
	if (code === "orientation_required") return {
		href: "/learn/orientation",
		label: "Complete orientation"
	};
	if (code === "prerequisites_required" || failure.status === 404) return {
		href: "/progress",
		label: failure.status === 404 ? "Back to your learning path" : "See your remaining learning"
	};
	return null;
}
function AccessNotice({ error, recovery, retry }) {
	if (!error) return null;
	if (recovery) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NextStep, {
		message: error,
		href: recovery.href,
		label: recovery.label
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorPanel, {
		message: error,
		retry
	});
}
function scrollLearningTop(focusMain = false) {
	if (focusMain) document.getElementById("main")?.focus({ preventScroll: true });
	const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "off";
	window.scrollTo({
		top: 0,
		behavior: reduced ? "auto" : "smooth"
	});
}
function Dashboard() {
	const { me, catalog, loading } = useAcademy();
	if (loading || !catalog) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {});
	if (!me?.profile) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WelcomeProfile, {});
	const completed = me.progress?.completedLessonIds || [];
	const lessons = catalog.modules.flatMap((m) => m.lessons);
	const coreLessons = catalog.modules.filter((module) => module.kind === "core").flatMap((module) => module.lessons);
	const coreCompleted = coreLessons.filter((lesson) => completed.includes(lesson.id)).length;
	const demo = me.billing?.mode === "demo";
	const activeAssessment = typeof me.profile.activeAssessmentId === "string" ? me.profile.activeAssessmentId : null;
	const next = lessons.find((l) => !completed.includes(l.id));
	const current = catalog.modules.find((m) => m.id === next?.moduleId) || catalog.modules[0];
	const firstName = String(me.profile.displayName || "curious human").split(" ")[0];
	const xp = me.progress?.xp || 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-section dashboard",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
				kicker: "YOUR LEARNING SPACE",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Welcome back, ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("em", { children: [firstName, "."] })] }),
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "xp-pill",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 17 }),
						xp,
						" ",
						demo ? "demo XP" : "XP",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Level ", me.progress?.level || Math.floor(xp / 300) + 1] })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TogetherStrip, {}),
			activeAssessment && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "notice",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "You have an assessed knowledge check open. Return to finish it or leave the assessment when you want full tutor guidance again." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
					href: `/assessment/${encodeURIComponent(activeAssessment)}`,
					variant: "outline",
					children: ["Return to my assessment", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "dashboard-grid",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "continue-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: `/images/${moduleArt[current.id]?.image || "connection"}.webp`,
							alt: ""
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "continue-shade" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "continue-content",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "eyebrow",
									children: completed.length ? "PICK UP WHERE YOU LEFT OFF" : "A GOOD PLACE TO BEGIN"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: current.title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: next?.title || "You have explored every written lesson. Revisit a favourite." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "course-meta",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 14 }),
										next?.durationMinutes || current.lessons[0]?.durationMinutes || 15,
										" minute lesson"
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 14 }), "25 XP per new completion"] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
									href: !me.progress?.orientationCompleted ? "/learn/orientation" : next ? `/learn/${next.id}` : "/progress",
									children: [!me.progress?.orientationCompleted || next ? completed.length ? "Continue learning" : "Start learning" : "See your path", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "dashboard-side",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel progress-panel",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "panel-top",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "eyebrow",
									children: "YOUR FOUNDATIONS"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { size: 18 })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [coreCompleted, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"/ ",
								coreLessons.length,
								" lessons"
							] })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "progress-track",
								role: "progressbar",
								"aria-label": "Foundation lessons completed",
								"aria-valuemin": 0,
								"aria-valuemax": coreLessons.length,
								"aria-valuenow": coreCompleted,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: `${coreCompleted / Math.max(1, coreLessons.length) * 100}%` } })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A little understanding adds up." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								className: "text-link",
								href: "/progress",
								children: ["See your progress", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 16 })]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel gentle-goal",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 20 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Your pace is a good pace." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [String(me.profile.weeklyGoal || 3), " a week. No catch-up."] })] })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "stat-grid",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "stat-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 21 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: completed.length }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "chapters completed" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "stat-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { size: 21 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: me.progress.passedAssessmentIds?.filter((id) => id.endsWith("-TEST")).length || 0 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "modules assessed" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "stat-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 21 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: xp }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "private learning XP" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "stat-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 21 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: demo ? "Sample" : me.certificate?.issued ? "Earned" : "In progress" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "completion certificate" })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				kicker: "YOUR NEXT CHAPTERS",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Stay ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "curious." })] }),
				href: "/library"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "course-grid featured",
				children: catalog.modules.slice(0, 4).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModuleCard, {
					module: m,
					compact: true
				}, m.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "dashboard-bottom",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					className: "panel action-panel",
					href: "/tutor",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 25 }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Something on your mind?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Find a clearer explanation with the faculty." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 20 })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					className: "panel action-panel",
					href: "/resources",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 25 }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Take the learning with you." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Explore private worksheets, definitions and sources." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 20 })
					]
				})]
			})
		]
	});
}
function WelcomeProfile() {
	const { identity } = useAcademy();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "page-section",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "empty-state welcome-profile",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 35 }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "eyebrow",
					children: "LET’S MAKE THIS YOURS"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
					"A little space.",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Just for you." })
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Set up your learner profile to save progress, collect milestones and find your own pace." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
					href: identity ? "/onboarding" : "/signup?next=/onboarding",
					children: [identity ? "Set up my profile" : "Create your learner profile", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
				}),
				!identity && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
					href: "/login?next=/onboarding",
					variant: "outline",
					children: ["I already have an account", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
				})
			]
		})
	});
}
function Onboarding() {
	const { me, identity, loading, refresh } = useAcademy();
	const router = useRouter$1();
	const [name, setName] = (0, import_react.useState)("");
	const [goal, setGoal] = (0, import_react.useState)(3);
	const [company, setCompany] = (0, import_react.useState)("solo");
	const [adult, setAdult] = (0, import_react.useState)(false);
	const [ack, setAck] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const inFlight = (0, import_react.useRef)(false);
	const [saved, setSaved] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const currentAgreement = Boolean(me?.profile && typeof me.policyVersion === "string" && me.profile.acceptedVersion === me.policyVersion);
	(0, import_react.useEffect)(() => {
		if (!loading && currentAgreement && !busy && !saved) router.replace("/dashboard");
	}, [
		loading,
		currentAgreement,
		busy,
		saved,
		router
	]);
	(0, import_react.useEffect)(() => {
		const proposed = me?.profile?.displayName || identity?.name || "";
		if (proposed && !proposed.includes("@")) setName(proposed);
		const existingGoal = Number(me?.profile?.weeklyGoal);
		if ([
			2,
			3,
			5
		].includes(existingGoal)) setGoal(existingGoal);
	}, [
		me?.profile?.displayName,
		me?.profile?.weeklyGoal,
		identity?.name
	]);
	async function submit(e) {
		e.preventDefault();
		if (inFlight.current) return;
		inFlight.current = true;
		let savedOnServer = saved;
		setBusy(true);
		setError("");
		try {
			if (!savedOnServer) await post("/api/profile", {
				displayName: name.trim(),
				adultConfirmed: adult,
				educationAcknowledged: ack,
				weeklyGoal: goal,
				company
			});
			savedOnServer = true;
			setSaved(true);
			try {
				sessionStorage.setItem("fsa:adult:v1", "yes");
			} catch {}
			await refresh();
			router.push(me?.progress?.orientationCompleted ? "/dashboard" : "/learn/orientation");
		} catch (e) {
			setError(savedOnServer ? "Your profile is saved. Your learning space could not refresh. Select Continue to try loading it again." : e.message);
		} finally {
			inFlight.current = false;
			setBusy(false);
		}
	}
	if (loading || currentAgreement && !saved) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, { label: "Opening your learning space…" });
	if (!identity) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "page-section",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "empty-state welcome-profile",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 35 }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "eyebrow",
					children: "YOUR LEARNER PROFILE"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
					"Sign in to",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "make this yours." })
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Progress is saved to your account, so there is a way back to it." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
					href: "/signup?next=/onboarding",
					children: ["Create your learner profile", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
					href: "/login?next=/onboarding",
					variant: "outline",
					children: ["I already have an account", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "onboarding-layout",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "onboarding-image",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/images/night-campus.webp",
				alt: "The Academy courtyard at night"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "eyebrow",
					children: "YOUR NEXT CHAPTER"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
					"Come as you are.",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Learn as you like." })
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
					className: "title-beats",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "A quiet courtyard. Nothing here is graded." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Short films, a spoken teaching, then the notes if you want them." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Your name, your pace, and progress that stays private." })
					]
				})
			] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "onboarding-form",
			onSubmit: submit,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "eyebrow",
					children: "WELCOME TO YOUR ACADEMY"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
					"Let’s make",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "this your space." })
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Just the essentials. Your private life stays yours." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "field",
					children: ["What should we call you?", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: name,
						onChange: (e) => setName(e.target.value),
						minLength: 1,
						maxLength: 80,
						disabled: busy || saved,
						required: true,
						autoComplete: "nickname",
						placeholder: "Your name or a nickname"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "goal-options company-choice",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", { children: "Learning" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: [
						[
							"solo",
							"Alone",
							"Just you"
						],
						[
							"couple",
							"Two",
							"Two adults"
						],
						[
							"group",
							"Group",
							"Up to six"
						]
					].map(([id, t, s]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: company === id ? "selected" : "",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "radio",
								disabled: busy || saved,
								name: "company",
								value: id,
								checked: company === id,
								onChange: () => setCompany(id)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s })
						]
					}, id)) })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "goal-options",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", { children: "This week" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: [
						[
							2,
							"Easy does it",
							"2 lessons"
						],
						[
							3,
							"A little momentum",
							"3 lessons"
						],
						[
							5,
							"Feeling curious",
							"5 lessons"
						]
					].map(([v, t, s]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: goal === v ? "selected" : "",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "radio",
								disabled: busy || saved,
								name: "goal",
								value: v,
								checked: goal === v,
								onChange: () => setGoal(Number(v))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s })
						]
					}, v)) })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "check-field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						disabled: busy || saved,
						checked: adult,
						onChange: (e) => setAdult(e.target.checked),
						required: true
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "I confirm that I am 18 years or older." })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "check-field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						disabled: busy || saved,
						checked: ack,
						onChange: (e) => setAck(e.target.checked),
						required: true
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"I understand this is non-accredited adult education, and have read the ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							href: "/terms",
							children: "terms"
						}),
						" and ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							href: "/privacy",
							children: "privacy information"
						}),
						"."
					] })]
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorPanel, { message: error }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "button primary full",
					disabled: busy || !adult || !ack || !name.trim(),
					children: [busy ? saved ? "Opening your learning…" : "Creating your space…" : saved ? "Continue to my learning" : "Make yourself at home", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "microcopy",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { size: 13 }), "Your account stores learning progress, not personal reflections."]
				})
			]
		})]
	});
}
function Orientation() {
	const { refresh, me } = useAcademy();
	const router = useRouter$1();
	const [data, setData] = (0, import_react.useState)(null);
	const [checks, setChecks] = (0, import_react.useState)([]);
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [saved, setSaved] = (0, import_react.useState)(false);
	const [retry, setRetry] = (0, import_react.useState)(0);
	const { scope, inFlight } = useActionScope("orientation");
	(0, import_react.useEffect)(() => {
		const controller = new AbortController();
		setError("");
		request("/api/orientation", { signal: controller.signal }).then(({ orientation }) => {
			if (!controller.signal.aborted) {
				setData(orientation);
				setChecks(orientation.acknowledgements.map(() => false));
			}
		}).catch((failure) => {
			if (!controller.signal.aborted) setError(failure.message);
		});
		return () => controller.abort();
	}, [retry]);
	async function complete() {
		if (inFlight.current || !data || !saved && (!checks.length || !checks.every(Boolean))) return;
		inFlight.current = true;
		const activeScope = scope.current;
		let savedOnServer = saved;
		setBusy(true);
		setError("");
		try {
			if (!savedOnServer) await post("/api/orientation", {});
			if (scope.current !== activeScope) return;
			savedOnServer = true;
			setSaved(true);
			await refresh();
			if (scope.current === activeScope) router.push("/learn/C01-L01");
		} catch (failure) {
			if (scope.current === activeScope) setError(savedOnServer ? "Your orientation is saved. Select Continue to retry opening your learning space." : failure.message);
		} finally {
			if (scope.current === activeScope) {
				inFlight.current = false;
				setBusy(false);
			}
		}
	}
	if (!me?.profile) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WelcomeProfile, {});
	if (error && !data) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-section",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorPanel, {
			message: error,
			retry: () => setRetry((value) => value + 1)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
			href: "/library",
			children: ["Back to the course library", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
		})]
	});
	if (!data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-section lesson-page",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumb, { items: [{
			label: "Your learning",
			href: "/dashboard"
		}, { label: "Learning on your terms" }] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "reading-layout",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "reading-surface",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "eyebrow",
						children: "BEFORE YOUR FIRST CHAPTER"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
						"Learning on",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "your terms." })
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "reading-meta",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 15 }),
							"Orientation",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [data.durationMinutes ? `${data.durationMinutes} minutes · ` : "", "Go at your own pace"] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lesson-prose",
						children: data.content.map((paragraph, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph }, index))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "reflection-box",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 20 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "A small place to begin" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: data.activity })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Feel comfortable finding your way?" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "orientation-checks",
						children: data.acknowledgements.map((acknowledgement, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "check-field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: checks[index] || false,
								disabled: busy || saved,
								onChange: (event) => {
									const checked = event.target.checked;
									setChecks((previous) => previous.map((value, position) => position === index ? checked : value));
								}
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: acknowledgement })]
						}, index))
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorPanel, { message: error }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "button primary full",
						onClick: complete,
						disabled: busy || !saved && (!checks.length || !checks.every(Boolean)),
						children: [busy ? "Saving…" : saved ? "Continue to my first chapter" : "I’m ready for my first chapter", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "reading-aside",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 27 }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "You’re in control." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Pause, skip a private exercise, or return another day. All activities can use fictional adults." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							href: "/support",
							className: "text-link",
							children: ["Find support", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 16 })]
						})
					]
				})
			})]
		})]
	});
}
function TeachingVoice({ src }) {
	const audio = (0, import_react.useRef)(null);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [failed, setFailed] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const current = audio.current;
		return () => {
			current?.pause();
		};
	}, [src]);
	function toggle() {
		const element = audio.current;
		if (!element) return;
		if (playing) {
			element.pause();
			element.currentTime = 0;
			setPlaying(false);
			return;
		}
		setFailed(false);
		element.play().then(() => setPlaying(true)).catch(() => {
			setPlaying(false);
			setFailed(true);
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "teaching-play",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
				ref: audio,
				src,
				preload: "none",
				onEnded: () => setPlaying(false),
				onError: () => {
					setPlaying(false);
					setFailed(true);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "button small outline",
				onClick: toggle,
				children: playing ? "Stop" : "Play"
			}),
			failed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "small-text",
				children: "The recording could not play."
			})
		]
	});
}
function CitedText({ text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: text.split(/(\[[A-Z]\d+(?:,\s*[A-Z]\d+)*\])/g).map((part, i) => /^\[[A-Z]\d/.test(part) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-citations",
		children: part.replace(/[\[\]]/g, "").split(/,\s*/).map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: `#source-${id}`,
			"aria-label": `View source ${id}`,
			children: id
		}, id))
	}, i) : part) });
}
function LessonView({ id }) {
	const { me, refresh, toast, catalog } = useAcademy();
	const { scope, inFlight } = useActionScope(id);
	const [data, setData] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const [recovery, setRecovery] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [saved, setSaved] = (0, import_react.useState)(false);
	const [syncNotice, setSyncNotice] = (0, import_react.useState)("");
	const [retry, setRetry] = (0, import_react.useState)(0);
	const [showReflection, setShowReflection] = (0, import_react.useState)(false);
	const [reflection, setReflection] = (0, import_react.useState)("");
	const [scenarioChoice, setScenarioChoice] = (0, import_react.useState)(null);
	const [scenarioNote, setScenarioNote] = (0, import_react.useState)(null);
	const [fontSize, setFontSize] = (0, import_react.useState)(17);
	const [mode, setMode] = (0, import_react.useState)("watch");
	(0, import_react.useEffect)(() => {
		try {
			const saved = sessionStorage.getItem("fsa:learn-mode");
			if (saved === "listen" || saved === "try" || saved === "watch") setMode(saved);
		} catch {}
	}, []);
	function chooseMode(next) {
		setMode(next);
		try {
			sessionStorage.setItem("fsa:learn-mode", next);
		} catch {}
	}
	(0, import_react.useEffect)(() => {
		const controller = new AbortController();
		setData(null);
		setError("");
		setRecovery(null);
		setSaved(false);
		setBusy(false);
		setSyncNotice("");
		setShowReflection(false);
		setReflection("");
		setScenarioChoice(null);
		setScenarioNote(null);
		request(`/api/lessons/${encodeURIComponent(id)}`, { signal: controller.signal }).then((value) => {
			if (!controller.signal.aborted) setData(value);
		}).catch((failure) => {
			if (!controller.signal.aborted) {
				setError(failure.message);
				setRecovery(accessRecovery(failure));
			}
		});
		return () => controller.abort();
	}, [id, retry]);
	async function mark() {
		if (inFlight.current || saved || me?.progress?.completedLessonIds?.includes(id) || data?.lesson.id !== id) return;
		inFlight.current = true;
		const activeScope = scope.current;
		setBusy(true);
		setError("");
		setRecovery(null);
		setSyncNotice("");
		try {
			await post("/api/progress", { lessonId: id });
			if (scope.current !== activeScope) return;
			setSaved(true);
			toast("Chapter completion saved. Learning XP is awarded once per lesson.");
			refresh().catch(() => {
				if (scope.current === activeScope) setSyncNotice("Your chapter is saved. Progress totals could not refresh; use the page’s retry control or reload to update them.");
			});
		} catch (failure) {
			if (scope.current === activeScope) {
				setError(failure.message);
				setRecovery(accessRecovery(failure));
			}
		} finally {
			if (scope.current === activeScope) {
				inFlight.current = false;
				setBusy(false);
			}
		}
	}
	if (error && !data) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-section",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccessNotice, {
			error,
			recovery,
			retry: () => setRetry((value) => value + 1)
		}), !recovery && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
			href: "/library",
			children: ["Back to the course library", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
		})]
	});
	if (!data || data.lesson.id !== id) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, { label: "Opening your chapter…" });
	const { lesson, sources } = data;
	const module = catalog?.modules.find((m) => m.id === data.module.id) || data.module;
	const done = saved || me?.progress?.completedLessonIds?.includes(id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-section lesson-page",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumb, { items: [
			{
				label: "Your learning",
				href: "/dashboard"
			},
			{
				label: module.title,
				href: `/courses/${module.id}`
			},
			{ label: `Lesson ${lesson.order || (module.lessons?.findIndex((l) => l.id === id) ?? 0) + 1 || 1}` }
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "reading-layout",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "reading-surface",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "reading-topline",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "eyebrow",
							children: [
								module.id,
								" / ",
								moduleArt[module.id]?.tag || "YOUR NEXT CHAPTER"
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: lesson.title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "reading-meta",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 15 }),
							"About ",
							lesson.durationMinutes,
							" min",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: mode === "listen" ? "A voice" : mode === "try" ? "A moment to try" : "A short film" }),
							done && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "reading-done",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { size: 14 }), "Completed"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "learn-modes",
						role: "group",
						"aria-label": "How to take this lesson",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: mode === "watch" ? "selected" : "",
								"aria-pressed": mode === "watch",
								onClick: () => chooseMode("watch"),
								children: "Watch"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: mode === "listen" ? "selected" : "",
								"aria-pressed": mode === "listen",
								onClick: () => chooseMode("listen"),
								children: "Listen"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: mode === "try" ? "selected" : "",
								"aria-pressed": mode === "try",
								onClick: () => chooseMode("try"),
								children: "Try"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TogetherLesson, {
						lessonId: id,
						title: lesson.title,
						objectives: lesson.objectives
					}),
					mode === "watch" && data.teaching && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-stage",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							className: "lesson-film",
							src: data.teaching.video,
							poster: data.teaching.poster,
							controls: true,
							playsInline: true,
							muted: true,
							loop: true,
							preload: "metadata",
							"aria-label": `${lesson.title} film`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
							className: "lesson-still",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: data.teaching.image,
								alt: data.teaching.caption
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { children: data.teaching.caption })]
						})]
					}),
					mode === "watch" && data.teaching?.beats?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "lesson-beats",
						children: data.teaching.beats.map((beat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: beat }, beat))
					}) : null,
					mode === "listen" && data.teaching && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-listen lesson-listen-focus",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, {
								size: 18,
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: data.teaching.speaker ?? "Listen" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: data.teaching.caption })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeachingVoice, { src: data.teaching.audio }, lesson.id)
						]
					}),
					mode === "listen" && !data.teaching && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "try-empty",
						children: "This lesson has no recording."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
						className: "objectives",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", { children: ["What you’ll take away", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 16 })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: lesson.objectives?.map((o, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: o }, i)) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
						className: "lesson-full",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", { children: ["The longer note, if you want it", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "reading-controls",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: (e) => {
									e.preventDefault();
									e.stopPropagation();
									setFontSize((s) => Math.max(15, s - 2));
								},
								"aria-label": "Smaller lesson text",
								disabled: fontSize <= 15,
								children: "A−"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: (e) => {
									e.preventDefault();
									e.stopPropagation();
									setFontSize((s) => Math.min(24, s + 2));
								},
								"aria-label": "Larger lesson text",
								disabled: fontSize >= 24,
								children: "A+"
							})]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lesson-prose",
							style: { fontSize },
							children: lesson.content.split("\n\n").map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CitedText, { text: p }) }, i))
						})]
					}),
					mode === "try" && data.scenario && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "scenario-box",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: "TRY THIS"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: data.scenario.prompt }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "scenario-options",
								children: data.scenario.options.map((option, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										const lessonId = id;
										const choice = i;
										setScenarioChoice(choice);
										post(`/api/lessons/${encodeURIComponent(lessonId)}/scenario`, { choiceIndex: choice }).then((note) => setScenarioNote({
											lessonId,
											choice,
											correct: note.correct,
											feedback: note.feedback
										})).catch((failure) => setError(failure.message));
									},
									"aria-pressed": scenarioChoice === i,
									className: scenarioChoice === i ? "selected" : "",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String.fromCharCode(65 + i) }), option]
								}, i))
							}),
							scenarioNote && scenarioNote.lessonId === id && scenarioNote.choice === scenarioChoice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "scenario-feedback",
								role: "status",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: scenarioNote.correct ? "That’s a thoughtful choice." : "Let’s look at that choice." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: scenarioNote.feedback })]
							})
						]
					}),
					mode === "try" && !data.scenario && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "try-empty",
						children: "Use the private pause below."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
						className: "objectives",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", { children: ["A private pause", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 16 })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: lesson.reflection?.prompt }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "text-link",
								"aria-expanded": showReflection,
								"aria-controls": "lesson-private-reflection",
								onClick: () => setShowReflection((v) => !v),
								children: [showReflection ? "Close" : "Write it down", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 16 })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								id: "lesson-private-reflection",
								hidden: !showReflection,
								children: showReflection && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									value: reflection,
									onChange: (e) => setReflection(e.target.value),
									maxLength: 5e3,
									rows: 5,
									placeholder: "You can also just think about it. Nothing to submit.",
									autoComplete: "off",
									spellCheck: false,
									"aria-label": "Optional private reflection"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "text-link",
									disabled: !reflection,
									onClick: () => setReflection(""),
									children: "Clear my reflection"
								})] })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
						className: "objectives",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", { children: ["Sources", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 16 })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "lesson-sources",
							children: sources?.map((source) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								id: `source-${source.id}`,
								href: source.url,
								target: "_blank",
								rel: "noopener noreferrer",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: source.id }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: source.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: source.publisher })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 14 })
								]
							}, source.id))
						})]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccessNotice, {
						error,
						recovery
					}),
					syncNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "notice",
						role: "status",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: syncNotice })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LessonExtras, {
						moduleId: module.id,
						assessmentId: module.assessmentId
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lesson-complete",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: `button ${done ? "outline" : "primary"}`,
							disabled: busy || done,
							onClick: mark,
							children: [busy ? "Saving…" : done ? "Completed" : "Mark as complete", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 18 })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lesson-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
							href: `/assessment/${lesson.assessmentId || id + "-CHECK"}`,
							variant: "outline",
							children: ["Check my understanding", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })]
						}), data.nextLessonId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "text-link",
							href: `/learn/${data.nextLessonId}`,
							children: ["Next lesson", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })]
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "reading-aside",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel chapter-nav",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: "IN THIS CHAPTER"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: module.title }),
							module.lessons?.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								className: l.id === id ? "active" : "",
								"aria-current": l.id === id ? "page" : void 0,
								href: `/learn/${l.id}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: me?.progress?.completedLessonIds?.includes(l.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 13 }) : i + 1 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: l.title })]
							}, l.id)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								href: `/assessment/${module.assessmentId}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Chapter knowledge check", module.id !== "C01" && !activeKeys(me?.billing).has("academy") && !activeKeys(me?.billing).has("plus") && !activeKeys(me?.billing).has(`module:${module.id}`) && !activeKeys(me?.billing).has(`check:${module.assessmentId}`) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Included with this chapter" })] })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel guide-invite",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 25 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Ask a tutor." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								className: "text-link",
								href: `/tutor?lesson=${id}`,
								children: ["Ask a question", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 15 })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "aside-note",
						children: [
							"Take a break whenever you need one.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								href: "/support",
								children: "Support is here."
							})
						]
					})
				]
			})]
		})]
	});
}
function offerFrom(failure) {
	const data = failure.data && typeof failure.data === "object" ? failure.data : null;
	if (!data || data.code !== "payment_required" || !data.offer) return null;
	const { product, label, amount } = data.offer;
	if (typeof product !== "string" || typeof label !== "string" || typeof amount !== "number") return null;
	return {
		product,
		label,
		amount,
		moduleId: typeof data.moduleId === "string" ? data.moduleId : null
	};
}
function CheckOffer({ message, offer }) {
	const { checkout } = useAcademy();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "page-section check-pass",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "notice gate",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
				size: 22,
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Ready when you are." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: message }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"A$",
					offer.amount,
					" once. Academy, Plus, or this chapter includes it."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "button primary",
					type: "button",
					onClick: () => checkout(offer.product, offer.label, offer.amount),
					children: ["Open the check · A$", offer.amount]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
					href: offer.moduleId ? `/courses/${offer.moduleId}` : "/progress",
					variant: "outline",
					children: "Not now"
				})
			] })]
		})
	});
}
function Assessment({ id }) {
	const { refresh, me } = useAcademy();
	const router = useRouter$1();
	const { scope, inFlight } = useActionScope(id);
	const resultRef = (0, import_react.useRef)(null);
	const [started, setStarted] = (0, import_react.useState)(false);
	const [data, setData] = (0, import_react.useState)(null);
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [error, setError] = (0, import_react.useState)("");
	const [recovery, setRecovery] = (0, import_react.useState)(null);
	const [syncNotice, setSyncNotice] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [result, setResult] = (0, import_react.useState)(null);
	const [payOffer, setPayOffer] = (0, import_react.useState)(null);
	const [retry, setRetry] = (0, import_react.useState)(0);
	const paper = (0, import_react.useRef)(null);
	const passes = [...activeKeys(me?.billing)].sort().join("|");
	(0, import_react.useEffect)(() => {
		paper.current = null;
	}, [id, retry]);
	(0, import_react.useEffect)(() => {
		if (paper.current === id) return;
		const controller = new AbortController();
		setData(null);
		setResult(null);
		setAnswers({});
		setStarted(me?.profile?.activeAssessmentId === id);
		setError("");
		setRecovery(null);
		setPayOffer(null);
		setSyncNotice("");
		setBusy(false);
		request(`/api/assessments/${encodeURIComponent(id)}`, { signal: controller.signal }).then((value) => {
			if (!controller.signal.aborted) {
				paper.current = id;
				setData({
					...value,
					questions: shuffleQuestionOptions(value.questions)
				});
			}
		}).catch((failure) => {
			if (!controller.signal.aborted) {
				paper.current = null;
				setError(failure.message);
				setRecovery(accessRecovery(failure));
				setPayOffer(offerFrom(failure));
			}
		});
		return () => controller.abort();
	}, [
		id,
		retry,
		passes
	]);
	(0, import_react.useEffect)(() => {
		if (!result) return;
		resultRef.current?.focus({ preventScroll: true });
		scrollLearningTop();
	}, [result]);
	function refreshSavedState(activeScope, message) {
		refresh().catch(() => {
			if (scope.current === activeScope) setSyncNotice(message);
		});
	}
	async function begin() {
		if (inFlight.current || !data || data.assessment.id !== id) return;
		inFlight.current = true;
		const activeScope = scope.current;
		setBusy(true);
		setError("");
		setRecovery(null);
		setSyncNotice("");
		try {
			await post(`/api/assessments/${encodeURIComponent(id)}/start`, {});
			if (scope.current !== activeScope) return;
			setStarted(true);
			refreshSavedState(activeScope, "Your assessment is open. Account details could not refresh; your answers can still be submitted here.");
		} catch (failure) {
			if (scope.current === activeScope) {
				setError(failure.message);
				setRecovery(accessRecovery(failure));
			}
		} finally {
			if (scope.current === activeScope) {
				inFlight.current = false;
				setBusy(false);
			}
		}
	}
	async function leave() {
		if (inFlight.current) return;
		inFlight.current = true;
		const activeScope = scope.current;
		setBusy(true);
		setError("");
		setRecovery(null);
		try {
			await post(`/api/assessments/${encodeURIComponent(id)}/end`, {});
			if (scope.current !== activeScope) return;
			refresh().catch(() => {});
			router.push("/progress");
		} catch (failure) {
			if (scope.current === activeScope) {
				setError(failure.message);
				setRecovery(accessRecovery(failure));
			}
		} finally {
			if (scope.current === activeScope) {
				inFlight.current = false;
				setBusy(false);
			}
		}
	}
	async function submit(event) {
		event.preventDefault();
		if (inFlight.current || result || !data || data.assessment.id !== id) return;
		if (data.questions.some((question) => !Number.isInteger(answers[question.id]))) {
			setError("Choose one answer for every question before submitting.");
			return;
		}
		inFlight.current = true;
		const activeScope = scope.current;
		const submittedAnswers = { ...answers };
		setBusy(true);
		setError("");
		setRecovery(null);
		setSyncNotice("");
		try {
			const saved = await post(`/api/assessments/${encodeURIComponent(id)}`, { answers: submittedAnswers });
			if (scope.current !== activeScope) return;
			setResult(saved);
			refreshSavedState(activeScope, "Your result is saved. Progress totals could not refresh; reload or use the page’s retry control to update them.");
		} catch (failure) {
			if (scope.current === activeScope) {
				setError(failure.message);
				setRecovery(accessRecovery(failure));
			}
		} finally {
			if (scope.current === activeScope) {
				inFlight.current = false;
				setBusy(false);
			}
		}
	}
	if (error && !data && payOffer) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckOffer, {
		message: error,
		offer: payOffer
	});
	if (error && !data) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-section",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccessNotice, {
			error,
			recovery,
			retry: () => setRetry((value) => value + 1)
		}), !recovery && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
			href: "/progress",
			children: ["See your learning path", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })]
		})]
	});
	if (!data || data.assessment.id !== id) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, { label: "Preparing your knowledge check…" });
	const practice = data.assessment.kind === "lesson_practice";
	const criticalCount = data.assessment.criticalQuestionIds?.length || data.questions.filter((question) => question.critical).length;
	const instructions = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: data.assessment.instructions || "Choose one response for each question. You’ll receive explanations after submitting." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "small-text",
		children: [
			data.assessment.passingScore,
			" of ",
			data.questions.length,
			" correct to pass.",
			criticalCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" ", id === "PLAN01" ? "All six applied planning decisions need to be correct." : "Every safety-critical item must also be correct."] }),
			" ",
			practice ? "This lesson practice is recorded separately and does not count toward the completion certificate." : "This check contributes to your learning record."
		]
	})] });
	if (!started && !practice) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-section assessment-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumb, { items: [{
				label: "Your learning",
				href: "/progress"
			}, { label: "Knowledge check" }] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
				kicker: "A MOMENT TO BRING IT TOGETHER",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"Ready to check your",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "understanding?" })
				] }),
				description: `${data.questions.length} questions. No timer. Unlimited retries.`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel assessment-start",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 29 }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: data.assessment.title || "Your learning, in practice." }),
					instructions,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "While this assessed check is open, your guide can explain the process but will not suggest answers." }),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccessNotice, {
						error,
						recovery
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "button primary",
						disabled: busy,
						onClick: begin,
						children: [busy ? "Opening…" : "Begin knowledge check", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })]
					})
				]
			})
		]
	});
	const answered = data.questions.filter((question) => Number.isInteger(answers[question.id])).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-section assessment-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumb, { items: [{
				label: "Your learning",
				href: "/dashboard"
			}, { label: "Knowledge check" }] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
				kicker: id === "CAP01" ? "FOUNDATIONS CAPSTONE" : id === "PLAN01" ? "APPLIED PLANNING CASE" : "MAKE IT STICK",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"Let’s check your",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "understanding." })
				] }),
				description: `${data.questions.length} questions. No timer. Unlimited retries. A chance to learn, not a reason to worry.`
			}),
			result && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: resultRef,
				tabIndex: -1,
				className: `assessment-result ${result.passed ? "passed" : "revisit"}`,
				role: "status",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "result-icon",
					children: result.passed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { size: 30 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 30 })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "eyebrow",
						children: result.passed ? "NICE WORK" : "ANOTHER CHANCE TO UNDERSTAND"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: result.passed ? "That learning is yours." : "Let’s revisit a few ideas." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						result.score,
						" of ",
						result.total,
						" correct. Your result is saved.",
						!result.passed && " Read the explanations below, then try again whenever you’re ready."
					] }),
					!result.criticalPassed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: id === "PLAN01" ? "All six applied planning decisions need to be correct." : "Every safety-critical item also needs to be correct." })
				] })]
			}),
			syncNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "notice",
				role: "status",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: syncNotice })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				className: "assessment-form",
				"aria-busy": busy,
				children: [
					!practice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "text-link assessment-exit",
						disabled: busy,
						onClick: leave,
						children: ["Leave this assessment for now", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 15 })]
					}),
					!result && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel assessment-instructions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: data.assessment.title || "Your knowledge check" }), instructions]
					}),
					(data.planning?.case || id === "PLAN01") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: "A FICTIONAL CASE"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: data.planning?.case || "Read the fictional scenario included in each question. Choose the option that best protects choice, communication, health and privacy." }),
							data.planning?.task && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: data.planning.task })
						]
					}),
					data.questions.map((question, index) => {
						const item = result?.feedback.find((feedback) => feedback.questionId === question.id);
						const selected = item?.selectedIndex ?? answers[question.id];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
							className: "question-card",
							disabled: busy || Boolean(result),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("legend", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "question-number",
									children: String(index + 1).padStart(2, "0")
								}), question.prompt] }),
								question.critical && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "small-text",
									children: "Safety-critical question"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "answer-options",
									children: (question.optionOrder || question.options.map((_, choice) => choice)).map((choice, displayIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: `${selected === choice ? "selected" : ""} ${result && item?.correctIndex === choice ? "correct-answer" : ""}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "radio",
												name: question.id,
												value: choice,
												checked: selected === choice,
												onChange: () => {
													if (!inFlight.current && !result) setAnswers((previous) => ({
														...previous,
														[question.id]: choice
													}));
												},
												disabled: busy || Boolean(result)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "answer-letter",
												children: String.fromCharCode(65 + displayIndex)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: question.options[choice] }),
											result && item?.correctIndex === choice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, {
												size: 18,
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "sr-only",
												children: "Correct answer"
											})] })
										]
									}, choice))
								}),
								result && item && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `question-feedback ${item.correct ? "good" : ""}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.correct ? "Understood." : "Worth another look." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.feedback })]
								})
							]
						}, question.id);
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccessNotice, {
						error,
						recovery
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "assessment-submit",
						children: !result ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							"aria-live": "polite",
							children: [
								answered,
								" / ",
								data.questions.length,
								" answered"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "button primary",
							disabled: busy || answered < data.questions.length,
							children: [busy ? "Checking your answers…" : "Check my understanding", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "button outline",
							disabled: busy,
							onClick: () => {
								if (inFlight.current) return;
								setResult(null);
								setAnswers({});
								setData((current) => current ? {
									...current,
									questions: shuffleQuestionOptions(current.questions)
								} : current);
								setStarted(false);
								setError("");
								setSyncNotice("");
								scrollLearningTop(true);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 16 }), "Try again"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
							href: data.assessment.moduleId ? `/courses/${data.assessment.moduleId}` : "/progress",
							children: [result.passed ? "Keep learning" : "Back to the learning", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })]
						})] })
					})
				]
			})
		]
	});
}
function ProgressPage() {
	const { me, catalog, loading, refresh, toast } = useAcademy();
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [syncNotice, setSyncNotice] = (0, import_react.useState)("");
	const [certificateReady, setCertificateReady] = (0, import_react.useState)(false);
	const { scope, inFlight } = useActionScope("progress");
	if (loading || !catalog) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {});
	if (!me?.profile) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WelcomeProfile, {});
	const demo = me.billing?.mode === "demo";
	const completed = me.progress?.completedLessonIds || [];
	const passed = me.progress?.passedAssessmentIds || [];
	const core = catalog.modules.filter((module) => module.kind === "core");
	const coreLessonCount = core.reduce((total, module) => total + module.lessons.length, 0);
	const remainingLessons = core.reduce((total, module) => total + module.lessons.filter((lesson) => !completed.includes(lesson.id)).length, 0);
	const remainingChecks = core.filter((module) => !passed.includes(module.assessmentId)).length;
	const remainingRequirements = [
		...!me.progress?.orientationCompleted ? ["orientation"] : [],
		...remainingLessons ? [`${remainingLessons} foundation ${remainingLessons === 1 ? "lesson" : "lessons"}`] : [],
		...remainingChecks ? [`${remainingChecks} module ${remainingChecks === 1 ? "check" : "checks"}`] : [],
		...!passed.includes("CAP01") ? ["the capstone"] : [],
		...!passed.includes("PLAN01") ? ["the applied case"] : []
	];
	const issued = Boolean(me.certificate?.issued) || certificateReady;
	const xp = me.progress?.xp || 0;
	const badges = [
		{
			id: "first",
			name: "First chapter",
			text: "Complete your first lesson",
			earned: completed.length > 0,
			icon: BookOpen
		},
		{
			id: "consent",
			name: "A clear beginning",
			text: "Pass Consent & autonomy",
			earned: passed.includes("C01-TEST"),
			icon: Heart
		},
		{
			id: "curious",
			name: "Curiosity in motion",
			text: "Complete 10 lessons",
			earned: completed.length >= 10,
			icon: CompassIcon
		},
		{
			id: "foundation",
			name: "Strong foundations",
			text: `Pass all ${core.length} core modules`,
			earned: core.length > 0 && core.every((module) => passed.includes(module.assessmentId)),
			icon: Flag
		},
		{
			id: "complete",
			name: "Your next chapter",
			text: "Meet every completion criterion",
			earned: Boolean(me.certificate?.eligible) || issued,
			icon: GraduationCap
		}
	];
	async function certificate() {
		if (inFlight.current || demo || issued || !me?.certificate?.eligible) return;
		inFlight.current = true;
		const activeScope = scope.current;
		setBusy(true);
		setError("");
		setSyncNotice("");
		try {
			await post("/api/certificate", {});
			if (scope.current !== activeScope) return;
			setCertificateReady(true);
			toast("Your completion certificate is issued. Use Download my certificate to save it.");
			refresh().catch(() => {
				if (scope.current === activeScope) setSyncNotice("Your certificate is issued and the download is ready. Account details could not refresh.");
			});
		} catch (failure) {
			if (scope.current === activeScope) setError(failure.message);
		} finally {
			if (scope.current === activeScope) {
				inFlight.current = false;
				setBusy(false);
			}
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-section",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
				kicker: demo ? "YOUR DEMO LEARNING RECORD" : "YOUR PROGRESS, FOR YOUR EYES",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"Look how far",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "curiosity takes you." })
				] }),
				description: demo ? "Sample milestones. Not a certificate." : "Private. No rankings.",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "xp-pill",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 18 }),
						xp,
						" ",
						demo ? "demo XP" : "XP",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Level ", me.progress?.level || Math.floor(xp / 300) + 1] })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "badge-grid",
				children: badges.map((badge) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `badge-card ${badge.earned ? "earned" : ""}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(badge.icon, { size: 28 }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: badge.name }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: badge.text }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: badge.earned ? demo ? "DEMO MILESTONE" : "EARNED" : "STILL TO EXPLORE" })
					]
				}, badge.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				kicker: "ONE CHAPTER AT A TIME",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Your foundations ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "path." })] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "path-list",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						href: "/learn/orientation",
						className: "path-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `path-marker ${me.progress?.orientationCompleted ? "done" : ""}`,
								children: me.progress?.orientationCompleted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 17 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "START HERE" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Learning on your terms" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: me.progress?.orientationCompleted ? "Orientation complete" : "Orientation" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 18 })
						]
					}),
					core.map((module, index) => {
						const count = module.lessons.filter((lesson) => completed.includes(lesson.id)).length;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							href: `/courses/${module.id}`,
							className: "path-row",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `path-marker ${passed.includes(module.assessmentId) ? "done" : ""}`,
									children: passed.includes(module.assessmentId) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 16 }) : String(index + 1).padStart(2, "0")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: ["FOUNDATIONS ", index + 1] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: module.title })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "path-status",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										count,
										"/",
										module.lessons.length,
										" lessons"
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: passed.includes(module.assessmentId) ? "Knowledge check passed" : "Knowledge check to complete" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 18 })
							]
						}, module.id);
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						href: "/assessment/CAP01",
						className: "path-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `path-marker ${passed.includes("CAP01") ? "done" : ""}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 19 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "BRING IT TOGETHER" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Foundations capstone" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: passed.includes("CAP01") ? "Passed" : "10/12 + all critical items" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 18 })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						href: "/assessment/PLAN01",
						className: "path-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `path-marker ${passed.includes("PLAN01") ? "done" : ""}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { size: 19 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "APPLY YOUR UNDERSTANDING" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Fictional planning case" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: passed.includes("PLAN01") ? "Passed" : "6/6 applied decisions" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 18 })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "certificate-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "certificate-illustration",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							className: "certificate-preview-logo",
							src: "/brand/flat-wordmark-dark.png",
							width: 1984,
							height: 604,
							alt: "fleshsesh academy"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 36 }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "fleshsesh academy" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [
							"A chapter",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "worth recognising." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: demo ? "DEMONSTRATION · NOT VALID" : "ASSESSED CERTIFICATE OF COMPLETION" })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "eyebrow",
						children: demo ? "A LOOK AT THE COMPLETION EXPERIENCE" : "YOUR LEARNING, RECOGNISED"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
						"Understanding",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "you can take with you." })
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Complete orientation, all ",
						coreLessonCount,
						" foundation lessons, the ",
						core.length,
						" module checks, capstone and applied case to earn your certificate."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "small-text",
						children: "Non-accredited adult education. Not an AQF qualification, professional licence or guarantee of someone’s behaviour."
					}),
					demo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "notice",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "This demo can show a sample certificate. It does not issue a real completion record or certify the sample progress." })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "button primary",
						onClick: () => {
							openPrivateHtml("/api/demo/certificate", "fleshsesh_academy_sample.html").catch((failure) => setError(failure.message));
						},
						children: ["Preview sample certificate", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 18 })]
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						!issued && !me.certificate?.eligible && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "certificate-requirements",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "small-text",
								children: [
									"Still to complete: ",
									new Intl.ListFormat("en-AU", {
										style: "long",
										type: "conjunction"
									}).format(remainingRequirements),
									"."
								]
							})
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorPanel, { message: error }),
						syncNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "small-text",
							role: "status",
							children: syncNotice
						}),
						issued ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "button primary",
							onClick: () => {
								openPrivateHtml("/api/certificate?download=1", "fleshsesh_academy_certificate.html").catch((failure) => setError(failure.message));
							},
							children: ["Download my certificate", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 18 })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "small-text",
							children: "Opens an HTML certificate. Use your browser’s print dialog to save it as a PDF."
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "button primary",
							disabled: busy || !me.certificate?.eligible,
							onClick: certificate,
							children: [busy ? "Preparing certificate…" : me.certificate?.eligible ? "Issue my certificate" : "Your certificate is ahead of you", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 18 })]
						})
					] })
				] })]
			})
		]
	});
}
function CompassIcon({ size }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size });
}
var BLOCKED = /* @__PURE__ */ new Set([
	"password",
	"password1",
	"password123",
	"12345678",
	"123456789",
	"qwerty123",
	"fleshsesh",
	"academy123",
	"letmein1"
]);
function safeNext() {
	if (typeof window === "undefined") return null;
	const next = new URLSearchParams(window.location.search).get("next");
	if (!next || !next.startsWith("/") || next.startsWith("//") || next.includes("\\") || next.includes("://")) return null;
	if (next.startsWith("/api") || next.startsWith("/login") || next.startsWith("/signup") || next.startsWith("/sign-")) return null;
	return next;
}
function isOnboarding(path) {
	return path === "/onboarding" || path.startsWith("/onboarding?") || path.startsWith("/onboarding/");
}
function learnerName(email) {
	return (email.split("@")[0] ?? "").replace(/\d+/g, " ").split(/[^A-Za-z\u00C0-\u024F]+/).filter(Boolean).slice(0, 3).map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(" ").slice(0, 80).trim() || "Learner";
}
function storeSessionToken(token) {
	try {
		if (token) sessionStorage.setItem("grok-auth.bearer-token", token);
		else sessionStorage.removeItem("grok-auth.bearer-token");
	} catch {}
}
function signupPasswordProblem(password, email) {
	if (password.length < 8 || password.length > 128) return "Use at least 8 characters.";
	if (password.toLowerCase() === email.toLowerCase() || BLOCKED.has(password.toLowerCase())) return "Choose a password that isn’t easy to guess.";
	return "";
}
function authFailure(mode, error) {
	const code = String(error.code || "");
	const message = String(error.message || "");
	if (code.includes("USER_ALREADY_EXISTS") || /already exists/i.test(message)) return {
		message: "You already have an account.",
		duplicate: true
	};
	if (code === "INVALID_EMAIL_OR_PASSWORD" || /invalid email or password/i.test(message)) return {
		message: "That email or password didn’t match.",
		duplicate: false
	};
	return {
		message: message || (mode === "signup" ? "That account could not be created. Please try again." : "Sign-in didn’t finish. Please try again."),
		duplicate: false
	};
}
function openPath(href) {
	window.location.assign(withPreviewPrefix(href));
}
function SecureAccountForm({ mode }) {
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [duplicate, setDuplicate] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const preset = new URLSearchParams(window.location.search).get("email");
		if (preset?.trim()) setEmail(preset.trim());
	}, []);
	const providerNext = (() => {
		const next = safeNext();
		if (mode === "signup") return next && !isOnboarding(next) ? next : "/onboarding";
		return next && !isOnboarding(next) ? next : "/dashboard";
	})();
	async function submit(event) {
		event.preventDefault();
		if (busy) return;
		const trimmed = email.trim().toLowerCase();
		setDuplicate(false);
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
			setError("Enter a valid email address.");
			return;
		}
		if (mode === "signup") {
			const weak = signupPasswordProblem(password, trimmed);
			if (weak) {
				setError(weak);
				return;
			}
		} else if (!password) {
			setError("Enter your password.");
			return;
		}
		setBusy(true);
		setError("");
		let signedToken = null;
		const fetchOptions = { onSuccess(ctx) {
			signedToken = ctx.response.headers.get("set-auth-token");
		} };
		try {
			const result = mode === "signup" ? await authClient.signUp.email({
				email: trimmed,
				password,
				name: learnerName(trimmed),
				callbackURL: "/learn/orientation",
				fetchOptions
			}) : await authClient.signIn.email({
				email: trimmed,
				password,
				callbackURL: providerNext,
				fetchOptions
			});
			if (result.error) {
				const failure = authFailure(mode, result.error);
				setDuplicate(failure.duplicate);
				setError(failure.message);
				return;
			}
			const bodyToken = result.data?.token;
			storeSessionToken(signedToken || (bodyToken && !bodyToken.includes(" ") ? bodyToken : null));
			try {
				await authClient.getSession();
			} catch {}
			if (mode === "signup") {
				const displayName = learnerName(trimmed);
				let profileReady = false;
				try {
					await post("/api/profile", {
						displayName,
						adultConfirmed: true,
						educationAcknowledged: true,
						weeklyGoal: 3,
						company: "solo"
					});
					profileReady = true;
				} catch {
					profileReady = false;
				}
				if (profileReady) try {
					sessionStorage.setItem("fsa:adult:v1", "yes");
				} catch {}
				const next = safeNext();
				openPath(!profileReady ? "/onboarding" : !next || isOnboarding(next) ? "/learn/orientation" : next);
				return;
			}
			let profileReady = false;
			try {
				const me = await request("/api/me");
				profileReady = Boolean(me?.profile);
			} catch {}
			const next = safeNext();
			openPath(next && !isOnboarding(next) ? next : profileReady ? "/dashboard" : "/onboarding");
		} catch {
			setError(mode === "signup" ? "The account could not be created. Please try again." : "Sign-in didn’t finish. Please try again.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "secure-account",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "field",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "academy-email",
					children: "Email"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "academy-email",
					value: email,
					onChange: (event) => setEmail(event.target.value),
					type: "email",
					autoComplete: "email",
					inputMode: "email",
					required: true
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "field",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "academy-password",
						children: "Password"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "password-field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "academy-password",
							value: password,
							onChange: (event) => setPassword(event.target.value),
							type: showPassword ? "text" : "password",
							autoComplete: mode === "signup" ? "new-password" : "current-password",
							"aria-describedby": "password-hint",
							required: true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "password-toggle",
							"aria-pressed": showPassword,
							onClick: () => setShowPassword((shown) => !shown),
							children: [showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 16 }), showPassword ? "Hide" : "Show"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
						id: "password-hint",
						children: mode === "signup" ? "At least 8 characters. Your name can wait until Account." : "The password for this Academy account."
					})
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "notice error",
				role: "alert",
				children: [error, duplicate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					href: `/login?email=${encodeURIComponent(email.trim().toLowerCase())}`,
					children: "Sign in instead"
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "button primary full",
				type: "submit",
				disabled: busy,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 18 }),
					busy ? mode === "signup" ? "Creating your account…" : "Signing you in…" : mode === "login" ? "Sign in" : "Create my beta account",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "auth-divider" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "small-text",
				children: "Or continue with Google or X. The Academy never sees that password."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "secure-providers",
				children: GROK_PROVIDERS.map((provider) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "button outline full",
					disabled: busy,
					onClick: () => {
						setError("");
						setDuplicate(false);
						signIn(provider.providerId, { callbackURL: providerNext }).catch(() => setError("That sign-in didn’t finish. Allow pop-ups, then try again."));
					},
					children: ["Continue with ", provider.label]
				}, provider.providerId))
			})
		]
	});
}
function subscribeCookie() {
	return () => {};
}
function AcademySignOut() {
	const gate = (0, import_react.useSyncExternalStore)(subscribeCookie, hasGateSessionMarker, () => false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	if (gate) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "small-text",
		children: "You’re signed in with your Grok account for this visit."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		className: "button outline",
		type: "button",
		disabled: busy,
		onClick: () => {
			setBusy(true);
			setError("");
			signOut("/login").catch(() => {
				setBusy(false);
				setError("Sign-out didn’t finish. Please try again.");
			});
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { size: 16 }), busy ? "Signing out…" : "Sign out"]
	}), error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "small-text",
		role: "alert",
		children: error
	})] });
}
function LeaveSession({ signedIn }) {
	if (!signedIn) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-section",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "eyebrow",
				children: "YOUR ACCOUNT"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "You’re not signed in." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Sign in to return to your lessons. Nothing was removed." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				href: "/login",
				className: "button primary",
				children: ["Log in", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-section",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "eyebrow",
				children: "YOUR ACCOUNT"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Leave this session?" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Signing out keeps your lessons and progress. You can sign in again whenever you like." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "secure-providers",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AcademySignOut, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					href: "/",
					className: "button outline",
					children: "Stay in the Academy"
				})]
			})
		]
	});
}
function Pricing() {
	const { checkout, identity, me, catalog } = useAcademy();
	const router = useRouter$1();
	const [annual, setAnnual] = (0, import_react.useState)(false);
	const demo = me?.billing?.mode === "demo";
	const pilot = (me?.billing?.mode ?? catalog?.mode) !== "live";
	const subscriptionStatus = String(me?.billing?.subscriptionStatus || "");
	const existingSubscription = Boolean(subscriptionStatus && !["canceled", "incomplete_expired"].includes(subscriptionStatus));
	function choose(product, label, amount) {
		if (demo) {
			router.push("/library");
			return;
		}
		if (pilot) {
			router.push(identity ? "/account" : "/signup");
			return;
		}
		if (existingSubscription) {
			router.push("/account");
			return;
		}
		checkout(product, label, amount);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-section pricing-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
				kicker: "A LITTLE INVESTMENT IN YOU",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"More understanding.",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "On your terms." })
				] }),
				description: "Subscriptions are not open. Join the pre-launch beta and tell us what to improve."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pricing-switch",
				role: "group",
				"aria-label": "Membership billing period",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: !annual ? "active" : "",
					onClick: () => setAnnual(false),
					"aria-pressed": !annual,
					children: "Monthly"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: annual ? "active" : "",
					onClick: () => setAnnual(true),
					"aria-pressed": annual,
					children: ["Yearly ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save 2 months" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pricing-grid",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "price-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: "A GOOD FIRST CHAPTER"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Explore" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Let’s see where curiosity takes you." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "price",
								children: ["Free", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "always a place to begin" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
								href: identity ? me?.profile ? "/dashboard" : "/onboarding" : "/signup",
								variant: "outline",
								children: [identity && me?.profile ? "Back to my learning" : "Start exploring", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 17 })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "check-list",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: "Consent foundation: 3 full lessons" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: "Orientation and course previews" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: "Glossary and trusted sources" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: "Private learning progress" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: "No payment card required" })
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "price-card recommended",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "price-ribbon",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 13 }), "THE EVERYDAY ACADEMY"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: "ROOM TO GROW"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Academy" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Your whole learning journey, together." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "price",
								children: [
									"A$",
									annual ? 190 : 19,
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: ["/", annual ? "year" : "month"] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "billing-note",
								children: annual ? "A$190 billed yearly · A$15.83/month equivalent" : "A$19 billed monthly"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "button primary full",
								onClick: () => choose(annual ? "academy_yearly" : "academy_monthly", `Academy · ${annual ? "Yearly" : "Monthly"}`, annual ? 190 : 19),
								children: [demo ? "Included in your demo" : pilot ? "Not open yet" : existingSubscription ? "Manage membership" : "Choose Academy", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 17 })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "check-list",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: "All 48 lessons and 18 modules, with films and voices" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: "All knowledge checks and assessments" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: "10 optional private worksheets" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: "50 AI tutor replies each month*" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: "Private XP and learning milestones" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: demo ? "Sample certificate preview" : "Eligible completion certificate included" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "price-footer",
								children: "Everything you need for the foundations."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "price-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: "A LITTLE MORE SUPPORT"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: ["Academy ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Plus" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "More room for the questions that matter." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "price",
								children: [
									"A$",
									annual ? 290 : 29,
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: ["/", annual ? "year" : "month"] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "billing-note",
								children: annual ? "A$290 billed yearly · A$24.17/month equivalent" : "A$29 billed monthly"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "button outline full",
								onClick: () => choose(annual ? "plus_yearly" : "plus_monthly", `Academy Plus · ${annual ? "Yearly" : "Monthly"}`, annual ? 290 : 29),
								children: [demo ? "Explore your Plus demo" : pilot ? "Not open yet" : existingSubscription ? "Manage membership" : "Choose Plus", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 17 })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "check-list",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: "Everything in Academy" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: "200 AI tutor replies each month*" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: "Choose your weekly learning intention" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: "More space for examples and recaps" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: "All 6 elective deep dives included" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: "No extra charge for assessments" })
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pricing-fineprint",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "All prices in Australian dollars. Total prices include applicable taxes. Annual plans renew yearly; monthly plans renew monthly. Cancel future renewal in your account." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [demo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Plus demo:" }), " these are proposed prices. Your separate demo has included course access, no payment collection and no live AI replies. "] }) : pilot ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pre-launch beta." }), " These prices are proposed. Subscriptions are not open, no card is collected, and nothing is charged. "] }) : me?.billing?.checkoutAvailable !== true ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Checkout is currently unavailable." }), " "] }) : null, "*AI reply allowances apply when the connected AI service is enabled. The curriculum-based lesson guide remains available. Each lesson includes the written teaching, a short film, a still and a spoken listen."] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "micro-purchases",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "eyebrow",
							children: "A TOPIC, NOT A COMMITMENT"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
							"Just one chapter?",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "That’s good too." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "These are proposed one-off prices. They are not for sale in the beta." })
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						className: "micro-purchase-card",
						href: "/library",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 25 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Single module" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A topic of your choice, its lessons and knowledge check." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: ["A$7 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "once" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-link",
								children: ["Find your topic", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 17 })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "micro-purchase-card",
						onClick: () => demo ? router.push("/tutor") : pilot ? router.push("/signup") : checkout("tutor_pack", "50 additional AI tutor replies", 5),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 25 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "A few more questions" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: demo ? "Your demo uses the curriculum guides. AI reply purchases are unavailable in demo mode." : "50 extra AI replies when your included monthly allowance runs out." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: ["A$5 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "once" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-link",
								children: [demo ? "Explore the demo guides" : pilot ? "Not for sale yet" : "Explore a tutor booster", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 17 })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "micro-purchase-card",
						onClick: () => demo ? router.push("/resources") : pilot ? router.push("/signup") : checkout("toolkit", "Private worksheets", 5),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 25 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Worksheets" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: demo ? "The demo already includes the worksheets." : "Ten private exercises. Included with Academy and Plus." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: ["A$5 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "once" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-link",
								children: [demo ? "Open the toolkit" : pilot ? "Not for sale yet" : "Open the worksheets", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 17 })]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "value-strip",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 17 }), "Free assessment retries"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 17 }), "No paid XP"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 17 }), "No certificate add-on fee"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 17 }), "No pressure to upgrade"] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "faq",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "eyebrow",
						children: "GOOD QUESTIONS"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: ["A little ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "clarity." })] }),
					[
						["Can I cancel my membership?", "Yes. Use Manage membership in your account to stop future renewal. Access continues until the end of your paid period. Any rights under Australian Consumer Law remain available." + (pilot ? " There is no live subscription in this pre-launch beta, so there is nothing to renew." : "")],
						["Are the certificates accredited?", "No. You can earn an assessed Certificate of Completion after meeting the course criteria. It is non-accredited adult education, not an AQF qualification, professional registration or licence."],
						["Will a single module count toward my learning?", "Yes. Your recorded learning stays attached to your profile. A single module does not by itself meet the full foundations certificate requirements."],
						["Do I have to share personal experiences?", "No. Every activity can use fictional adults. Reflection is optional, unassessed and not sent to our server. You never need to share a sexual history or intimate images."],
						["What can the tutor help with?", "The faculty has nine specialties: foundations, practice, bodies, desire, health, agreements, access, care, and assessment. They teach from the written course. They cannot provide diagnosis, treatment, emergency monitoring, legal opinions or erotic roleplay."],
						["What happens if I take a break?", "Your saved learning remains on your profile. XP is private and does not decay. You will not lose a streak or pay to catch up."]
					].map(([q, a]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", { children: [q, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 18 })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: a })] }, q))
				]
			})
		]
	});
}
function AuthPage({ mode }) {
	const { identity, me } = useAcademy();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "auth-layout",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "auth-art",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/images/night-campus.webp",
				alt: "The Academy courtyard at night"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "eyebrow",
					children: "FLESHSESH ACADEMY"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
					"Curiosity.",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"Confidence.",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Connection." })
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
					className: "title-beats",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "A pre-launch beta account. No subscription." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Consent, connection, and the questions you actually have." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "A private chapter that waits until you come back." })
					]
				})
			] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "auth-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "auth-brand-lockup",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/brand/wordmark-lockup-light.png",
						width: 819,
						height: 319,
						alt: "fleshsesh academy"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "eyebrow",
					children: mode === "login" ? "YOUR CHAPTER IS WAITING" : "PRE-LAUNCH BETA"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: mode === "login" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"Welcome",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "back." })
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"A beta account.",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "All yours." })
				] }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: mode === "login" ? "Step back into your learning. Your progress is right where you left it." : "An email and a password. No card, and no subscription. You are helping us see what is unclear before anything is for sale." }),
				identity ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "signed-in-summary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 18 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"You’re signed in",
							identity.email ? ` as ${identity.email}` : "",
							"."
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
						href: me?.profile ? "/dashboard" : "/onboarding",
						className: "full",
						children: [me?.profile ? "Go to my learning" : "Set up my learner profile", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "button outline full account-switch",
						onClick: () => {
							signOut(mode === "login" ? "/login" : "/signup");
						},
						children: "Use a different account"
					})
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SecureAccountForm, { mode }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "microcopy",
					children: "Passwords are hashed by the sign-in service and are never stored with your lessons. Your learner profile and progress stay separate from that password."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "auth-divider" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "check-list",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: "A private space for your progress" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: "Consent foundation, free to explore" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheck, { children: "Your pace, from any device" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "auth-switch",
					children: [
						mode === "login" ? "New to the Academy?" : "Already have an account?",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							href: mode === "login" ? "/signup" : "/login",
							children: mode === "login" ? "Make yourself at home" : "Welcome back"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "small-text",
					children: [
						"For adults 18+. By creating an Academy profile, you agree to our ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							href: "/terms",
							children: "terms"
						}),
						" and acknowledge our ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							href: "/privacy",
							children: "privacy information"
						}),
						"."
					]
				})
			]
		})]
	});
}
function ownedPasses(billing) {
	const record = billing && typeof billing === "object" ? billing : void 0;
	const items = Array.isArray(record?.entitlements) ? record.entitlements : [];
	const now = Date.now();
	const labels = [];
	for (const item of items) {
		if (!item || item.active === false || typeof item.key !== "string") continue;
		if (item.expiresAt && new Date(item.expiresAt).getTime() <= now) continue;
		if (item.key.startsWith("module:")) labels.push(`Chapter ${item.key.slice(7)}`);
		else if (item.key === "toolkit") labels.push("Worksheets");
		else if (item.key === "tutor_pack") labels.push("Tutor booster");
		else if (item.key.startsWith("check:")) labels.push("Knowledge check");
	}
	return labels;
}
function Account() {
	const { me, identity, loading, refresh, toast } = useAcademy();
	const [draft, setDraft] = (0, import_react.useState)(null);
	const [company, setCompany] = (0, import_react.useState)("solo");
	const [busy, setBusy] = (0, import_react.useState)("");
	const inFlight = (0, import_react.useRef)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [syncNotice, setSyncNotice] = (0, import_react.useState)("");
	const [sessionChanged, setSessionChanged] = (0, import_react.useState)(false);
	const [deleteOpen, setDeleteOpen] = (0, import_react.useState)(false);
	const [deleteText, setDeleteText] = (0, import_react.useState)("");
	const name = draft?.displayName ?? String(me?.profile?.displayName || "");
	const goal = draft?.weeklyGoal ?? Number(me?.profile?.weeklyGoal || 3);
	const savedCompany = me?.profile?.company === "couple" || me?.profile?.company === "group" ? me.profile.company : "solo";
	(0, import_react.useEffect)(() => {
		setCompany(savedCompany);
	}, [savedCompany]);
	const demo = me?.billing?.mode === "demo";
	const pilot = me?.billing?.mode !== "live";
	const hasCustomer = me?.billing?.hasCustomer === true;
	const tier = String(me?.billing?.tier || "explore");
	const planName = tier === "plus" ? "Academy Plus" : tier === "academy" ? "Academy" : "Explore";
	const periodEnd = typeof me?.billing?.periodEnd === "string" ? new Date(me.billing.periodEnd) : null;
	const periodEndLabel = periodEnd && Number.isFinite(periodEnd.getTime()) ? new Intl.DateTimeFormat("en-AU", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "Australia/Perth"
	}).format(periodEnd) : null;
	const cancelAtPeriodEnd = me?.billing?.cancelAtPeriodEnd === true;
	const onPlan = !demo && (tier === "academy" || tier === "plus");
	const passes = ownedPasses(me?.billing);
	const policyCurrent = !me?.profile || me.profile.acceptedVersion === me.policyVersion;
	const closeDelete = (0, import_react.useCallback)(() => {
		if (busy !== "delete") setDeleteOpen(false);
	}, [busy]);
	function showError(failure) {
		const error = failure;
		const code = error.data && typeof error.data === "object" ? error.data.code : null;
		setSessionChanged(code === "demo_expired" || code === "learner_session_changed");
		setError(error.message);
	}
	async function save(event) {
		event.preventDefault();
		if (inFlight.current || !me?.profile || !policyCurrent) return;
		inFlight.current = true;
		setBusy("save");
		setError("");
		setSyncNotice("");
		try {
			await post("/api/profile", {
				displayName: name.trim(),
				weeklyGoal: goal,
				company
			});
			toast(demo ? "Your demo preferences have been updated." : "Your profile has been updated.");
			try {
				await refresh();
				setDraft(null);
			} catch {
				setSyncNotice("Your preferences are saved. Account details could not refresh; use the page’s retry control or reload to update them.");
			}
		} catch (failure) {
			showError(failure);
		} finally {
			inFlight.current = false;
			setBusy("");
		}
	}
	async function portal() {
		if (inFlight.current || demo || !hasCustomer) return;
		inFlight.current = true;
		setBusy("billing");
		setError("");
		try {
			const data = await post("/api/billing/portal", {});
			if (typeof data.url !== "string" || !data.url.startsWith("https://billing.stripe.com/")) throw new Error("The secure billing portal could not be opened. Please try again.");
			window.location.assign(data.url);
		} catch (failure) {
			showError(failure);
		} finally {
			inFlight.current = false;
			setBusy("");
		}
	}
	async function cancelPlan() {
		if (inFlight.current || demo || !onPlan || cancelAtPeriodEnd) return;
		inFlight.current = true;
		setBusy("cancel");
		setError("");
		try {
			const data = await post("/api/billing/cancel", {});
			toast(data.message || "Renewal is off. Nothing was charged.");
			await refresh().catch(() => setSyncNotice("Renewal is off. Account details could not refresh."));
		} catch (failure) {
			showError(failure);
		} finally {
			inFlight.current = false;
			setBusy("");
		}
	}
	async function exportData() {
		if (inFlight.current || demo || !me?.profile) return;
		inFlight.current = true;
		setBusy("export");
		setError("");
		try {
			const data = await request("/api/account/export");
			const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
			const link = document.createElement("a");
			link.href = url;
			link.download = "my-fleshsesh-academy-data.json";
			document.body.appendChild(link);
			link.click();
			link.remove();
			window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
			toast("Your learning data export is ready.");
		} catch (failure) {
			showError(failure);
		} finally {
			inFlight.current = false;
			setBusy("");
		}
	}
	async function remove() {
		if (inFlight.current || demo || deleteText !== "DELETE MY ACCOUNT") return;
		inFlight.current = true;
		setBusy("delete");
		setError("");
		try {
			await post("/api/account/delete", { confirmation: deleteText });
			window.location.assign(withPreviewPrefix("/"));
		} catch (failure) {
			showError(failure);
		} finally {
			inFlight.current = false;
			setBusy("");
		}
	}
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "page-section account-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
				kicker: "YOUR ACCOUNT",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"Your space.",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Your choices." })
				] }),
				description: "Your name, your plan, your data."
			}),
			error && !deleteOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorPanel, { message: error }),
			error && sessionChanged && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
				href: "/demo",
				variant: "outline",
				children: "Refresh or restart your demo"
			}),
			syncNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "notice",
				role: "status",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: syncNotice })
			}),
			!policyCurrent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "notice",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Complete the updated learner agreement before changing your profile." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
					href: "/onboarding",
					variant: "outline",
					children: "Review learner welcome"
				})]
			}),
			demo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "notice",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 20 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "You’re editing a separate demo profile. Your real preferences, learning record and billing are unchanged. Use the demo controls to reset or leave this experience." })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "account-grid",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "panel account-panel",
					onSubmit: save,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "eyebrow",
							children: "LEARNER PROFILE"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Make yourself at home." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "field",
							children: ["Display name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: name,
								onChange: (event) => setDraft({
									displayName: event.target.value,
									weeklyGoal: goal
								}),
								minLength: 1,
								maxLength: 80,
								required: true,
								placeholder: "Your name or nickname",
								disabled: !!busy || !me?.profile
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "field",
							children: [
								"Sign-in email",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: identity?.email || "",
									readOnly: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Your sign-in email is managed by your secure account. It is not your public learner name." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "field",
							children: ["Weekly learning intention", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: goal,
								onChange: (event) => setDraft({
									displayName: name,
									weeklyGoal: Number(event.target.value)
								}),
								disabled: !!busy || !me?.profile,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 2,
										children: "2 lessons · easy does it"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 3,
										children: "3 lessons · a little momentum"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 5,
										children: "5 lessons · feeling curious"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "field",
							children: ["Learning", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: company,
								onChange: (event) => setCompany(event.target.value),
								disabled: !!busy || !me?.profile,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "solo",
										children: "Alone"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "couple",
										children: "Two"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "group",
										children: "Group"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "button primary",
							disabled: !!busy || !me?.profile || !policyCurrent || !name.trim(),
							children: [busy === "save" ? "Saving…" : "Save my preferences", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 17 })]
						}),
						!me?.profile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
							href: identity ? "/onboarding" : "/signup?next=/onboarding",
							children: [identity ? "Create learner profile" : "Create your learner profile", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel account-panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "eyebrow",
							children: "YOUR MEMBERSHIP"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "account-plan",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: demo ? "Academy Plus" : planName }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tag",
								children: demo ? "Demo · no charges" : onPlan ? cancelAtPeriodEnd ? "Renewal off" : "Open · no card" : "Free chapter"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: demo ? "Explore the included lessons, assessments, worksheets and curriculum guides. This temporary demonstration has no subscription, payment card or live AI replies." : onPlan ? cancelAtPeriodEnd ? `Access continues until ${periodEndLabel ?? "the end of this period"}. It will not renew. Nothing was charged.` : `${planName} is open until ${periodEndLabel ?? "the end of this period"}. Nothing is charged. Cancel renewal any time.` : "Consent stays free. A membership or a chapter pass opens the rest. Nothing is charged from this screen." }),
						!demo && passes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "small-text",
							children: ["On this account: ", passes.join(" · ")]
						}),
						!demo && hasCustomer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "button outline",
							onClick: portal,
							disabled: !!busy,
							children: [busy === "billing" ? "Opening…" : "Manage membership", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 16 })]
						}),
						!demo && onPlan && !cancelAtPeriodEnd && !hasCustomer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "button outline",
							type: "button",
							onClick: cancelPlan,
							disabled: !!busy,
							children: busy === "cancel" ? "Updating…" : "Cancel renewal"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							href: "/pricing",
							className: "text-link",
							children: [onPlan ? "See plans" : "Explore plans", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 16 })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel account-panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "eyebrow",
							children: "YOUR DATA, YOUR CALL"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "A clear view of your learning." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: demo ? "Demo records are separate from your own account. Leave the demo to export or delete your real learning data." : "Export your profile, progress and assessment records. Private reflection notes are never sent to the Academy." }),
						demo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
							href: "/demo",
							variant: "outline",
							children: ["View demo controls", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "button outline",
							disabled: !!busy || !me?.profile,
							onClick: exportData,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 }), busy === "export" ? "Preparing…" : "Export my learning data"]
						})
					]
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "account-bottom",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 22 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Ready to take a break?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Your saved learning will be here when you return." })] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AcademySignOut, {})]
			}),
			!demo && me?.profile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "delete-account",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "text-link",
					disabled: !!busy,
					onClick: () => {
						setDeleteText("");
						setError("");
						setDeleteOpen(true);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 }), "Delete my learner profile and progress"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: onPlan ? "This removes your Academy learning record and ends the open plan on this account. Nothing was charged. It does not delete your secure sign-in account." : pilot && !hasCustomer ? "This removes your Academy learning record. It does not delete your secure sign-in account, and no payment is on file to cancel." : "Deleting your Academy profile also cancels any linked recurring subscription. It does not delete your secure sign-in account." })]
			}),
			!demo && deleteOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
				title: "Delete learner profile",
				onClose: closeDelete,
				closeable: busy !== "delete",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "eyebrow",
						children: "A PERMANENT GOODBYE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
						"Delete your",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Academy profile?" })
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: pilot && !hasCustomer ? "This permanently removes your Academy profile, progress, assessment history and completion certificate. No payment is collected in this beta, so there is no renewal to cancel. Export your data first if you want a copy." : "This permanently removes your Academy profile, progress, assessment history and completion certificate. Any linked recurring subscription will be cancelled before the profile is deleted. Export your data first if you want a copy." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "small-text",
						children: "Your secure sign-in account stays intact. The payment provider retains transaction records it is required to keep."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "field",
						children: ["Type DELETE MY ACCOUNT to confirm", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: deleteText,
							onChange: (event) => setDeleteText(event.target.value),
							autoComplete: "off",
							spellCheck: false,
							disabled: busy === "delete"
						})]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorPanel, { message: error }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button danger full",
						onClick: remove,
						disabled: deleteText !== "DELETE MY ACCOUNT" || !!busy,
						children: busy === "delete" ? "Deleting…" : pilot && !hasCustomer ? "Permanently delete profile" : "Cancel renewal & permanently delete profile"
					})
				]
			})
		]
	});
}
function FeedbackBox({ page }) {
	const titleId = (0, import_react.useId)();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [kind, setKind] = (0, import_react.useState)("issue");
	const [comment, setComment] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [sent, setSent] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setOpen(false);
		setSent(false);
		setError("");
	}, [page]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		function onKey(event) {
			if (event.key === "Escape") setOpen(false);
		}
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, [open]);
	async function submit(event) {
		event.preventDefault();
		if (busy) return;
		const text = comment.trim();
		if (text.length < 8) {
			setError("Add a few words so we can act on it.");
			return;
		}
		setBusy(true);
		setError("");
		try {
			await post("/api/feedback", {
				page: page || "/",
				kind,
				comment: text
			});
			setSent(true);
			setComment("");
		} catch (failure) {
			setError(failure instanceof Error ? failure.message : "That note could not be sent.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `feedback-dock ${open ? "open" : ""}`,
		children: [open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "feedback-panel",
			onSubmit: submit,
			"aria-labelledby": titleId,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "feedback-panel-head",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: titleId,
						children: "Pre-launch notes"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "icon-button",
						onClick: () => setOpen(false),
						"aria-label": "Close feedback",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "An issue, or something you would change. No subscription is required." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "feedback-kinds",
					role: "group",
					"aria-label": "Kind of note",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: kind === "issue" ? "active" : "",
						"aria-pressed": kind === "issue",
						onClick: () => setKind("issue"),
						children: "An issue"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: kind === "recommendation" ? "active" : "",
						"aria-pressed": kind === "recommendation",
						onClick: () => setKind("recommendation"),
						children: "A recommendation"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "sr-only",
					htmlFor: "beta-feedback",
					children: "Your note"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					id: "beta-feedback",
					value: comment,
					onChange: (event) => setComment(event.target.value),
					maxLength: 2e3,
					rows: 4,
					placeholder: "What happened, or what would help?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "microcopy",
					children: [
						"This page: ",
						page || "/",
						". Don’t include passwords or intimate details."
					]
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "notice error",
					role: "alert",
					children: error
				}),
				sent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "feedback-sent",
					role: "status",
					children: "Received. Thank you — this stays with the beta, not on a public page."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "button primary full",
					type: "submit",
					disabled: busy,
					children: busy ? "Sending…" : "Send feedback"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: "feedback-launcher",
			"aria-expanded": open,
			onClick: () => {
				setOpen((value) => !value);
				setSent(false);
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquarePlus, {
				size: 16,
				"aria-hidden": "true"
			}), "Feedback"]
		})]
	});
}
var Tutor = (0, import_react.lazy)(() => import("./tutor-BAdA50pz.mjs"));
var BusinessPlanner = (0, import_react.lazy)(() => import("./business-CBAPhzst.mjs"));
var Resources = (0, import_react.lazy)(() => import("./resources-P43d7npe.mjs").then((m) => ({ default: m.Resources })));
var Support = (0, import_react.lazy)(() => import("./resources-P43d7npe.mjs").then((m) => ({ default: m.Support })));
var Legal = (0, import_react.lazy)(() => import("./resources-P43d7npe.mjs").then((m) => ({ default: m.Legal })));
function AcademyApp({ route, identity }) {
	const [retryKey, setRetryKey] = (0, import_react.useState)(0);
	const [catalog, setCatalog] = (0, import_react.useState)(null);
	const [me, setMe] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [loadError, setLoadError] = (0, import_react.useState)("");
	const [meError, setMeError] = (0, import_react.useState)("");
	const [meErrorCode, setMeErrorCode] = (0, import_react.useState)("");
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const [academyOpen, setAcademyOpen] = (0, import_react.useState)(false);
	const [ageGate, setAgeGate] = (0, import_react.useState)(false);
	const [ageGateChecked, setAgeGateChecked] = (0, import_react.useState)(false);
	const menuButton = (0, import_react.useRef)(null);
	const academyMenu = (0, import_react.useRef)(null);
	const [toastMessage, setToastMessage] = (0, import_react.useState)("");
	const [purchase, setPurchase] = (0, import_react.useState)(null);
	const [checkoutBusy, setCheckoutBusy] = (0, import_react.useState)(false);
	const [checkoutError, setCheckoutError] = (0, import_react.useState)("");
	const [renewalConsent, setRenewalConsent] = (0, import_react.useState)(false);
	useRouter$1();
	const learnerEpoch = (0, import_react.useRef)(0);
	const latestMeRequest = (0, import_react.useRef)(0);
	const refresh = (0, import_react.useCallback)(async () => {
		const epoch = learnerEpoch.current;
		const sequence = ++latestMeRequest.current;
		const current = () => epoch === learnerEpoch.current && sequence === latestMeRequest.current;
		try {
			const data = await request("/api/me");
			if (!current()) return;
			setMe({
				...data,
				progress: data.progress || {
					completedLessonIds: [],
					passedAssessmentIds: [],
					xp: 0
				}
			});
			setMeError("");
			setMeErrorCode("");
		} catch (error) {
			if (!current()) return;
			const failure = error;
			setMeError(failure.message || "Your progress could not load.");
			setMeErrorCode(typeof failure.data?.code === "string" ? failure.data.code : "");
			throw error;
		}
	}, []);
	const toast = (0, import_react.useCallback)((message) => setToastMessage(message), []);
	const checkout = (0, import_react.useCallback)((product, label, amount) => {
		setPurchase({
			product,
			label,
			amount
		});
		setRenewalConsent(false);
		setCheckoutError("");
	}, []);
	const closePurchase = (0, import_react.useCallback)(() => {
		if (!checkoutBusy) setPurchase(null);
	}, [checkoutBusy]);
	(0, import_react.useEffect)(() => {
		const epoch = ++learnerEpoch.current;
		const sequence = ++latestMeRequest.current;
		resetLearnerExpectation();
		setLoading(true);
		setLoadError("");
		setMe(null);
		setMeError("");
		setMeErrorCode("");
		Promise.allSettled([request("/api/catalog"), request("/api/me")]).then(([course, account]) => {
			if (epoch !== learnerEpoch.current) return;
			if (course.status === "fulfilled") setCatalog(course.value);
			else setLoadError(course.reason?.message || "The course library could not load.");
			if (sequence === latestMeRequest.current) {
				if (account.status === "fulfilled") {
					setMe({
						...account.value,
						progress: account.value.progress || {
							completedLessonIds: [],
							passedAssessmentIds: [],
							xp: 0
						}
					});
					setMeErrorCode("");
				} else if (identity) {
					const failure = account.reason;
					setMeError(failure?.message || "Your progress could not load.");
					setMeErrorCode(typeof failure?.data?.code === "string" ? failure.data.code : "");
				}
			}
			setLoading(false);
		});
		try {
			if (sessionStorage.getItem("fsa:adult:v1") !== "yes") setAgeGate(true);
		} catch {
			setAgeGate(true);
		}
		setAgeGateChecked(true);
		return () => {
			learnerEpoch.current += 1;
			latestMeRequest.current += 1;
			resetLearnerExpectation();
		};
	}, [identity?.email, retryKey]);
	(0, import_react.useEffect)(() => {
		setMenuOpen(false);
		setAcademyOpen(false);
		setPurchase(null);
		setCheckoutError("");
		setRenewalConsent(false);
	}, [route]);
	(0, import_react.useEffect)(() => {
		if (!academyOpen) return;
		function close(event) {
			if (!academyMenu.current?.contains(event.target)) setAcademyOpen(false);
		}
		function onKey(event) {
			if (event.key === "Escape") setAcademyOpen(false);
		}
		document.addEventListener("mousedown", close);
		document.addEventListener("keydown", onKey);
		return () => {
			document.removeEventListener("mousedown", close);
			document.removeEventListener("keydown", onKey);
		};
	}, [academyOpen]);
	(0, import_react.useEffect)(() => {
		if (!menuOpen) return;
		function closeOnEscape(event) {
			if (event.key === "Escape") {
				setMenuOpen(false);
				menuButton.current?.focus();
			}
		}
		document.addEventListener("keydown", closeOnEscape);
		return () => document.removeEventListener("keydown", closeOnEscape);
	}, [menuOpen]);
	(0, import_react.useEffect)(() => {
		if (!toastMessage) return;
		const id = setTimeout(() => setToastMessage(""), 5500);
		return () => clearTimeout(id);
	}, [toastMessage]);
	(0, import_react.useEffect)(() => {
		if (me?.profile) {
			try {
				sessionStorage.setItem("fsa:adult:v1", "yes");
			} catch {}
			setAgeGate(false);
		}
	}, [me?.profile]);
	const acceptAge = (0, import_react.useCallback)(() => {
		try {
			sessionStorage.setItem("fsa:adult:v1", "yes");
		} catch {}
		setAgeGate(false);
	}, []);
	const context = (0, import_react.useMemo)(() => ({
		catalog,
		me,
		identity,
		loading,
		loadError,
		refresh,
		toast,
		checkout
	}), [
		catalog,
		me,
		identity,
		loading,
		loadError,
		refresh,
		toast,
		checkout
	]);
	const segment = route.split("/")[1] || "";
	const detailId = route.split("/")[2];
	const signedIn = Boolean(identity);
	const places = [
		{
			href: "/",
			title: "Home",
			icon: House,
			match: [""]
		},
		{
			href: "/library",
			title: "Lessons",
			icon: BookOpen,
			match: [
				"library",
				"courses",
				"learn",
				"assessment"
			]
		},
		{
			href: "/tutor",
			title: "Questions",
			icon: MessageCircle,
			match: ["tutor"]
		},
		{
			href: "/pricing",
			title: "Prices",
			icon: CreditCard,
			match: ["pricing"]
		}
	];
	const accountHere = [
		"account",
		"resources",
		"business"
	].includes(segment);
	const isApp = [
		"dashboard",
		"learn",
		"assessment",
		"tutor",
		"progress",
		"resources",
		"account",
		"business",
		"together"
	].includes(segment);
	const noFooter = segment === "" || isApp || [
		"onboarding",
		"login",
		"signup",
		"sign-out"
	].includes(segment);
	const isSubscription = !!purchase && /_(monthly|yearly)$/.test(purchase.product);
	const isYearly = purchase?.product.endsWith("_yearly");
	const live = me?.billing?.mode === "live" && me?.billing?.checkoutAvailable === true;
	const catalogDependent = [
		"library",
		"courses",
		"dashboard",
		"progress",
		"tutor",
		"resources"
	].includes(segment);
	async function pay() {
		if (!purchase) return;
		setCheckoutBusy(true);
		setCheckoutError("");
		try {
			const raw = purchase.product;
			const result = await post("/api/billing/checkout", {
				product: raw.startsWith("module:") ? "module" : raw.startsWith("check:") ? "check" : raw === "tutor_booster" || raw === "tutor_pack" ? "tutor_pack" : raw === "worksheets" ? "toolkit" : raw,
				moduleId: raw.startsWith("module:") ? raw.split(":")[1] : void 0,
				assessmentId: raw.startsWith("check:") ? raw.split(":")[1] : void 0,
				renewalConsent
			});
			if (result.granted) {
				setPurchase(null);
				toast(result.message || (result.charged === false ? "Opened on your account. Nothing was charged." : "Saved."));
				await refresh();
				return;
			}
			if (!result.url || !/^https:\/\//.test(result.url)) throw new Error("A secure checkout link is not yet available.");
			window.location.assign(result.url);
		} catch (e) {
			setCheckoutError(e.message);
		} finally {
			setCheckoutBusy(false);
		}
	}
	let page;
	if (route === "/") page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landing, {
		ready: ageGateChecked && !ageGate,
		retryCatalog: () => setRetryKey((value) => value + 1)
	});
	else if (segment === "library") page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Library, {});
	else if (segment === "pricing") page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pricing, {});
	else if (segment === "courses") page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Course, { id: detailId || "C01" });
	else if (segment === "about") page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {});
	else if (segment === "demo") page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoPage, {});
	else if (segment === "login" || segment === "signup") page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthPage, { mode: segment });
	else if (segment === "onboarding") page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Onboarding, {});
	else if (segment === "dashboard") page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dashboard, {});
	else if (segment === "learn") page = detailId === "orientation" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Orientation, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LessonView, { id: detailId || "C01-L01" });
	else if (segment === "assessment") page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Assessment, { id: detailId || "C01-TEST" });
	else if (segment === "progress") page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressPage, {});
	else if (segment === "together") page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TogetherPage, {});
	else if (segment === "tutor") page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tutor, {});
	else if (segment === "account") page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Account, {});
	else if (segment === "resources") page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Resources, {});
	else if (segment === "support") page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Support, {});
	else if (segment === "privacy" || segment === "terms") page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legal, { type: segment });
	else if (segment === "business") page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessPlanner, {});
	else if (segment === "sign-out") page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveSession, { signedIn });
	else page = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landing, {
		ready: ageGateChecked && !ageGate,
		retryCatalog: () => setRetryKey((value) => value + 1)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AcademyContext.Provider, {
		value: context,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `academy ${isApp ? "learner-app" : ""} route-${segment || "home"}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveSky, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#main",
					className: "skip-link",
					children: "Skip to content"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "site-header",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "header-inner",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {
								glossy: true,
								href: "/"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
								className: "main-nav",
								"aria-label": "Places",
								children: places.map((place) => {
									const on = place.match.includes(segment);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										href: place.href,
										className: on ? "active" : "",
										"aria-current": on ? "page" : void 0,
										children: place.title
									}, place.title);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "header-actions",
								children: [
									signedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										className: `login-link${accountHere ? " active" : ""}`,
										href: "/account",
										"aria-current": accountHere ? "page" : void 0,
										children: "Account"
									}) : segment === "signup" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										className: "login-link",
										href: "/login",
										children: "Log in"
									}) : segment === "login" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										className: "login-link",
										href: "/signup",
										children: "Join beta"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										className: "login-link",
										href: "/login",
										children: "Log in"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
										href: "/signup",
										variant: "small primary",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "header-cta-long",
												children: "Join beta"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "header-cta-short",
												children: "Start"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 15 })
										]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										className: "quick-exit",
										href: "https://www.google.com",
										"aria-label": "Quick exit: open Google",
										title: "Opens Google. Does not clear browsing history.",
										onClick: (e) => {
											e.preventDefault();
											window.location.replace("https://www.google.com");
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 15 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Quick exit" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MotionDirector, {
										routeKey: route,
										ready: ageGateChecked && (!ageGate || [
											"privacy",
											"terms",
											"support"
										].includes(segment))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										ref: menuButton,
										className: "icon-button mobile-menu more-button",
										"aria-controls": "academy-mobile-nav",
										"aria-label": menuOpen ? "Close menu" : "More",
										"aria-expanded": menuOpen,
										onClick: () => setMenuOpen((v) => !v),
										children: [menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 18 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "more-label",
											children: "More"
										})]
									})
								]
							})
						]
					}), menuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						id: "academy-mobile-nav",
						className: "mobile-nav",
						"aria-label": "More",
						onClick: (event) => {
							if (event.target.closest("a")) setMenuOpen(false);
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mobile-nav-label",
								children: "More"
							}),
							signedIn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								href: me?.profile ? "/dashboard" : "/onboarding",
								children: "My learning"
							}),
							signedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								href: "/account",
								children: "Account"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								href: "/login",
								children: "Log in"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								href: "/signup",
								children: "Join beta"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								href: "/about",
								children: "About"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								href: "/demo",
								children: "Try a lesson"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								href: "/support",
								children: "Support"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								href: "/privacy",
								children: "Privacy"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								href: "/terms",
								children: "Terms"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "dock",
					"aria-label": "Places",
					children: places.map((place) => {
						const on = place.match.includes(segment);
						const Icon = place.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							href: place.href,
							className: on ? "active" : "",
							"aria-current": on ? "page" : void 0,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								size: 20,
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: place.title })]
						}, place.title);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoBanner, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					id: "main",
					tabIndex: -1,
					children: loadError && catalogDependent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "page-section",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorPanel, {
							message: loadError,
							retry: () => setRetryKey((value) => value + 1)
						})
					}) : (isApp || segment === "onboarding") && meError && !me ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "page-section",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorPanel, {
							message: meError,
							retry: () => refresh().catch(() => {})
						}), meErrorCode === "demo_expired" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
							href: "/demo",
							children: ["Restart or leave the demo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						loadError && !catalogDependent && segment !== "" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "page-section compact-section",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorPanel, {
								message: `The course library could not load. This page remains available. ${loadError}`,
								retry: () => setRetryKey((value) => value + 1)
							})
						}),
						isApp && meError && me && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "page-section compact-section",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorPanel, {
								message: `Your last loaded learning record is still available. Totals could not refresh: ${meError}`,
								retry: () => refresh().catch(() => {})
							}), meErrorCode === "demo_expired" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
								href: "/demo",
								children: ["Restart or leave the demo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
							fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {}),
							children: page
						}, `${route}:${me?.user?.userId || identity?.email || "visitor"}`)
					] })
				}),
				!noFooter && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "site-footer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "footer-main",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "footer-brand",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, { glossy: true }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Curiosity. Confidence. Connection." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Inclusive education for a more curious, confident and connected you." })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Stay curious" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									href: "/library",
									children: "Lessons"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									href: "/pricing",
									children: "Prices"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									href: "/about",
									children: "Our approach"
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Your space" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									href: "/dashboard",
									children: "My learning"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									href: "/together",
									children: "Learn together"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									href: "/tutor",
									children: "Questions"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									href: "/progress",
									children: "My progress"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									href: "/demo",
									children: "Try the demo"
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "A little support" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									href: "/support",
									children: "Find support"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									href: "/privacy",
									children: "Privacy & your data"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									href: "/terms",
									children: "Terms of learning"
								})
							] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "footer-bottom",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "© 2026 fleshsesh academy." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Adult education, 18+. Non-accredited completion certificates.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								me?.billing?.mode === "live" ? "Lessons, films and spoken teachings · Learn at your own pace." : "Public beta · Lessons, films and spoken teachings · Specialist release reviews pending."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "footer-signoff",
								children: [
									"SEXUALITY",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"CONSENT · COMMUNICATION",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"WELLBEING"
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `toast ${toastMessage ? "show" : ""}`,
					role: "status",
					"aria-live": "polite",
					children: toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 18 }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: toastMessage }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "icon-button",
							onClick: () => setToastMessage(""),
							"aria-label": "Dismiss notification",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 15 })
						})
					] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeedbackBox, { page: route || "/" }),
				ageGate && ![
					"privacy",
					"terms",
					"support"
				].includes(segment) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
					title: "Adult learning space",
					onClose: acceptAge,
					closeable: false,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "age-brand",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/brand/wordmark-lockup-light.png",
								width: 819,
								height: 319,
								alt: "fleshsesh academy"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "age-declaration",
								children: "18+"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "eyebrow",
							children: "CURIOSITY. CONFIDENCE. CONNECTION."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
							"Made for adults.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Designed for you." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "fleshsesh academy is a consent-focused learning space about bodies, connection and sexual wellbeing. Please confirm that you’re 18 or older." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "button primary full",
							onClick: acceptAge,
							children: ["I’m 18 or older. Let’s explore.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "age-leave",
							href: "https://www.google.com",
							children: "I’m under 18 · Leave the Academy"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "microcopy",
							children: [
								"This is an age declaration, not identity verification. ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									href: "/privacy",
									children: "Your privacy"
								}),
								" matters here."
							]
						})
					]
				}),
				purchase && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
					title: "Review Academy access",
					onClose: closePurchase,
					closeable: !checkoutBusy,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "eyebrow",
							children: live ? "MAKE ROOM FOR YOUR LEARNING" : "PROPOSED PRICE · NO CARD"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: purchase.label.split(" · ")[0] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "checkout-total",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total in AUD" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
								"A$",
								purchase.amount,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: isSubscription ? ` / ${isYearly ? "year" : "month"}` : " once" })
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: !live ? "This is the proposed launch price. Nothing is billed during the beta, and no card details are collected." : isSubscription ? `Billed ${isYearly ? "annually" : "monthly"}. Renews at A$${purchase.amount} each ${isYearly ? "year" : "month"} until cancelled. Manage future renewal in your account. Access continues to the end of the paid period.` : "A single purchase for the named learning benefit. No recurring charge or automatic repurchase." }),
						!live && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "notice",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 21 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Nothing is charged." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: isSubscription ? "Confirming opens this plan until the period ends. Cancel renewal from your account. Close this to stay with the free chapter." : "Confirming opens this item on your account. Close this to keep learning without it." })] })]
						}),
						live && isSubscription && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "check-field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: renewalConsent,
								onChange: (e) => setRenewalConsent(e.target.checked)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "I agree to the recurring price and billing period above." })]
						}),
						checkoutError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorPanel, { message: checkoutError }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "checkout-actions",
							children: !identity ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
								href: "/signup",
								children: ["Create my free profile", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })]
							}) : !me?.profile ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
								href: "/onboarding",
								children: ["Set up my learner profile", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })]
							}) : live ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "button primary full",
								onClick: pay,
								disabled: checkoutBusy || isSubscription && !renewalConsent,
								children: [checkoutBusy ? "Opening secure checkout…" : "Continue to secure checkout", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { size: 18 })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "button primary full",
								onClick: pay,
								disabled: checkoutBusy,
								children: [checkoutBusy ? "Opening…" : isSubscription ? "Open this plan" : "Open this in the beta", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "microcopy",
							children: live ? "Payment handled by the connected provider. Your card details are never collected in this form." : "Proposed launch pricing. Live payments need provider connection and business acceptance."
						})
					]
				})
			]
		})
	});
}
var PAGES = /* @__PURE__ */ new Set([
	"library",
	"pricing",
	"about",
	"login",
	"signup",
	"privacy",
	"terms",
	"support",
	"demo",
	"resources",
	"dashboard",
	"onboarding",
	"tutor",
	"progress",
	"account",
	"business",
	"together",
	"sign-out"
]);
var DETAILS = /* @__PURE__ */ new Set([
	"learn",
	"courses",
	"assessment"
]);
var ALIASES = /* @__PURE__ */ new Set([
	"sign-in",
	"signin-with-chatgpt",
	"sign-up",
	"signup-alias"
]);
function known(pathname) {
	const parts = pathname.split("/").filter(Boolean);
	if (parts.length === 0) return true;
	const [head] = parts;
	if (DETAILS.has(head)) return parts.length === 2;
	return PAGES.has(head) && parts.length === 1;
}
function AcademyShell() {
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const router = useRouter();
	const { user, isPending } = useCurrentUserState();
	const head = pathname.split("/").filter(Boolean)[0] ?? "";
	(0, import_react.useEffect)(() => {
		if (ALIASES.has(head)) router.navigate({
			href: head.startsWith("sign-up") || head === "signup-alias" ? "/signup" : "/login",
			replace: true
		});
	}, [head, router]);
	if (isPending || ALIASES.has(head)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "academy",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {
			scene: true,
			label: "Opening the Academy…"
		})
	});
	if (!known(pathname)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "academy not-found",
		id: "main",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "eyebrow",
				children: "FLESHSESH ACADEMY"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "That page isn’t on the campus." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The lesson, module or path may have moved. Your saved learning is unchanged." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "button primary",
				href: withPreviewPrefix("/"),
				children: "Back to the Academy"
			})
		]
	});
	const identity = user ? {
		name: user.displayName || "Learner",
		email: user.primaryEmail || ""
	} : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AcademyApp, {
		route: pathname || "/",
		identity
	});
}
//#endregion
export { Loading as a, speakReply as c, Link as i, useAcademy as l, ButtonLink as n, PageHeading as o, ErrorPanel as r, request as s, AcademyShell as t, useSearchParams as u };
