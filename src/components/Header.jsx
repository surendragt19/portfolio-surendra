import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { FaRegFilePdf } from "react-icons/fa";
import ThemeControls from "./ThemeControls";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contacts" },
];

const Header = () => {
  const header = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");
  const [progress, setProgress] = useState(0);

  // Logo intro animation
  useGSAP(
    () => {
      gsap.from(".logo span", {
        y: 50,
        duration: 0.7,
        opacity: 0,
        delay: 0.3,
        stagger: 0.15,
      });
    },
    { scope: header }
  );

  // Header background on scroll + highlight the section in view
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
      let current = "#home";
      links.forEach(({ href }) => {
        const el = document.querySelector(href);
        if (el && el.getBoundingClientRect().top <= 120) current = href;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
  }, [isMenuOpen]);

  return (
    <header
      ref={header}
      className={`fixed top-0 z-30 w-full transition-all duration-300 ${
        scrolled
          ? "bg-zinc-900/80 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 py-4 flex justify-between items-center">
        <a href="#home" className="logo relative text-xl lg:text-3xl overflow-hidden font-bold font-[Roboto-Bold]">
          <span className="inline-block">&lt;</span>
          <span className="text-cyenH inline-block">/</span>
          <span className="inline-block">Surendra</span>
          <span className="text-cyenH inline-block">.</span>
          <span className="inline-block">&gt;</span>
        </a>

        <div className="flex items-center gap-3 lg:gap-7">
        <nav className="hidden lg:flex items-center gap-7 font-[SplineSans] font-medium">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={`nav-link transition-colors ${active === href ? "active" : ""}`}
            >
              {label}
            </a>
          ))}
          <a
            href="https://drive.google.com/file/d/1bJ16JlfljhAaTEP5GadBev6tNZRLSWoF/view?usp=drivesdk"
            className="btn-outline !py-2 !px-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaRegFilePdf />
            Resume
          </a>
        </nav>

        <ThemeControls />

        <button
          aria-label="Open menu"
          className="lg:hidden text-2xl w-10 h-10 grid place-items-center rounded-lg border border-white/10"
          onClick={() => setIsMenuOpen(true)}
        >
          <i className="ri-menu-3-line"></i>
        </button>
        </div>
      </div>

      {/* Reading progress */}
      <div
        className="absolute left-0 bottom-0 h-[2px] bg-cyenH transition-[width] duration-100"
        style={{ width: `${progress}%` }}
      ></div>

      {/* Mobile menu backdrop */}
      <div
        className={`lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMenuOpen(false)}
      ></div>

      {/* Mobile menu drawer */}
      <div
        className={`lg:hidden fixed top-0 right-0 h-screen w-[80%] max-w-xs bg-zinc-900 border-l border-white/5 p-6 z-40 transition-transform duration-300 ease-out ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end">
          <button
            aria-label="Close menu"
            className="text-2xl w-10 h-10 grid place-items-center rounded-lg border border-white/10"
            onClick={() => setIsMenuOpen(false)}
          >
            <i className="ri-close-line"></i>
          </button>
        </div>
        <nav className="flex flex-col mt-8 gap-2 font-[SplineSans] font-medium text-lg">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setIsMenuOpen(false)}
              className={`px-3 py-3 rounded-lg transition-colors ${
                active === href ? "bg-cyenH/10 text-cyenH" : "hover:bg-white/5"
              }`}
            >
              {label}
            </a>
          ))}
          <a
            href="https://drive.google.com/file/d/14P4ubUTCrhKJLlxcSworEaZJWLFORhtY/view?usp=drivesdk"
            className="btn-outline mt-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaRegFilePdf />
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
