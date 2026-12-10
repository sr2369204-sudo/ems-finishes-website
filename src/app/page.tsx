import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Packages from "@/components/sections/Packages";
import CalculatorAndReel from "@/components/sections/CalculatorAndReel";
import ProjectsShowcase from "@/components/sections/ProjectsShowcase";
import Process from "@/components/sections/Process";
import WhyUs from "@/components/sections/WhyUs";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee
        items={[
          "تشطيب شقق وفلل",
          "تصميم داخلي 3D",
          "ديكورات وجبس بورد",
          "مطابخ حديثة",
          "إشراف هندسي",
          "تسليم على المفتاح",
        ]}
      />
      <About />
      <Services />
      <Packages />
      <CalculatorAndReel />
      <ProjectsShowcase />
      <Process />
      <WhyUs />
      <Marquee
        dark
        speed={35}
        items={[
          "FINISHING TODAY",
          "LIVING TOMORROW",
          "EMS DECORATIONS",
          "INTERIOR DESIGN",
          "TURNKEY PROJECTS",
        ]}
      />
      <Testimonials />
      <Contact />
    </>
  );
}
