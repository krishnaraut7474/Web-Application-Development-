const foods = [
  {name:"Idli + sambar",price:30,icon:"🥣",type:"veg",protein:2,light:3,spicy:1,category:"Breakfast",desc:"Steamed idlis with lentil-rich sambar",tags:["Comfort food","Protein + carbs"]},
  {name:"Poha + curd",price:35,icon:"🍚",type:"veg",protein:1,light:3,spicy:0,category:"Breakfast",desc:"Flattened rice with a side of curd",tags:["Light","Probiotic"]},
  {name:"Masala dosa",price:40,icon:"🥞",type:"veg",protein:1,light:2,spicy:2,category:"Breakfast",desc:"Crisp dosa with potato filling and chutney",tags:["Filling","South Indian"]},
  {name:"Boiled eggs + banana",price:30,icon:"🥚",type:"egg",protein:3,light:3,spicy:0,category:"Snack",desc:"A simple protein and fruit combination",tags:["High protein","Fruit"]},
  {name:"Veg thali",price:55,icon:"🍛",type:"veg",protein:2,light:1,spicy:1,category:"Lunch",desc:"Rice, dal, seasonal sabzi and salad",tags:["Balanced","Dal + vegetables"]},
  {name:"Rajma rice",price:50,icon:"🫘",type:"vegan",protein:3,light:1,spicy:1,category:"Lunch",desc:"Kidney beans with rice and fresh salad",tags:["Plant protein","Fibre"]},
  {name:"Egg rice bowl",price:50,icon:"🍳",type:"egg",protein:3,light:2,spicy:1,category:"Lunch",desc:"Rice tossed with egg and vegetables",tags:["High protein","One bowl"]},
  {name:"Paneer roll",price:45,icon:"🌯",type:"veg",protein:3,light:2,spicy:1,category:"Snack",desc:"Paneer and vegetables in a soft wrap",tags:["Protein","On the go"]},
  {name:"Sprouts chaat",price:25,icon:"🥗",type:"vegan",protein:2,light:3,spicy:1,category:"Snack",desc:"Mixed sprouts with onion, tomato and lemon",tags:["Fibre","Plant protein"]},
  {name:"Seasonal fruit",price:20,icon:"🍎",type:"vegan",protein:0,light:3,spicy:0,category:"Snack",desc:"A serving of whatever fruit is in season",tags:["Fruit","Light"]},
  {name:"Dal khichdi",price:45,icon:"🥘",type:"vegan",protein:2,light:3,spicy:0,category:"Dinner",desc:"Rice and lentils cooked together",tags:["Comforting","Easy to digest"]},
  {name:"Chapati + chana",price:45,icon:"🫓",type:"vegan",protein:3,light:2,spicy:1,category:"Dinner",desc:"Whole-wheat chapatis with chickpea curry",tags:["Fibre","Plant protein"]},
  {name:"Curd rice + veg",price:40,icon:"🍚",type:"veg",protein:1,light:3,spicy:0,category:"Dinner",desc:"Curd rice with a side of vegetables",tags:["Cooling","Vegetables"]}
];
const budgetInput=document.getElementById("budget"), range=document.getElementById("budgetRange");
let diet="any", currentPlan=[];
const $=id=>document.getElementById(id);
budgetInput.addEventListener("input",()=>{const v=Math.max(30,Math.min(1000,Number(budgetInput.value)||30));if(v<=300)range.value=v});
range.addEventListener("input",()=>budgetInput.value=range.value);
document.querySelectorAll(".choice").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".choice").forEach(b=>b.classList.remove("active"));btn.classList.add("active");diet=btn.dataset.diet}));
function allowed(food){if(diet==="any")return true;if(diet==="veg")return food.type==="veg";if(diet==="vegan")return food.type==="vegan";return food.type==="egg"||food.type==="veg"||food.type==="vegan"}
function generate(){
 const budget=Math.max(30,Number(budgetInput.value)||100), high=$("highProtein").checked, light=$("lightMeals").checked, mild=$("noSpicy").checked;
 let pool=foods.filter(allowed).filter(f=>!mild||f.spicy<=1);
 const groups=["Breakfast","Lunch","Snack","Dinner"];
 // Build a day from a breakfast, substantial lunch, and a lighter evening meal/snack.
 const slots=[pool.filter(f=>f.category==="Breakfast"||f.category==="Snack"),pool.filter(f=>f.category==="Lunch"||f.category==="Dinner"),pool.filter(f=>f.category==="Dinner"||f.category==="Snack")];
 const weights=f=>(high?f.protein*3: f.protein)+(light?f.light*2:f.light)+(f.tags.includes("Fruit")?1:0);
 let best=null,bestScore=-Infinity;
 for(let a of slots[0])for(let b of slots[1])for(let c of slots[2]){
   if(a.name===b.name||b.name===c.name||a.name===c.name)continue;
   const total=a.price+b.price+c.price;if(total>budget)continue;
   const score=weights(a)+weights(b)+weights(c)+(b.category==="Lunch"?2:0)+(c.category==="Dinner"?1:0)-Math.abs(budget-total)*.025;
   if(score>bestScore){bestScore=score;best=[a,b,c]}
 }
 if(!best){const cheapest=[...pool].sort((a,b)=>a.price-b.price).slice(0,3);best=cheapest.length?cheapest:null}
 if(!best){$("mealPlan").innerHTML='<div class="tips-card">No matching meals found. Try another preference or increase your budget.</div>';return}
 currentPlan=best;render(best,budget);
}
function render(plan,budget){
 const labels=["MORNING","MIDDAY","EVENING"];
 $("mealPlan").innerHTML=plan.map((f,i)=>`<article class="meal-card"><div class="meal-icon">${f.icon}</div><div><div class="meal-time">${labels[i]} · ${f.category.toUpperCase()}</div><div class="meal-name">${f.name}</div><div class="meal-desc">${f.desc}</div><div class="meal-tags">${f.tags.slice(0,2).map(t=>`<span>${t}</span>`).join("")}</div></div><div class="meal-price">₹${f.price}</div></article>`).join("");
 const total=plan.reduce((s,f)=>s+f.price,0),left=budget-total,pct=Math.min(100,total/budget*100);
 $("totalPrice").innerHTML=`₹${total} <small>/ ₹${budget}</small>`;$("budgetStatus").textContent=left>=0?`₹${left} left`:`₹${Math.abs(left)} over`;
 $("budgetProgress").style.width=pct+"%";$("budgetProgress").style.background=left<0?"#f0a27f":"#d8f36a";
 $("balanceScore").textContent=plan.some(f=>f.protein>=2)&&plan.some(f=>f.category==="Lunch")?"Good":"Fair";
 $("remainingText").textContent=left>=0?`You stay ₹${left} within budget`:"Try increasing your budget for this combination";
 $("planCount").textContent=plan.length;$("resultSubtitle").textContent=`A suggested day built around your ₹${budget} budget.`;
 $("tipText").textContent=plan.some(f=>f.tags.includes("Fruit"))?"Nice choice including fruit. Add water through the day, and choose seasonal vegetables when they're available.":"For a more varied plate, add a seasonal fruit or vegetable side if your budget allows.";
}
$("generateBtn").addEventListener("click",generate);
$("refreshBtn").addEventListener("click",generate);
generate();
