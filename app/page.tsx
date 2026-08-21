1,3 +1,6 @@
"use client";

import { useState } from "react";
import Nav from "@/components/Nav";
import ThresholdHero from "@/components/ThresholdHero";
import About from "@/components/About";
@@ -8,10 +11,12 @@ import Challenges from "@/components/Challenges";
import Contact from "@/components/Contact";

export default function Home() {
  const [isCinematicComplete, setIsCinematicComplete] = useState(false);

  return (
    <main className="relative" style={{ background: "#050505" }}>
      <Nav />
      <ThresholdHero />
      <Nav isCinematicComplete={isCinematicComplete} />
      <ThresholdHero onComplete={() => setIsCinematicComplete(true)} />
      <About />
      <Experience />
      <Projects />
