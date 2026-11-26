import AboutSection from "./AboutSection";
import Contact from "./Contact";
import HomeSection from "./HomeSection";
import Projects from "./Projects";
import Experience from "./Experience";



const Body = () => {
  return (
    <main className="w-full">
      <HomeSection />
      <AboutSection />
      <Experience />
      <Projects />
      <Contact />
    </main>
  );
};

export default Body;
