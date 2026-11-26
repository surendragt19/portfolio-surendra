import Header from "./components/Header";
import Body from "./components/Body";
import Footer from "./components/Footer";
import "remixicon/fonts/remixicon.css";
import { Toaster } from "react-hot-toast";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  // Fade-up every element marked .reveal as it scrolls into view
  useGSAP(() => {
    gsap.utils.toArray(".reveal").forEach((el) => {
      gsap.from(el, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    });
  });

  return (
    <div className="page-bg w-full min-h-screen text-white font-[Roboto-regular] overflow-x-hidden">
      <Header />
      <Body />
      <Footer />
      <Toaster
        toastOptions={{ style: { background: "rgb(var(--z-800))", color: "rgb(var(--fg))", border: "1px solid rgb(var(--line) / 0.1)" } }}
      />
    </div>
  );
};

export default App;
