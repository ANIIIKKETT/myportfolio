import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Cursor } from "@/components/Cursor";
import { Magnetic, Tilt } from "@/components/interactive";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aniket Thakre — ML Engineer" },
      { name: "description", content: "MSc student at Chalmers building software and AI systems." },
      { property: "og:title", content: "Aniket Thakre — Software & AI Engineer" },
      { property: "og:description", content: "MSc student at Chalmers. Open to summer 2027 internships in software and AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PHOTO = "/aniket.jpg";

const roles = ["Software Engineer", "ML Engineer", "Data Scientist", "Problem Solver"];
const projects = [
  { n: "01", t: "Realtime Anomaly Radar", d: "Streaming pipeline that flags anomalies in IoT sensor data with sub-second latency.", s: ["Python", "Kafka", "PyTorch"] },
  { n: "02", t: "LLM Study Buddy", d: "RAG assistant that answers questions over course material with cited sources.", s: ["LangChain", "FastAPI", "React"] },
  { n: "03", t: "Gothenburg Transit Forecast", d: "Forecasts tram delays from open Västtrafik data and weather signals.", s: ["XGBoost", "Prophet", "SQL"] },
  { n: "04", t: "Distributed KV Store", d: "Raft-based key-value store written from scratch with fault-injection tests.", s: ["Go", "gRPC", "Docker"] },
];
const skills = ["Python", "SQL","C++", "R", "Machine Learning", "Deep Learning", "NLP", "PyTorch", "Scikit-learn","NumPy", "Pandas","Transformers","TensorFlow", "LangChain", "FastAPI", "Kafka", "Docker","AWS",  "Git", "Linux"];
const timeline = [
  { y: "2026 — Present", t: "MSc, Data Science and AI", p: "Chalmers University of Technology", d: "Building expertise in machine learning, artificial intelligence, natural language processing and data-driven systems, with a focus on solving real-world problems through AI." },
  { y: "2024-2026", t: "Advanced AI Data Trainer", p: "Invisible Technologies", d: "Trained and evaluated LLMs for software development using SFT, RLHF, and RAG to improve code quality and model performance." },
  { y: "2020 — 2024", t: "B.E., Computer Science and Engineering with specialization in AI and ML", p: "Chandigarh University", d: "Developed a strong foundation in computer science, machine learning and deep learning. National-level winner at Smart India Hackathon 2022 for a predictive analytics solution." },
];

function Typer() {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState("");
  useEffect(() => {
    const full = roles[i % roles.length] ?? "";
    const done = txt === full;
    const t = setTimeout(() => {
      if (done) { setTxt(""); setI(i + 1); } else setTxt(full.slice(0, txt.length + 1));
    }, done ? 1600 : 70);
    return () => clearTimeout(t);
  }, [txt, i]);
  return <span className="text-primary">{txt}<span className="blink">_</span></span>;
}

function Index() {
  return (
    <div className="grain relative min-h-screen">
      <Cursor />
      <div className="spotlight pointer-events-none fixed inset-0 z-0" />

      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 font-mono text-sm md:px-12">
        <a href="#top" className="font-display text-lg font-bold">AT<span className="text-primary">.</span></a>
        <nav className="hidden gap-8 rounded-full border bg-background/60 px-6 py-2 backdrop-blur md:flex">
          {["about", "work", "skills", "contact"].map((s) => (
            <a key={s} href={`#${s}`} className="text-muted-foreground transition-colors hover:text-primary">{s}</a>
          ))}
        </nav>
        <span className="flex items-center gap-2 text-muted-foreground"><span className="h-2 w-2 animate-pulse rounded-full bg-primary" />open to work</span>
      </header>

      <main className="relative z-10">
        <section id="top" className="flex min-h-screen flex-col justify-center px-6 pt-24 md:px-12">
          <p className="mb-6 font-mono text-sm text-muted-foreground">// MSc @ Chalmers · Gothenburg, SE</p>
          <div className="flex flex-col-reverse gap-8 md:flex-row md:items-center md:justify-between">
            <h1 className="font-display text-[15vw] font-extrabold leading-[0.85] tracking-tighter md:text-[10vw]">
              Aniket<br /><span className="text-outline transition-colors duration-500 hover:text-primary" data-hover>Thakre</span>
            </h1>
            <Tilt className="w-40 shrink-0 rotate-3 rounded-3xl p-2 md:w-64">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
                {PHOTO ? (
                  <img src={PHOTO} alt="Aniket Thakre" className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0" />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-2 border-2 border-dashed border-primary/40 rounded-2xl">
                    <span className="font-display text-5xl font-bold text-primary">AT</span>
                    <span className="font-mono text-xs text-muted-foreground">your photo here</span>
                  </div>
                )}
              </div>
            </Tilt>
          </div>
          <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-xl text-muted-foreground md:text-2xl">
              <span className="font-serif text-3xl italic text-foreground">I build</span> software and AI systems as a <Typer />
            </p>
            <div className="flex gap-4">
              <Magnetic><a href="#work" className="block rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground">See my work ↓</a></Magnetic>
              <Magnetic><a href="/Resume.pdf" target="_blank"rel="noopener noreferrer"className="block rounded-full border px-8 py-4 font-semibold hover:border-primary">Resume</a></Magnetic>
            </div>
          </div>
        </section>

        <div className="overflow-hidden border-y bg-primary py-4 text-primary-foreground">
          <div className="marquee flex w-max gap-8 font-display text-2xl font-bold uppercase">
            {Array.from({ length: 2 }).flatMap((_, k) =>
              ["Data Science", "✦", "Artificial Intelligence", "✦", "Machine Learning", "✦", "GENERATIVE AI", "✦"].map((w, j) => <span key={`${k}-${j}`}>{w}</span>))}
          </div>
        </div>

        <section id="about" className="grid gap-12 px-6 py-32 md:grid-cols-[1fr_2fr] md:px-12">
          <p className="font-mono text-sm text-primary">01 / about</p>
          <div>
            <h2 className="font-display text-4xl font-bold leading-tight md:text-6xl">
              Curious mind exploring <span className="font-serif font-normal italic text-accent">Artificial Intelligence</span> and building solutions that matter..
            </h2>
            <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
              I build, experiment, break things, and figure out how to make them better. Currently pursuing my Master's in Data Science and AI at Chalmers University of Technology, I'm passionate about machine learning, AI, and data-driven problem-solving. I enjoy exploring new technologies, building intelligent solutions, and working with data to solve real-world challenges. I'm always looking for opportunities to learn, contribute, and make a meaningful impact.
            </p>
            <div className="mt-12 grid grid-cols-3 gap-4">
              {[["2.5+", "years of experience"], ["4+", "projects shipped"], ["∞", "curiosity"]].map(([a, b]) => (
                <Tilt key={b} className="p-6"><div className="font-display text-4xl font-bold text-primary">{a}</div><div className="mt-1 text-sm text-muted-foreground">{b}</div></Tilt>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="px-6 py-32 md:px-12">
          <p className="font-mono text-sm text-primary">02 / selected work</p>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <Tilt key={p.n} className="p-8 md:p-10">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-muted-foreground">{p.n}</span>
                  <span className="text-2xl transition-transform group-hover:-rotate-45 group-hover:text-primary">→</span>
                </div>
                <h3 className="mt-16 font-display text-3xl font-bold">{p.t}</h3>
                <p className="mt-3 text-muted-foreground">{p.d}</p>
                <div className="mt-6 flex flex-wrap gap-2">{p.s.map((s) => <span key={s} className="rounded-full border px-3 py-1 font-mono text-xs">{s}</span>)}</div>
              </Tilt>
            ))}
          </div>
        </section>

        <section className="px-6 py-32 md:px-12">
          <p className="font-mono text-sm text-primary">03 / journey</p>
          <div className="mt-12 divide-y border-y">
            {timeline.map((e) => (
              <div key={e.t} data-hover className="group grid gap-2 py-8 transition-colors hover:bg-card md:grid-cols-[200px_1fr_1fr] md:px-4">
                <span className="font-mono text-sm text-muted-foreground">{e.y}</span>
                <div><h3 className="font-display text-2xl font-bold transition-colors group-hover:text-primary">{e.t}</h3><p className="text-muted-foreground">{e.p}</p></div>
                <p className="text-muted-foreground">{e.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="px-6 py-32 md:px-12">
          <p className="font-mono text-sm text-primary">04 / toolbox</p>
          <div className="mt-12 flex flex-wrap gap-3">
            {skills.map((s) => (
              <Magnetic key={s}><span data-hover className="block rounded-full border px-6 py-3 font-display text-xl transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground">{s}</span></Magnetic>
            ))}
          </div>
        </section>

        <section id="contact" className="px-6 py-40 text-center md:px-12">
          <p className="font-mono text-sm text-primary">05 / contact</p>
          <h2 className="mt-6 font-display text-6xl font-extrabold tracking-tighter md:text-[9vw] md:leading-none">
            Let's <span className="font-serif font-normal italic text-accent">talk</span>.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-muted-foreground">Recruiting for summer 2027? I'd love to hear from you.</p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Magnetic><a href="mailto:aniketthakre2025@gmail.com" className="block rounded-full bg-primary px-10 py-5 text-lg font-semibold text-primary-foreground">aniketthakre2025@gmail.com ↗</a></Magnetic>
            <Magnetic><a href="https://www.linkedin.com/in/aniket-thakre/" target="_blank" rel="noreferrer" className="block rounded-full border px-10 py-5 text-lg hover:border-primary">LinkedIn ↗</a></Magnetic>
            <Magnetic><a href="https://github.com/ANIIIKKETT" target="_blank" rel="noreferrer" className="block rounded-full border px-10 py-5 text-lg hover:border-primary">GitHub ↗</a></Magnetic>
            {/* <Magnetic><a href="https://github.com/ANIIIKKETT" target="_blank" rel="noreferrer" className="block rounded-full border px-10 py-5 text-lg hover:border-primary">GitHub ↗</a></Magnetic> */}

          </div>
        </section>
      </main>

      <footer className="relative z-10 flex justify-between border-t px-6 py-6 font-mono text-xs text-muted-foreground md:px-12">
        <span>© 2026 Aniket Thakre</span><span>Made in Gothenburg</span>
      </footer>
    </div>
  );
}
