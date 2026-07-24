import { useEffect, useState } from "react";
import Intro from "./components/Intro/Intro.jsx";
import Navbar from "./components/Navbar/Navbar.jsx";
import ScrollProgress from "./components/common/ScrollProgress.jsx";
import FloatingWhatsApp from "./components/common/FloatingWhatsApp.jsx";
import Hero from "./components/Hero/Hero.jsx";
import About from "./components/About/About.jsx";
import Video from "./components/Video/Video.jsx";
import Services from "./components/Services/Services.jsx";
import Portfolio from "./components/Portfolio/Portfolio.jsx";
import WhyChooseUs from "./components/WhyChooseUs/WhyChooseUs.jsx";
import Testimonials from "./components/Testimonials/Testimonials.jsx";
import CTA from "./components/CTA/CTA.jsx";
import Footer from "./components/Footer/Footer.jsx";

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = introDone ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [introDone]);

  return (
    <>
      {!introDone && <Intro onFinish={() => setIntroDone(true)} />}
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Video />
        <Services />
        <Portfolio />
        <WhyChooseUs />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
