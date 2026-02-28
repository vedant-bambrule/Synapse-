"use client"

import Link from "next/link"
import { ArrowRight, Play, Sparkles } from "lucide-react"
import { useEffect, useState } from "react"

const rotatingWords = ["Influencer", "Creator", "Partner", "Voice"]
const rotatingColors = ["text-teal", "text-coral", "text-mint", "text-rose"]

export function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0)
  const [fade, setFade] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false)
      setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % rotatingWords.length)
        setFade(true)
      }, 300)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative overflow-hidden pb-24 pt-16 lg:pb-36 lg:pt-28">
      {/* Enhanced animated background orbs with stronger colors */}
      <div className="pointer-events-none absolute -left-40 -top-20 h-[700px] w-[700px] rounded-full bg-gradient-to-br from-teal/20 via-teal/10 to-transparent blur-[120px] animate-pulse-glow" />
      <div className="pointer-events-none absolute -right-40 top-40 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-coral/15 via-coral/8 to-transparent blur-[100px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-purple/12 via-purple/6 to-transparent blur-[100px] animate-pulse-glow" style={{ animationDelay: "3s" }} />
      <div className="pointer-events-none absolute top-1/2 right-1/4 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-mint/10 via-mint/5 to-transparent blur-[90px] animate-pulse-glow" style={{ animationDelay: "4.5s" }} />

      {/* Enhanced floating geometric shapes with glow */}
      <div className="pointer-events-none absolute left-[10%] top-[15%] h-4 w-4 rounded-full bg-teal shadow-[0_0_20px_rgba(6,182,212,0.6)] animate-float" style={{ animationDelay: "0s" }} />
      <div className="pointer-events-none absolute right-[15%] top-[25%] h-3 w-3 rounded-full bg-coral shadow-[0_0_15px_rgba(249,115,22,0.6)] animate-float" style={{ animationDelay: "1s" }} />
      <div className="pointer-events-none absolute left-[20%] bottom-[25%] h-5 w-5 rounded-sm bg-mint shadow-[0_0_20px_rgba(16,185,129,0.5)] rotate-45 animate-float-slow" style={{ animationDelay: "2s" }} />
      <div className="pointer-events-none absolute right-[25%] bottom-[30%] h-3 w-3 rounded-full bg-rose shadow-[0_0_15px_rgba(244,63,94,0.6)] animate-float" style={{ animationDelay: "0.5s" }} />
      <div className="pointer-events-none absolute left-[40%] top-[10%] h-3 w-3 rounded-sm bg-purple shadow-[0_0_15px_rgba(168,85,247,0.5)] rotate-12 animate-float-slow" style={{ animationDelay: "1.5s" }} />
      <div className="pointer-events-none absolute right-[35%] top-[40%] h-2 w-2 rounded-full bg-amber shadow-[0_0_10px_rgba(245,158,11,0.6)] animate-float" style={{ animationDelay: "2.5s" }} />

      {/* Enhanced rotating ring decorations with gradients */}
      <div className="pointer-events-none absolute right-[5%] top-[20%] hidden lg:block">
        <div className="h-32 w-32 rounded-full border-2 border-dashed border-teal/30 animate-spin-slow shadow-[0_0_30px_rgba(6,182,212,0.2)]" />
      </div>
      <div className="pointer-events-none absolute left-[8%] bottom-[20%] hidden lg:block">
        <div className="h-20 w-20 rounded-full border-2 border-dashed border-coral/30 animate-spin-slow shadow-[0_0_20px_rgba(249,115,22,0.2)]" style={{ animationDirection: "reverse" }} />
      </div>
      <div className="pointer-events-none absolute right-[20%] bottom-[15%] hidden lg:block">
        <div className="h-24 w-24 rounded-full border-2 border-dotted border-purple/25 animate-spin-slow shadow-[0_0_25px_rgba(168,85,247,0.2)]" style={{ animationDelay: "1s" }} />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Enhanced animated badge with gradient border */}
          <div
            className={`mb-8 inline-flex items-center gap-2 rounded-full border-2 border-teal/30 bg-gradient-to-r from-teal/10 via-teal/5 to-transparent px-6 py-3 text-sm backdrop-blur-md shadow-lg shadow-teal/10 transition-all duration-700 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <Sparkles className="h-4 w-4 text-teal-light animate-pulse drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
            <span className="text-gradient-teal font-semibold">India&apos;s #1 Influencer Platform</span>
          </div>

          <h1
            className={`text-balance text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl transition-all duration-700 delay-100 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Find the Perfect{" "}
            <span
              className={`inline-block transition-all duration-400 ${
                wordIndex === 0 ? "text-gradient-teal" :
                wordIndex === 1 ? "text-gradient-coral" :
                wordIndex === 2 ? "text-gradient-purple" :
                "text-gradient-rainbow"
              } ${
                fade ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-3 scale-95"
              }`}
            >
              {rotatingWords[wordIndex]}
            </span>{" "}
            <br className="hidden sm:block" />
            for Your Brand
          </h1>

          <p
            className={`mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg transition-all duration-700 delay-200 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Connect with 500+ verified Indian influencers across every niche.
            Launch campaigns, track results, and grow your brand with the
            creators your audience already trusts.
          </p>

          <div
            className={`mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row transition-all duration-700 delay-300 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <Link
              href="/directory"
              className="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-teal via-teal to-teal-dark px-8 py-4 text-base font-semibold text-white shadow-2xl shadow-teal/30 transition-all duration-300 hover:shadow-teal/50 hover:-translate-y-1 hover:scale-105 sm:w-auto glow-teal"
            >
              <span className="relative z-10 flex items-center gap-2.5">
                Browse Influencers
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-teal-light via-mint to-teal opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </Link>
            <Link
              href="/campaign"
              className="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl border-2 border-coral/40 bg-gradient-to-r from-coral/10 via-coral/5 to-transparent px-8 py-4 text-base font-semibold text-foreground backdrop-blur-md transition-all duration-300 hover:border-coral/60 hover:bg-coral/20 hover:-translate-y-1 hover:scale-105 hover:shadow-xl hover:shadow-coral/20 sm:w-auto"
            >
              <Play className="h-4 w-4 text-coral-light transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_0_8px_rgba(251,146,60,0.6)]" />
              Post a Campaign
              <div className="absolute inset-0 bg-gradient-to-r from-coral/20 to-amber/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </Link>
          </div>

          {/* Enhanced social proof with glowing avatars */}
          <div
            className={`mt-16 flex flex-col items-center gap-5 sm:flex-row sm:justify-center sm:gap-8 transition-all duration-700 delay-500 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="flex -space-x-3">
              {[
                { bg: "bg-gradient-to-br from-teal via-teal-light to-mint", letter: "A", shadow: "shadow-[0_0_15px_rgba(6,182,212,0.5)]" },
                { bg: "bg-gradient-to-br from-coral via-coral-light to-amber", letter: "B", shadow: "shadow-[0_0_15px_rgba(249,115,22,0.5)]" },
                { bg: "bg-gradient-to-br from-mint via-mint-light to-teal", letter: "C", shadow: "shadow-[0_0_15px_rgba(16,185,129,0.5)]" },
                { bg: "bg-gradient-to-br from-rose via-rose-light to-coral", letter: "D", shadow: "shadow-[0_0_15px_rgba(244,63,94,0.5)]" },
                { bg: "bg-gradient-to-br from-purple via-purple-light to-rose", letter: "E", shadow: "shadow-[0_0_15px_rgba(168,85,247,0.5)]" },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`flex h-12 w-12 items-center justify-center rounded-full border-3 border-background text-sm font-bold text-white ${item.bg} ${item.shadow} transition-all duration-300 hover:scale-125 hover:-translate-y-2 hover:z-10 cursor-pointer`}
                >
                  {item.letter}
                </div>
              ))}
            </div>
            <div className="text-sm text-muted-foreground">
              <span className="font-bold text-gradient-teal text-lg">1,200+</span> brands already growing with <span className="font-semibold text-gradient-rainbow">Synapse</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
