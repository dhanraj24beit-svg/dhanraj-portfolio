import { useState } from "react";
import "./App.css";
import About from "./components/About";
import ContactSection from "./components/ContactSection";
import EngineeringLab from "./components/EngineeringLab";
import ExperienceAchievements from "./components/ExperienceAchievements";
import Footer from "./components/Footer";
import GitHubActivity from "./components/GitHubActivity";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import NotFound from "./components/NotFound";
import ProjectsSection from "./components/ProjectsSection";
import TechnicalArsenal from "./components/TechnicalArsenal";

function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  const path =
    typeof window !== "undefined" ? window.location.pathname : "/";
  const isHome = path === "/" || path === "/index.html";

  if (!isHome) {
    return <NotFound />;
  }

  return (
    <div className="app-shell">
      <Navbar
        terminalOpen={terminalOpen}
        onToggleTerminal={() => setTerminalOpen((open) => !open)}
      />

      <main>
        <Hero
          terminalOpen={terminalOpen}
          onToggleTerminal={() => setTerminalOpen((open) => !open)}
        />
        <About />
        <TechnicalArsenal />
        <ProjectsSection />
        <EngineeringLab />
        <ExperienceAchievements />
        <GitHubActivity />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
