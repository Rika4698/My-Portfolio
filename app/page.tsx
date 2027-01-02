import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
// import { WhyHireMe } from "@/components/WhyHireMe";
import { Education } from "@/components/Education";
import { Footer } from "@/components/Footer";
import { Loader } from "@/components/Loader";
import { ClientReviews } from "@/components/ClientReviews";
import { SpaceBackdrop } from "@/components/SpaceBackdrop";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-transparent text-foreground selection:bg-blue-500/30 overflow-x-hidden">
      <SpaceBackdrop/>
      <Loader />
      <Navbar />
      <Hero />
      <div className="relative overflow-x-hidden">
        <About />
        <Skills />
        <Experience />
        <Education />
        <Projects />
        <ClientReviews/>
        {/* <WhyHireMe /> */}
        <Contact />
      </div>
      <Footer />
    </main>
  );
}

