<div align="center">

# 🍳 Mise

**Discover recipes, plan your week, and auto-build the shopping list — a calm, beautiful kitchen companion.**

[![Live Demo](https://img.shields.io/badge/demo-live-c2410c?style=for-the-badge)](https://zhenyuanpan822.github.io/mise-meal-planner/)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

[**🚀 Live Demo**](https://zhenyuanpan822.github.io/mise-meal-planner/)

</div>

---

## 🧭 The problem
"What's for dinner?" every single night, recipes scattered across screenshots and tabs, and a shopping trip where you forget half of it. Meal planning *should* be the calm part of the week.

## 💡 What Mise does
Browse a curated set of recipes, drop the ones you like onto any day of the week, and Mise instantly **aggregates every ingredient into one shopping list** — grouped and de-duplicated. Discover → Plan → Shop, beautifully, with everything stored privately in your browser.

![Mise screenshot](docs/assets/screenshot.png)

## ✨ Features
| | Feature | What it does |
|---|---|---|
| 🔎 | **Recipe discovery** | Browse by category; each recipe has photos, timing, tags & nutrition |
| 📖 | **Full recipes** | Ingredients + step-by-step method, add to any day in one tap |
| 🗓️ | **Weekly planner** | A clean 7-day board you fill with the meals you want |
| 🛒 | **Auto shopping list** | Every planned recipe's ingredients, merged into one grouped list |
| 🔒 | **Local-first** | Private, instant, offline — no account |

## 🏗️ How it works
```mermaid
flowchart LR
    A[Discover recipes] --> B[Add to a day]
    B --> C[Weekly plan<br/>localStorage]
    C --> D[Aggregate ingredients]
    D --> E[Grouped shopping list]
```

## 🛠️ Tech
React 19 · Vite 8 · Tailwind CSS 3 · DM Serif Display · localStorage · GitHub Pages.

## 🚀 Quick start
```bash
git clone https://github.com/ZhenyuanPAN822/mise-meal-planner.git
cd mise-meal-planner && npm install && npm run dev
```

## 📄 License
MIT — see [LICENSE](LICENSE).
