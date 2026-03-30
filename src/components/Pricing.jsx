import React from "react";
import { PLANs } from "../data/constants";

function Pricing() {
  return (
    <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-[#FEFAF3]">
      <div className="max-w-6xl mx-auto">
        
        <p className="text-[10px] sm:text-[11px] font-bold tracking-[.12em] uppercase text-[#E8703A] mb-2 sm:mb-3">
          Pricing
        </p>

        <h2 className="text-[28px] sm:text-[36px] md:text-[48px] lg:text-[52px] font-black text-[#3D2314] leading-tight mb-10 sm:mb-14">
          Simple,<br className="hidden sm:block" /> transparent plans
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {PLANs.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-2xl sm:rounded-[28px] p-6 sm:p-8 flex flex-col transition-all duration-300
              ${
                p.popular
                  ? "bg-linear-to-b from-[#E8703A] to-[#C4501A] shadow-[0_24px_56px_rgba(200,80,26,.32)] sm:-translate-y-2"
                  : "bg-[#FFFDF9] border border-[#EAE0D5] hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(61,35,20,.10)]"
              }`}
            >
              
              {p.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-white rounded-full text-[#C4501A] text-[9px] sm:text-[10px] font-black tracking-widest uppercase shadow whitespace-nowrap">
                  Most Popular
                </div>
              )}

              <p
                className={`text-[10px] sm:text-[11px] font-bold tracking-[.12em] uppercase mb-2 ${
                  p.popular ? "text-white/70" : "text-[#E8703A]"
                }`}
              >
                {p.name}
              </p>

              <div className="flex items-end gap-1 mb-5 sm:mb-6">
                <span
                  className={`text-[34px] sm:text-[42px] md:text-[44px] font-black leading-none ${
                    p.popular ? "text-white" : "text-[#3D2314]"
                  }`}
                >
                  {p.price}
                </span>

                {p.per && (
                  <span
                    className={`text-xs sm:text-sm mb-1 ${
                      p.popular ? "text-white/60" : "text-[#7A6E67]"
                    }`}
                  >
                    {p.per}
                  </span>
                )}
              </div>

              <div
                className={`h-px mb-5 sm:mb-6 ${
                  p.popular ? "bg-white/20" : "bg-[#EAE0D5]"
                }`}
              />

              <ul className="flex-1 flex flex-col gap-2.5 sm:gap-3 mb-6 sm:mb-8">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span
                      className={`w-4 h-4 sm:w-[18px] sm:h-[18px] rounded-full flex items-center justify-center text-[8px] sm:text-[9px] font-bold flex-shrink-0 ${
                        p.popular
                          ? "bg-white/20 text-white"
                          : "bg-[#E8703A]/15 text-[#E8703A]"
                      }`}
                    >
                      ✓
                    </span>

                    <span
                      className={`text-xs sm:text-sm leading-relaxed ${
                        p.popular ? "text-white/90" : "text-[#6B3D24]"
                      }`}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Button */}
              <button
                className={`w-full py-3 rounded-full text-sm font-bold transition-all duration-200
                ${
                  p.popular
                    ? "bg-white text-[#C4501A] hover:scale-[1.03] hover:shadow-lg"
                    : "border-2 border-[#EAE0D5] text-[#6B3D24] hover:border-[#E8703A] hover:text-[#E8703A]"
                }`}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;