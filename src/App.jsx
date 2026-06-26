import { useEffect, useState } from "react";
import { loadPlan, savePlan, addToPlan, removeFromPlan, planCount } from "./lib.js";
import Home from "./components/Home.jsx";
import Recipe from "./components/Recipe.jsx";
import Planner from "./components/Planner.jsx";

function Scrolled(px) { const [s, setS] = useState(false); useEffect(() => { const on = () => setS(window.scrollY > px); on(); addEventListener("scroll", on, { passive: true }); return () => removeEventListener("scroll", on); }, [px]); return s; }

function Logo({ light }) {
  return <span className={`font-display text-2xl ${light ? "text-white" : "text-ink"}`}>Mise<span className="text-terra">.</span></span>;
}

function Nav({ page, go, planN }) {
  const scrolled = Scrolled(24);
  const over = page === "home" && !scrolled;
  const link = `text-sm font-medium transition-colors ${over ? "text-white/85 hover:text-white" : "text-ink/70 hover:text-ink"}`;
  return (
    <nav className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${over ? "py-5" : "py-3 bg-paper/85 backdrop-blur-md border-b border-line"}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex items-center">
        <button onClick={() => go({ page: "home" })}><Logo light={over} /></button>
        <div className="ml-auto flex items-center gap-6">
          <button className={link} onClick={() => go({ page: "home" })}>Discover</button>
          <button onClick={() => go({ page: "planner" })} className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all hover:scale-[1.03] ${over ? "bg-white text-ink" : "bg-terra text-white"}`}>
            Meal plan{planN > 0 ? ` · ${planN}` : ""}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  const [view, setView] = useState({ page: "home" });
  const [plan, setPlan] = useState(loadPlan());
  useEffect(() => { savePlan(plan); }, [plan]);
  useEffect(() => { window.scrollTo(0, 0); }, [view.page, view.recipe]);
  const go = (v) => setView(v);
  const onAdd = (day, rid) => setPlan((p) => addToPlan(p, day, rid));
  const onRemove = (day, rid) => setPlan((p) => removeFromPlan(p, day, rid));

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <Nav page={view.page} go={go} planN={planCount(plan)} />
      <main className="flex-1">
        {view.page === "home" && <Home go={go} />}
        {view.page === "recipe" && <Recipe recipe={view.recipe} go={go} plan={plan} onAdd={onAdd} />}
        {view.page === "planner" && <Planner go={go} plan={plan} onRemove={onRemove} />}
      </main>
      <footer className="bg-ink text-paper/70">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Logo light />
            <p className="font-display text-3xl text-white mt-4 max-w-sm leading-tight">Cook beautifully, <span className="italic text-terra-light">waste nothing.</span></p>
          </div>
          <div className="text-xs text-paper/40">Built for the hackathon · local-first · © 2026 Mise</div>
        </div>
      </footer>
    </div>
  );
}
