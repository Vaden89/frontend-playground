import { createFileRoute } from "@tanstack/react-router";
import { ShowcaseCard } from "../components/ShowcaseCard";
import { Navbar } from "../components/Navbar";
import { Maximize2, MoveHorizontal, Grid3x3, Sparkles } from "lucide-react";
import { Footer } from "@/components/Footer";
import { ShowcaseSection } from "@/components/sections/home/ShowcaseSection";

export const Route = createFileRoute("/")({ component: HomePage });

function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <LandingSection />

      {/* Showcase Grid */}
      <ShowcaseSection />

      <Footer />
    </main>
  );
}

function LandingSection() {
  return (
    <section className="py-12 sm:py-20 px-6 max-w-7xl mx-auto text-center">
      <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full font-medium mb-4 sm:mb-6">
        <Sparkles className="w-4 h-4" />
        <span>Frontend Showcase</span>
      </div>
      <h1 className="text-4xl sm:text-6xl font-bold text-black sm:mb-6 mb-4">
        Micro Interactions & <br />
        <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
          Frontend Magic
        </span>
      </h1>
      <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-snug">
        A collection of delightful micro interactions and frontend components
        I've built. Explore smooth animations, intuitive UX patterns, and modern
        web techniques.
      </p>
    </section>
  );
}
