import { recipes, img } from "../data/data.js";
import { DAYS, shoppingList, planCount } from "../lib.js";
import { Eyebrow } from "./ui.jsx";

const seedOf = (r) => parseInt(r.id.replace(/\D/g, "")) + 40;
const recipeOf = (id) => recipes.find((r) => r.id === id);

export default function Planner({ go, plan, onRemove }) {
  const list = shoppingList(plan, recipes);
  const n = planCount(plan);

  return (
    <div className="pt-28 pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Eyebrow>This week</Eyebrow>
        <div className="flex flex-wrap items-end justify-between gap-4 mt-2 mb-10">
          <h1 className="font-display text-5xl sm:text-6xl">Your meal plan.</h1>
          <button onClick={() => go({ page: "home" })} className="bg-terra hover:bg-terra-dark text-white rounded-full px-6 py-3 font-semibold">+ Add recipes</button>
        </div>

        {n === 0 ? (
          <div className="text-center py-24 bg-card rounded-5xl shadow-soft">
            <div className="text-5xl mb-4">🍳</div>
            <p className="font-display text-3xl">Your week is empty.</p>
            <p className="text-mute mt-2">Browse recipes and drop a few onto your days.</p>
            <button onClick={() => go({ page: "home" })} className="mt-6 bg-ink text-white rounded-full px-6 py-3 font-semibold">Browse recipes</button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
              {DAYS.map((d) => {
                const items = (plan[d] || []).map(recipeOf).filter(Boolean);
                return (
                  <div key={d} className="bg-card rounded-4xl border border-line p-4 min-h-[120px]">
                    <div className="font-display text-xl mb-3">{d}</div>
                    <div className="space-y-2">
                      {items.length === 0 && <div className="text-sm text-line">—</div>}
                      {items.map((r) => (
                        <div key={r.id} className="group flex items-center gap-3">
                          <img src={img(r.kw, seedOf(r), 80, 80)} alt="" className="w-10 h-10 rounded-xl object-cover" />
                          <button onClick={() => go({ page: "recipe", recipe: r })} className="flex-1 text-left text-sm font-medium hover:text-terra truncate">{r.title}</button>
                          <button onClick={() => onRemove(d, r.id)} className="opacity-0 group-hover:opacity-100 text-line hover:text-rose-400 text-xs">✕</button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <aside className="lg:col-span-1">
              <div className="bg-ink text-paper rounded-5xl p-6 lg:sticky lg:top-24">
                <div className="flex items-center justify-between mb-4"><h2 className="font-display text-2xl text-white">Shopping list</h2><span className="text-xs text-paper/50">{list.length} items</span></div>
                <ul className="space-y-2.5 max-h-[60vh] overflow-y-auto">
                  {list.map((g) => (
                    <li key={g.item} className="flex items-start gap-3">
                      <span className="w-4 h-4 mt-0.5 rounded-md border border-paper/40 shrink-0" />
                      <span className="flex-1 text-sm">{g.item}</span>
                      <span className="text-xs text-paper/50">{g.qtys.join(" + ")}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
