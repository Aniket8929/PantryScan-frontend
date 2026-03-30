function Footer() {
  return (
    <footer className="bg-[#3D2314] pt-14 pb-10 px-7">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-14">
 
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <span className="text-xl">🍱</span>
            <span className="font-display text-[22px] font-bold text-white">
              <span className="text-[#F0A04B]">Pantry</span>Scan
            </span>
          </div>
          <p className="text-[13px] text-white/50 leading-[1.7] max-w-[220px]">
            Your AI-powered kitchen companion for smarter cooking and better nutrition.
          </p>
        </div>
 
        <div>
          <p className="text-[11px] font-bold tracking-[.12em] uppercase text-white/40 mb-4">Quick Links</p>
          <div className="flex flex-col gap-2.5">
            {["My Recipes", "My Pantry", "Meal Planner", "Pricing"].map(l => (
              <a key={l} href="#" className="text-sm text-white/60 no-underline transition-colors duration-200 hover:text-[#F0A04B]">{l}</a>
            ))}
          </div>
        </div>
 
        <div>
          <p className="text-[11px] font-bold tracking-[.12em] uppercase text-white/40 mb-4">Follow Us</p>
          <div className="flex gap-2.5">
            {["𝕏", "📸", "🐙"].map((icon, i) => (
              <a key={i} href="#"
                className="w-10 h-10 rounded-xl bg-white/8 border border-white/10 flex items-center justify-center text-base no-underline transition-all duration-200 hover:bg-[#F0A04B]/20 hover:border-[#F0A04B]/40 hover:-translate-y-0.5">
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
 
      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-white/8 flex justify-between items-center">
        <span className="text-xs text-white/30">© 2025 PantryScan. All rights reserved.</span>
        <span className="text-[11px] text-white/25">Made with ❤️ for food lovers</span>
      </div>
    </footer>
  );
}

export default Footer;