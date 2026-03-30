import { useState } from "react";
import api from "../services/axios";



const TAG_CLASSES = {
  "tag-green": "bg-green-100 text-green-800",
  "tag-orange": "bg-orange-100 text-orange-800",
  "tag-blue": "bg-blue-100 text-blue-800",
  "tag-purple": "bg-purple-100 text-purple-800",
};

function Tag({ label, cls }) {
  return (
    <span
      className={`${
        TAG_CLASSES[cls] || "bg-gray-100 text-gray-700"
      } text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wide`}
    >
      {label}
    </span>
  );
}

function NutritionBar({ label, value, pct, color }) {
  return (
    <div className="mb-3">
      <div className="flex justify-between mb-1">
        <span className="text-sm text-gray-500 font-medium">{label}</span>
        <span className="text-sm font-bold text-gray-900">{value}</span>
      </div>
      <div className="bg-gray-100 rounded-full h-2 overflow-hidden">
        <div
          className={`${color} h-full rounded-full transition-all duration-500`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function StatBadge({ icon, label, value }) {
  return (
    <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 flex-1 min-w-[100px]">
      <span className="text-lg">{icon}</span>
      <div>
        <div className="text-[10px] text-gray-400 font-semibold uppercase tracking-widest">
          {label}
        </div>
        <div className="text-sm font-bold text-gray-900">{value}</div>
      </div>
    </div>
  );
}

function IngredientRow({ amount, item, index }) {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-gray-100 last:border-0">
      <span className="w-7 h-7 rounded-full bg-orange-50 text-orange-600 text-xs font-bold flex items-center justify-center shrink-0">
        {index + 1}
      </span>
      <span className="text-xs font-bold text-orange-600 min-w-[56px]">
        {amount}
      </span>
      <span className="text-sm text-gray-700">{item}</span>
    </div>
  );
}

function StepCard({ step, index, total }) {
  return (
    <div className="flex gap-4 items-start">
      <div className="flex flex-col items-center">
        <div
          className={`w-8 h-8 rounded-full text-white font-bold text-sm flex items-center justify-center shrink-0 ${
            index % 2 === 0 ? "bg-orange-600" : "bg-orange-400"
          }`}
        >
          {index + 1}
        </div>
        {index < total - 1 && (
          <div className="w-0.5 flex-1 min-h-6 bg-gradient-to-b from-orange-300 to-transparent mt-1" />
        )}
      </div>
      <div className="bg-orange-50 border border-orange-200 rounded-xl px-4 py-3 flex-1 mb-3 text-sm text-gray-700 leading-relaxed">
        {step}
      </div>
    </div>
  );
}

export default function MealPlannerDashboard() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [meal, setMeal] = useState(null);
  const [added, setAdded] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSearch = async (overrideQuery) => {
    const q = overrideQuery || query;
    if (!q.trim()) return;
    setLoading(true);
    setAdded(false);
    setSaved(false);
    try {
      const res = await api.post("/meal/generate-meal", { prompt: q });
      const parsedMeal =
        typeof res.data.data === "string"
          ? JSON.parse(res.data.data)
          : res.data.data;
      setMeal(parsedMeal);
    } catch {
      
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-gray-50">

      {/* ── HERO / SEARCH ── */}
      <div className="relative bg-gradient-to-br from-orange-600 via-orange-500 to-orange-400 px-6 pt-12 pb-16 text-center overflow-hidden">
        <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/10 pointer-events-none" />
        <div className="absolute -bottom-8 left-[10%] w-28 h-28 rounded-full bg-white/[0.06] pointer-events-none" />

        <div className="relative z-10">
          <p className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-2">
            AI-Powered
          </p>
          <h1 className="text-white font-extrabold text-3xl sm:text-4xl tracking-tight mb-2">
            Meal Planner
          </h1>
          <p className="text-white/80 text-sm mb-8">
            Describe what you want to eat and get an instant recipe
          </p>

          <div className="flex max-w-lg mx-auto bg-white rounded-full overflow-hidden shadow-xl">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="e.g. high-protein breakfast under 400 kcal…"
              className="flex-1 px-5 py-3.5 text-sm text-gray-800 outline-none bg-transparent placeholder:text-gray-400"
            />
            <button
              onClick={() => handleSearch()}
              disabled={loading}
              className={`m-1 px-6 py-2.5 rounded-full text-white text-sm font-bold tracking-wide transition-all ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-orange-600 hover:bg-orange-700 active:scale-95"
              }`}
            >
              {loading ? "⏳ Finding…" : "🔍 Search"}
            </button>
          </div>
        </div>
      </div>

      {/* ── PAGE CONTENT ── */}
      <div className="max-w-3xl mx-auto px-4 pb-20 -mt-6">

        {/* Loading state */}
        {loading && !meal && (
          <div className="bg-white rounded-2xl p-16 text-center shadow-md">
            <div className="text-6xl mb-4">🍳</div>
            <p className="text-gray-400 text-base">
              Cooking up your personalized meal…
            </p>
          </div>
        )}

        {/* ── MEAL CARD ── */}
        {meal && (
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg animate-[fadeUp_0.4s_ease_both]">

            {/* Hero image */}
            <div className="relative">
              <img
                src={meal.image}
                alt={meal.name}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

              <div className="absolute bottom-4 left-6 right-14">
                <h2 className="text-white text-2xl sm:text-3xl font-extrabold tracking-tight drop-shadow-md">
                  {meal.emoji} {meal.name}
                </h2>
              </div>

              <button
                onClick={() => setSaved((s) => !s)}
                className={`absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center shadow-md transition-all text-lg border-none cursor-pointer ${
                  saved ? "bg-orange-600" : "bg-white/90 hover:bg-white"
                }`}
              >
                {saved ? "❤️" : "🤍"}
              </button>
            </div>

            {/* Card body */}
            <div className="p-6 space-y-6">

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {meal.tags?.map((t) => (
                  <Tag key={t.label} {...t} />
                ))}
              </div>

              {/* Description */}
              <p className="text-sm text-gray-500 leading-relaxed">
                {meal.description}
              </p>

              {/* Stats */}
              <div className="flex flex-wrap gap-2">
                <StatBadge icon="⏱" label="Prep" value={meal.prepTime} />
                <StatBadge icon="🔥" label="Cook" value={meal.cookTime} />
                <StatBadge icon="📊" label="Difficulty" value={meal.difficulty} />
                <StatBadge icon="👥" label="Serves" value={`${meal.servings} people`} />
              </div>

              {/* Nutrition */}
              {meal.nutrition && (
                <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-bold text-gray-900">
                      Nutrition
                    </h3>
                    <span className="bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {meal.nutrition.calories} kcal
                    </span>
                  </div>
                  {meal.nutrition.items?.map((item) => (
                    <NutritionBar key={item.label} {...item} />
                  ))}
                </div>
              )}

              {/* Ingredients */}
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-1">
                  🛒 Ingredients
                </h3>
                <p className="text-xs text-gray-400 mb-3">
                  {meal.ingredients?.length} items needed
                </p>
                <div className="rounded-xl border border-gray-100 px-4">
                  {meal.ingredients?.map((ing, i) => (
                    <IngredientRow key={i} {...ing} index={i} />
                  ))}
                </div>
              </div>

              {/* Steps */}
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-4">
                  👨‍🍳 Instructions
                </h3>
                {meal.steps?.map((step, i) => (
                  <StepCard
                    key={i}
                    step={step}
                    index={i}
                    total={meal.steps.length}
                  />
                ))}
              </div>

              {/* AI reason */}
              {meal.aiReason && (
                <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-2xl p-4 flex gap-3 items-start">
                  <span className="text-2xl shrink-0">🤖</span>
                  <div>
                    <p className="text-[11px] font-bold text-orange-600 uppercase tracking-widest mb-1">
                      Why this meal?
                    </p>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {meal.aiReason}
                    </p>
                  </div>
                </div>
              )}

              {/* Alternatives */}
              {meal.alternatives?.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                    Try similar meals
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {meal.alternatives?.map((a, i) => {
                      const label = typeof a === "string" ? a : a.label;
                      return (
                        <button
                          key={i}
                          onClick={() => {
                            setQuery(label);
                            handleSearch(label);
                          }}
                          className="bg-orange-50 border border-orange-200 hover:bg-orange-600 hover:text-white hover:border-orange-600 text-orange-700 text-xs font-semibold px-4 py-2 rounded-full transition-all duration-150 cursor-pointer"
                        >
                          {label} →
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* ── EMPTY STATE ── */}
        {!meal && !loading && (
          <div className="bg-white rounded-3xl px-8 py-16 text-center shadow-md">
            <div className="text-6xl mb-4">🥦</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              What are you craving?
            </h3>
            <p className="text-gray-400 text-sm mb-6">
              Search for a meal above to get started
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {[
                "High protein breakfast",
                "Low carb dinner",
                "Quick lunch",
                "Vegan bowl",
                "Post-workout meal",
              ].map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setQuery(s);
                    handleSearch(s);
                  }}
                  className="bg-orange-50 border border-orange-200 hover:bg-orange-600 hover:text-white hover:border-orange-600 text-orange-700 text-xs font-semibold px-4 py-2 rounded-full transition-all cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}