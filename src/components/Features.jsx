import { FEATURES } from "../data/constants";

function Features() {
  return (
    <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-[#FFFDF9]">
      
      <div className="max-w-6xl mx-auto">
        
        <p className="text-[10px] sm:text-[11px] font-bold tracking-[.12em] uppercase text-[#E8703A] mb-2 sm:mb-3">
          Why PantryScan
        </p>

        <h2 className="text-[28px] sm:text-[36px] md:text-[48px] lg:text-[52px] font-black text-[#3D2314] leading-tight mb-10 sm:mb-14">
          Everything your
          <br className="hidden sm:block" /> kitchen needs
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2  gap-5">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="group relative bg-[#FEFAF3] border border-[#EAE0D5] rounded-2xl sm:rounded-3xl p-6 sm:p-8 cursor-default transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(61,35,20,.10)] hover:border-[#E8703A]/30 overflow-hidden"
            >
              
              <div className="absolute inset-0 bg-linear-to-br from-[#E8703A]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl sm:rounded-3xl pointer-events-none" />

              <div className="relative w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-xl sm:rounded-2xl bg-linear-to-br from-[#E8703A]/12 to-[#F0A04B]/12 border border-[#E8703A]/20 flex items-center justify-center text-xl sm:text-[22px] mb-4 sm:mb-5 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                {f.icon}
              </div>

              <h3 className="text-[16px] sm:text-[18px] md:text-[19px] font-bold text-[#3D2314] mb-2">
                {f.title}
              </h3>

              <p className="text-sm sm:text-[14px] text-[#7A6E67] leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;