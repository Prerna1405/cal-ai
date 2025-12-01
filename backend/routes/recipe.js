import express from "express";
const router = express.Router();

/*
 Simple recipe recommender: given ingredients array and/or preferences,
 return a few recipes. Replace with optimization/AI later.
*/
const sampleRecipes = [
  { id:1, title:"Paneer Bhurji", ingredients:["paneer","tomato","onion"], calories:350 },
  { id:2, title:"Tomato Soup", ingredients:["tomato","salt"], calories:120 },
  { id:3, title:"Grilled Paneer Salad", ingredients:["paneer","lettuce","tomato"], calories:250 }
];

router.post("/recommend", (req,res) => {
  const { ingredients, preferences } = req.body;
  // simple match: score by overlap
  const scored = sampleRecipes.map(r => {
    const overlap = ingredients ? r.ingredients.filter(i=>ingredients.includes(i)).length : 0;
    return { ...r, score: overlap - (r.calories/(preferences?.caloriesPerDay || 1000)) };
  }).sort((a,b)=> b.score - a.score);
  res.json(scored.slice(0,5));
});

export default router;
