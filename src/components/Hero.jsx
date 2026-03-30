import React from "react";

function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-68px)] flex items-center bg-[#FEFAF3] overflow-hidden px-4 sm:px-6 py-16 sm:py-20">
      
      <div className="absolute top-[-100px] right-[-100px] w-[300px] sm:w-[560px] h-[300px] sm:h-[560px] rounded-full bg-[radial-gradient(circle,rgba(240,160,75,.22)_0%,transparent_70%)] blur-[70px]" />
      <div className="absolute bottom-[-80px] left-[-80px] w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] rounded-full bg-[radial-gradient(circle,rgba(232,112,58,.18)_0%,transparent_70%)] blur-[70px]" />

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        
        <div>
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E8703A]/10 border border-[#E8703A]/25 text-[#C4501A] text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase mb-5 sm:mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8703A]" />
            Powered by AI
          </div>

          <h1 className="text-[34px] sm:text-[48px] md:text-[60px] lg:text-[72px] font-black leading-tight tracking-tight text-[#3D2314] mb-4 sm:mb-5">
            Scan.{" "}
            <span className="bg-gradient-to-br from-[#E8703A] to-[#C4501A] bg-clip-text text-transparent">
              Cook.
            </span>
            <br />
            <span className="text-[#F0A04B]">Enjoy.</span>
          </h1>

          <p className="text-[15px] sm:text-[16px] text-[#7A6E67] leading-relaxed max-w-md mb-7 sm:mb-9">
            Instantly identify products, get nutrition insights, and discover recipes
            from what you already have.
          </p>

          <div className="flex flex-wrap gap-3 mb-10 sm:mb-14">
            
            <button className="group flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-br from-[#E8703A] to-[#C4501A] text-white text-sm font-semibold shadow-lg hover:-translate-y-0.5 transition">
              Try Demo
              <span className="group-hover:translate-x-1 transition">→</span>
            </button>

            <button className="px-6 py-3 rounded-full border-2 border-[#EAE0D5] text-[#6B3D24] text-sm font-semibold hover:border-[#E8703A] hover:text-[#E8703A] transition">
              Watch Video
            </button>
          </div>
        </div>

        <div className="flex justify-center relative">
          
          <div className="relative w-[220px] sm:w-[260px] h-[300px] sm:h-[340px] rounded-[28px] sm:rounded-[32px] bg-gradient-to-b from-[#E8703A] via-[#C4501A] to-[#A33E10] p-5 sm:p-6 flex flex-col shadow-2xl">
            
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] text-white/60 uppercase tracking-widest">
                PantryScan AI
              </span>
              <span className="text-[10px] text-white/60">Live</span>
            </div>

            <div className="text-[50px] sm:text-[64px] text-center mb-3">🥖</div>

            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 border border-white/20 mb-3">
              <p className="text-[10px] text-white/60 uppercase">Identified</p>
              <p className="font-bold text-white text-sm sm:text-base">
                Artisan Bread
              </p>
              <p className="text-[10px] text-white/70">240 kcal</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {["Organic", "Vegan", "Fresh"].map((t) => (
                <span
                  key={t}
                  className="px-2 py-1 text-[10px] bg-white/20 rounded-full text-white"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="hidden sm:flex absolute left-[-50px] top-[60px] bg-white rounded-xl shadow-lg border px-3 py-2 items-center gap-2">
            <span>🍅</span>
            <div>
              <p className="text-xs font-bold">Tomato Soup</p>
              <p className="text-[10px] text-orange-500">Recommended</p>
            </div>
          </div>

          <div className="hidden sm:flex absolute right-[-40px] bottom-[60px] bg-white rounded-xl shadow-lg border px-3 py-2 items-center gap-2">
            <span>⚡</span>
            <div>
              <p className="text-xs font-bold">2ms scan</p>
              <p className="text-[10px] text-gray-500">Fast</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;