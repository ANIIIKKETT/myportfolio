import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D7kBIrZl.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Cursor() {
	const dot = (0, import_react.useRef)(null);
	const ring = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		let x = 0, y = 0, rx = 0, ry = 0, raf = 0, big = false;
		const move = (e) => {
			x = e.clientX;
			y = e.clientY;
			document.documentElement.style.setProperty("--mx", `${x}px`);
			document.documentElement.style.setProperty("--my", `${y}px`);
			big = !!e.target.closest("a,button,[data-hover]");
		};
		const loop = () => {
			rx += (x - rx) * .15;
			ry += (y - ry) * .15;
			if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
			if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%) scale(${big ? 2.2 : 1})`;
			raf = requestAnimationFrame(loop);
		};
		window.addEventListener("pointermove", move);
		raf = requestAnimationFrame(loop);
		return () => {
			window.removeEventListener("pointermove", move);
			cancelAnimationFrame(raf);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none fixed inset-0 z-[70] hidden [@media(pointer:fine)]:block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: dot,
			className: "absolute left-0 top-0 h-2 w-2 rounded-full bg-primary"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: ring,
			className: "absolute left-0 top-0 h-9 w-9 rounded-full border border-primary mix-blend-difference transition-[scale] duration-200"
		})]
	});
}
function Magnetic({ children, className = "" }) {
	const r = (0, import_react.useRef)(null);
	const move = (e) => {
		const el = r.current;
		if (!el) return;
		const b = el.getBoundingClientRect();
		el.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * .3}px,${(e.clientY - b.top - b.height / 2) * .3}px)`;
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: r,
		onPointerMove: move,
		onPointerLeave: () => r.current && (r.current.style.transform = ""),
		className: `inline-block transition-transform duration-300 ease-out ${className}`,
		children
	});
}
function Tilt({ children, className = "" }) {
	const r = (0, import_react.useRef)(null);
	const move = (e) => {
		const el = r.current;
		if (!el) return;
		const b = el.getBoundingClientRect();
		const px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height;
		el.style.transform = `perspective(900px) rotateX(${(.5 - py) * 8}deg) rotateY(${(px - .5) * 10}deg)`;
		el.style.setProperty("--cx", `${px * 100}%`);
		el.style.setProperty("--cy", `${py * 100}%`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: r,
		"data-hover": true,
		onPointerMove: move,
		onPointerLeave: () => r.current && (r.current.style.transform = ""),
		className: `group relative overflow-hidden rounded-2xl border bg-card transition-transform duration-200 ease-out ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100",
			style: { background: "radial-gradient(400px circle at var(--cx) var(--cy), color-mix(in oklab, var(--primary) 18%, transparent), transparent 60%)" }
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative",
			children
		})]
	});
}
var PHOTO = "/aniket.jpg";
var roles = [
	"Software Engineer",
	"ML Engineer",
	"Data Scientist",
	"Problem Solver"
];
var projects = [
	{
		n: "01",
		t: "Realtime Anomaly Radar",
		d: "Streaming pipeline that flags anomalies in IoT sensor data with sub-second latency.",
		s: [
			"Python",
			"Kafka",
			"PyTorch"
		]
	},
	{
		n: "02",
		t: "LLM Study Buddy",
		d: "RAG assistant that answers questions over course material with cited sources.",
		s: [
			"LangChain",
			"FastAPI",
			"React"
		]
	},
	{
		n: "03",
		t: "Gothenburg Transit Forecast",
		d: "Forecasts tram delays from open Västtrafik data and weather signals.",
		s: [
			"XGBoost",
			"Prophet",
			"SQL"
		]
	},
	{
		n: "04",
		t: "Distributed KV Store",
		d: "Raft-based key-value store written from scratch with fault-injection tests.",
		s: [
			"Go",
			"gRPC",
			"Docker"
		]
	}
];
var skills = [
	"Python",
	"SQL",
	"C++",
	"R",
	"Machine Learning",
	"Deep Learning",
	"NLP",
	"PyTorch",
	"Scikit-learn",
	"NumPy",
	"Pandas",
	"Transformers",
	"TensorFlow",
	"LangChain",
	"FastAPI",
	"Kafka",
	"Docker",
	"AWS",
	"Git",
	"Linux"
];
var timeline = [
	{
		y: "2026 — Present",
		t: "MSc, Data Science and AI",
		p: "Chalmers University of Technology",
		d: "Building expertise in machine learning, artificial intelligence, natural language processing and data-driven systems, with a focus on solving real-world problems through AI."
	},
	{
		y: "2024-2026",
		t: "Advanced AI Data Trainer",
		p: "Invisible Technologies",
		d: "Trained and evaluated LLMs for software development using SFT, RLHF, and RAG to improve code quality and model performance."
	},
	{
		y: "2020 — 2024",
		t: "B.E., Computer Science and Engineering with specialization in AI and ML",
		p: "Chandigarh University",
		d: "Developed a strong foundation in computer science, machine learning and deep learning. National-level winner at Smart India Hackathon 2022 for a predictive analytics solution."
	}
];
function Typer() {
	const [i, setI] = (0, import_react.useState)(0);
	const [txt, setTxt] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const full = roles[i % roles.length] ?? "";
		const done = txt === full;
		const t = setTimeout(() => {
			if (done) {
				setTxt("");
				setI(i + 1);
			} else setTxt(full.slice(0, txt.length + 1));
		}, done ? 1600 : 70);
		return () => clearTimeout(t);
	}, [txt, i]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "text-primary",
		children: [txt, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "blink",
			children: "_"
		})]
	});
}
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grain relative min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cursor, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "spotlight pointer-events-none fixed inset-0 z-0" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 font-mono text-sm md:px-12",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#top",
						className: "font-display text-lg font-bold",
						children: ["AT", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-primary",
							children: "."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "hidden gap-8 rounded-full border bg-background/60 px-6 py-2 backdrop-blur md:flex",
						children: [
							"about",
							"work",
							"skills",
							"contact"
						].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `#${s}`,
							className: "text-muted-foreground transition-colors hover:text-primary",
							children: s
						}, s))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2 text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 animate-pulse rounded-full bg-primary" }), "open to work"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "relative z-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "top",
						className: "flex min-h-screen flex-col justify-center px-6 pt-24 md:px-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-6 font-mono text-sm text-muted-foreground",
								children: "// MSc @ Chalmers · Gothenburg, SE"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col-reverse gap-8 md:flex-row md:items-center md:justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "font-display text-[15vw] font-extrabold leading-[0.85] tracking-tighter md:text-[10vw]",
									children: [
										"Aniket",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-outline transition-colors duration-500 hover:text-primary",
											"data-hover": true,
											children: "Thakre"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tilt, {
									className: "w-40 shrink-0 rotate-3 rounded-3xl p-2 md:w-64",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "aspect-[4/5] overflow-hidden rounded-2xl bg-muted",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: PHOTO,
											alt: "Aniket Thakre",
											className: "h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
										})
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "max-w-xl text-xl text-muted-foreground md:text-2xl",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-serif text-3xl italic text-foreground",
											children: "I build"
										}),
										" software and AI systems as a ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Typer, {})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#work",
										className: "block rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground",
										children: "See my work ↓"
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/Resume.pdf",
										target: "_blank",
										rel: "noopener noreferrer",
										className: "block rounded-full border px-8 py-4 font-semibold hover:border-primary",
										children: "Resume"
									}) })]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-hidden border-y bg-primary py-4 text-primary-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "marquee flex w-max gap-8 font-display text-2xl font-bold uppercase",
							children: Array.from({ length: 2 }).flatMap((_, k) => [
								"Data Science",
								"✦",
								"Artificial Intelligence",
								"✦",
								"Machine Learning",
								"✦",
								"GENERATIVE AI",
								"✦"
							].map((w, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: w }, `${k}-${j}`)))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "about",
						className: "grid gap-12 px-6 py-32 md:grid-cols-[1fr_2fr] md:px-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-sm text-primary",
							children: "01 / about"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-4xl font-bold leading-tight md:text-6xl",
								children: [
									"Curious mind exploring ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-serif font-normal italic text-accent",
										children: "Artificial Intelligence"
									}),
									" and building solutions that matter.."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-8 max-w-2xl text-lg text-muted-foreground",
								children: "I build, experiment, break things, and figure out how to make them better. Currently pursuing my Master's in Data Science and AI at Chalmers University of Technology, I'm passionate about machine learning, AI, and data-driven problem-solving. I enjoy exploring new technologies, building intelligent solutions, and working with data to solve real-world challenges. I'm always looking for opportunities to learn, contribute, and make a meaningful impact."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-12 grid grid-cols-3 gap-4",
								children: [
									["2.5+", "years of experience"],
									["4+", "projects shipped"],
									["∞", "curiosity"]
								].map(([a, b]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tilt, {
									className: "p-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-display text-4xl font-bold text-primary",
										children: a
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 text-sm text-muted-foreground",
										children: b
									})]
								}, b))
							})
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "work",
						className: "px-6 py-32 md:px-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-sm text-primary",
							children: "02 / selected work"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-12 grid gap-6 md:grid-cols-2",
							children: projects.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tilt, {
								className: "p-8 md:p-10",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono text-muted-foreground",
											children: p.n
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-2xl transition-transform group-hover:-rotate-45 group-hover:text-primary",
											children: "→"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-16 font-display text-3xl font-bold",
										children: p.t
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-muted-foreground",
										children: p.d
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-6 flex flex-wrap gap-2",
										children: p.s.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-full border px-3 py-1 font-mono text-xs",
											children: s
										}, s))
									})
								]
							}, p.n))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "px-6 py-32 md:px-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-sm text-primary",
							children: "03 / journey"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-12 divide-y border-y",
							children: timeline.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-hover": true,
								className: "group grid gap-2 py-8 transition-colors hover:bg-card md:grid-cols-[200px_1fr_1fr] md:px-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-sm text-muted-foreground",
										children: e.y
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-2xl font-bold transition-colors group-hover:text-primary",
										children: e.t
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground",
										children: e.p
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground",
										children: e.d
									})
								]
							}, e.t))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "skills",
						className: "px-6 py-32 md:px-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-sm text-primary",
							children: "04 / toolbox"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-12 flex flex-wrap gap-3",
							children: skills.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-hover": true,
								className: "block rounded-full border px-6 py-3 font-display text-xl transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground",
								children: s
							}) }, s))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "contact",
						className: "px-6 py-40 text-center md:px-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-sm text-primary",
								children: "05 / contact"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "mt-6 font-display text-6xl font-extrabold tracking-tighter md:text-[9vw] md:leading-none",
								children: [
									"Let's ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-serif font-normal italic text-accent",
										children: "talk"
									}),
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mx-auto mt-6 max-w-lg text-muted-foreground",
								children: "Recruiting for summer 2027? I'd love to hear from you."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-12 flex flex-wrap justify-center gap-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "mailto:aniketthakre2025@gmail.com",
										className: "block rounded-full bg-primary px-10 py-5 text-lg font-semibold text-primary-foreground",
										children: "aniketthakre2025@gmail.com ↗"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "https://www.linkedin.com/in/aniket-thakre/",
										target: "_blank",
										rel: "noreferrer",
										className: "block rounded-full border px-10 py-5 text-lg hover:border-primary",
										children: "LinkedIn ↗"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "https://github.com/ANIIIKKETT",
										target: "_blank",
										rel: "noreferrer",
										className: "block rounded-full border px-10 py-5 text-lg hover:border-primary",
										children: "GitHub ↗"
									}) })
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "relative z-10 flex justify-between border-t px-6 py-6 font-mono text-xs text-muted-foreground md:px-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "© 2026 Aniket Thakre" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Made in Gothenburg" })]
			})
		]
	});
}
//#endregion
export { Index as component };
