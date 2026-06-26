import { useEffect, useRef, useState } from "react";

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const KEY = "mise_plan_v1";

export const loadPlan = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
export const savePlan = (p) => { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* */ } };

export function addToPlan(plan, day, recipeId) {
  const cur = plan[day] || [];
  if (cur.includes(recipeId)) return plan;
  return { ...plan, [day]: [...cur, recipeId] };
}
export function removeFromPlan(plan, day, recipeId) {
  return { ...plan, [day]: (plan[day] || []).filter((id) => id !== recipeId) };
}

export function planCount(plan) { return Object.values(plan).reduce((a, b) => a + b.length, 0); }

// Aggregate ingredients across every planned recipe into one shopping list.
export function shoppingList(plan, recipes) {
  const byItem = {};
  for (const day of Object.keys(plan)) {
    for (const rid of plan[day]) {
      const r = recipes.find((x) => x.id === rid);
      if (!r) continue;
      for (const { item, qty } of r.ingredients) {
        if (!byItem[item]) byItem[item] = [];
        byItem[item].push(qty);
      }
    }
  }
  return Object.entries(byItem).map(([item, qtys]) => ({ item, qtys })).sort((a, b) => a.item.localeCompare(b.item));
}

export function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold });
    io.observe(el); return () => io.disconnect();
  }, [threshold]);
  return [ref, shown];
}
