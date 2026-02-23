"use client";

import { Button } from "./ui/Button";
import { Container } from "./ui/Container";
import { Zap } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-24 sm:py-40">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.3)_100%)]" />
      </div>

      {/* Content */}
      <Container className="relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/40 bg-orange-500/10 mb-8 animate-fade-in">
            <Zap className="w-4 h-4 text-orange-400" />
            <span className="text-sm font-bold text-orange-400 uppercase tracking-wider">
              Online Store
            </span>
          </div>

          {/* Main Headline - LARGE */}
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-white mb-8 leading-tight tracking-tight animate-slide-up">
            Everything you need,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600">
              here.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-gray-400 mb-12 font-light leading-relaxed max-w-2xl mx-auto">
            Technology, fashion, furniture and more. Nationwide shipping 
          </p>

          {/* CTA Button */}
          <div className="flex justify-center mb-20">
            <Button
              className="bg-gradient-primary hover:shadow-glow text-white px-10 py-4 text-lg font-bold rounded-full transition-all duration-300 transform hover:scale-105"
            >
              Ver Catálogo
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
