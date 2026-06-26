import { useMemo, useState } from "react";
import { categories, recipes, img } from "../data/data.js";
import { Reveal, Eyebrow } from "./ui.jsx";

const seedOf = (r) => parseInt(r.id.replace(/\D/g, "")) + 40;
const catName = (id) => categories.find((c) => c.id === id)?.name || "";

export function RecipeCard({ r, go }) {
  return (
    <button onClick={() => go({ page: "recipe", recipe: r })} className="group text-left w-full">
      <div className="relative overflow-hidden rounded-4xl aspect-[4/3] bg-line shadow-soft lift">
        <img src={img(r.kw, seedOf(r), 640, 480)} alt={r.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[800ms] group-hover:scale-[1.07]" />
        <span className="absolute top-3 left-3 bg-paper/90 backdrop-blur text-ink text-xs font-semibold rounded-full px-3 py-1">⏱ {r.time} min</span>
      </div>
      <div className="mt-3 px-1">
        <div className="text-[11px] uppercase tracking-wider text-terra font-semibold">{catName(r.category)}</div>
        <h3 className="font-display text-xl leading-tight mt-0.5">{r.title}</h3>
        <div className="flex flex-wrap gap-1.5 mt-2">{r.tags.map((t) => <span key={t} className="text-[11px] bg-sage/10 text-sage rounded-full px-2 py-0.5">{t}</span>)}</div>
      </div>
    </button>
  );
}

function Hero({ go }) {
  return (
    <section className="pt-32 sm:pt-36 pb-10 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <Reveal><Eyebrow>Your weekly kitchen companion</Eyebrow></Reveal>
          <Reveal delay={0.05}><h1 className="font-display text-6xl sm:text-7xl lg:text-8xl leading-[.92] mt-4">Good food,<br /><span className="italic text-terra">less faff.</span></h1></Reveal>
          <Reveal delay={0.12}><p className="text-lg text-mute mt-6 max-w-md">Discover recipes you'll actually cook, drag them onto your week, and let Mise build the shopping list for you.</p></Reveal>
          <Reveal delay={0.18}><div className="flex gap-3 mt-8">
            <button onClick={() => go({ page: "planner" })} className="bg-terra hover:bg-terra-dark text-white rounded-full px-7 py-3.5 font-semibold transition-all hover:scale-[1.03]">Plan my week</button>
            <a href="#recipes" className="rounded-full px-7 py-3.5 font-semibold ring-1 ring-ink/15 hover:ring-ink/40 transition-all">Browse recipes</a>
          </div></Reveal>
        </div>
        <Reveal delay={0.1} className="relative">
          <div className="relative aspect-[4/5] rounded-5xl overflow-hidden shadow-lift">
            <img src={img("food,plate,gourmet", 99, 800, 1000)} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-5 -left-5 bg-card rounded-3xl shadow-lift p-4 flex items-center gap-3 max-w-[220px]">
            <img src={img("pasta,bowl", 98, 120, 120)} alt="" className="w-14 h-14 rounded-2xl object-cover" />
            <div><div className="font-display text-lg leading-tight">{recipes.length} recipes</div><div className="text-xs text-mute">ready to cook tonight</div></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home({ go }) {
  const [cat, setCat] = useState(null);
  const list = useMemo(() => (cat ? recipes.filter((r) => r.category === cat) : recipes), [cat]);
  return (
    <>
      <Hero go={go} />
      <section id="recipes" className="mx-auto max-w-6xl px-5 sm:px-8 py-16">
        <Reveal><div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <h2 className="font-display text-4xl sm:text-5xl">Tonight's ideas</h2>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setCat(null)} className={`rounded-full px-4 py-2 text-sm font-medium border ${!cat ? "bg-ink text-white border-ink" : "bg-white text-ink/70 border-line hover:border-ink/30"}`}>All</button>
            {categories.map((c) => <button key={c.id} onClick={() => setCat(cat === c.id ? null : c.id)} className={`rounded-full px-4 py-2 text-sm font-medium border ${cat === c.id ? "bg-ink text-white border-ink" : "bg-white text-ink/70 border-line hover:border-ink/30"}`}>{c.name}</button>)}
          </div>
        </div></Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {list.map((r, i) => <Reveal key={r.id} delay={(i % 3) * 0.05}><RecipeCard r={r} go={go} /></Reveal>)}
        </div>
      </section>
    </>
  );
}
