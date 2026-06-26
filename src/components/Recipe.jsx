import { useState } from "react";
import { recipes, categories, img } from "../data/data.js";
import { DAYS } from "../lib.js";
import { Eyebrow } from "./ui.jsx";
import { RecipeCard } from "./Home.jsx";

const seedOf = (r) => parseInt(r.id.replace(/\D/g, "")) + 40;

export default function Recipe({ recipe: r, go, plan, onAdd }) {
  if (!r) return null;
  const [added, setAdded] = useState("");
  const cat = categories.find((c) => c.id === r.category);
  const related = recipes.filter((x) => x.id !== r.id && x.category === r.category).slice(0, 3);
  const add = (day) => { onAdd(day, r.id); setAdded(day); setTimeout(() => setAdded(""), 1400); };

  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <button onClick={() => go({ page: "home" })} className="text-sm text-mute hover:text-ink mb-6">← All recipes</button>
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="relative aspect-[4/5] rounded-5xl overflow-hidden shadow-lift lg:sticky lg:top-24">
            <img src={img(r.kw, seedOf(r), 800, 1000)} alt={r.title} className="w-full h-full object-cover" />
          </div>
          <div>
            <Eyebrow>{cat?.name}</Eyebrow>
            <h1 className="font-display text-5xl sm:text-6xl leading-[1] mt-3">{r.title}</h1>
            <div className="flex flex-wrap gap-5 mt-5 text-sm text-mute">
              <span>⏱ {r.time} min</span><span>🍽 serves {r.servings}</span><span>🔥 {r.calories} kcal</span><span>📊 {r.difficulty}</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-4">{r.tags.map((t) => <span key={t} className="text-xs bg-sage/10 text-sage rounded-full px-2.5 py-1">{t}</span>)}</div>

            <div className="bg-terra-50 rounded-4xl p-5 mt-8">
              <div className="font-semibold mb-2">Add to this week</div>
              <div className="flex flex-wrap gap-1.5">{DAYS.map((d) => (
                <button key={d} onClick={() => add(d)} className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${added === d ? "bg-sage text-white" : "bg-white ring-1 ring-line hover:ring-terra"}`}>{added === d ? "✓ " + d : d}</button>
              ))}</div>
            </div>

            <h2 className="font-display text-2xl mt-10 mb-3">Ingredients</h2>
            <ul className="space-y-2">{r.ingredients.map((g, i) => (
              <li key={i} className="flex justify-between border-b border-line pb-2 text-sm"><span>{g.item}</span><span className="text-mute font-medium">{g.qty}</span></li>
            ))}</ul>

            <h2 className="font-display text-2xl mt-10 mb-4">Method</h2>
            <ol className="space-y-4">{r.steps.map((s, i) => (
              <li key={i} className="flex gap-4"><span className="font-display text-2xl text-terra leading-none w-7 shrink-0">{i + 1}</span><p className="text-ink/80 leading-relaxed">{s}</p></li>
            ))}</ol>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="font-display text-3xl mb-7">More {cat?.name?.toLowerCase()}</h2>
            <div className="grid sm:grid-cols-3 gap-7">{related.map((x) => <RecipeCard key={x.id} r={x} go={go} />)}</div>
          </div>
        )}
      </div>
    </div>
  );
}
