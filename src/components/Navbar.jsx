import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { NAV_LINKS } from "../data/constants";
import { useAuth } from "../hook/useAuth";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);
  return (
    <>
      <nav
        className={`sticky top-0 z-50 backdrop-blur-xl bg-[#FEFAF3]/90 border-b border-[#EAE0D5] transition-shadow duration-300
          ${scrolled ? "shadow-[0_4px_24px_rgba(61,35,20,.10)]" : ""}`}
      >
        <div className="max-w-7xl mx-auto px-2 sm:px-7 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group no-underline">
            <div className="w-[36px] h-[36px] rounded-xl bg-gradient-to-br from-[#E8703A] to-[#C4501A] flex items-center justify-center text-base shadow-[0_4px_12px_rgba(200,80,26,.30)]">
              🍱
            </div>
            <span className="font-display text-[20px] font-bold text-[#3D2314]">
              <span className="text-[#E8703A]">Pantry</span>Scan
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-9">
            {NAV_LINKS.map((l) => (
              <Link key={l.name} to={l.path} className="text-sm">
                {l.name}
              </Link>
            ))}
          </div>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <button onClick={logout}>Logout</button>
            ) : (
              <>
                <Link to="/sign-in">
                  {" "}
                  <button className="text-sm font-medium text-[#6B3D24] bg-transparent border-none cursor-pointer hover:text-[#E8703A] transition-colors duration-200">
                    {" "}
                    Sign In{" "}
                  </button>{" "}
                </Link>{" "}
                <button
                  className="px-[22px] py-2.5 rounded-full bg-gradient-to-br from-[#E8703A] to-[#C4501A] text-white text-sm font-semibold border-none cursor-pointer shadow-[0_4px_16px_rgba(200,80,26,.30)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(200,80,26,.38)] active:scale-95"
                >
                  {" "}
                  Get Started{" "}
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMenuOpen((o) => !o)} className="md:hidden">
            ☰
          </button>
        </div>
      </nav>

      {/* Overlay */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`md:hidden fixed inset-0 z-40 bg-black/20 ${
          menuOpen ? "block" : "hidden"
        }`}
      />

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden fixed top-[64px] left-0 right-0 bg-[#FEFAF3] shadow z-40 p-4">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.name}
              to={l.path}
              onClick={() => setMenuOpen(false)}
              className="block py-2"
            >
              {l.name}
            </Link>
          ))}

          <hr className="my-2" />

          {user ? (
            <button onClick={logout} className="block py-2">
              Logout
            </button>
          ) : (
            <>
              <Link to="/sign-in">
                {" "}
                <button className="flex items-center px-4 py-3 rounded-xl text-sm font-medium text-[#6B3D24] bg-transparent border-none cursor-pointer hover:bg-[#E8703A]/8 hover:text-[#E8703A] transition-all duration-200 text-left w-full">
                  {" "}
                  Sign In{" "}
                </button>{" "}
              </Link>{" "}
              <button className="mt-1 w-full py-3.5 rounded-full bg-gradient-to-br from-[#E8703A] to-[#C4501A] text-white text-sm font-semibold border-none cursor-pointer shadow-[0_4px_16px_rgba(200,80,26,.28)] transition-all duration-200 active:scale-95">
                {" "}
                Get Started 🚀{" "}
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}

export default Navbar;
