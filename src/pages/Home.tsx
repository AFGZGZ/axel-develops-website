import Navbar from "../components/layout/Navbar";
import Hero from "../components/layout/Hero";
import About from "../components/layout/About";
import Services from "../components/layout/Services";
import Projects from "../components/layout/Projects";
import Contact from "../components/layout/Contact";
import Info from "../components/layout/Info";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className=" max-w-none md:max-w-[800px] mx-auto">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Contact />
        <Info />
        <p className="sr-only">
          Axel Develops is a creative developer based in Seoul, South Korea,
          specializing in modern web development, mobile app development, and
          immersive 3D experiences using React, Three.js, and React Native.
        </p>
      </main>
    </>
  );
}
