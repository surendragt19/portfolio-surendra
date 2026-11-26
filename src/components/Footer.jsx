import { socials } from "./HomeSection";

const Footer = () => {
  return (
    <footer className="border-t border-white/5 mt-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-zinc-500 font-[SplineSans] text-center sm:text-left">
          ©2026 Designed & Developed by{" "}
          <a href="https://github.com/surendragt19" target="_blank" rel="noopener noreferrer" className="text-zinc-300 hover:text-cyenH transition-colors">
            Surendra Gupta
          </a>
        </p>
        <div className="flex items-center gap-4">
          {socials.map(({ href, icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-xl text-zinc-500 hover:text-cyenH transition-colors"
            >
              <i className={icon}></i>
            </a>
          ))}
          <a
            href="#home"
            aria-label="Back to top"
            className="ml-2 w-9 h-9 grid place-items-center rounded-full border border-white/10 text-zinc-300 hover:bg-cyenH hover:text-ink transition"
          >
            <i className="ri-arrow-up-line"></i>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
