import { useEffect } from "react";
import "./App.css";

import HeartsBackground from "./components/HeartsBackground";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Reasons from "./components/Reasons";
import Timeline from "./components/Timeline";
import Message from "./components/Message";
import Gift from "./components/Gift";

import { useState } from "react";
import ProposalModal from "./components/ProposalModal";

function App() {
  const [showProposal, setShowProposal] = useState(false);
  const [showgift, setShowGift] = useState(false);

  useEffect(() => {
    // Sparkle effect
    let lastSparkle = 0;

    const createSparkle = (x, y) => {
      const now = Date.now();
      if (now - lastSparkle > 150) {
        lastSparkle = now;

        const sparkle = document.createElement("div");
        sparkle.className = "sparkle";
        sparkle.textContent = ["✨", "💫", "⭐", "💖", "💕"][
          Math.floor(Math.random() * 5)
        ];
        sparkle.style.left = x + "px";
        sparkle.style.top = y + "px";
        document.body.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 1800);
      }
    };

    const mouseMove = (e) => createSparkle(e.pageX, e.pageY);
    const touchMove = (e) =>
      createSparkle(e.touches[0].pageX, e.touches[0].pageY);

    document.addEventListener("mousemove", mouseMove);
    document.addEventListener("touchmove", touchMove);

    // Reveal on scroll
    const revealOnScroll = () => {
      document.querySelectorAll(".reveal").forEach((el) => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) el.classList.add("active");
      });
    };

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

    return () => {
      document.removeEventListener("mousemove", mouseMove);
      document.removeEventListener("touchmove", touchMove);
      window.removeEventListener("scroll", revealOnScroll);
    };
  }, []);

  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Gallery />
      <Reasons />
      <Timeline />
      <Message setShowProposal={setShowProposal} />

      {showProposal && (
        <ProposalModal onClose={() => setShowProposal(false)} setShowGift={setShowGift} />
      )}
      {showgift && (
        <Gift onClose={() => setShowGift(false)} />
      )}

    </>
  );
}

export default App;
