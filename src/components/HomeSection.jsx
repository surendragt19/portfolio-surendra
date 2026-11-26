import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export const socials = [
  { href: "https://www.linkedin.com/in/surendra-kumar-gupta-064294232", icon: "ri-linkedin-fill", label: "LinkedIn" },
  { href: "https://github.com/surendragt19", icon: "ri-github-line", label: "GitHub" },
  { href: "https://www.instagram.com/its_surendra203", icon: "ri-instagram-line", label: "Instagram" },
  { href: "https://www.facebook.com/share/surendra-kamal", icon: "ri-facebook-box-fill", label: "Facebook" },
];

const stats = [
  { value: "~95%", label: "API latency cut" },
  { value: "200K+", label: "Requests a day" },
  { value: "8+", label: "Projects built" },
];

const HomeSection = () => {
  const container = useRef();

  useGSAP(
    () => {
      gsap.from(".hero-left > *", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        delay: 0.3,
        ease: "power2.out",
      });
      gsap.from(".hero-right", { x: 50, opacity: 0, duration: 1, delay: 0.5 });
      gsap.to(".hero-img", {
        y: -12,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: container }
  );

  return (
    <section ref={container} id="home" className="relative w-full dot-grid">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 pt-28 pb-16 lg:pt-36 lg:pb-24 min-h-[100svh] flex flex-col-reverse lg:flex-row items-center gap-12">
        <div className="hero-left w-full lg:w-[55%] space-y-6 lg:space-y-7">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyenH/30 bg-cyenH/10 text-cyenH text-xs sm:text-sm font-[SplineSans]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyenH opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyenH"></span>
            </span>
            Software Developer · FinTech Payments
          </span>

          <div className="space-y-3">
            <h4 className="font-[SplineSans] text-zinc-400 text-base lg:text-lg">Hi there! I&apos;m</h4>
            <h1 className="font-[Roboto-Bold] text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-tight">
              Surendra Kumar <span className="text-cyenH">Gupta</span>
            </h1>
          </div>

          <p className="text-zinc-300 text-base sm:text-lg lg:text-xl leading-relaxed max-w-xl">
            A <span className="text-cyenH font-bold">Software Developer</span> in FinTech
            payments, building scalable backends, secure APIs and engaging,
            user-friendly interfaces.
          </p>

          <div className="flex flex-wrap gap-3 sm:gap-4">
            <a href="#projects" className="btn-primary">
              Discover my work <i className="ri-arrow-right-line"></i>
            </a>
            <a href="#contact" className="btn-outline">
              <i className="ri-mail-send-line"></i> Get in touch
            </a>
          </div>

          <div className="flex items-center gap-3">
            {socials.map(({ href, icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-11 h-11 grid place-items-center rounded-full border border-white/10 text-xl text-zinc-300 hover:text-ink hover:bg-cyenH hover:border-cyenH hover:-translate-y-1 transition"
              >
                <i className={icon}></i>
              </a>
            ))}
            <span className="h-px bg-gradient-to-r from-cyenH to-transparent flex-grow"></span>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-2 max-w-lg">
            {stats.map(({ value, label }) => (
              <div key={label} className="glass-card px-3 py-4 sm:px-4 text-center">
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-cyenH font-[SplineSans]">{value}</p>
                <p className="text-[11px] sm:text-xs text-zinc-400 mt-1 uppercase tracking-wide">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-right w-full lg:w-[45%] grid place-items-center">
          <div className="relative w-64 sm:w-80 lg:w-full max-w-md">
            <div className="absolute inset-6 rounded-full bg-cyenH/20 blur-3xl"></div>
            <img
              src="./assets/images/hero.svg"
              alt="Developer illustration"
              className="hero-img relative w-full h-auto"
            />
          </div>
        </div>
      </div>

    </section>
  );
};

export default HomeSection;
