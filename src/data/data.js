// Mise — recipe + meal-plan data. Thematic food photography.
export const img = (kw, seed, w = 800, h = 600) =>
  `https://loremflickr.com/${w}/${h}/${encodeURIComponent(kw)}/?lock=${seed}`;

export const categories = [
  { id: "breakfast", name: "Breakfast", kw: "breakfast,food" },
  { id: "lunch", name: "Lunch", kw: "lunch,salad" },
  { id: "dinner", name: "Dinner", kw: "dinner,plate" },
  { id: "dessert", name: "Dessert", kw: "dessert,cake" },
  { id: "drinks", name: "Drinks", kw: "smoothie,drink" },
];

const ing = (item, qty) => ({ item, qty });
const R = (o) => ({ difficulty: "Easy", servings: 2, calories: 420, tags: [], ...o });

export const recipes = [
  R({ id: "r1", slug: "fluffy-buttermilk-pancakes", title: "Fluffy Buttermilk Pancakes", category: "breakfast", time: 20, difficulty: "Easy", servings: 4, calories: 310, kw: "pancakes,breakfast", tags: ["Veg", "Kid-friendly"],
    ingredients: [ing("All-purpose flour", "1.5 cups"), ing("Buttermilk", "1.25 cups"), ing("Egg", "1"), ing("Butter, melted", "3 tbsp"), ing("Sugar", "2 tbsp"), ing("Baking powder", "2 tsp"), ing("Maple syrup", "to serve")],
    steps: ["Whisk dry ingredients in a bowl.", "Mix buttermilk, egg and melted butter; fold into the dry mix until just combined.", "Rest the batter 5 minutes.", "Ladle onto a hot greased pan; flip when bubbles form.", "Stack and serve with maple syrup."] }),
  R({ id: "r2", slug: "creamy-garlic-tuscan-pasta", title: "Creamy Garlic Tuscan Pasta", category: "dinner", time: 30, difficulty: "Medium", servings: 3, calories: 580, kw: "pasta,creamy", tags: ["Veg"],
    ingredients: [ing("Penne", "300 g"), ing("Garlic", "4 cloves"), ing("Heavy cream", "1 cup"), ing("Sun-dried tomatoes", "1/2 cup"), ing("Baby spinach", "2 cups"), ing("Parmesan", "1/2 cup"), ing("Olive oil", "2 tbsp")],
    steps: ["Boil penne until al dente; reserve pasta water.", "Sauté garlic in olive oil, add sun-dried tomatoes.", "Pour in cream, simmer, then add spinach until wilted.", "Stir in parmesan and a splash of pasta water.", "Toss with penne and serve."] }),
  R({ id: "r3", slug: "rainbow-buddha-bowl", title: "Rainbow Buddha Bowl", category: "lunch", time: 25, difficulty: "Easy", servings: 2, calories: 460, kw: "buddha,bowl,salad", tags: ["Vegan", "Gluten-free"],
    ingredients: [ing("Quinoa", "1 cup"), ing("Chickpeas", "1 can"), ing("Sweet potato", "1"), ing("Avocado", "1"), ing("Red cabbage", "1 cup"), ing("Tahini", "3 tbsp"), ing("Lemon", "1")],
    steps: ["Cook quinoa; roast cubed sweet potato and chickpeas at 200°C for 20 min.", "Shred cabbage, slice avocado.", "Whisk tahini with lemon and water for the dressing.", "Assemble everything in a bowl and drizzle the dressing."] }),
  R({ id: "r4", slug: "smoky-black-bean-tacos", title: "Smoky Black Bean Tacos", category: "dinner", time: 20, difficulty: "Easy", servings: 3, calories: 410, kw: "tacos,mexican", tags: ["Vegan"],
    ingredients: [ing("Black beans", "1 can"), ing("Corn tortillas", "6"), ing("Smoked paprika", "1 tsp"), ing("Cumin", "1 tsp"), ing("Lime", "1"), ing("Red onion", "1/2"), ing("Coriander", "handful")],
    steps: ["Sauté beans with paprika and cumin, mash lightly.", "Warm tortillas on a dry pan.", "Fill with beans, pickled onion and coriander.", "Finish with a squeeze of lime."] }),
  R({ id: "r5", slug: "berry-protein-smoothie", title: "Berry Protein Smoothie", category: "drinks", time: 5, difficulty: "Easy", servings: 1, calories: 250, kw: "smoothie,berry", tags: ["Vegan", "High-protein"],
    ingredients: [ing("Frozen mixed berries", "1 cup"), ing("Banana", "1"), ing("Plant milk", "1 cup"), ing("Protein powder", "1 scoop"), ing("Chia seeds", "1 tbsp")],
    steps: ["Add everything to a blender.", "Blend until smooth, adding milk to loosen.", "Pour and top with chia seeds."] }),
  R({ id: "r6", slug: "one-pan-lemon-chicken", title: "One-Pan Lemon Herb Chicken", category: "dinner", time: 40, difficulty: "Medium", servings: 4, calories: 520, kw: "chicken,roast", tags: ["High-protein", "Gluten-free"],
    ingredients: [ing("Chicken thighs", "6"), ing("Baby potatoes", "500 g"), ing("Lemon", "1"), ing("Garlic", "5 cloves"), ing("Rosemary", "2 sprigs"), ing("Olive oil", "3 tbsp")],
    steps: ["Toss potatoes and chicken with oil, lemon, garlic and rosemary.", "Spread on a tray, skin up.", "Roast at 200°C for 35–40 min until golden.", "Rest 5 minutes and serve."] }),
  R({ id: "r7", slug: "avocado-feta-toast", title: "Avocado & Feta Toast", category: "breakfast", time: 10, difficulty: "Easy", servings: 1, calories: 340, kw: "avocado,toast", tags: ["Veg"],
    ingredients: [ing("Sourdough", "2 slices"), ing("Avocado", "1"), ing("Feta", "40 g"), ing("Cherry tomatoes", "6"), ing("Chilli flakes", "pinch"), ing("Olive oil", "drizzle")],
    steps: ["Toast the sourdough.", "Mash avocado with salt and lemon.", "Spread, crumble feta, add halved tomatoes.", "Finish with chilli flakes and oil."] }),
  R({ id: "r8", slug: "dark-chocolate-mug-cake", title: "Dark Chocolate Mug Cake", category: "dessert", time: 5, difficulty: "Easy", servings: 1, calories: 380, kw: "chocolate,cake", tags: ["Veg"],
    ingredients: [ing("Flour", "4 tbsp"), ing("Cocoa powder", "2 tbsp"), ing("Sugar", "3 tbsp"), ing("Milk", "3 tbsp"), ing("Oil", "2 tbsp"), ing("Dark chocolate chips", "1 tbsp")],
    steps: ["Mix dry ingredients in a mug.", "Stir in milk and oil until smooth.", "Drop in chocolate chips.", "Microwave 70–90 seconds. Let it sit a minute."] }),
  R({ id: "r9", slug: "thai-coconut-noodle-soup", title: "Thai Coconut Noodle Soup", category: "lunch", time: 30, difficulty: "Medium", servings: 3, calories: 470, kw: "noodle,soup", tags: ["Vegan"],
    ingredients: [ing("Rice noodles", "200 g"), ing("Coconut milk", "1 can"), ing("Red curry paste", "2 tbsp"), ing("Tofu", "200 g"), ing("Mushrooms", "1 cup"), ing("Lime", "1"), ing("Coriander", "handful")],
    steps: ["Fry curry paste, add coconut milk and 1 cup water.", "Simmer with mushrooms and tofu.", "Cook noodles separately and divide into bowls.", "Ladle soup over, finish with lime and coriander."] }),
  R({ id: "r10", slug: "greek-yogurt-granola-jar", title: "Greek Yogurt & Granola Jar", category: "breakfast", time: 5, difficulty: "Easy", servings: 1, calories: 290, kw: "yogurt,granola", tags: ["Veg", "High-protein"],
    ingredients: [ing("Greek yogurt", "1 cup"), ing("Granola", "1/3 cup"), ing("Honey", "1 tbsp"), ing("Blueberries", "1/4 cup"), ing("Almonds", "1 tbsp")],
    steps: ["Layer yogurt and granola in a jar.", "Add blueberries and almonds.", "Drizzle with honey and serve."] }),
];
