import ScrollHero from "@/components/ScrollHero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Certifications from "@/components/Certifications";
import CodingStreak from "@/components/CodingStreak";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#121212] text-white selection:bg-white selection:text-black">
      <ScrollHero />
      <About />
      <Projects />
      <Certifications />
      <CodingStreak />

      <footer className="py-12 text-center text-sm text-gray-600 bg-[#0a0a0a]">
        © {new Date().getFullYear()} Portfolio. Built with Next.js & Framer Motion.
      </footer>
    </main>
  );
}
